// The stage a clip is performed on: a visible pointer, human-paced clicks, a screen recording (Chrome's own
// screencast, saved as timed frames) and the step timeline that captions and the written guide are made from.
import { mkdir, writeFile } from 'node:fs/promises';
import { WALLET } from './demo-world.mjs';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export async function createStage({ world, outDir, name }) {
  const { page, context } = world;
  await mkdir(outDir + 'frames/', { recursive: true });
  await mkdir(outDir + 'shots/', { recursive: true });
  const cdp = await context.newCDPSession(page);
  // Sharpness: HOWTO_SCALE=2 records at twice the pixels (the page lays out exactly the same), for retina screens.
  const scale = Number(process.env.HOWTO_SCALE || 1);
  if (scale !== 1) { const v = page.viewportSize(); await cdp.send('Emulation.setDeviceMetricsOverride', { width: v.width, height: v.height, deviceScaleFactor: scale, mobile: false }); }
  const frames = [], steps = [], cuts = [];
  let t0 = null, writing = Promise.resolve(), pos = { x: 640, y: 450 };
  const now = () => (t0 === null ? 0 : Date.now() / 1000 - t0);
  // What the radio is sounding, sampled a few times a second (the screen recording itself is silent): which song,
  // where in it, and whether it is playing. finish.mjs lays the same audio under the video from this.
  const sound = []; let listening = null;
  const hear = async () => {
    const s = await page.evaluate(() => { const r = window.XtrataRadio; if (!r?.getState) return null; const st = r.getState(); return st.playing && st.nowPlaying ? { id: Number(st.nowPlaying.tokenId), pos: r.getPosition().current } : null; }).catch(() => null);
    if (t0 !== null && !staged) sound.push({ t: now(), ...(s ?? { id: null, pos: 0 }) });
  };
  let staged = null; // a song the clip itself says is sounding (a preview the recorder cannot hear), with when it started
  cdp.on('Page.screencastFrame', (f) => {
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
    if (t0 === null || (frames.length && now() - frames[frames.length - 1].t < 0.038)) return; // 25 frames a second is plenty
    const file = `frames/${String(frames.length).padStart(6, '0')}.jpg`;
    frames.push({ file, t: now() });
    writing = writing.then(() => writeFile(outDir + file, Buffer.from(f.data, 'base64')));
  });
  // The pointer is not drawn in the page: the wallet box refuses a press while anything, even a see-through pointer,
  // lies over its button (frame/ui.ts, visibilityGuard). Its path is recorded here and drawn onto the video by
  // finish.mjs instead, so the page under recording is exactly the page a listener gets.
  const track = [];
  const pointer = async (x, y, down = false) => { if (t0 !== null) track.push({ t: now(), x: Math.round(x), y: Math.round(y), down }); };
  async function moveTo(x, y) {
    const from = { ...pos }, dist = Math.hypot(x - from.x, y - from.y), n = Math.max(8, Math.min(28, Math.round(dist / 22)));
    for (let i = 1; i <= n; i++) { const k = i / n, e = k * k * (3 - 2 * k); const px = from.x + (x - from.x) * e, py = from.y + (y - from.y) * e; await page.mouse.move(px, py); await pointer(px, py); await sleep(16); }
    pos = { x, y };
  }
  /** Where something is on screen, in page coordinates: a button by the words on it, in the page or in the wallet box. */
  async function find(target, timeout = 15000) {
    const until = Date.now() + timeout;
    while (Date.now() < until) {
      let box = null;
      if (target.anyFrame) {
        // Something inside a frame on the page (a player preview): the first one showing that matches.
        for (const f of page.frames().slice(1)) { try { const el = f.locator(target.anyFrame).first(); if (await el.isVisible()) { box = await el.boundingBox(); if (box) break; } } catch { /* next frame */ } }
        if (box) { const h = page.viewportSize().height; if (box.y < 80 || box.y + box.height > h - 100) { await page.evaluate((dy) => window.scrollBy({ top: dy, behavior: 'smooth' }), box.y - h * 0.45); await sleep(700); box = null; } }
      } else if (target.box) {
        const frame = page.frames().find((f) => f.url().startsWith(WALLET) && !f.url().includes('/create'));
        if (frame) {
          try {
            const el = frame.locator(target.box);
            if (await el.isVisible()) {
              // The wallet box only lets its button be pressed while the button is fully in view with nothing over it
              // (frame/ui.ts, visibilityGuard), so bring it clear of the page's top and bottom bars, as a person would.
              // On a small screen the box can be shorter than what it has to say, with its button below the fold of
              // the box itself: scroll inside the box, as a thumb would.
              if (await el.evaluate((b) => { const r = b.getBoundingClientRect(); if (r.bottom <= innerHeight && r.top >= 0) return false; b.scrollIntoView({ block: 'end', behavior: 'smooth' }); return true; })) await sleep(900);
              const at = await el.boundingBox(), h = page.viewportSize().height;
              if (at && (at.y < 90 || at.y + at.height > h - 120)) { await page.evaluate((dy) => window.scrollBy({ top: dy, behavior: 'smooth' }), at.y - h * 0.4); await sleep(700); }
              else if (at && await el.isEnabled()) box = at;
            }
          } catch { /* not yet */ }
        }
      } else {
        box = await page.evaluate(({ text, within, nth }) => {
          const root = within ? document.querySelector(within) : document;
          if (!root) return null;
          const all = [...root.querySelectorAll('button,a,[role=button],[role=tab],summary,label')].filter((b) => { const r = b.getBoundingClientRect(); const s = getComputedStyle(b); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && !b.disabled; });
          const said = (b) => (b.innerText || b.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ');
          const hits = [all.filter((b) => said(b) === text), all.filter((b) => said(b).startsWith(text)), all.filter((b) => said(b).includes(text))].find((l) => l.length) ?? [];
          const b = hits.at(nth ?? 0); // `nth`: which of several with the same words (-1: the last)
          if (!b) return null;
          b.scrollIntoView({ block: 'nearest' });
          const r = b.getBoundingClientRect();
          // Something lying over it (an open sheet, a bar): a person could not press it either.
          const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
          if (top && !b.contains(top) && !top.contains(b)) { if (!b.dataset.howtoTried) { b.dataset.howtoTried = '1'; b.scrollIntoView({ block: 'center' }); } return null; } // under a bar: bring it to the middle and look again
          delete b.dataset.howtoTried;
          return { x: r.x, y: r.y, width: r.width, height: r.height };
        }, target).catch(() => null);
      }
      if (box) return box;
      await sleep(200);
    }
    throw new Error('Could not find on screen: ' + JSON.stringify(target));
  }
  const stage = {
    page, steps, cuts, now, sleep,
    async start() { await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 90, everyNthFrame: 1 }); t0 = Date.now() / 1000; listening = setInterval(hear, 200); },
    /** One step of the how-to: what the caption says while it happens, and what happens. */
    async step(caption, run, { hold = 1.6, lead = 1.6, shot = true, guide = caption } = {}) {
      const s = { caption, guide, from: now(), to: 0, shot: null };
      steps.push(s);
      const snap = async () => { if (shot && !s.shot) { s.shot = `shots/${String(steps.length).padStart(2, '0')}.png`; await page.screenshot({ path: outDir + s.shot }); } };
      // The caption comes up first, over the screen it is about, so it can be read before anything moves. The guide's
      // picture is that same screen: where the thing to press is.
      if (run) { await sleep(lead * 1000); await snap(); await run(); }
      await sleep(hold * 1000);
      await snap();
      s.to = now();
    },
    /** Move the pointer to something and press it, at a person's pace. */
    async press(target, { pause = 0.5, timeout } = {}) {
      const box = await find(typeof target === 'string' ? { text: target } : target, timeout);
      const x = box.x + box.width / 2, y = box.y + box.height / 2;
      await moveTo(x, y); await sleep(pause * 1000);
      // Down and up together: some screens redraw their buttons many times a second, and a slow press would land on two
      // different copies of the button and count as no press at all.
      await pointer(x, y, true); await sleep(70); await page.mouse.click(x, y); await sleep(160); await pointer(x, y, false);
    },
    /**
     * Type into a field, a key at a time. The field is found by its placeholder, its label's words, or `{ css }`.
     * `clear` empties it first (select all, then type over).
     */
    async type(field, text, { clear = false, pause = 0.4 } = {}) {
      const box = await page.evaluate((f) => {
        const ins = [...document.querySelectorAll('input:not([type=checkbox]):not([type=radio]),textarea')].filter((i) => i.getBoundingClientRect().height > 0);
        const lab = (i) => (i.labels?.[0]?.innerText || i.closest('label')?.innerText || i.previousElementSibling?.innerText || i.parentElement?.previousElementSibling?.innerText || '').trim();
        const i = f.css ? document.querySelector(f.css) : ins.find((i) => i.placeholder === f) ?? ins.find((i) => lab(i).startsWith(f)) ?? ins.find((i) => (i.getAttribute('aria-label') || '').startsWith(f));
        if (!i) return null;
        i.scrollIntoView({ block: 'center' });
        const r = i.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height };
      }, field);
      if (!box) throw new Error('Could not find the field: ' + JSON.stringify(field));
      await sleep(300);
      const x = box.x + Math.min(box.width / 2, 120), y = box.y + box.height / 2;
      await moveTo(x, y); await sleep(pause * 1000);
      await pointer(x, y, true); await page.mouse.click(x, y); await sleep(150); await pointer(x, y, false);
      if (clear) { await page.keyboard.press('ControlOrMeta+a'); await sleep(120); }
      for (const ch of text) { await page.keyboard.type(ch); await sleep(45 + Math.random() * 50); }
    },
    /** Bring some words on the page into view, smoothly, as a thumb would scroll to them. */
    async reveal(text, { block = 'center' } = {}) {
      await page.evaluate(({ text, block }) => {
        const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let t;
        while ((t = w.nextNode())) { const e = t.parentElement; if (e && t.textContent.includes(text) && e.getBoundingClientRect().height > 0) { e.scrollIntoView({ block, behavior: 'smooth' }); return; } }
      }, { text, block }).catch(() => {});
      await sleep(900);
    },
    /**
     * Say what is sounding when the recorder cannot hear it for itself (a player preview inside a frame): this song,
     * from its start, until `quiet()`.
     */
    playing(id) { const from = now(); staged = setInterval(() => { if (t0 !== null) sound.push({ t: now(), id, pos: now() - from }); }, 200); },
    quiet() { clearInterval(staged); staged = null; if (t0 !== null) sound.push({ t: now(), id: null, pos: 0 }); },
    /** Press something that opens the device's file picker, and choose this file in it (the picker itself is not on the recording). */
    async choose(target, file) { const picked = page.waitForEvent('filechooser', { timeout: 15000 }); await stage.press(target); await (await picked).setFiles(file); },
    /** Is this on screen right now (a button by its words, or the wallet box's `{ box }`)? */
    async shows(target) { try { await find(typeof target === 'string' ? { text: target } : target, 250); return true; } catch { return false; } },
    /**
     * Off camera, before a clip starts: a new listener makes their player the usual way (every press a real one), so
     * a clip about something else can begin with a player already there.
     */
    async makePlayer() {
      for (let i = 0; i < 40; i++) {
        const text = (await Promise.all(page.frames().map((f) => f.evaluate(() => document.body?.innerText ?? '').catch(() => '')))).join(' ');
        if (/Your player is ready|You.re in/.test(text)) return;
        if (await stage.shows({ box: '#p-ok' })) { await stage.press({ box: '#p-ok' }, { pause: 0.1 }); await sleep(2500); }
        else if (await stage.shows('Create my player')) { await stage.press('Create my player', { pause: 0.1 }); await sleep(2500); }
        else if (await stage.shows('Make my player')) { await stage.press('Make my player', { pause: 0.1 }); await sleep(2000); }
        else await sleep(700);
      }
      throw new Error('The player could not be made before the clip.');
    },
    /** Scroll the page by this many pixels, smoothly, as a thumb or a wheel would. */
    async scroll(dy, { seconds = 1.2 } = {}) {
      const n = Math.max(6, Math.round(seconds * 30));
      for (let i = 1; i <= n; i++) { const k0 = (i - 1) / n, k1 = i / n, e = (k) => k * k * (3 - 2 * k); await page.evaluate((d) => window.scrollBy(0, d), dy * (e(k1) - e(k0))); await sleep(1000 / 30); }
    },
    /** Wait for the screen to say something (in the page or the wallet box). */
    async see(text, { timeout = 20000, during } = {}) {
      const until = Date.now() + timeout; const re = text instanceof RegExp ? text : null;
      while (Date.now() < until) {
        await during?.();
        for (const f of page.frames()) { const t = await f.evaluate(() => document.body?.innerText ?? '').catch(() => ''); if (re ? re.test(t) : t.includes(text)) return true; }
        await sleep(300);
      }
      throw new Error('Never appeared on screen: ' + text);
    },
    /** Time that really passes but the viewer should not sit through (a wait for the chain): cut from the video. */
    async cut(run) { const from = now(); await run(); cuts.push({ from, to: now() }); },
    async stop() {
      clearInterval(listening); clearInterval(staged); await sleep(400); await cdp.send('Page.stopScreencast').catch(() => {}); await writing;
      const end = now(); const size = page.viewportSize();
      const timeline = { name, size, scale, end, frames, steps, cuts, track, sound };
      await writeFile(outDir + 'timeline.json', JSON.stringify(timeline, null, 1));
      return timeline;
    }
  };
  return stage;
}
