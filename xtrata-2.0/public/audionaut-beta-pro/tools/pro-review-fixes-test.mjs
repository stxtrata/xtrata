// Review fixes, first pass (Dec 2026):
//   1. Live edits (faders, knobs, routing, effects) keep the compiled playback plan;
//      musical edits (steps, trims, mute, tempo) still rebuild it.
//   2. Deleting a Mixer bus is fully undoable, including the tracks routed to it.
//   3. Mixer levels above +3.5 dB survive save and reopen.
//   4. Switching instrument while the roll edits a timeline MIDI clip leaves clip
//      editing, so new notes go to the instrument that is shown.
//   5. Stoploss no longer adds the native compressor's hidden makeup gain: quiet
//      material passes at unity and loud material stays at its ceiling.
//   6. Status messages show in a notice under the header while the status line is
//      off-screen, and not while the line itself is in view.
//   7. On a phone the Mobile view shows the bar buttons and step pads on first load,
//      the track bank never covers a step, and an instrument shows its synth picker
//      before its recording tools.
// Run from the edition folder: node tools/pro-review-fixes-test.mjs
import assert from 'node:assert/strict';
import { serve, browser, page, selectWorkspace } from './serve.mjs';

const ED = 'audionaut-beta-pro';
const { srv, url } = await serve(), b = await browser(), logs = [];
let checks = 0;
const ok = (value, message) => { assert.ok(value, message); checks++; };
const settle = (p) => p.evaluate(() => new Promise((resolve) => setTimeout(resolve, 60)));
try {
  const p = await page(b, url, { logs }); p.setDefaultTimeout(15000);
  p.on('dialog', (dialog) => dialog.accept());
  await p.goto(`${url}/${ED}/daw.html`); await p.waitForSelector('#pro-workspace-nav');
  await p.evaluate(async (ed) => {
    const base = `/${ed}/daw/js/`;
    const { store, makeProject } = await import(base + 'state.js');
    const engineModule = await import(base + 'engine.js');
    const plan = await import(base + 'playback-plan.js');
    const history = await import(base + 'history.js');
    const persist = await import(base + 'persistence.js');
    const roll = await import(base + 'pianoroll.js');
    const midi = await import(base + 'midi-input.js');
    const project = makeProject();
    project.channels[0].name = 'Kick';
    store.loadProject(project); history.resetHistory();
    window.fx = { store, engine: engineModule.engine, editChangesPlan: engineModule.editChangesPlan, plan, history, persist, roll, midi };
  }, ED);

  // 1. Which edits rebuild the playback plan.
  const classify = await p.evaluate(() => {
    const c = fx.editChangesPlan;
    return {
      volume: c('channel', { prop: 'volume' }), pan: c('channel', { prop: 'pan' }), params: c('instrument', { prop: 'params' }),
      inserts: c('instrument', { prop: 'inserts' }), master: c('project', { prop: 'masterVolume' }), buses: c('project', { prop: 'buses' }),
      mute: c('channel', { prop: 'mute' }), solo: c('instrument', { prop: 'solo' }), trim: c('channel', { prop: 'trimStart' }),
      synth: c('instrument', { prop: 'synthId' }), bpm: c('project', { prop: 'bpm' }), timeline: c('project', { prop: 'timeline' }),
      step: c('step', { ch: 0, step: 0 }), notes: c('notes', 0), load: c('load'), unknown: c('channel', { ch: 0 }),
    };
  });
  for (const key of ['volume', 'pan', 'params', 'inserts', 'master', 'buses']) ok(classify[key] === false, `${key} edits are applied live without rebuilding the plan`);
  for (const key of ['mute', 'solo', 'trim', 'synth', 'bpm', 'timeline', 'step', 'notes', 'load', 'unknown']) ok(classify[key] === true, `${key} edits still rebuild the plan`);
  const flags = await p.evaluate(() => {
    const { store, engine } = fx, seen = {};
    engine._planDirty = false; store.setChannelProp(0, 'volume', 0.5); seen.volume = engine._planDirty;
    store.setInstrumentProp(0, 'params', { ...(store.instrument(0).params || {}) }); seen.params = engine._planDirty;
    store.setChannelProp(0, 'trimStart', 0.1); seen.trim = engine._planDirty;
    engine._planDirty = false; store.setChannelProp(0, 'mute', true); seen.mute = engine._planDirty;
    store.setChannelProp(0, 'mute', false); store.setChannelProp(0, 'trimStart', 0);
    return seen;
  });
  ok(flags.volume === false && flags.params === false, 'Fader and synth-knob edits leave the queued plan alone');
  ok(flags.trim === true && flags.mute === true, 'Trim and mute edits mark the plan for a rebuild');
  const ends = await p.evaluate(() => {
    const { store, plan } = fx, project = store.project;
    project.sequences[0].steps[0][0] = 1;
    return { full: plan.compilePlaybackPlan(project, {}).endBeat, quick: plan.compilePlaybackPlan(project, { endOnly: true }).endBeat };
  });
  ok(ends.full === ends.quick, 'The quick song-end calculation matches the full plan');

  // 2. Deleting a bus is undoable, including routing on the tracks that used it.
  await selectWorkspace(p, 'Mixer');
  await p.getByRole('button', { name: '+ Effects bus', exact: true }).click();
  const busId = await p.evaluate(() => fx.store.project.buses[0].id);
  await p.evaluate(async (id) => {
    const { store } = fx, kick = store.channel(0).id;
    store.setTrackProp(kick, 'output', id);
    store.setTrackProp(kick, 'auxSends', [{ busId: id, amount: 0.5, preFader: false }]);
    await new Promise((resolve) => setTimeout(resolve, 60));
  }, busId);
  await settle(p);
  await p.locator(`[data-track-id="${busId}"]`).getByRole('button', { name: 'Remove bus', exact: true }).click();
  await settle(p);
  const removed = await p.evaluate(() => ({ buses: fx.store.project.buses.length, output: fx.store.channel(0).output, sends: (fx.store.channel(0).auxSends || []).length }));
  ok(removed.buses === 0 && removed.output === 'master' && removed.sends === 0, 'Removing the bus reroutes the track to Master');
  await p.evaluate(() => fx.history.undo()); await settle(p);
  const undone = await p.evaluate(() => ({ buses: fx.store.project.buses.length, output: fx.store.channel(0).output, sends: (fx.store.channel(0).auxSends || []).length }));
  ok(undone.buses === 1, 'Undo brings the bus back');
  ok(undone.output === busId, 'Undo restores the track output to the bus');
  ok(undone.sends === 1, 'Undo restores the send to the bus');
  await p.evaluate(() => fx.history.redo()); await settle(p);
  const redone = await p.evaluate(() => ({ buses: fx.store.project.buses.length, output: fx.store.channel(0).output }));
  ok(redone.buses === 0 && redone.output === 'master', 'Redo removes the bus again');
  await selectWorkspace(p, 'Sequences');

  // 3. Levels above +3.5 dB survive save and reopen.
  const levels = await p.evaluate(() => {
    const { store, persist } = fx;
    store.setChannelProp(0, 'volume', 3.9); store.setInstrumentProp(0, 'volume', 2.5); store.setProjectProp('masterVolume', 3.2);
    persist.importProject(persist.exportProject());
    return { channel: store.channel(0).volume, instrument: store.instrument(0).volume, master: store.project.masterVolume };
  });
  ok(levels.channel === 3.9, 'Track level above +3.5 dB is kept on reopen');
  ok(levels.instrument === 2.5, 'Instrument level above +3.5 dB is kept on reopen');
  ok(levels.master === 3.2, 'Master level above +3.5 dB is kept on reopen');
  const capped = await p.evaluate(() => {
    const { store, persist } = fx;
    store.setChannelProp(0, 'volume', 9); persist.importProject(persist.exportProject());
    return store.channel(0).volume;
  });
  ok(capped === 4, 'Reopen still limits track level to +12 dB');

  // 4. Switching instrument leaves timeline-clip editing.
  await p.evaluate(() => {
    const { store, roll } = fx, project = store.project;
    project.timeline.enabled = true;
    project.timeline.clips.push({ id: 'review-clip', type: 'midi', trackId: store.instrument(0).id, start: 0, duration: 4, notes: [] });
    store.emit('project', { prop: 'timeline' });
    store.setNotes(1, []);
    roll.openClipRoll('review-clip');
  });
  ok(await p.textContent('#roll-title').then((text) => /MIDI clip/.test(text)), 'Roll opens the timeline clip');
  await p.evaluate(() => fx.midi.setMidiTarget(1));
  await settle(p);
  ok(await p.textContent('#roll-title').then((text) => /MIDI Roll/.test(text) && !/clip/.test(text)), 'Switching instrument leaves clip editing');
  const box = await p.locator('.roll-scroll').boundingBox();
  // Near the left of the grid, so the click lands inside both a clip-sized and a full roll.
  await p.mouse.click(box.x + Math.min(160, box.width * 0.25), box.y + box.height * 0.5);
  await settle(p);
  const placed = await p.evaluate(() => ({
    instrument: (fx.store.seq.notes[1] || []).length,
    clip: fx.store.project.timeline.clips.find((clip) => clip.id === 'review-clip').notes.length,
  }));
  ok(placed.instrument === 1, 'A new note goes to the instrument now shown');
  ok(placed.clip === 0, 'The previous instrument\'s clip is not changed');

  // 5. Stoploss holds its ceiling and leaves quiet material at unity.
  const limiter = await p.evaluate(async (ed) => {
    const { PLUGIN_TYPES, pluginDefaults } = await import(`/${ed}/daw/js/plugins.js`);
    const render = async (amplitude, params) => {
      const sr = 48000, ctx = new OfflineAudioContext(1, sr, sr), type = PLUGIN_TYPES.limiter, n = type.create(ctx, {});
      type.apply(ctx, n, { ...pluginDefaults('limiter'), ...params });
      const osc = ctx.createOscillator(), level = ctx.createGain();
      osc.frequency.value = 220; level.gain.value = amplitude;
      osc.connect(level).connect(n.input); n.output.connect(ctx.destination); osc.start();
      const data = (await ctx.startRendering()).getChannelData(0).subarray(sr / 2);
      let peak = 0; for (const x of data) peak = Math.max(peak, Math.abs(x));
      return 20 * Math.log10(peak);
    };
    return {
      loudOff: await render(1, { ceiling: -12, safety: 'off' }),
      loudOn: await render(1, { ceiling: -12, safety: 'on' }),
      quietOff: await render(Math.pow(10, -30 / 20), { ceiling: -12, safety: 'off' }),
    };
  }, ED);
  ok(limiter.loudOff <= -10.5, `Stoploss (safety off) keeps a 0 dB input near its -12 dB ceiling (${limiter.loudOff.toFixed(2)} dB)`);
  ok(limiter.loudOn <= -12 + 0.01, `Stoploss (safety on) never passes its ceiling (${limiter.loudOn.toFixed(2)} dB)`);
  ok(Math.abs(limiter.quietOff + 30) <= 0.5, `Stoploss leaves material below the ceiling at unity (${limiter.quietOff.toFixed(2)} dB for a -30 dB input)`);

  // 6. Status notice follows the status line only while that line is off-screen.
  const notice = await p.evaluate(async (ed) => {
    const { setStatus } = await import(`/${ed}/daw/js/ui.js`);
    const bar = document.querySelector('#status-bar');
    const frames = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 50))));
    bar.style.marginTop = '4000px'; window.scrollTo(0, 0); await frames();
    setStatus('Review notice check'); await frames();
    const n = document.querySelector('#status-notice');
    const shown = { hidden: n.hidden, text: n.textContent, top: n.getBoundingClientRect().top };
    setStatus('Review error check', true); await frames();
    const error = n.classList.contains('error');
    n.click(); await new Promise((r) => setTimeout(r, 300));
    const dismissed = n.hidden;
    bar.scrollIntoView({ block: 'end' }); await frames();
    setStatus('Line in view'); await frames();
    const quiet = n.hidden;
    bar.style.marginTop = ''; window.scrollTo(0, 0);
    return { shown, error, dismissed, quiet, live: document.querySelector('#status-text').getAttribute('aria-live') };
  }, ED);
  ok(!notice.shown.hidden && notice.shown.text === 'Review notice check' && notice.shown.top >= 0 && notice.shown.top < 300, `A status message shows in view while the status line is off-screen (${JSON.stringify(notice.shown)})`);
  ok(notice.error, 'Error messages show as errors in the notice');
  ok(notice.dismissed, 'Tapping the notice dismisses it');
  ok(notice.quiet, 'No notice while the status line itself is in view');
  ok(notice.live === 'polite', 'The status line is a polite live region');

  // 7. Phone screen budget in the Mobile view.
  const phone = await page(b, url, { width: 390, height: 844, hasTouch: true, logs });
  phone.setDefaultTimeout(15000);
  await phone.goto(`${url}/${ED}/daw.html`); await phone.waitForSelector('.mobile-pads button');
  const rect = (sel, i = 0) => phone.evaluate(([s, n]) => {
    const r = document.querySelectorAll(s)[n].getBoundingClientRect();
    return { top: r.top, bottom: r.bottom };
  }, [sel, i]);
  const bank = await rect('.mobile-track-bank');
  const bars = await rect('.mobile-bars');
  const firstRow = await rect('.mobile-pads button', 3);
  ok(bars.top >= 0 && firstRow.bottom <= bank.top + 1, `Bar buttons and the first row of steps show above the track bank on first load (row ends ${Math.round(firstRow.bottom)}, bank starts ${Math.round(bank.top)})`);
  ok((await phone.locator('.mobile-track-pad').count()) === 8, 'Phones show 8 track pads per bank page');
  await phone.locator('.mobile-pads button').last().scrollIntoViewIfNeeded();
  const lastStep = await rect('.mobile-pads button', 15), bankAfter = await rect('.mobile-track-bank');
  ok(lastStep.bottom <= bankAfter.top + 1, 'Step 16 scrolls clear of the track bank');
  const instrumentId = await phone.evaluate(async (ed) => {
    const { store } = await import(`/${ed}/daw/js/state.js`);
    return store.project.instruments[0]?.id;
  }, ED);
  if (instrumentId) {
    await phone.getByLabel('Track', { exact: true }).selectOption(instrumentId);
    await phone.evaluate(() => (document.querySelector('.mobile-edit-area').scrollTop = 0));
    const order = await phone.evaluate(() => {
      const picker = document.querySelector('.mobile-devices .synth-picker'), record = document.querySelector('.mobile-devices .mobile-record-tools');
      return picker && record ? !!(picker.compareDocumentPosition(record) & Node.DOCUMENT_POSITION_FOLLOWING) : null;
    });
    const picker = await rect('.mobile-devices .synth-picker'), bankNow = await rect('.mobile-track-bank');
    ok(order === true && picker.bottom <= bankNow.top + 1, `An instrument shows its synth picker first, above the track bank (${JSON.stringify({ order, picker, bankNow })})`);
  }
  await phone.setViewportSize({ width: 375, height: 667 });
  await phone.evaluate(() => new Promise((r) => setTimeout(r, 300)));
  const shortLayout = await phone.evaluate(() => {
    const steps = document.querySelector('.mobile-pads').getBoundingClientRect(), bank = document.querySelector('.mobile-track-bank').getBoundingClientRect();
    const area = document.querySelector('.mobile-edit-area');
    return { stepsBottom: steps.bottom, bankTop: bank.top, scrolls: getComputedStyle(area).overflowY };
  });
  ok(shortLayout.bankTop >= shortLayout.stepsBottom - 1 && shortLayout.scrolls === 'visible', `Short phones scroll the whole page with the bank after the steps (${JSON.stringify(shortLayout)})`);
  await phone.close();

  const errors = logs.filter((line) => /pageerror|error:/.test(line) && !/Web MIDI|MIDI access|requestMIDIAccess|Permission/i.test(line));
  ok(errors.length === 0, `No page errors (${errors.join(' | ')})`);
  console.log(`PASS ${checks} review-fix checks (${ED})`);
} finally {
  await b.close(); srv.close();
}
