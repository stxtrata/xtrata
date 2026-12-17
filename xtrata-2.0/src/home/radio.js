import { attachAudibleStart } from '../lib/radio/audible-start.js';
import { decodeFoley, playFoley } from '../lib/sounds/foley-samples.js';
import { attachAudibleListen } from '../lib/radio/audible-listen';
import { createLikeTracker } from '../lib/radio/like-tracker';
import {EXPLICIT_SONGS,radioArtist,radioTitle} from '../lib/radio/artist-credits.mjs';
import { audioMime, hiddenTrackRange, linkedAudioId, linkedImageId, webmAudioOnly, HIDDEN_TRAILER_BYTES, MEDIA_HEAD_BYTES } from '../lib/radio/song-sources.mjs';
// Xtrata Radio — a little embedded radio station for the homepage soundtrack.
// Toggling on plays a recorded switch click (src/lib/sounds/foley-samples.js) and then plays a
// random rotation of inscribed songs. Tracks are ordinary inscriptions: raw
// audio ones play directly from /inscription/<id>; HTML player inscriptions
// (the Opus players) are fetched and their embedded data:audio source is
// extracted and played, so the station works across formats. Also songs that
// live elsewhere (src/lib/radio/song-sources.mjs): a hidden track appended to a
// video, an all-audio WebM minted as video/webm, and a player that links its
// audio from another inscription.

import radioCss from './radio.css?inline';
import { createRadioOnchainState } from '../lib/radio/onchain-state';
import { createWalletSessionStore } from '../lib/wallet/session';
import { radioTickerSections } from '../lib/radio/ticker';
import { inscriptionMetadata } from '../lib/radio/inscription-metadata';
import { attachPlayCounter } from '../lib/radio/play-counter';
import { attachRadioSupport } from '../lib/radio/support/radio-panel';

const STORAGE_KEY = 'xtrata.radio.v1';

// --- debug logging -----------------------------------------------------
// Enable everything:  localStorage.setItem('xtrata.radio.debug','1')  or ?radiodebug=1
// Watched ids always log, even with debug off (e.g. the troublesome #1065).
const DEBUG_IDS = new Set(['1065', '8']);
const debugEnabled = () => {
  try {
    return window.localStorage.getItem('xtrata.radio.debug') === '1' ||
      new URLSearchParams(window.location.search).get('radiodebug') === '1';
  } catch { return false; }
};
const radioLog = (event, detail, tokenId) => {
  if (!debugEnabled() && !(tokenId && DEBUG_IDS.has(String(tokenId)))) return;
  // eslint-disable-next-line no-console
  console.log(`[radio ${new Date().toISOString().slice(11, 23)}] ${event}`, detail ?? '');
};
const LIKES_KEY = 'xtrata.radio.likes';
const loadLikes = () => {
  try { return JSON.parse(window.localStorage.getItem(LIKES_KEY) || '[]') || []; }
  catch { return []; }
};
const loadState = () => {
  try { return JSON.parse(window.localStorage.getItem(STORAGE_KEY) || 'null') || {}; }
  catch { return {}; }
};
const saveState = (state) => {
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* noop */ }
};

export const initXtrataRadio = ({ tokenIds = [], mount = null, resumePlayback = true, initialPlaybackStop = null, initialSample = false, hiddenTrackSilenceMs = 60000 } = {}) => {
  if (!tokenIds.length || typeof document === 'undefined') {
    return null;
  }
  if (document.querySelector('.xtrata-radio')) {
    return null; // one radio per page, whichever bundle loads first
  }
  if (!document.getElementById('xtrata-radio-css')) {
    const style = document.createElement('style');
    style.id = 'xtrata-radio-css';
    style.textContent = radioCss;
    document.head.appendChild(style);
  }

  // --- UI -------------------------------------------------------------
  const root = document.createElement('div');
  root.className = 'xtrata-radio';
  root.innerHTML = [
    // Hidden power element: the engine binds on/off to .xtrata-radio__toggle.
    '<button class="xtrata-radio__toggle" type="button" aria-pressed="false" hidden></button>',
    '<div class="xtrata-radio__stage">',
    '  <div class="xtrata-radio__display" role="button" tabindex="0" title="Xtrata Radio">',
    '    <div class="xtrata-radio__dmain">',
    '      <div class="xtrata-radio__meta">',
    '        <a class="xtrata-radio__brand xtrata-radio__chain-like" href="/radio/endorse" target="_blank" rel="noopener">ON-CHAIN ♥</a>',
    '        <a class="xtrata-radio__brand xtrata-radio__stats" href="/radio/catalogue" target="_blank" rel="noopener">SONG STATS ↗</a>',
    '      </div>',
    '      <div class="xtrata-radio__screen"><span class="xtrata-radio__screen-text"></span></div>',
    '    </div>',
    '    <span class="xtrata-radio__vu"><i></i><i></i><i></i><i></i><i></i><i></i></span>',
    '    <a class="xtrata-radio__art" target="_blank" rel="noopener" title="View the inscribed original">',
    '      <img alt="" loading="lazy" />',
    '    </a>',
    '    <div class="xtrata-radio__pctl" aria-label="Radio controls">',
    '      <button type="button" data-p="power" title="Power">\u23fb</button>',
    '      <button type="button" data-p="prev" title="Previous song">\u23ee</button>',
    '      <button type="button" data-p="pp" title="Play / pause">\u25b6</button>',
    '      <button type="button" data-p="next" title="Next song">\u23ed</button>',
    '    </div>',
    '  </div>',
    '  <button class="xtrata-radio__btn xtrata-radio__btn--playlist" type="button" title="Your station (liked band)"><span class="xtrata-radio__ring"></span></button>',
    '  <button class="xtrata-radio__btn xtrata-radio__btn--shuffle" type="button" title="Discovery preset"><span class="xtrata-radio__lit"></span><span class="xtrata-radio__ring"></span></button>',
    '  <button class="xtrata-radio__btn xtrata-radio__btn--heart" type="button" title="Like this song"><span class="xtrata-radio__lit"></span><span class="xtrata-radio__ring"></span></button>',
    '  <button class="xtrata-radio__btn xtrata-radio__btn--repeat" type="button" title="Loop this song"><span class="xtrata-radio__lit"></span><span class="xtrata-radio__ring"></span></button>',
    '  <button class="xtrata-radio__btn xtrata-radio__btn--prev xtrata-radio__tbtn" type="button" data-dir="prev" title="Previous song"><span class="xtrata-radio__ring"></span></button>',
    '  <button class="xtrata-radio__btn xtrata-radio__btn--play" type="button" title="Play / pause"><span class="xtrata-radio__lit xtrata-radio__lit--play"></span><span class="xtrata-radio__lit xtrata-radio__lit--pause"></span><span class="xtrata-radio__ring"></span></button>',
    '  <button class="xtrata-radio__btn xtrata-radio__btn--next xtrata-radio__tbtn" type="button" data-dir="next" title="Next song"><span class="xtrata-radio__ring"></span></button>',
    '  <span class="xtrata-radio__pot xtrata-radio__pot--band" role="button" tabindex="0" title="Band: FM / Liked / Chain"><span class="xtrata-radio__potcore"></span></span>',
    '  <span class="xtrata-radio__pot xtrata-radio__pot--preset" role="button" tabindex="0" title="Preset: All / Music"><span class="xtrata-radio__potcore"></span></span>',
    '  <span class="xtrata-radio__pot xtrata-radio__pot--tone" aria-hidden="true"><span class="xtrata-radio__potcore"></span></span>',
    '  <span class="xtrata-radio__pot xtrata-radio__pot--balance" aria-hidden="true"><span class="xtrata-radio__potcore"></span></span>',
    '  <span class="xtrata-radio__pot xtrata-radio__pot--volume"><span class="xtrata-radio__knob" role="slider" aria-label="Volume" aria-valuemin="-1" aria-valuemax="10" title="Volume - scroll or drag; below 0 clicks off"></span></span>',
    '  <button class="xtrata-radio__mini" type="button" title="Minimise radio"></button>',
    '</div>',
    '<button class="xtrata-radio__fs-close" type="button" title="Exit fullscreen (Esc)">✕</button>',
    '<div class="xtrata-radio__rel" aria-label="Related inscriptions">',
    '  <span class="xtrata-radio__rel-label">RELATED</span>',
    '  <div class="xtrata-radio__rel-row"></div>',
    '</div>',
    '<div class="xtrata-radio__fs-hint">Click the <b>XTRATA&nbsp;FM</b> logo or press <b>Esc</b> to exit fullscreen — the music keeps playing</div>'
  ].join('');
  // Optional header dock: pass `mount` and the radio lives there as a compact
  // pill; clicking it opens the fullscreen receiver. No mount → the classic
  // floating widget (bottom-left) used by the standalone pages.
  const dockHost = mount && typeof mount.appendChild === 'function' ? mount : null;
  if (dockHost) root.classList.add('is-docked');
  (dockHost || document.body).appendChild(root);

  const toggleButton = root.querySelector('.xtrata-radio__toggle');
  const screenText = root.querySelector('.xtrata-radio__screen-text');
  const knob = root.querySelector('.xtrata-radio__knob');
  const transportButtons = Array.from(root.querySelectorAll('.xtrata-radio__tbtn'));

  // --- audio plumbing ---------------------------------------------------
  const player = new Audio();
  const playCounter = attachPlayCounter(player, document.documentElement.dataset.radioEmbed === 'true' ? 'embed' : 'radio');
  player.preload = 'auto';
  player.volume = 0.8; // knob default 8/10

  let audioContext = null;
  const getContext = () => {
    if (!audioContext) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioContext = Ctx ? new Ctx() : null;
    }
    if (audioContext && audioContext.state === 'suspended') {
      audioContext.resume().catch(() => {});
    }
    return audioContext;
  };

  // --- live visuals: beat-pulsing speaker + VU meter -----------------------
  // The <audio> element is routed through an AnalyserNode the first time a
  // song plays. A rAF loop drives: grille pulse from the bass bins, and six
  // log-spaced VU LEDs with peak-hold decay.
  let analyser = null;
  let mediaWired = false;
  let vuFrame = 0;
  let vuLevels = [0, 0, 0, 0, 0, 0];
  let silentSince = 0;
  let silentClockStart = 0;
  // Has the analyser EVER reported signal? Until it has, a reading of zero is
  // not evidence about the track — it is equally consistent with the analyser
  // not working at all, which is the normal state of affairs on iOS. See the
  // silence detector below.
  let analyserProven = false;
  let analyserMuteLogged = false;
  const grille = root.querySelector('.xtrata-radio__grille');
  const vuBars = Array.from(root.querySelectorAll('.xtrata-radio__vu i'));

  const wireAnalyser = () => {
    if (mediaWired) return;
    const context = getContext();
    if (!context) return;
    try {
      const source = context.createMediaElementSource(player);
      analyser = context.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.75;
      source.connect(analyser);
      analyser.connect(context.destination);
      mediaWired = true;
    } catch {
      analyser = null; // element may already be wired elsewhere — degrade gracefully
    }
  };

  const VU_BANDS = [[1, 3], [3, 6], [6, 12], [12, 24], [24, 48], [48, 96]];
  let vuBins = null;   // scratch buffer for getByteFrequencyData, reused every frame
  const vuLoop = () => {
    vuFrame = 0;
    if (!analyser || player.paused || player.ended) {
      // power down: let the LEDs and speaker settle
      vuLevels = vuLevels.map((v) => v * 0.8);
      vuBars.forEach((bar, i) => bar.style.setProperty('--vu', vuLevels[i].toFixed(3)));
      if (grille) grille.style.setProperty('--pulse', '0');
      root.style.setProperty('--pulse', '0');
      if (vuLevels.some((v) => v > 0.02)) vuFrame = window.requestAnimationFrame(vuLoop);
      return;
    }
    // Reused, not reallocated: this runs on every animation frame while music plays,
    // so a fresh typed array here was ~60 allocations a second for no reason.
    if (!vuBins || vuBins.length !== analyser.frequencyBinCount) vuBins = new Uint8Array(analyser.frequencyBinCount);
    const bins = vuBins;
    analyser.getByteFrequencyData(bins);
    // Silence detector: a "playing" track with no signal for 8s has no usable
    // audio (e.g. a video-only mp4). Mark it a dud and retune.
    // CRUCIAL mobile guard: a buffering stall also reads as zeros (element not
    // paused, analyser silent) and a suspended AudioContext reads zeros while
    // audio may still be audible. Both froze songs ~15-20s in and skipped them.
    // Real silent audio ADVANCES the media clock while producing no signal, so
    // require the clock to have consumed most of the window before skipping.
    const totalEnergy = bins.reduce((sum, v) => sum + v, 0);
    const contextRunning = !audioContext || audioContext.state === 'running';
    if (totalEnergy > 40) {
      silentSince = 0;
      analyserProven = true;
    } else if (!contextRunning || player.readyState < 3 || player.seeking) {
      silentSince = 0; // suspended context or buffering — not evidence of silence
    } else if (!analyserProven) {
      // THE MOBILE CASE. Every guard above is about the ELEMENT (buffering,
      // seeking, suspended context) and assumes that when the element is
      // healthy the analyser is telling the truth. On iOS that assumption is
      // wrong: createMediaElementSource often yields an analyser that reads a
      // flat zero for the whole session while the audio plays out loud and the
      // media clock advances perfectly normally. Every check below then passes,
      // and the detector skips a song that is audibly playing — one after
      // another, roughly every 8s, which is the whole station unlistenable on a
      // phone.
      //
      // A reading of zero only means "no audio" if we know the analyser can
      // report anything else. Until it has done so once, it is not a witness.
      silentSince = 0;
      // Once per session, not per frame — this runs on every animation frame.
      if (!analyserMuteLogged && player.currentTime > 3) {
        analyserMuteLogged = true;
        radioLog(
          'analyser reads flat zero while the clock advances',
          'silence detection disabled for this session (expected on iOS); the VU meter will not move either'
        );
      }
    } else if (player.currentTime > 0.5) {
      if (!silentSince) {
        silentSince = performance.now();
        silentClockStart = player.currentTime;
      } else if (performance.now() - silentSince > 8000 && on) {
        const consumed = player.currentTime - silentClockStart;
        if (consumed < 6) {
          // clock barely moved: the network stalled mid-song — give it another
          // window instead of skipping a perfectly good track
          silentSince = 0;
        } else {
          radioLog(`silent track detected #${currentTokenId}`, 'decoder consumed 8s with no signal — skipping (session-only dud)', currentTokenId);
          // session-only: a false positive must never permanently blacklist a song
          if (currentTokenId) trackCache.set(String(currentTokenId), null);
          silentSince = 0;
          pauseOwn();
          void tuneToNextTrack();
        }
      }
    }
    // bass drive for the speaker pulse
    let bass = 0;
    for (let i = 1; i < 7; i += 1) bass += bins[i];
    bass = Math.min(1, bass / (6 * 255));
    const drive = (bass * bass).toFixed(3);
    if (grille) grille.style.setProperty('--pulse', drive);
    root.style.setProperty('--pulse', drive);
    // six log-spaced bands with peak hold
    VU_BANDS.forEach(([lo, hi], index) => {
      let sum = 0;
      for (let i = lo; i < hi; i += 1) sum += bins[i];
      const level = Math.min(1, (sum / (hi - lo) / 255) * 1.35);
      vuLevels[index] = Math.max(level, vuLevels[index] * 0.88);
      vuBars[index].style.setProperty('--vu', vuLevels[index].toFixed(3));
    });
    vuFrame = window.requestAnimationFrame(vuLoop);
  };
  const startVu = () => { wireAnalyser(); if (!vuFrame) vuFrame = window.requestAnimationFrame(vuLoop); };

  // --- retro sound engine (all synthesized, no assets) ------------------
  // Layers: a mechanical switch clack, a warm noise bed swept through a
  // band-pass (the "between stations" wash), a heterodyne whistle that glides
  // as the dial moves, and a squelch tail when the station locks in.
  const MASTER_LEVEL = 0.55;

  const makeNoise = (context, seconds) => {
    const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * seconds), context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let index = 0; index < data.length; index += 1) {
      data[index] = Math.random() * 2 - 1;
    }
    const source = context.createBufferSource();
    source.buffer = buffer;
    return source;
  };

  const playClick = (context, master, at, strength = 1) => {
    // Bakelite switch: a tight noise tick plus a low, woody thump.
    const tick = makeNoise(context, 0.03);
    const tickFilter = context.createBiquadFilter();
    tickFilter.type = 'highpass';
    tickFilter.frequency.value = 1800;
    const tickGain = context.createGain();
    tickGain.gain.setValueAtTime(0.5 * strength, at);
    tickGain.gain.exponentialRampToValueAtTime(0.001, at + 0.03);
    tick.connect(tickFilter).connect(tickGain).connect(master);
    tick.start(at);

    const thump = context.createOscillator();
    thump.type = 'sine';
    thump.frequency.setValueAtTime(140, at);
    thump.frequency.exponentialRampToValueAtTime(55, at + 0.09);
    const thumpGain = context.createGain();
    thumpGain.gain.setValueAtTime(0.6 * strength, at);
    thumpGain.gain.exponentialRampToValueAtTime(0.001, at + 0.11);
    thump.connect(thumpGain).connect(master);
    thump.start(at);
    thump.stop(at + 0.12);
  };

  const playStaticSweep = (context, master, at, seconds, fromHz, toHz, level) => {
    const noise = makeNoise(context, seconds);
    const band = context.createBiquadFilter();
    band.type = 'bandpass';
    band.Q.value = 6;
    band.frequency.setValueAtTime(fromHz, at);
    band.frequency.exponentialRampToValueAtTime(toHz, at + seconds * 0.85);
    // gentle amplitude flutter so the static breathes like a real dial
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(level, at + 0.05);
    const steps = Math.max(3, Math.floor(seconds * 10));
    for (let index = 1; index < steps; index += 1) {
      const when = at + (seconds * index) / steps;
      gain.gain.linearRampToValueAtTime(level * (0.55 + Math.random() * 0.45), when);
    }
    gain.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
    noise.connect(band).connect(gain).connect(master);
    noise.start(at);
    noise.stop(at + seconds);
  };

  const playHeterodyne = (context, master, at, seconds, direction) => {
    // The classic passing-station whistle: two close oscillators beating,
    // pitch gliding with the dial.
    const osc = context.createOscillator();
    const osc2 = context.createOscillator();
    osc.type = 'sine';
    osc2.type = 'sine';
    const startHz = direction > 0 ? 1400 : 600;
    const endHz = direction > 0 ? 500 : 1600;
    osc.frequency.setValueAtTime(startHz, at);
    osc.frequency.exponentialRampToValueAtTime(endHz, at + seconds);
    osc2.frequency.setValueAtTime(startHz * 1.012, at);
    osc2.frequency.exponentialRampToValueAtTime(endHz * 1.012, at + seconds);
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(0.10, at + seconds * 0.3);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(master);
    osc.start(at); osc2.start(at);
    osc.stop(at + seconds); osc2.stop(at + seconds);
  };

  const playSquelchTail = (context, master, at) => {
    // Station lock: a short "fsst" that snaps shut.
    const noise = makeNoise(context, 0.16);
    const band = context.createBiquadFilter();
    band.type = 'bandpass';
    band.Q.value = 2.5;
    band.frequency.setValueAtTime(2600, at);
    band.frequency.exponentialRampToValueAtTime(900, at + 0.14);
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.35, at);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.16);
    noise.connect(band).connect(gain).connect(master);
    noise.start(at);
    noise.stop(at + 0.17);
  };

  // On and off are a recorded switch (Kenney UI Audio switch28, CC0; src/lib/sounds/foley-samples.js), chosen by Jim
  // on 1 Dec 2026 in place of the static sweep and whistle. 'between' keeps the synthesised retune (not used at present).
  let switchSample = null;
  const playSwitch = (context) => {
    const level = 0.5;
    if (switchSample) { playFoley(context, switchSample, level); return; }
    decodeFoley(context, 'radioSwitch').then((buffer) => { switchSample = buffer; playFoley(context, buffer, level); })
      .catch(() => { const master = context.createGain(); master.gain.value = MASTER_LEVEL; master.connect(context.destination); playClick(context, master, context.currentTime, 1); });
  };

  // kind: 'on' / 'off' (the switch), 'between' (quick squelch retune).
  const playTuning = (direction = 1, kind = 'on') => {
    const context = getContext();
    if (!context) return 0;
    if (kind === 'on' || kind === 'off') { playSwitch(context); return kind === 'on' ? 0.2 : 0.15; }
    const master = context.createGain();
    master.gain.value = MASTER_LEVEL;
    master.connect(context.destination);
    const now = context.currentTime;

    if (kind === 'between') {
      playStaticSweep(context, master, now, 0.4, 700, 2600, 0.3);
      playHeterodyne(context, master, now + 0.05, 0.28, 1);
      playSquelchTail(context, master, now + 0.32);
      return 0.5;
    }
    return 0;
  };

  // --- track resolution ---------------------------------------------------
  // Hardcoded ignore list: inscriptions that resolve as media but must never
  // air (e.g. #1065 — a video-only mp4 with no decodable audio track).
  // #319 used to be here; it is a player whose audio is linked from #8, which the radio now follows.
  const IGNORE_IDS = new Set(['1065', '5', '1090']);
  // ids that failed transiently (502s, network errors) rest for 45s before the
  // pickers may try them again — prevents tight resolve/warm-ping loops.
  const transientFailAt = new Map();
  const isCoolingDown = (id) => (Date.now() - (transientFailAt.get(String(id)) || 0)) < 45000;
  const trackCache = new Map(); // tokenId -> { src, title } | null
  // Duds persist across visits so each page load doesn't burn tune attempts
  // re-discovering the same dead ids (a big source of NO SIGNAL runs).
  // v2: v1 could be mass-poisoned by misrouted content responses (the app
  // shell answering /runtime/content marks EVERY probed id a dud) — discard it.
  // v3: hidden tracks, all-audio "video" files and linked-audio players became
  // songs, so v2's verdicts on them are wrong — start again.
  const DUDS_KEY = 'xtrata.radio.duds.v3';
  try { window.localStorage.removeItem('xtrata.radio.duds.v1'); window.localStorage.removeItem('xtrata.radio.duds.v2'); } catch { /* noop */ }
  try {
    JSON.parse(window.localStorage.getItem(DUDS_KEY) || '[]').forEach((id) => trackCache.set(String(id), null));
  } catch { /* fresh cache */ }
  // Share what this browser learned with every other listener (D1-backed).
  const reportedVerdicts = new Set();
  const reportVerdict = (tokenId, verdict, reason) => {
    const key = String(tokenId) + ':' + verdict;
    if (reportedVerdicts.has(key)) return;
    reportedVerdicts.add(key);
    try {
      void fetch('/index/verdict', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ contract: PLAYABLE_CONTRACT, tokenId: Number(tokenId), verdict, reason: reason || '' })
      }).catch(() => undefined);
    } catch { /* advisory only */ }
  };
  const persistDud = (tokenId) => {
    try {
      const duds = JSON.parse(window.localStorage.getItem(DUDS_KEY) || '[]');
      if (!duds.includes(String(tokenId))) {
        duds.push(String(tokenId));
        window.localStorage.setItem(DUDS_KEY, JSON.stringify(duds.slice(-2000)));
      }
    } catch { /* noop */ }
  };
  // An album's cover: any inscription the creator names. An image inscription is used as it is; a page that embeds an
  // image (the same way songs carry theirs) gives that image. Not found or not an image: no cover, never an error.
  const coverCache = new Map();
  const resolveCover = async (id) => {
    const wanted = String(id);
    if (coverCache.has(wanted)) return coverCache.get(wanted);
    const cores = ['SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v3-2-3', 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v2-1-0', 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v1-1-1'];
    let url = '';
    try {
      for (const core of cores) {
        const src = `/runtime/content?contractId=${encodeURIComponent(core)}&tokenId=${wanted}&network=mainnet`;
        const res = await fetch(src);
        const mime = (res.headers.get('content-type') || '').toLowerCase();
        if (!res.ok || mime.includes('application/json')) { try { await res.body?.cancel(); } catch { /* noop */ } continue; }
        if (mime.startsWith('image/')) { try { await res.body?.cancel(); } catch { /* noop */ } url = src; }
        else if (mime.includes('text/html')) {
          const found = (await res.text()).match(/<img[^>]+src="(data:image\/[^"]+)"/i);
          if (found) url = found[1].replace(/&amp;/g, '&');
        } else { try { await res.body?.cancel(); } catch { /* noop */ } }
        break;
      }
    } catch { return ''; } // a hiccup: try again next time, do not remember "no cover"
    coverCache.set(wanted, url);
    return url;
  };
  let albumCoverUrl = '';

  // A byte range of an inscription and the file's full size ('&r=1': its own cache entry, apart from the media
  // element's). A server that ignores Range sends the whole file: slice it here.
  const rangeBytes = async (url, range) => {
    const res = await fetch(url + '&r=1', { headers: { Range: range } });
    if (!res.ok) throw new Error('range ' + res.status);
    const bytes = new Uint8Array(await res.arrayBuffer());
    if (res.status !== 206) {
      const suffix = /^bytes=-(\d+)$/.exec(range), span = /^bytes=(\d+)-(\d*)$/.exec(range);
      const part = suffix ? bytes.subarray(Math.max(0, bytes.length - Number(suffix[1])))
        : span ? bytes.subarray(Number(span[1]), span[2] ? Number(span[2]) + 1 : bytes.length) : bytes;
      return { bytes: part, total: bytes.length };
    }
    return { bytes, total: Number((res.headers.get('content-range') || '').split('/')[1]) };
  };
  // A video inscription that is really a song: a hidden track appended to it (cut out and played on its own), or a
  // WebM whose tracks are all audio. Both play from a Blob typed as audio, so every browser treats them as songs.
  // Returns {src, hidden} | null (not a song) | undefined (could not tell right now).
  const videoSong = async (url) => {
    try {
      const tail = await rangeBytes(url, `bytes=-${HIDDEN_TRAILER_BYTES}`);
      const hidden = hiddenTrackRange(tail.bytes, tail.total);
      let part = null;
      if (hidden) part = (await rangeBytes(url, `bytes=${hidden.start}-${hidden.end - 1}`)).bytes;
      else if (webmAudioOnly((await rangeBytes(url, `bytes=0-${MEDIA_HEAD_BYTES - 1}`)).bytes)) part = (await rangeBytes(url, 'bytes=0-')).bytes;
      const type = part ? audioMime(part) : '';
      return type ? { src: URL.createObjectURL(new Blob([part], { type })), hidden: !!hidden } : null;
    } catch { return undefined; }
  };

  const resolveTrack = async (tokenId, depth = 0) => {
    if (IGNORE_IDS.has(String(tokenId))) {
      radioLog(`ignored #${tokenId}`, 'on the hardcoded ignore list', tokenId);
      trackCache.set(String(tokenId), null);   // cache as dud so pickers stop selecting it
      return null;
    }
    if (trackCache.has(tokenId)) {
      return trackCache.get(tokenId);
    }
    // Content-source ladder: migrated tokens keep their id on v3 but their
    // chunks stay on the core they were minted on (early ids like #8 live on
    // v1-1-1), so probe newest -> oldest and use the first real response.
    const CORES = [
      'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v3-2-3',
      'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v2-1-0',
      'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v1-1-1'
    ];
    let resolved = null;
    let definitive = true; // network hiccups must stay retryable, not become duds
    let shareable = true;  // only REAL content verdicts may persist/be reported
    let dudReason = 'no-audio';
    try {
      let response = null;
      let mime = '';
      let src = `/inscription/${tokenId}`;
      for (const core of CORES) {
        const url = `/runtime/content?contractId=${encodeURIComponent(core)}&tokenId=${tokenId}&network=mainnet`;
        const attempt = await fetch(url);
        const attemptMime = (attempt.headers.get('content-type') || '').toLowerCase();
        radioLog(`resolve #${tokenId}`, { core: core.split('.').pop(), status: attempt.status, mime: attemptMime, length: attempt.headers.get('content-length') }, tokenId);
        if (attempt.ok && !attemptMime.includes('application/json')) {
          response = attempt;
          mime = attemptMime;
          // '&m=1' gives the media element its own cache entry — Chrome otherwise
          // replays this probe's cached response (or vice versa a stored 206) and
          // can wedge large-video loads with mismatched range state.
          src = url + '&m=1';
          break;
        }
        // 404/410 mean the content genuinely isn't on this core — that is a
        // definitive answer. Only server errors / rate limits are transient;
        // treating 404s as transient made dead ids immortal and caused
        // recurring NO SIGNAL runs.
        if (!attempt.ok && attempt.status !== 404 && attempt.status !== 410) definitive = false;
        try { await attempt.body?.cancel(); } catch { /* noop */ }
      }
      if (!response) {
        radioLog(`verdict #${tokenId}`, definitive ? 'DUD (no playable content on any core)' : 'TRANSIENT (will retry; warm requested)', tokenId);
        if (definitive) { trackCache.set(tokenId, null); persistDud(tokenId); reportVerdict(tokenId, 'dud', 'no-content'); }
        else trackCache.delete(tokenId);
        return null;
      }
      if (response.ok && mime.startsWith('audio/')) {
        // SONGS ONLY: plain audio inscriptions (mp3, opus, weba — including the
        // films that were re-encoded webm -> weba). Raw video/* is rejected
        // below: "film audio" mp4s were the main source of silent duds.
        await response.body?.cancel?.();
        resolved = { src, title: `#${tokenId}`, tokenId };
      } else if (response.ok && mime.includes('text/html')) {
        const html = await response.text();
        // Opus players embed their audio as a data: URI on a <source> element.
        // Opus players embed data:audio; some players/films embed data:video —
        // both are playable through the audio element.
        // players must embed data:audio — data:video is no longer accepted
        const match = html.match(/<source[^>]+src="(data:audio\/[^"]+)"/i);
        // A player that links its audio from another inscription (<source src="/inscription/8">): play that one.
        // One level only. An old "dud" verdict on the linked file is looked at again once, since the rules widened.
        const linkedId = !match && depth === 0 ? linkedAudioId(html) : null;
        let linkedSrc = '';
        if (linkedId) {
          const key = String(linkedId);
          if (trackCache.get(key) === null) trackCache.delete(key);
          const inner = await resolveTrack(key, 1);
          if (inner) linkedSrc = inner.src;
          else if (!trackCache.has(key)) { definitive = false; shareable = false; } // could not tell right now
          else { shareable = false; dudReason = 'linked-no-audio'; } // a dud for this visit only, never reported
        }
        if (!match && !linkedId && /<script[^>]+src="\//i.test(html)) {
          // An inscribed player is self-contained; a same-origin <script src="/…">
          // means this is OUR APP SHELL misrouted onto the content route (vite
          // dev without functions, SPA fallback). That's no verdict on the
          // token — treating it as one poisoned entire dud stores.
          definitive = false;
          shareable = false;
          radioLog(`resolve #${tokenId}`, 'app shell answered the content route — transient, no verdict', tokenId);
        } else if (!match && !linkedId) {
          // real inscribed html with no embedded audio: inscriptions are
          // immutable, so this verdict is stable — persist and share it, or
          // every session (and every listener) re-grinds the same non-player
          // html at the head of the chain in order mode.
          dudReason = 'html-no-audio';
        }
        if (match || linkedSrc) {
          const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
          const metadata = inscriptionMetadata(html);
          const coverMatch = html.match(/<img[^>]+src="(data:image\/[^"]+)"/i);
          const coverId = coverMatch ? null : linkedImageId(html);
          resolved = {
            src: match ? match[1].replace(/&amp;/g, '&') : linkedSrc,
            title: metadata.title || (titleMatch ? titleMatch[1].trim() : '') || `#${tokenId}`,
            artist: metadata.artist,
            album: metadata.album,
            cover: coverMatch ? coverMatch[1] : coverId ? `/inscription/${coverId}` : '',
            tokenId
          };
        }
      } else if (response.ok && mime.startsWith('video/')) {
        await response.body?.cancel?.();
        const song = await videoSong(src.replace(/&m=1$/, ''));
        if (song) resolved = { src: song.src, title: `#${tokenId}`, tokenId, hiddenTrack: song.hidden };
        else if (song === undefined) { definitive = false; shareable = false; }
        else { dudReason = 'mime:' + mime.split(';')[0]; radioLog(`verdict #${tokenId}`, `not a song (${dudReason}) — dud`, tokenId); }
      } else {
        // A real response with a non-audio, non-html mime (image, …)
        // is a definitive "not a song". This is AUTHORITATIVE content from the
        // token's own core — it must override transient 502s from other cores,
        // otherwise the id never gets cached and the picker loops on it forever.
        await response.body?.cancel?.();
        definitive = true;
        shareable = true;
        dudReason = 'mime:' + mime.split(';')[0];
        radioLog(`verdict #${tokenId}`, `not a song (${dudReason}) — dud`, tokenId);
      }
    } catch {
      resolved = null;
      definitive = false;
    }
    if(resolved){resolved.artist=radioArtist(tokenId,resolved.artist||'');resolved.title=radioTitle(tokenId,resolved.title);}
    radioLog(`verdict #${tokenId}`, resolved ? { playable: true, src: resolved.src.slice(0, 80), title: resolved.title } : (definitive ? 'DUD' : 'TRANSIENT'), tokenId);
    if (resolved || definitive) {
      trackCache.set(tokenId, resolved);
      if (!resolved && shareable) { persistDud(tokenId); reportVerdict(tokenId, 'dud', dudReason); }
    } else {
      trackCache.delete(tokenId); // transient failure — eligible again next pass
      transientFailAt.set(String(tokenId), Date.now());
      pingWarm(tokenId); // server reconstructs it into R2 for the retry
    }
    return resolved;
  };

  // --- volume knob ---------------------------------------------------------
  // 0..10 steps, default 8. Anticlockwise past 0 hits -1: the power-off click.
  // Turning up from off powers the set back on. Scroll or drag vertically.
  let volumeStep = 8;
  const knobAngle = (step) => -132 + (step + 1) * 24; // -1 -> -132deg … 10 -> +132deg
  const renderKnob = () => {
    if (!knob) return;
    knob.style.transform = `rotate(${knobAngle(on ? volumeStep : -1)}deg)`;
    knob.setAttribute('aria-valuenow', String(on ? volumeStep : -1));
  };
  const applyVolume = () => { player.volume = Math.max(0, Math.min(1, volumeStep / 10)); };

  const flashScreen = (text) => {
    clearSectionTimers();
    screenText.classList.remove('is-scroll');
    screenText.style.removeProperty('--shift');
    screenText.textContent = text;
    sectionTimers.push(window.setTimeout(() => {
      if (currentTrackInfo) tickerStep();
    }, 1100));
  };

  const knobTick = () => {
    const context = getContext();
    if (!context) return;
    const master = context.createGain();
    master.gain.value = 0.3;
    master.connect(context.destination);
    playClick(context, master, context.currentTime, 0.35);
  };

  const nudgeVolume = (delta) => {
    if (!on) {
      if (delta > 0) { volumeStep = Math.max(1, volumeStep); switchOn(); }
      return;
    }
    const next = volumeStep + delta;
    if (next < 0) { switchOff(); return; }        // -1: clicks off like the power switch
    volumeStep = Math.min(10, next);
    applyVolume();
    knobTick();
    renderKnob();
    flashScreen(`VOL ${'▮'.repeat(volumeStep)}${'▯'.repeat(10 - volumeStep)} ${volumeStep}/10`);
  };

  if (knob) {
    knob.addEventListener('click', (event) => event.stopPropagation());
    knob.addEventListener('wheel', (event) => {
      event.preventDefault();
      event.stopPropagation();
      nudgeVolume(event.deltaY < 0 ? 1 : -1);
    }, { passive: false });
    let dragY = null;
    knob.addEventListener('pointerdown', (event) => {
      event.stopPropagation();
      dragY = event.clientY;
      knob.setPointerCapture(event.pointerId);
    });
    knob.addEventListener('pointermove', (event) => {
      if (dragY === null) return;
      const moved = dragY - event.clientY;
      if (Math.abs(moved) >= 12) { nudgeVolume(moved > 0 ? 1 : -1); dragY = event.clientY; }
    });
    knob.addEventListener('pointerup', () => { dragY = null; });
  }

  // --- likes, bands, presets, events ---------------------------------------
  let likes = []; // Confirmed on-chain likes for the currently connected wallet only.
  let chainState;
  let band = 'fm';                         // 'fm' | 'liked' | 'chain' | 'gift' (only while a gift player is loaded)
  // A gift player (pay-per-play page): an album that loops as its own band, and a hard stop when the
  // paid plays are used up (the radio then goes quiet instead of carrying on for free).
  let giftPlayer = null;                   // {id,title,subtitle,tracks:[tokenId strings],hidden:tokenId string|null,cover}
  let giftLock = false;                    // a curated album is the only band until the listener funds a wallet of their own
  let giftWait = false;                    // plays are on their way: the controls rest, greyed out, until they land
  let giftStop = initialPlaybackStop;      // null, or the text to show when playback is refused
  let preset = 'all';                      // within FM: 'music' | 'all'
  // Shuffle is OFF by default: the dial plays in order (likes/curated/chain
  // sequence per band). Neither shuffle nor loop persists across visits —
  // the heart (likes) is the only remembered button.
  let shuffleMode = false;
  // CHAIN's running order: 'old' walks every song oldest first; 'new' starts at the newest release and works back
  // (the "Newest first" station, and the radio page's Latest releases). Like shuffle, it is not remembered across visits.
  let chainOrder = 'old';
  // Samples (the pay-per-play page, while nothing can be paid): every song plays only its opening, then the next
  // one starts. The opening is 30 seconds, or half of a song shorter than a minute: exactly where a paid play would
  // begin, so a sample is never a play. No jumping within a song. `sampleFree` is a song already past that point
  // when samples were switched on (it was playing as a paid song): it is left to finish.
  const SAMPLE_SECONDS = 30;
  let sampleMode = Boolean(initialSample), sampleFree = null;
  const sampleLimit = () => { const d = player.duration; return Number.isFinite(d) && d > 0 && d < SAMPLE_SECONDS * 2 ? d / 2 : SAMPLE_SECONDS; };
  const sampling = () => sampleMode && !(nowPlaying && String(nowPlaying.tokenId) === sampleFree);
  const listeners = new Set();
  let nowPlaying = null;                   // {tokenId,title,artist,cover}
  // One canonical snapshot everywhere (emit / getState / subscribe), including
  // `playing` — the ACTUAL audio-element state — so UIs never have to guess
  // play/pause from `on` (which only means "powered").
  // Relatives of the playing song (parents/children/siblings from the edge
  // index). Songs are clickable-to-play; images and other files are shown as
  // display-only context.
  let relatives = [];
  let relativesFor = null;

  // Set once the like tracking below exists: { liked, pending, locked } for the playing song.
  let heartView = () => null;
  // Set once the cue queue below exists: the song cued to follow this one, or null.
  let upNextView = () => null;
  const stateSnapshot = () => ({
    on,
    playing: on && !player.paused && !player.ended,
    gift: giftPlayer ? { id: giftPlayer.id, title: giftPlayer.title, subtitle: giftPlayer.subtitle, tracks: giftPlayer.tracks.length } : null, giftStop, giftWait, giftLocked: gated(),
    albumCover: giftPlayer && albumCoverUrl ? { url: albumCoverUrl, tokenId: giftPlayer.cover } : null,
    likesStatus: chainState?.snapshot().status || 'disconnected', likesRetryAt: chainState?.snapshot().retryAt, likesCheckedAt: chainState?.snapshot().checkedAt, band, preset, nowPlaying, likes: chainState ? chainState.snapshot().likes.slice() : [], volumeStep,
    shuffle: shuffleMode,
    order: chainOrder,
    sample: sampling(),
    // What is cued to follow this song (the radio page's "Up next"); null while nothing is cued.
    upNext: upNextView(),
    loop: player.loop,
    relatives: relatives.slice(),
    heart: heartView()
  });
  const supportStarts = attachAudibleStart(player, detail => {
    window.dispatchEvent(new CustomEvent('xtrata:radio-audible-start', { detail }));
  });
  // A real listen (30 s audible, or half of a shorter song): pay-per-play pays on this.
  const listens = attachAudibleListen(player, detail => {
    window.dispatchEvent(new CustomEvent('xtrata:radio-listened', { detail }));
  });
  const emit = () => {
    const snapshot = stateSnapshot();
    listeners.forEach((cb) => { try { cb(snapshot); } catch { /* listener error */ } });
  };
  // Play/pause state changes must reach subscribers immediately, whatever
  // triggered them (button, media keys, OS controls, stall, ended).
  ['play', 'pause', 'playing', 'ended'].forEach((ev) => player.addEventListener(ev, emit));
  const isLiked = (id) => Boolean(chainState?.snapshot().likes.some(l => l.tokenId === String(id)));
  const likesDialog = document.createElement('dialog');
  likesDialog.className = 'xtrata-radio-likes-dialog';
  document.body.append(likesDialog);
  const openOnchainLikes = (id) => {
    likesDialog.replaceChildren();
    const heading = document.createElement('h2');
    heading.textContent = 'Your radio likes';
    const note = document.createElement('p');
    note.textContent = 'The heart lights after your on-chain like is confirmed. Connect your wallet and review the network fee on the next page. Xtrata charges no platform fee.';
    const action = document.createElement('a');
    action.href = '/radio/endorse' + (id != null ? '?id=' + encodeURIComponent(id) : '');
    action.target = '_blank'; action.rel = 'noopener';
    action.textContent = id != null ? (isLiked(id) ? 'Review unlike for song #' : 'Like song #') + id + ' on-chain ↗' : 'Connect wallet / choose a song to like ↗';
    likesDialog.append(heading, note, action);
    const confirmed = chainState?.snapshot();
    const local = loadLikes();
    const saved = confirmed?.status === 'ready' && Array.isArray(local) ? local.filter(item => item && !confirmed.likes.some(l => l.tokenId === String(item.tokenId))) : [];
    if (confirmed?.status !== 'ready') {
      const checking = document.createElement('p');
      checking.textContent = 'Connect your wallet and wait for its on-chain likes to load before reviewing any remaining local favourites.';
      likesDialog.append(checking);
    }
    if (saved.length) {
      const offer = document.createElement('p');
      offer.textContent = 'Your previous favourites are still saved in this browser. You can review and import them as on-chain likes, up to 25 per transaction.';
      const list = document.createElement('ul');
      for (const item of saved) {
        if (!item || item.tokenId == null) continue;
        const row = document.createElement('li');
        row.textContent = (item.title || 'Song #' + item.tokenId) + (item.artist ? ' — ' + item.artist : '');
        list.append(row);
      }
      const link = document.createElement('a');
      link.href = '/radio/endorse?import=1'; link.target = '_blank'; link.rel = 'noopener';
      link.textContent = 'Review and import saved favourites ↗';
      likesDialog.append(offer, list, link);
    }
    const close = document.createElement('button');
    close.textContent = 'Back to radio'; close.onclick = () => likesDialog.close();
    likesDialog.append(close);
    if (!likesDialog.open) likesDialog.showModal();
  };
  // Likes sent from a pay-per-play listening wallet light (or clear) the heart straight away, until
  // the confirmed on-chain state catches up (or 5 minutes pass).
  // Likes the pay-per-play listening wallet is sending: orange while on their way, locked until
  // the chain confirms plus 3 seconds, so a like cannot be toggled on and off in quick succession.
  const likeTrack = createLikeTracker({ isLiked, changed: (ms) => setTimeout(emit, ms) });
  const likeShown = likeTrack.shown, likePending = likeTrack.pending, likeLocked = likeTrack.locked;
  heartView = () => (nowPlaying?.tokenId != null
    ? { liked: likeShown(nowPlaying.tokenId), pending: likePending(nowPlaying.tokenId), locked: likeLocked(nowPlaying.tokenId) }
    : null);
  window.addEventListener('xtrata:radio-like-sent', (e) => {
    const d = e.detail;
    if (d && Number.isSafeInteger(d.song) && typeof d.liked === 'boolean') { likeTrack.sent(d.song, d.liked); emit(); }
  });
  window.addEventListener('xtrata:radio-like-confirmed', (e) => {
    const d = e.detail;
    if (d && Number.isSafeInteger(d.song) && typeof d.liked === 'boolean') { likeTrack.confirmed(d.song, d.liked); emit(); }
  });
  window.addEventListener('xtrata:radio-like-failed', (e) => { if (e.detail && likeTrack.failed(e.detail.song)) emit(); });
  const toggleLike = () => {
    // On the pay-per-play radio a listener's listening wallet toggles the like itself, straight on the
    // likes contract (no wallet popup). It returns true when it takes the tap; otherwise the usual
    // main-wallet review opens.
    const viaListening = window.XtrataRadioLikeHandler;
    // A like for this song is still on its way (or just confirmed): ignore the tap.
    if (nowPlaying?.tokenId != null && likeLocked(nowPlaying.tokenId)) return likeShown(nowPlaying.tokenId);
    if (nowPlaying?.tokenId != null && typeof viaListening === 'function') {
      const chain = chainState?.snapshot();
      const current = chain?.status === 'ready' ? chain.likes.find((l) => l.tokenId === String(nowPlaying.tokenId)) : undefined;
      try {
        if (viaListening({ song: Number(nowPlaying.tokenId), likedBy: chain?.status === 'ready' ? (current?.by || []) : undefined, title: nowPlaying.title || '', artist: nowPlaying.artist || '' }) === true) {
          likeTrack.started(nowPlaying.tokenId, !likeShown(nowPlaying.tokenId));
          emit();
          return likeShown(nowPlaying.tokenId);
        }
      } catch { /* fall through to the wallet review */ }
    }
    if (nowPlaying?.tokenId != null) window.open('/radio/endorse?id=' + encodeURIComponent(nowPlaying.tokenId) + '&action=review', '_blank', 'noopener');
    else openOnchainLikes();
    return nowPlaying ? isLiked(nowPlaying.tokenId) : false;
  };
  const classifyRelative = (mime) => {
    const m = String(mime || '').toLowerCase();
    if (m.startsWith('audio/')) return 'audio';
    if (m.includes('text/html')) return 'player';   // song candidate (opus player)
    if (m.startsWith('image/')) return 'image';
    return 'other';
  };

  const fetchRelatives = async (tokenId) => {
    const id = String(tokenId);
    relativesFor = id;
    try {
      const response = await fetch('/index/relations/' + PLAYABLE_CONTRACT + '?id=' + id);
      if (!response.ok) return;
      const data = await response.json();
      if (relativesFor !== id) return;   // a different song landed meanwhile
      const ids = [...new Set([...(data.parents || []), ...(data.children || []), ...(data.siblings || [])])]
        .map(String)
        .filter((rid) => rid !== id)
        .slice(0, 16);
      const mimes = data.mimes || {};
      relatives = ids.map((rid) => {
        const kind = classifyRelative(mimes[rid]);
        const playable = (kind === 'audio' || kind === 'player') && trackCache.get(rid) !== null;
        return { id: rid, kind, playable };
      });
      emit();
    } catch { /* relatives are decorative — never disturb playback */ }
  };

  const BANDS = ['fm', 'liked', 'chain'];
  const bandList = () => (giftPlayer ? (giftLock ? ['gift'] : ['gift', ...BANDS]) : BANDS);
  // A locked album is the only music: whatever asks for a song (the tuner, a list, a preloaded or remembered track,
  // "previous") is checked against it at the one place a song actually starts. A page default, not security.
  const gated = () => !!giftPlayer && giftLock;
  const inAlbum = (id) => !!giftPlayer && (giftPlayer.tracks.includes(String(id)) || giftPlayer.hidden === String(id));
  const allowed = (id) => !gated() || inAlbum(id);
  const LOCKED_TEXT = 'THIS ALBUM PLAYS ONLY ITS OWN SONGS';
  const setBand = (next) => {
    if (!bandList().includes(next)) return;
    band = next;
    persistExtras();
    if (on) {
      writeScreen(band === 'gift' ? 'BAND: GIFT — ' + String(giftPlayer?.title || '').toUpperCase().slice(0, 28) : band === 'fm' ? 'BAND: FM — CURATED + CHAIN' : band === 'liked' ? (likes.length ? 'BAND: LIKED — YOUR STATION' : 'BAND: LIKED — CONNECT WALLET / LIKE ON-CHAIN') : chainOrder === 'new' && !shuffleMode ? 'BAND: CHAIN — NEWEST FIRST' : 'BAND: CHAIN — FULL EXPLORATION');
      sectionTimers.push(window.setTimeout(() => { if (currentTrackInfo) tickerStep(); }, 1600));
      // The current song keeps playing — only what's CUED changes.
      requeueForMode();
    }
    emit();
  };
  const cycleBand = () => { const list = bandList(); setBand(list[(list.indexOf(band) + 1) % list.length]); };
  const PRESETS = ['all', 'music'];
  const cyclePreset = () => {
    preset = PRESETS[(PRESETS.indexOf(preset) + 1) % PRESETS.length];
    persistExtras();
    if (on) {
      writeScreen(preset === 'music' ? 'PRESET: MUSIC — CURATED ONLY' : 'PRESET: ALL — CURATED + DISCOVERY');
      sectionTimers.push(window.setTimeout(() => { if (currentTrackInfo) tickerStep(); }, 1600));
      requeueForMode(); // current song keeps playing; the queue re-cues
    }
    emit();
  };

  // Flush songs preloaded under the previous mode and cue fresh ones, WITHOUT
  // touching the song that's currently on air.
  function requeueForMode() {
    preloadQueue.length = 0;
    window.setTimeout(() => { void preloadNextTrack(); }, 150);
  }

  // A freshly opened album always starts at its first song: a first load, a page refresh (which would
  // otherwise resume the previous song), or coming back from another album. Stays set until a tune consumes it.
  let albumStartPending = false;

  // An album's hidden track is not one of its listed songs. It plays only after HIDDEN_TRACK_SILENCE_MS of silence
  // at the end of the last song, and only when the album ran from its first song to its last with nothing skipped
  // or picked by hand (pausing and seeking are fine; shuffle is not a run). Any tune, or pressing play, during the
  // silence ends the wait, and the album then simply goes round again.
  const HIDDEN_TRACK_SILENCE_MS = Number.isFinite(hiddenTrackSilenceMs) && hiddenTrackSilenceMs >= 0 ? hiddenTrackSilenceMs : 60000;
  let albumRunClean = false; // the album has been running, in order, from its first song with no skip
  let naturalEnd = false;    // the tune about to happen follows a song that finished by itself
  let hiddenWait = null;
  const cancelHiddenWait = () => { if (hiddenWait) { window.clearTimeout(hiddenWait); hiddenWait = null; } };
  const startHiddenWait = () => {
    if (!giftPlayer || !giftPlayer.hidden || band !== 'gift' || !albumRunClean || shuffleMode || giftStop) return false;
    if (String(currentTokenId) !== giftPlayer.tracks[giftPlayer.tracks.length - 1]) return false;
    albumRunClean = false;
    const { id: album, hidden } = giftPlayer;
    radioLog('album ran start to finish: hidden track after the silence', { tokenId: hidden, ms: HIDDEN_TRACK_SILENCE_MS }, hidden);
    cancelHiddenWait();
    hiddenWait = window.setTimeout(async () => {
      hiddenWait = null;
      if (!on || !giftPlayer || giftPlayer.id !== album || band !== 'gift' || !player.paused) return;
      const track = await resolveTrack(hidden);
      if (!on || !giftPlayer || giftPlayer.id !== album || !player.paused) return;
      if (track) void tuneToNextTrack(track);
      else { naturalEnd = true; void tuneToNextTrack(); } // could not play it: go round the album as usual
    }, HIDDEN_TRACK_SILENCE_MS);
    return true;
  };

  // What each wallet of this unlocked session last had on ('' = the first wallet, otherwise the album's id): its
  // song and position. Switching back to a wallet in the same session resumes there; a page refresh (a new passkey
  // unlock) or locking forgets all of it, and the first wallet / a freshly opened album starts clean.
  const walletMemory = new Map();
  let resumeAt = null; // {id, position}: seek to this when that song next starts
  const rememberWallet = () => {
    if (!on || !currentTokenId) return;
    if (giftPlayer && !inAlbum(currentTokenId)) return; // an album that was only opened, never started
    walletMemory.set(giftPlayer ? giftPlayer.id : '', { tokenId: String(currentTokenId), position: Number(player.currentTime) || 0 });
  };

  // Put a remembered song back, cued and paused at its position: the listener presses play (nothing is charged or
  // started behind their back). Radio off: it is the song the next switch-on tunes to.
  const cueTrack = async (mem) => {
    albumRunClean = false; // resuming partway is not a run from the first song
    cancelHiddenWait();
    if (!on) { forcedNext = mem.tokenId; resumeAt = { id: mem.tokenId, position: mem.position }; return; }
    const track = await resolveTrack(String(mem.tokenId));
    if (!track || !on || !allowed(track.tokenId)) return;
    const token = ++tuneToken;
    // this cue supersedes any tune still in flight, so it lowers the flag that tune would have lowered
    const endCue = () => { if (token === tuneToken) tuneInFlight = false; };
    endCue();
    pauseOwn();
    stopTicker();
    supportStarts.select(Number(track.tokenId));
    listens.select(Number(track.tokenId));
    playCounter.select(PLAYABLE_CONTRACT, Number(track.tokenId));
    player.src = track.src;
    const seek = () => { try { player.currentTime = mem.position; } catch { /* pre-metadata */ } };
    if (player.readyState >= 1) seek(); else player.addEventListener('loadedmetadata', seek, { once: true });
    currentTokenId = track.tokenId || null;
    nowPlaying = { tokenId: track.tokenId, title: track.title, artist: track.artist || '', album: track.album || '', cover: track.cover || '', href: `/inscription/${track.tokenId}` };
    manualPause = true;
    writeScreen('PRESS ▶ TO PLAY');
    player.addEventListener('playing', () => {
      if (token !== tuneToken) return; // the listener moved on first
      setNow('', true);
      startTicker(track);
      void fetchRelatives(track.tokenId);
      startVu();
      if (history[history.length - 1] !== track) history.push(track);
      window.setTimeout(() => { void preloadNextTrack(); }, 1500);
      persist();
      emit();
    }, { once: true });
    persist();
    emit();
  };

  // Show the album's first song as the one waiting, without touching the audio (the listener has paused or
  // the browser will not autoplay): pressing play then tunes to it (see playPause).
  const showAlbumStart = async (id) => {
    const track = await resolveTrack(String(id));
    if (!track || !albumStartPending || !giftPlayer || giftPlayer.tracks[0] !== String(id)) return;
    nowPlaying = { tokenId: track.tokenId, title: track.title, artist: track.artist || '', album: track.album || '', cover: track.cover || '', href: `/inscription/${track.tokenId}` };
    writeScreen('PRESS ▶ TO PLAY');
    emit();
  };

  // The album just became the music (loaded, locked, or opened): drop what was cued for the old mode and
  // "previous" history from outside it. Opened again within the same session, it resumes where it was. Opened fresh
  // it starts at its first song; if a foreign song is on air move there, unless the listener paused or the browser
  // needs a tap first.
  const enterAlbum = (fresh = false) => {
    if (!giftPlayer) return;
    const remembered = fresh ? walletMemory.get(giftPlayer.id) : null;
    const back = remembered && inAlbum(remembered.tokenId) ? remembered : null;
    if (fresh && !back) {
      albumStartPending = true;
      // a new listen of the album: songs heard last time must not be skipped by the no-repeat cycle
      giftPlayer.tracks.forEach((id) => played.delete(id));
      savePlayed();
    } else if (back) albumStartPending = false;
    preloadQueue.length = 0;
    if (gated()) history.splice(0, history.length, ...history.filter((t) => inAlbum(t.tokenId)));
    if (back) { void cueTrack(back); return; }
    const firstId = giftPlayer.tracks[0];
    if (!on) { if (albumStartPending) forcedNext = firstId; return; }
    if (!albumStartPending && currentTokenId && inAlbum(currentTokenId)) { requeueForMode(); return; }
    forcedNext = firstId;
    if (giftStop || manualPause) { void showAlbumStart(firstId); return; } // the first album song starts at the next play
    pauseOwn();
    void tuneToNextTrack();
  };

  const setShuffle = (nextOn) => {
    shuffleMode = Boolean(nextOn);
    if (on) {
      writeScreen(shuffleMode ? 'SHUFFLE: ON — RANDOM PICKS' : 'SHUFFLE: OFF — IN ORDER');
      sectionTimers.push(window.setTimeout(() => { if (currentTrackInfo) tickerStep(); }, 1600));
      requeueForMode();
    }
    emit();
  };

  /** CHAIN's running order: 'old' (oldest first) or 'new' (newest first). What is cued re-cues; the song on air carries on. */
  const setOrder = (next) => {
    const value = next === 'new' ? 'new' : 'old';
    if (value === chainOrder) return;
    chainOrder = value;
    if (on && band === 'chain') requeueForMode();
    emit();
  };
  /** The newest song the radio would play: the head of CHAIN's newest-first order, skipping known duds and explicit songs. */
  const newestSong = () => knownPool.slice().sort((a, b) => Number(b) - Number(a))
    .find((id) => trackCache.get(id) !== null && !isCoolingDown(id) && !isExplicit(id)) || null;

  const setLoop = (nextOn) => {
    player.loop = Boolean(nextOn);
    if (on) {
      writeScreen(player.loop ? 'LOOP: THIS SONG' : 'LOOP: OFF');
      sectionTimers.push(window.setTimeout(() => { if (currentTrackInfo) tickerStep(); }, 1600));
    }
    emit();
  };
  const persistExtras = () => {
    try {
      const state = loadState();
      state.band = band; state.preset = preset;
      saveState(state);
    } catch { /* noop */ }
  };

  // --- station logic -----------------------------------------------------
  // The curated ids are seeds; the station also explores the ENTIRE contract.
  // resolveTrack() is the gatekeeper: anything without playable audio returns
  // null and is skipped (cached), so the dial only ever lands on real music.
  // Known-good tracks outside the curated gallery (early-era opus/mp3s that
  // live on legacy cores) join the seed rotation so they play regularly rather
  // than waiting on a lucky random pick.
  const EXTRA_SEEDS = ['8', '315', '1636', '1122'];
  // Curated seeds NEVER include ignored ids (e.g. #1065 is a curated gallery
  // token but has no decodable audio) — otherwise the picker keeps selecting
  // them, each one burns a tune attempt, and a run of them ends in NO SIGNAL.
  const playlist = [...new Set([...tokenIds.map((id) => id.toString()), ...EXTRA_SEEDS])]
    .filter((id) => !IGNORE_IDS.has(id));
  let maxTokenId = 0;
  const EXPLORE_RATIO = 0.5; // half the picks roam the full id range

  // --- no-repeat memory ----------------------------------------------------
  // Once a song has actually played, it won't play again until the dial has
  // cycled through every other known playable song. Persists across visits;
  // resets automatically when a cycle completes.
  const PLAYED_KEY = 'xtrata.radio.played.v1';
  let played = new Set();
  try { played = new Set(JSON.parse(window.localStorage.getItem(PLAYED_KEY) || '[]')); } catch { /* fresh set */ }
  const savePlayed = () => { try { window.localStorage.setItem(PLAYED_KEY, JSON.stringify([...played].slice(-5000))); } catch { /* noop */ } };
  const markPlayed = (id) => { if (id) { played.add(String(id)); savePlayed(); } };
  const clearPlayed = () => { played = new Set(); savePlayed(); radioLog('no-repeat cycle complete — every known song has aired, starting a fresh cycle'); };
  // Fresh mints (ids that appear while the radio is on) jump the queue so new songs air fast.
  const freshIds = [];

  // --- known-song pool (D1-backed) ------------------------------------------
  // /index/playable serves the FULL list of audio-capable tokens from the edge
  // in one query (the D1 index syncs incrementally from the append-only
  // minted-id list, so only new ids are ever scanned). With this pool the dial
  // never wastes a spin on images/documents, "all known songs" is exact for the
  // no-repeat cycle, and new mints arrive within a refresh.
  const PLAYABLE_CONTRACT = 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v3-2-3';
  let knownPool = [];                 // audio/video first, then html player candidates
  const knownSet = new Set();
  const fetchPlayable = async () => {
    try {
      const response = await fetch('/index/playable?contract=' + encodeURIComponent(PLAYABLE_CONTRACT));
      if (!response.ok) return;
      const data = await response.json();
      // Pre-seed the dud cache with community-reported unplayables so this
      // browser never wastes a tune attempt rediscovering them.
      (data.duds || []).forEach((id) => trackCache.set(String(id), null));
      const ids = [...(data.audio || []), ...(data.video || []), ...(data.html || [])].map(String);
      if (!ids.length) return;
      const hadPool = knownSet.size > 0;
      for (const id of ids) {
        if (!knownSet.has(id)) {
          knownSet.add(id);
          if (hadPool) { freshIds.push(id); radioLog('new song indexed — queued for airplay', { tokenId: id }, id); }
        }
      }
      knownPool = ids;
      if (Number(data.mintedCount) > maxTokenId) maxTokenId = Number(data.mintedCount);
    } catch { /* endpoint down — random exploration below still works */ }
  };

  const discoverRange = async () => {
    try {
      const response = await fetch(
        '/hiro/mainnet/v2/contracts/call-read/SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X/xtrata-v3-2-3/get-last-token-id',
        {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ sender: 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X', arguments: [] })
        }
      );
      if (!response.ok) return;
      const data = await response.json();
      const hex = String(data.result || '').replace(/^0x/, '');
      // (ok uint): 07 then 01 then 16 bytes big-endian
      if (data.okay && hex.startsWith('0701')) {
        const value = parseInt(hex.slice(2 + 2), 16);
        if (Number.isFinite(value) && value > 0) {
          if (maxTokenId > 0 && value > maxTokenId) {
            for (let id = maxTokenId + 1; id <= value; id += 1) freshIds.push(String(id));
            radioLog('new inscriptions on-chain — queued for airplay', { from: maxTokenId + 1, to: value });
          }
          maxTokenId = value;
        }
      }
    } catch { /* stay curated-only */ }
  };
  // Deferred to idle rather than run at module load. The radio is docked in the header
  // of every page, so these two requests were on the critical path of every page view —
  // for a feature most visits never touch. Idle keeps the pool warm (so the first tap
  // still starts fast) without competing with the page the user actually came for.
  const primePools = () => { void discoverRange(); void fetchPlayable(); };
  if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(primePools, { timeout: 4000 });
  else window.setTimeout(primePools, 1200);
  // Keep the dial aware of new mints: an open tab re-reads the indexed song list
  // (and the contract ceiling as fallback) every 5 minutes, so a freshly
  // inscribed song becomes playable without a reload.
  window.setInterval(() => {
    // Nothing can be observed in a hidden tab, and the next tick after it comes back
    // picks up anything new. Skipping keeps a backgrounded tab off the network.
    if (typeof document !== 'undefined' && document.hidden) return;
    void fetchPlayable(); void discoverRange();
  }, 5 * 60 * 1000);
  // STUCK-WATCHDOG: if the radio is switched on but silent for >20 s with no
  // tune in flight, no user pause, and a prior user gesture (autoplay policy),
  // retune automatically — the dial recovers by itself instead of needing a
  // page refresh or an off/on cycle.
  window.setInterval(() => {
    if (!on || manualPause || !hadGesture) return;
    if (!player.paused || player.seeking) return;
    if (Date.now() - lastTuneAt < 20000) return;   // a tune/backoff is still in progress
    radioLog('watchdog: radio is on but silent — auto-retuning');
    void tuneToNextTrack();
  }, 15000);
  let on = false;
  let tuneToken = 0;
  // True while tuneToNextTrack is mid-swap. Assigning player.src ABORTS whatever the
  // element was loading, and the browser reports that as an `error` on the media
  // element — which the error handler used to answer by starting ANOTHER tune, with
  // no requested id. That second tune took a higher tuneToken and therefore won, so a
  // deliberate click landed on a song nobody chose. Hence the randomness.
  let tuneInFlight = false;
  let recent = [];
  let firstTune = true;
  // Self-healing state: the radio must never stay silently stuck — see the
  // NO SIGNAL retry (bottom of tuneToNextTrack) and the stuck-watchdog below.
  let noSignalRetries = 0;
  // The listener stopped the music (pause button, media keys, headphones, OS controls). Nothing
  // restarts it until they press play again: no watchdog, retry, error retune or tap-anywhere.
  let manualPause = false;
  // Pauses the radio makes itself (changing song, skipping a dud) are not the listener's.
  let ownPauseAt = -1e9;
  const pauseOwn = () => { ownPauseAt = performance.now(); try { player.pause(); } catch { /* noop */ } };
  let lastTuneAt = 0;
  let hadGesture = false;        // autoplay policy: only auto-retry after a real user gesture
  try {
    if (navigator.userActivation && navigator.userActivation.hasBeenActive) hadGesture = true;
    document.addEventListener('pointerdown', () => { hadGesture = true; }, { capture: true, passive: true });
  } catch { /* conservative default: stays false until a click */ }

  let forcedNext = null;
  // The listener's own order for the LIKED station (set by the radio page's likes list).
  // Likes not in it yet (new ones) come first, then the saved order.
  let likedOrder = [];
  const orderLiked = (ids) => {
    if (!likedOrder.length) return ids;
    const rank = new Map(likedOrder.map((id, i) => [id, i]));
    return ids.map((id, i) => [id, rank.has(id) ? rank.get(id) : -ids.length + i]).sort((a, b) => a[1] - b[1]).map(([id]) => id);
  };
  // Ordered pool for shuffle-OFF playback: liked band follows your saved list;
  // FM plays the curated order (then known chain songs ascending, preset ALL);
  // CHAIN walks every known song by ascending id, or by descending id when it plays newest first.
  const sequentialPool = () => {
    if (band === 'gift' && giftPlayer) return giftPlayer.tracks.slice();
    if (band === 'liked') return orderLiked(chainState.snapshot().likes.map((l) => String(l.tokenId)));
    const known = knownPool.slice().sort((a, b) => Number(a) - Number(b));
    if (band === 'chain') return chainOrder === 'new' ? known.reverse() : known;
    if (preset === 'music') return playlist.slice();
    const curatedSet = new Set(playlist);
    return [...playlist, ...known.filter((id) => !curatedSet.has(id))];
  };

  // ---- explicit songs ----
  // A song marked explicit (by Xtrata in artist-credits, or by its album's creator: the page passes those in with
  // setExplicit) is never chosen by the radio itself. It plays only when the listener asks for that song and has
  // accepted the warning on this device (the page shows it; see playToken). Once accepted, an album run or the
  // listener's own LIKED station may include it; FM and CHAIN still never bring one up unasked.
  const EXPLICIT_OK_KEY = 'xtrata.radio.explicit.ok.v1';
  const explicitIds = new Set(EXPLICIT_SONGS.map(String));
  let explicitAllowed = (() => { try { return window.localStorage.getItem(EXPLICIT_OK_KEY) === '1'; } catch { return false; } })();
  const isExplicit = (id) => explicitIds.has(String(id));
  const skipExplicit = (id) => isExplicit(id) && !(explicitAllowed && (band === 'gift' || band === 'liked'));

  /** The page is asked before an explicit song plays on a device that has not accepted the warning. True: not played now. */
  const askExplicit = (id) => {
    if (!isExplicit(id) || explicitAllowed) return false;
    const ask = window.XtrataRadioExplicitHandler;
    if (typeof ask === 'function') { try { ask({ id: String(id) }); } catch (_) { /* the page's dialog */ } }
    else writeScreen('EXPLICIT LYRICS — NOT PLAYED HERE');
    return true;
  };

  const pickNext = () => {
    let choice;
    if (forcedNext) { choice = forcedNext; forcedNext = null; recent.push(choice); if (recent.length > 8) recent.shift(); return choice; }
    // The radio's own choice is never an explicit song (a song the listener asked for, above, is theirs to hear).
    for (let tries = 0; tries < 12; tries += 1) {
      choice = pickUnasked();
      if (!choice || !skipExplicit(choice)) return choice;
    }
    // Twelve picks in a row were explicit: the pool holds little else. Go round again rather than fall silent.
    return choice;
  };
  const pickUnasked = () => {
    let choice;
    if (!shuffleMode) {
      // IN-ORDER MODE: walk the fixed running order onward from the current
      // song, skipping known duds AND any song that has already aired in this
      // cycle, so EVERY other available song plays before the current one comes
      // round again. When the whole running order has aired, the cycle resets
      // and the sequence starts over (the current song still held back to last).
      const pool = sequentialPool();
      if (pool.length) {
        const cur = currentTokenId ? String(currentTokenId) : null;
        // Fresh power-on (nothing playing): seed the running order at a RANDOM
        // position. The head of the chain is dense with non-song inscriptions,
        // so walking from index 0 burned every tune attempt on duds; starting
        // anywhere keeps in-order behaviour (walk onward from the seed) while
        // giving each session a different playlist.
        // Newest first always begins at the newest release: that is the point of it.
        const fromTop = band === 'gift' || (band === 'chain' && chainOrder === 'new');
        const start = cur ? pool.indexOf(cur) : (fromTop ? -1 : Math.floor(Math.random() * pool.length) - 1);
        const playableCount = pool.reduce((n, id) => n + (trackCache.get(id) === null ? 0 : 1), 0);
        const walk = (skipPlayed) => {
          for (let step = 1; step <= pool.length; step += 1) {
            const candidate = pool[(start + step) % pool.length];
            if (trackCache.get(candidate) === null) continue;      // known dud
            if (isCoolingDown(candidate)) continue;                 // resting after a transient failure
            if (skipExplicit(candidate)) continue;                  // explicit: only when asked for
            if (candidate === cur && playableCount > 1) continue;  // never the current song while others remain
            if (skipPlayed && played.has(candidate)) continue;     // already aired this cycle
            return candidate;
          }
          return null;
        };
        // Prefer the next song that has NOT yet aired this cycle. An album is the exception: it plays in its own
        // running order whatever was heard before (a tapped song, an earlier visit), so skip is always the next track.
        choice = band === 'gift' && giftPlayer ? walk(false) : walk(true);
        // Nothing left unaired → every other available song has played, so open
        // a fresh cycle and resume the running order (current still held to last).
        if (!choice && pool.some((id) => trackCache.get(id) !== null && played.has(id))) {
          pool.forEach((id) => { if (trackCache.get(id) !== null) played.delete(id); });
          savePlayed();
          radioLog('no-repeat cycle complete (in-order) — every other song has aired, starting a fresh cycle');
          choice = walk(false);
        }
      }
      if (choice) {
        recent.push(choice);
        if (recent.length > 8) recent.shift();
        return choice;
      }
      // nothing playable in order (e.g. empty liked list) — fall through to
      // the random logic below rather than going silent
    }
    // Band routing: LIKED = your station only; CHAIN = pure exploration;
    // FM = curated (+ discovery unless preset MUSIC).
    likes = chainState ? chainState.snapshot().likes.slice() : [];
    if (band === 'gift' && giftPlayer) {
      const clean = giftPlayer.tracks.filter((id) => !skipExplicit(id));
      const pool = clean.filter((id) => !recent.includes(id) && trackCache.get(id) !== null);
      const from = pool.length ? pool : clean.length ? clean : giftPlayer.tracks;
      choice = from[Math.floor(Math.random() * from.length)];
      recent.push(choice);
      if (recent.length > 8) recent.shift();
      return choice;
    }
    if (band === 'liked' && likes.length) {
      const pool = likes.map((l) => l.tokenId).filter((id) => !recent.includes(id) && trackCache.get(id) !== null);
      choice = (pool.length ? pool : likes.map((l) => l.tokenId))[Math.floor(Math.random() * (pool.length || likes.length))];
      recent.push(choice);
      if (recent.length > 8) recent.shift();
      return choice;
    }
    const exploreChance = band === 'chain' ? 1 : (band === 'fm' && preset === 'music' ? 0 : EXPLORE_RATIO);
    // FRESH-MINT PRIORITY: anything inscribed since load airs next (any band with
    // discovery enabled) — a new song shouldn't have to win the random lottery.
    if (exploreChance > 0) {
      while (!choice && freshIds.length) {
        const candidate = freshIds.shift();
        if (recent.includes(candidate) || played.has(candidate) || trackCache.get(candidate) === null) continue;
        choice = candidate;
      }
    }
    // KNOWN-POOL EXPLORATION: with the D1 station list, pick only from tokens
    // that can actually carry audio, and the no-repeat cycle is exact — a new
    // cycle starts precisely when every known song has aired.
    if (!choice && knownPool.length && Math.random() < exploreChance) {
      let candidates = knownPool.filter((id) => !recent.includes(id) && !played.has(id) && trackCache.get(id) !== null && !isCoolingDown(id));
      // Only declare the cycle complete if PLAYED songs were what emptied the pool
      // (an all-duds/recent pool must not wipe the no-repeat memory).
      if (!candidates.length && knownPool.some((id) => played.has(id))) {
        clearPlayed();
        candidates = knownPool.filter((id) => !recent.includes(id) && trackCache.get(id) !== null);
      }
      if (candidates.length) choice = candidates[Math.floor(Math.random() * candidates.length)];
    }
    // Fallback (station list unavailable): blind random ids across the range.
    if (!choice && !knownPool.length && maxTokenId > 0 && Math.random() < exploreChance) {
      let playedRejects = 0;
      for (let attempt = 0; attempt < 25; attempt += 1) {
        const candidate = String(1 + Math.floor(Math.random() * maxTokenId));
        if (recent.includes(candidate)) continue;
        if (trackCache.get(candidate) === null) continue; // known dud
        if (isCoolingDown(candidate)) continue;
        if (played.has(candidate)) { playedRejects += 1; continue; }  // no repeats within a cycle
        choice = candidate;
        break;
      }
      // Every sampled candidate had already aired → the cycle is (statistically)
      // complete. Reset and pick again so the dial keeps spinning, never repeats early.
      if (!choice && playedRejects >= 20) {
        clearPlayed();
        for (let attempt = 0; attempt < 10 && !choice; attempt += 1) {
          const candidate = String(1 + Math.floor(Math.random() * maxTokenId));
          if (!recent.includes(candidate) && trackCache.get(candidate) !== null) choice = candidate;
        }
      }
    }
    if (!choice) {
      let candidates = playlist.filter((id) => !recent.includes(id) && !played.has(id) && trackCache.get(id) !== null && !isCoolingDown(id));
      // Curated cycle complete (everything played or a known dud) → open a new cycle for these ids.
      if (!candidates.length && playlist.every((id) => played.has(id) || trackCache.get(id) === null)) {
        playlist.forEach((id) => played.delete(id)); savePlayed();
        candidates = playlist.filter((id) => !recent.includes(id) && trackCache.get(id) !== null);
      }
      const pool = candidates.length ? candidates : playlist.filter((id) => !recent.includes(id));
      const finalPool = pool.length ? pool : playlist;
      choice = finalPool[Math.floor(Math.random() * finalPool.length)];
    }
    recent.push(choice);
    if (recent.length > 8) recent.shift();
    return choice;
  };

  // --- warm start: cue the first song while the page idles -----------------
  // The slow part of starting is fetching the inscription (often an HTML player
  // whose audio is a large embedded data: URI) and letting the <audio> element
  // buffer it. We do all of that ahead of time so the first click drops the
  // needle almost instantly.
  // A small queue of fully resolved (and cache-warmed) tracks so both the
  // first switch-on AND skip-button retunes land instantly.
  const PRELOAD_TARGET = 3;
  const preloadQueue = [];
  upNextView = () => (preloadQueue[0] ? { tokenId: preloadQueue[0].tokenId, title: preloadQueue[0].title || '', artist: preloadQueue[0].artist || '', cover: preloadQueue[0].cover || '' } : null);
  let preloading = false;

  const WARM_MAX_BYTES = 6 * 1024 * 1024;
  const warmHttpCache = async (src) => {
    if (src.startsWith('data:')) return; // already in memory
    try {
      const response = await fetch(src);
      const length = Number(response.headers.get('content-length') || '0');
      if (length > WARM_MAX_BYTES) {
        // Big file (e.g. an 11MB film): don't hold the whole thing in memory —
        // reading the headers has already warmed the server-side R2 cache, and
        // the audio element streams it with range requests when it plays.
        try { await response.body?.cancel(); } catch { /* noop */ }
        return;
      }
      await response.arrayBuffer();
    } catch { /* best-effort */ }
  };

  // Power-on readiness: keep working in the background (with backoff) until
  // at least one resolved song sits cued in the queue, so the first press of
  // the power switch always has something buffered and ready to play.
  let readinessDelay = 3000;
  let readinessTimer = 0;
  const ensureCued = () => {
    if (!on) return;
    if (preloadQueue.length > 0) { readinessDelay = 3000; return; }
    if (readinessTimer) return;
    readinessTimer = window.setTimeout(() => {
      readinessTimer = 0;
      if (!preloadQueue.length) {
        radioLog('readiness: nothing cued yet — retrying preload', { nextDelayMs: readinessDelay });
        void preloadNextTrack();
      }
    }, readinessDelay);
    readinessDelay = Math.min(60000, readinessDelay * 2);
  };

  // Cueing a track DOWNLOADS it — an HTML player is fetched whole so its audio
  // can be read out of it. Doing that on every page load, radio off, cost each
  // visitor several megabytes and the bandwidth the rest of the page needed.
  // The tuning sweep on power-on already covers the wait for a cold first
  // track, so nothing is fetched until someone actually switches the radio on.
  const preloadNextTrack = async () => {
    if (!on) return;
    if (preloading) return;
    preloading = true;
    try {
      let attempts = 0;
      while (preloadQueue.length < PRELOAD_TARGET && attempts < PRELOAD_TARGET * 3) {
        attempts += 1;
        const tokenId = pickNext();
        if (preloadQueue.some((t) => t.tokenId === tokenId)) continue;
        const track = await resolveTrack(tokenId);
        if (!track) continue;
        await warmHttpCache(track.src);
        radioLog(`preloaded #${tokenId}`, { queue: preloadQueue.length + 1 }, tokenId);
        preloadQueue.push({ ...track, tokenId });
        if (preloadQueue.length === 1) emit(); // "Up next" has something to show
        // Stage the head of the queue in the element while idle so it decodes now.
        if (!on && preloadQueue.length === 1) {
          player.src = preloadQueue[0].src;
          try { player.load(); } catch { /* noop */ }
        }
      }
    } finally {
      preloading = false;
      ensureCued();
    }
  };

  // Crowd-warming: every visit asks the server to pre-reconstruct a couple of
  // random inscriptions into the R2 cache in the background (server-side only —
  // nothing downloads to this browser). Big films get warm before anyone tunes in.
  const pingWarm = (ids) => {
    radioLog('warm ping', ids || 'auto=2', ids);
    try {
      void fetch(ids ? `/warm?ids=${ids}` : '/warm?auto=2').catch(() => undefined);
    } catch { /* best-effort */ }
  };
  // Warming only — a /warm ping is server-side work that downloads nothing to
  // this browser, and it is how the shared cache fills for everyone. Cueing a
  // track is the opposite, so it no longer happens here; power-on does it.
  const idle = window.requestIdleCallback || ((fn) => window.setTimeout(fn, 2500));
  idle(() => { pingWarm(); });

  // --- digital screen ticker ---------------------------------------------
  // While a song plays the screen cycles: NOW PLAYING info interleaved with a
  // varied pool of station idents, Xtrata facts and plugs — never the same two
  // fillers back to back, and the track info returns every other slot.
  // Self-paced ticker: each section holds, scrolls fully to its end so it can
  // be read in full, then advances. No fixed timers cutting text off.
  const HOLD_MS = 2400;        // pause before scrolling starts
  const SCROLL_PX_PER_S = 26;  // reading-speed scroll
  const FILLERS = [
    'ALL MUSIC 100% ON-CHAIN',
    'NO SERVERS · NO STREAMS · JUST STACKS',
    'EVERY SONG IS AN INSCRIPTION',
    'ANCHORED TO BITCOIN VIA STACKS',
    'INSCRIBE YOUR OWN → /wizard',
    'SUNO TRACK? FAST-TRACK IT → /wizard/suno',
    'BUILD A GALLERY → /manifests',
    'FIND ARTISTS AT /g/name.btc',
    'RECORD IT · REFERENCE IT · RETRIEVE IT',
    'NO HOSTING BILLS. EVER.',
    'THIS RADIO HAS NO PLAYLIST SERVER',
    'PERMANENT MEDIA RECORDS SINCE BLOCK ONE',
    'YOU ARE LOCKED TO XTRATA FM',
    'TELL A FRIEND — IT LIVES ON-CHAIN',
    'OWN YOUR MASTERS. LITERALLY.',
    'FOREVER TWINS: NFTS MADE PERMANENT',
    'THE DIAL NEVER RUSTS',
    'BROADCASTING FROM THE BLOCKCHAIN',
    '96K OPUS · INSCRIBED FOREVER',
    'UPDATES? JUST INSCRIBE A NEW MANIFEST'
  ];
  let tickerSlot = 0;
  let currentTrackInfo = null;
  let lastFillers = [];

  const pickFiller = () => {
    const pool = FILLERS.filter((f) => !lastFillers.includes(f));
    const choice = pool[Math.floor(Math.random() * pool.length)];
    lastFillers.push(choice);
    if (lastFillers.length > 6) lastFillers.shift();
    return choice;
  };

  let sectionTimers = [];
  const clearSectionTimers = () => {
    sectionTimers.forEach((t) => window.clearTimeout(t));
    sectionTimers = [];
  };
  // One section at a time: it appears, holds so reading can start, then scrolls
  // at reading speed until it has left the screen COMPLETELY. Only then does
  // onDone fire and the next section appear from the right edge.
  const writeScreen = (text, onDone) => {
    if (!screenText) return;
    clearSectionTimers();
    screenText.classList.remove('is-scroll');
    screenText.style.removeProperty('--shift');
    screenText.style.removeProperty('--dur');
    screenText.textContent = text;
    if (!onDone) return; // status messages sit until replaced
    sectionTimers.push(window.setTimeout(() => {
      const distance = screenText.scrollWidth + 16; // fully offscreen left
      const seconds = Math.max(2.5, distance / SCROLL_PX_PER_S);
      screenText.style.setProperty('--shift', `-${distance}px`);
      screenText.style.setProperty('--dur', `${seconds}s`);
      screenText.classList.add('is-scroll');
      sectionTimers.push(window.setTimeout(onDone, seconds * 1000 + 250));
    }, HOLD_MS));
  };

  const tickerStep = () => {
    if (!currentTrackInfo) return;
    const sections = radioTickerSections(currentTrackInfo);
    const text = sections[tickerSlot % sections.length] ?? pickFiller();
    tickerSlot += 1;
    writeScreen(text, tickerStep); // advance only once fully read
  };

  const startTicker = (track) => {
    currentTrackInfo = { title: track.title, artist: track.artist || '', album: track.album || '' };
    tickerSlot = 0;
    tickerStep();
  };

  const stopTicker = () => {
    clearSectionTimers();
    currentTrackInfo = null;
  };

  const setNow = (text, playing) => {
    if (text) writeScreen(text);
    else if (screenText && !currentTrackInfo) { screenText.textContent = ''; }
    root.classList.toggle('is-playing', Boolean(playing));
  };

  const history = [];
  const tuneToNextTrack = async (trackOverride) => {
    if (giftStop) { refuseForGift(); return; }
    const token = ++tuneToken;
    // What the listener actually ASKED for, captured before pickNext consumes it.
    // Without this, a requested song that fails to resolve fell through to attempt 2
    // with forcedNext already spent — so the retry picked a random track and the
    // listener got a song they never chose, with nothing said about it.
    const requestedId = forcedNext;
    const natural = naturalEnd;
    naturalEnd = false;
    cancelHiddenWait();
    albumStartPending = false;
    tuneInFlight = true;
    // Only the CURRENT tune may lower the flag. A superseded tune returning early
    // would otherwise clear it while the newer one is still swapping src — reopening
    // the exact race this flag exists to close.
    const endTune = () => { if (token === tuneToken) tuneInFlight = false; };
    manualPause = false;
    lastTuneAt = Date.now();
    stopTicker();
    setNow('~ TUNING ~', false);
    const startedTuning = performance.now();
    // The dial sweep belongs to switching the radio ON, not to every track change.
    // Between songs it was both a sound nobody asked for on each skip AND a delay,
    // because the song is deliberately held back until the sweep finishes — so
    // returning 0 here removes the pause as well as the noise. playTuning still
    // supports 'between' if it is ever wanted back.
    const tuningSeconds = firstTune ? playTuning(1, 'on') : 0;
    firstTune = false;
    // Try a few candidates in case some inscriptions have no extractable audio.
    for (let attempt = 0; attempt < 10; attempt += 1) {
      let track;
      if (trackOverride) {
        track = trackOverride;
        trackOverride = null;
      } else if (preloadQueue.length && !forcedNext) {
        // NOT when a specific song was asked for. Clicking a track in Your Station sets
        // forcedNext, but the preload queue was consulted FIRST — so the cued track
        // played and the clicked one only came round on the following change. From the
        // outside that is simply "it jumps to the wrong song".
        track = preloadQueue.shift();    // cued ahead of time — instant
        // A track cued before the current song settled can be stale. In normal
        // (non-loop) play, never let it be the song already on air — that would
        // repeat the current track ahead of the rest of the running order.
        if (track && !player.loop && currentTokenId && String(track.tokenId) === String(currentTokenId)) {
          radioLog(`dropped stale preload #${track.tokenId}`, 'equals the current song — avoiding an early repeat', track.tokenId);
          track = null;
        }
      } else {
        const tokenId = pickNext();
        track = await resolveTrack(tokenId);
      }
      // Keep the queue topped up in the background.
      window.setTimeout(() => { void preloadNextTrack(); }, 300);
      if (token !== tuneToken || !on) { endTune(); return; }
      // A cued song that has since been marked explicit (the list arrived after it was cued) is dropped, not played.
      if (track && !requestedId && skipExplicit(track.tokenId)) {
        radioLog(`skipped #${track.tokenId}`, 'explicit: played only when asked for', track.tokenId);
        for (let i = preloadQueue.length - 1; i >= 0; i -= 1) if (skipExplicit(preloadQueue[i].tokenId)) preloadQueue.splice(i, 1);
        continue;
      }
      if (track && !allowed(track.tokenId)) {
        radioLog(`blocked #${track.tokenId}`, 'the open album is locked: only its own songs play', track.tokenId);
        trackOverride = null;
        if (requestedId) { setNow('-- ' + LOCKED_TEXT + ' --', false); endTune(); return; }
        // Never keep a stale foreign song cued; the next pick comes from the album band.
        preloadQueue.length = 0;
        track = null;
      }
      if (!track) {
        if (requestedId) {
          // Be honest rather than substituting. Silently playing something else is
          // exactly what made this feel random.
          radioLog(`requested #${requestedId} has no playable audio`, 'staying put rather than substituting', requestedId);
          setNow('-- THAT ONE HAS NO PLAYABLE AUDIO --', false);
          endTune();
          return;
        }
        continue;
      }
      // Let the tuning sweep finish before the song lands — feels like a dial.
      const elapsed = (performance.now() - startedTuning) / 1000;
      if (elapsed < tuningSeconds) {
        await new Promise((resolve) => setTimeout(resolve, (tuningSeconds - elapsed) * 1000));
      }
      if (token !== tuneToken || !on) { endTune(); return; }
      supportStarts.select(Number(track.tokenId));
      listens.select(Number(track.tokenId));
      playCounter.select(PLAYABLE_CONTRACT, Number(track.tokenId));
      if (band === 'gift' && giftPlayer) {
        // The album's first song starts a run; anything but a song finishing by itself (or the hidden track) ends it.
        const id = String(track.tokenId);
        if (id === giftPlayer.tracks[0]) albumRunClean = !shuffleMode;
        else if (!natural || id === giftPlayer.hidden) albumRunClean = false;
      }
      if (player.src !== track.src) {
        player.src = track.src;
      }
      if (resumeAt && resumeAt.id === String(track.tokenId)) {
        const at = resumeAt.position;
        resumeAt = null;
        const seek = () => { try { player.currentTime = at; } catch { /* pre-metadata */ } };
        if (player.readyState >= 1) seek(); else player.addEventListener('loadedmetadata', seek, { once: true });
      } else resumeAt = null;
      radioLog(`play #${track.tokenId}`, { src: (track.src || '').slice(0, 80) }, track.tokenId);
      try {
        // Watchdog: a broken stream (e.g. bad 206 range responses on big
        // videos) can leave play() pending forever. If playback hasn't
        // actually started within 12s, give up on this track and retune.
        await Promise.race([
          player.play(),
          new Promise((_resolve, reject) => {
            const timer = window.setTimeout(() => {
              reject(new Error('stall-watchdog: no playback within 12s'));
            }, 12000);
            player.addEventListener('playing', () => window.clearTimeout(timer), { once: true });
          })
        ]);
        if (token !== tuneToken || !on) { endTune(); return; }
        setNow('', true);
        startTicker(track);
        void fetchRelatives(track.tokenId);
        startVu();
        currentTokenId = track.tokenId || null;
        nowPlaying = { tokenId: track.tokenId, title: track.title, artist: track.artist || '', album: track.album || '', cover: track.cover || '', href: `/inscription/${track.tokenId}` };
        emit();
        persist();
        if (history[history.length - 1] !== track) history.push(track);
        if (history.length > 12) history.shift();
        markPlayed(track.tokenId);   // no-repeat: this song sits out until the cycle completes
        noSignalRetries = 0;
        window.setTimeout(() => { void preloadNextTrack(); }, 1500);
        endTune();
        return;
      } catch (error) {
        if (token !== tuneToken || !on) { endTune(); return; }
        radioLog(`play FAILED #${track.tokenId}`, { error: String(error), mediaError: player.error && player.error.code, ready: player.readyState, net: player.networkState }, track.tokenId);
        try { pauseOwn(); player.removeAttribute('src'); player.load(); } catch { /* reset for next attempt */ }
        trackCache.delete(track.tokenId); // stalled stream: retry later, don't dud
        // Autoplay refusal, decode failure, or stall — try another station.
      }
    }
    endTune();
    if (token === tuneToken && on) {
      stopTicker();
      // SELF-HEALING: never park on a dead dial. Widen the pool (forget the
      // recent list), back off, and retune automatically while switched on.
      noSignalRetries += 1;
      recent = [];
      const delay = Math.min(30000, 5000 * noSignalRetries);
      setNow(`-- NO SIGNAL — RETUNING IN ${Math.round(delay / 1000)}S --`, false);
      radioLog('no signal — scheduling auto-retune', { retry: noSignalRetries, delayMs: delay });
      window.setTimeout(() => {
        if (on && token === tuneToken && player.paused && hadGesture && !manualPause) void tuneToNextTrack();
      }, delay);
    }
  };

  player.addEventListener('ended', () => {
    // Same guard: an `ended` raised while a tune is mid-swap belongs to the source
    // being replaced, not to a song that finished playing.
    if (on && !tuneInFlight) {
      if (startHiddenWait()) return; // the album ran start to finish: silence, then its hidden track
      naturalEnd = true;
      void tuneToNextTrack();
    }
  });
  // Trace the media element's life for debugging (watched ids always log).
  ['loadstart', 'loadedmetadata', 'canplay', 'playing', 'waiting', 'stalled', 'suspend', 'abort', 'emptied'].forEach((name) => {
    player.addEventListener(name, () => {
      radioLog(`media:${name}`, { t: player.currentTime.toFixed(1), ready: player.readyState, net: player.networkState }, currentTokenId);
    });
  });

  player.addEventListener('error', () => {
    radioLog('player element error', { code: player.error && player.error.code, src: (player.currentSrc || '').slice(0, 80) }, currentTokenId);
    // NOT while we are the ones changing the source. Swapping src aborts the previous
    // load and surfaces as an error on the element; retuning here would discard the
    // song the listener just asked for and replace it with an unrequested one.
    if (on && !tuneInFlight && !manualPause) {
      void tuneToNextTrack();
    }
  });
  // Any pause the radio did not make itself is the listener's: remember it (and save it, so the
  // next page does not start playing either) until they press play.
  player.addEventListener('pause', () => {
    if (!on || tuneInFlight || player.ended || performance.now() - ownPauseAt < 1500) return;
    manualPause = true;
    persist();
    emit();
  });
  player.addEventListener('play', () => { manualPause = false; cancelHiddenWait(); });

  // Used up: nothing starts and nothing advances. Whatever is playing is paused where it is.
  const refuseForGift = () => {
    manualPause = true;
    pauseOwn();
    writeScreen(giftStop || 'GIFT PLAYS FINISHED');
    emit();
  };
  const switchOn = () => {
    on = true;
    if (volumeStep < 1) volumeStep = 8; // knob was clicked off — restore default
    applyVolume();
    renderKnob();
    toggleButton.setAttribute('aria-pressed', 'true');
    root.classList.add('is-on');
    void tuneToNextTrack();
  };

  const switchOff = () => {
    on = false;
    relatives = [];
    relativesFor = null;
    firstTune = true;
    tuneToken += 1;
    playTuning(-1, 'off');
    player.pause();
    player.removeAttribute('src');
    try { player.load(); } catch { /* noop */ }
    // Deliberately does NOT re-cue: switching off is a request to stop using
    // bandwidth. The next switch-on tunes from cold, covered by the sweep.
    preloadQueue.length = 0;
    toggleButton.setAttribute('aria-pressed', 'false');
    root.classList.remove('is-on');
    renderKnob();
    stopTicker();
    setNow('', false);
    nowPlaying = null;
    persist();
    emit();
  };

  toggleButton.addEventListener('click', () => (on ? switchOff() : switchOn()));
  const skip = (direction) => {
    if (!on) return;
    pauseOwn();
    if (direction === 'prev' && history.length > 1) {
      history.pop(); // current
      void tuneToNextTrack(history.pop());
    } else if (direction === 'prev' && history.length === 1) {
      void tuneToNextTrack(history.pop()); // restart current
    } else {
      void tuneToNextTrack();
    }
  };
  transportButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      skip(button.dataset.dir);
    });
    button.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        event.stopPropagation();
        skip(button.dataset.dir);
      }
    });
  });

  // --- cross-page continuity ----------------------------------------------
  let currentTokenId = null;
  const persist = () => {
    saveState({
      on,
      paused: on && manualPause,
      volumeStep,
      tokenId: currentTokenId,
      position: Number.isFinite(player.currentTime) ? player.currentTime : 0,
      savedAt: Date.now()
    });
  };
  let lastPersist = 0;
  player.addEventListener('timeupdate', () => {
    // A sample has reached its end: say so, and move on to the next song. (Cut a moment early, so a sample can never
    // count as a listen. Pausing first means this cannot fire twice for one song.)
    if (on && nowPlaying && sampling() && !player.paused && player.currentTime >= sampleLimit() - 0.3) {
      const song = Number(nowPlaying.tokenId);
      pauseOwn();
      window.dispatchEvent(new CustomEvent('xtrata:radio-sample-ended', { detail: { song } }));
      void tuneToNextTrack();
      return;
    }
    const now = Date.now();
    if (now - lastPersist > 1500) { lastPersist = now; persist(); }
  });
  window.addEventListener('pagehide', persist);

  renderKnob();

  // Resume a previous session: same song, same position, no retune noise.
  const saved = loadState();
  if (saved && typeof saved.volumeStep === 'number') {
    volumeStep = Math.max(0, Math.min(10, saved.volumeStep));
    applyVolume();
    renderKnob();
  }
  if (resumePlayback && !giftStop && saved && saved.on && saved.tokenId) {
    const resume = async () => {
      const track = await resolveTrack(String(saved.tokenId));
      if (!track || giftStop) return;
      on = true;
      firstTune = false;
      toggleButton.setAttribute('aria-pressed', 'true');
      root.classList.add('is-on');
      applyVolume();
      renderKnob();
      supportStarts.select(Number(saved.tokenId));
      listens.select(Number(saved.tokenId));
      playCounter.select(PLAYABLE_CONTRACT, Number(saved.tokenId));
      player.src = track.src;
      currentTokenId = track.tokenId || null;
      nowPlaying = { tokenId: track.tokenId, title: track.title, artist: track.artist || '', album: track.album || '', cover: track.cover || '', href: `/inscription/${track.tokenId}` };
      emit();
      const resumedTune = tuneToken;
      const begin = () => {
        if (tuneToken !== resumedTune) return; // the listener already moved on (e.g. an album starting at its first song)
        try { if (Number(saved.position) > 1 && player.currentTime < 1) player.currentTime = Number(saved.position); } catch { /* noop */ }
        currentTokenId = track.tokenId || null;
        setNow('', true);
        startTicker(track);
        void fetchRelatives(track.tokenId);
        startVu();
        emit();
        if (history[history.length - 1] !== track) history.push(track);
        window.setTimeout(() => { void preloadNextTrack(); }, 2000);
        persist();
      };
      try { player.currentTime = Math.max(0, Number(saved.position) || 0); } catch { /* pre-metadata */ }
      // Paused here, or the browser will not play before a tap: the song waits, cued, for the
      // play button. Never "tap anywhere": a click elsewhere on the page must not start music.
      const waitForPlay = (text) => {
        manualPause = true;
        writeScreen(text);
        player.addEventListener('playing', begin, { once: true });
        emit();
      };
      // The album may have loaded while this was still resolving: it starts at its first song, not here.
      const albumFirst = () => { if (giftPlayer && albumStartPending) enterAlbum(); };
      if (saved.paused) { waitForPlay('PAUSED — PRESS ▶ TO PLAY'); albumFirst(); return; }
      try {
        await player.play();
        begin();
        albumFirst();
      } catch {
        waitForPlay('▶ PRESS PLAY TO RESUME');
        albumFirst();
      }
    };
    void resume();
  }

  // Band/preset/shuffle/loop deliberately reset every visit — the heart
  // (your liked songs) is the only control that remembers.

  // Public API for the full-screen /radio page (and anything else).
  const api = {
    switchOn, switchOff,
    isOn: () => on,
    playPause: () => {
      if (giftStop && (!on || player.paused)) { if (!on) switchOn(); else refuseForGift(); return; }
      if (!on) { switchOn(); }
      else if (player.paused && band === 'gift' && giftPlayer && (albumStartPending || (currentTokenId && !inAlbum(currentTokenId)))) { manualPause = false; void tuneToNextTrack(); }
      else if (player.paused) { manualPause = false; player.play().catch(() => { void tuneToNextTrack(); }); }
      else { manualPause = true; player.pause(); }
    },
    next: () => skip('next'),
    prev: () => skip('prev'),
    toggleLike,
    isLiked: () => (nowPlaying ? isLiked(nowPlaying.tokenId) : false),
    getLikes: () => chainState.snapshot().likes.slice(),
    refreshLikes: () => chainState.refresh(true, true),
    cycleBand, setBand, cyclePreset,
    setShuffle, toggleShuffle: () => setShuffle(!shuffleMode),
    setLoop, toggleLoop: () => setLoop(!player.loop),
    getState: () => stateSnapshot(),
    unlike: (id) => openOnchainLikes(id),
    setOrder,
    /**
     * Latest releases: switch to CHAIN, newest first, in order, and play `id` (a song the listener picked from the
     * latest list) or else the newest song. The radio then carries on to the next older song, and the next.
     * Goes through api.playToken, so an album lock and the explicit-lyrics question still apply.
     */
    playLatest: (id) => {
      if (gated()) { writeScreen(LOCKED_TEXT); return; }
      shuffleMode = false;
      chainOrder = 'new';
      setBand('chain');
      const target = id != null && /^\d{1,9}$/.test(String(id)) ? String(id) : newestSong();
      if (target) api.playToken(target);
      else if (!on) switchOn();   // the song list is still loading: a fresh start begins at the newest anyway
      emit();
    },
    playToken: (id) => {
      if (!allowed(id)) { writeScreen(LOCKED_TEXT); return; }
      forcedNext = String(id);
      // Anything cued was chosen to follow the PREVIOUS song, so it is stale the moment
      // the listener jumps somewhere else. Dropping it costs one preload, and keeps
      // "what plays after this" honest rather than a leftover from the old sequence.
      preloadQueue.length = 0;
      if (!on) { switchOn(); } else { pauseOwn(); void tuneToNextTrack(); }
    },
    nudgeVolume,
    /**
     * A gift player's album as its own looping band (token ids in play order, plus an optional `hidden` track id
     * that plays only after a full uninterrupted run), or null to remove it.
     * Loading one switches to it; removing it while it is the active band returns to FM.
     */
    setGiftPlayer: (def) => {
      const tracks = def && Array.isArray(def.tracks) ? def.tracks.map(String).filter((id) => /^\d{1,9}$/.test(id)).slice(0, 40) : [];
      const nextId = tracks.length ? String(def.id || '') : '';
      if (nextId !== (giftPlayer ? giftPlayer.id : '')) rememberWallet(); // leaving a wallet: note where it was
      if (!tracks.length) {
        const wasAlbum = !!giftPlayer;
        cancelHiddenWait();
        albumRunClean = false;
        giftPlayer = null;
        albumCoverUrl = '';
        albumStartPending = false;
        if (band === 'gift') setBand('fm'); else emit();
        const back = wasAlbum ? walletMemory.get('') : null;
        if (back) void cueTrack(back); // back on the first wallet: its last song, cued at its position
        return;
      }
      const first = !giftPlayer || giftPlayer.id !== def.id;
      const cover = Number.isSafeInteger(def.cover) && def.cover > 0 ? String(def.cover) : null;
      if (first || !giftPlayer || giftPlayer.cover !== cover) {
        albumCoverUrl = '';
        if (cover) void resolveCover(cover).then((url) => { if (giftPlayer && giftPlayer.cover === cover && url) { albumCoverUrl = url; emit(); } });
      }
      const hiddenId = def.hidden != null && /^\d{1,9}$/.test(String(def.hidden)) && !tracks.includes(String(def.hidden)) ? String(def.hidden) : null;
      if (first) { cancelHiddenWait(); albumRunClean = false; }
      giftPlayer = { id: String(def.id || ''), title: String(def.title || '').slice(0, 60), subtitle: String(def.subtitle || '').slice(0, 80), tracks, hidden: hiddenId, cover };
      if (first) { setBand('gift'); enterAlbum(true); } else emit();
    },
    /** The listening wallet was locked (or another passkey opened): nothing is remembered across that. */
    forgetWallets: () => { walletMemory.clear(); resumeAt = null; },
    /** While locked, the loaded album is the only band: no FM, LIKED or CHAIN. A page default, not security. */
    setGiftLock: (on) => {
      const next = !!on;
      if (next === giftLock) return;
      giftLock = next;
      if (giftLock && giftPlayer && band !== 'gift') setBand('gift'); else emit();
      if (giftLock) enterAlbum();
    },
    /** More songs to treat as explicit (ids), on top of Xtrata's own list. Anything cued that is now explicit is dropped. */
    setExplicit: (ids) => {
      (Array.isArray(ids) ? ids : []).forEach((id) => { if (/^\d{1,9}$/.test(String(id))) explicitIds.add(String(id)); });
      for (let i = preloadQueue.length - 1; i >= 0; i -= 1) if (skipExplicit(preloadQueue[i].tokenId)) preloadQueue.splice(i, 1);
      emit();
    },
    isExplicit: (id) => isExplicit(id),
    /** The listener accepted (or withdrew) the explicit-lyrics warning on this device. */
    allowExplicit: (ok) => {
      explicitAllowed = ok !== false;
      try { if (explicitAllowed) window.localStorage.setItem(EXPLICIT_OK_KEY, '1'); else window.localStorage.removeItem(EXPLICIT_OK_KEY); } catch (_) { /* this visit only */ }
    },
    explicitAllowed: () => explicitAllowed,
    /**
     * Samples on or off (see SAMPLE_SECONDS above). Switching them on leaves a song that is already past its
     * opening to finish; switching them off lets the song that is playing carry on to its end.
     */
    setSample: (value) => {
      const next = Boolean(value);
      if (next === sampleMode) return;
      sampleMode = next;
      sampleFree = next && nowPlaying && player.currentTime >= sampleLimit() - 0.3 ? String(nowPlaying.tokenId) : null;
      emit();
    },
    /** Block playback until the paid radio is ready. Pass null to allow playback again. */
    setGiftStop: (text) => {
      const next = typeof text === 'string' && text ? text.slice(0, 80) : null;
      if (next === giftStop) return;
      giftStop = next;
      if (giftStop && on) {
        tuneToken += 1;
        tuneInFlight = false;
        refuseForGift();
      } else emit();
    },
    /** Plays are on their way (a gift is landing): the controls rest, greyed out, until they arrive. */
    setGiftWait: (on) => {
      const next = Boolean(on);
      if (next === giftWait) return;
      giftWait = next;
      root.classList.toggle('is-gift-wait', giftWait);
      emit();
    },
    /** The listener's order for the LIKED station: inscription ids, first plays first. */
    setLikedOrder: (ids) => { likedOrder = Array.isArray(ids) ? ids.map(String).slice(0, 5000) : []; },
    /**
     * Read-only live spectrum for the radio page: fills `out` (a Uint8Array) with the analyser's
     * frequency bins and returns true, or returns false when there is no analyser (not played yet,
     * or a browser such as iOS Safari that gives none). Never affects playback.
     */
    getSpectrum: (out) => {
      if (!analyser || !(out instanceof Uint8Array)) return false;
      try { analyser.getByteFrequencyData(out); return true; } catch { return false; }
    },
    spectrumSize: () => (analyser ? analyser.frequencyBinCount : 0),
    /** Where the current song is: seconds in, and its length (null while unknown, e.g. still loading). */
    getPosition: () => ({
      current: Number.isFinite(player.currentTime) ? player.currentTime : 0,
      duration: nowPlaying && Number.isFinite(player.duration) && player.duration > 0 ? player.duration : null
    }),
    /**
     * Jump within the current song (the radio page's timeline). Skipped-over audio never counts
     * towards a listen or a paid play (audible-listen ignores seeks). Returns false when it can't.
     */
    seek: (seconds) => {
      const d = player.duration;
      if (!on || !nowPlaying || !Number.isFinite(d) || d <= 0 || !Number.isFinite(seconds)) return false;
      if (sampling()) return false; // a sample is the opening of the song, nothing else
      try { player.currentTime = Math.max(0, Math.min(d - 0.25, seconds)); return true; } catch { return false; }
    },
    /** The current song's audio address, so the page can draw its whole waveform. */
    currentSource: () => (nowPlaying && player.currentSrc) || null,
    subscribe: (cb) => { listeners.add(cb); cb(stateSnapshot()); return () => listeners.delete(cb); }
  };
  // --- receiver faceplate wiring -----------------------------------------
  const UIMIN_KEY = 'xtrata.radio.ui.min';
  const displayEl = root.querySelector('.xtrata-radio__display');
  const faceBtn = (name) => root.querySelector('.xtrata-radio__btn--' + name);
  const setMin = (min) => {
    root.classList.toggle('is-min', Boolean(min));
    if (!dockHost) {
      try { window.localStorage.setItem(UIMIN_KEY, min ? '1' : '0'); } catch { /* noop */ }
    }
  };
  let startMin = true; // default: unobtrusive pill
  try { startMin = window.localStorage.getItem(UIMIN_KEY) !== '0'; } catch { /* keep default */ }
  setMin(dockHost ? true : startMin); // docked radio always rests as the header pill

  const onDisplayTap = () => {
    if (dockHost && !root.classList.contains('is-full')) {
      // Header pill tap = open the full receiver and get music going in one move.
      setFull(true);
      if (!on) switchOn();
      return;
    }
    if (root.classList.contains('is-min')) {
      setMin(false);
      if (!on) switchOn();   // one tap: open the receiver AND tune in
      return;
    }
    if (!on) switchOn();
  };
  displayEl.addEventListener('click', onDisplayTap);
  displayEl.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onDisplayTap(); }
  });
  root.querySelector('.xtrata-radio__mini').addEventListener('click', (event) => {
    event.stopPropagation();
    setMin(true);
  });

  faceBtn('play').addEventListener('click', (event) => { event.stopPropagation(); api.playPause(); });
  faceBtn('heart').addEventListener('click', (event) => { event.stopPropagation(); toggleLike(); });
  faceBtn('playlist').addEventListener('click', (event) => { event.stopPropagation(); setBand(band === 'liked' ? 'fm' : 'liked'); });
  faceBtn('shuffle').addEventListener('click', (event) => { event.stopPropagation(); setShuffle(!shuffleMode); });
  faceBtn('repeat').addEventListener('click', (event) => { event.stopPropagation(); setLoop(!player.loop); });

  // band / preset pots: discrete positions, click to cycle
  const bandCore = root.querySelector('.xtrata-radio__pot--band .xtrata-radio__potcore');
  const presetCore = root.querySelector('.xtrata-radio__pot--preset .xtrata-radio__potcore');
  const renderPots = () => {
    if (bandCore) bandCore.style.transform = 'rotate(' + ((Math.max(0, bandList().indexOf(band)) - (giftPlayer ? 2 : 1)) * 45) + 'deg)';
    if (presetCore) presetCore.style.transform = 'rotate(' + (preset === 'music' ? 45 : -45) + 'deg)';
  };
  root.querySelector('.xtrata-radio__pot--band').addEventListener('click', (event) => { event.stopPropagation(); cycleBand(); });
  root.querySelector('.xtrata-radio__pot--preset').addEventListener('click', (event) => { event.stopPropagation(); cyclePreset(); });

  // artwork thumb: cover of the playing song, linking to the inscribed original
  const artEl = root.querySelector('.xtrata-radio__art');
  const artImg = artEl.querySelector('img');
  artEl.addEventListener('click', (event) => event.stopPropagation());
  const renderArt = (snap) => {
    const np = snap.nowPlaying;
    // an album shows its own cover until a song with artwork of its own plays; then that song's artwork
    const album = snap.albumCover;
    const own = np && np.cover ? np.cover : '';
    const cover = own || (album ? album.url : '');
    if (cover) {
      if (artImg.getAttribute('src') !== cover) artImg.src = cover;
      artEl.href = '/i/' + (own ? np.tokenId : album.tokenId);
      artEl.classList.add('has-art');
    } else {
      artEl.classList.remove('has-art');
      artImg.removeAttribute('src');
      artEl.removeAttribute('href');
    }
  };

  // relatives strip (fullscreen only, styled in CSS)
  const relRow = root.querySelector('.xtrata-radio__rel-row');
  const relWrap = root.querySelector('.xtrata-radio__rel');
  let relSignature = '';
  const renderRelatives = (snap) => {
    const rels = snap.relatives || [];
    const signature = rels.map((r) => r.id + r.kind + (r.playable ? '1' : '0')).join(',');
    if (signature === relSignature) return;
    relSignature = signature;
    relRow.textContent = '';
    relWrap.classList.toggle('has-rel', rels.length > 0);
    rels.forEach((rel) => {
      if (rel.playable) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'xtrata-radio__rtile is-song';
        b.title = 'Play inscription #' + rel.id;
        b.innerHTML = '<span>\u266a</span><i>#' + rel.id + '</i>';
        b.addEventListener('click', (event) => { event.stopPropagation(); api.playToken(rel.id); });
        relRow.appendChild(b);
      } else if (rel.kind === 'image') {
        const img = document.createElement('img');
        img.className = 'xtrata-radio__rtile is-static';
        img.loading = 'lazy';
        img.alt = '';
        img.title = 'Related inscription #' + rel.id;
        img.src = '/i/' + rel.id;
        img.addEventListener('error', () => img.remove());
        relRow.appendChild(img);
      } else {
        const t = document.createElement('span');
        t.className = 'xtrata-radio__rtile is-static is-doc';
        t.title = 'Related inscription #' + rel.id;
        t.innerHTML = '<span>\u25c7</span><i>#' + rel.id + '</i>';
        relRow.appendChild(t);
      }
    });
  };

  // pill quick controls: power / prev / play-pause / next without expanding
  const pctl = root.querySelector('.xtrata-radio__pctl');
  const ppBtn = pctl.querySelector('[data-p="pp"]');
  pctl.addEventListener('click', (event) => {
    const btn = event.target.closest('button');
    if (!btn) return;
    event.stopPropagation();
    if (btn.dataset.p === 'power') { on ? switchOff() : switchOn(); }
    else if (btn.dataset.p === 'prev') skip('prev');
    else if (btn.dataset.p === 'next') skip('next');
    else if (btn.dataset.p === 'pp') api.playPause();
  });
  const renderPctl = (snap) => {
    ppBtn.textContent = snap.playing ? '\u23f8' : '\u25b6';
    pctl.querySelector('[data-p="power"]').classList.toggle('is-lit', Boolean(snap.on));
    Array.prototype.forEach.call(pctl.querySelectorAll('button'), (b) => { b.disabled = Boolean(snap.giftWait); });
  };


  // engine state -> lit buttons / pot positions / playing class
  const renderFace = (snap) => {
    renderArt(snap);
    renderRelatives(snap);
    renderPctl(snap);
    const heart = faceBtn('heart');
    const confirmed = Boolean(snap.nowPlaying && likeShown(snap.nowPlaying.tokenId));
    const pending = Boolean(snap.heart?.pending);
    heart.classList.toggle('is-lit', confirmed || pending);
    heart.classList.toggle('is-pending', pending);
    heart.setAttribute('aria-pressed', String(confirmed));
    const chainStatus = chainState?.snapshot().status;
    heart.title = pending ? (confirmed ? 'Like on its way — waiting for the chain to confirm' : 'Unlike on its way — waiting for the chain to confirm')
      : snap.heart?.locked ? 'Confirmed on-chain'
      : chainStatus === 'disconnected' ? 'Connect your wallet to like on-chain' : chainStatus === 'unavailable' || chainStatus === 'paused' ? 'On-chain like status is temporarily unavailable — open wallet actions' : confirmed ? 'Liked on-chain — open wallet actions to unlike' : 'Like on-chain — open wallet actions';
    heart.setAttribute('aria-busy', String(chainStatus === 'loading'));
    heart.setAttribute('aria-label', heart.title);
    faceBtn('playlist').classList.toggle('is-lit', snap.band === 'liked');
    faceBtn('shuffle').classList.toggle('is-lit', Boolean(snap.shuffle));
    faceBtn('repeat').classList.toggle('is-lit', Boolean(snap.loop));
    root.classList.toggle('is-playing', Boolean(snap.playing));
    renderPots();
  };
  listeners.add(renderFace);
  renderFace(stateSnapshot());

  // --- fullscreen mode ----------------------------------------------------
  // Click the XTRATA FM logo (or the docked header pill) to fill the screen;
  // Esc, ✕, or the logo again exits. Pure CSS state on the same element, so
  // playback is never interrupted entering or leaving fullscreen.
  const brandEl = root.querySelector('.xtrata-radio__brand');
  const setFull = (full) => {
    const want = Boolean(full);
    if (want && root.classList.contains('is-min')) setMin(false);
    root.classList.toggle('is-full', want);
    if (!want && dockHost) setMin(true); // docked radio returns to the header pill
  };
  const toggleFull = () => setFull(!root.classList.contains('is-full'));
  brandEl.title = 'Click to toggle fullscreen radio';
  brandEl.addEventListener('click', (event) => { event.stopPropagation(); toggleFull(); });
  root.querySelector('.xtrata-radio__fs-close').addEventListener('click', (event) => {
    event.stopPropagation();
    setFull(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && root.classList.contains('is-full')) setFull(false);
  });
  api.setFullscreen = setFull;
  api.toggleFullscreen = toggleFull;
  api.isFullscreen = () => root.classList.contains('is-full');

  // Deep link for listeners: /?radio=fullscreen (also full/fs/1/on) opens the
  // page with the receiver already fullscreen. Autoplay needs a gesture, so a
  // fresh session shows a tap-to-start prompt; a resumed session just plays.
  try {
    const wantRadio = (new URLSearchParams(window.location.search).get('radio') || '').toLowerCase();
    if (['fullscreen', 'full', 'fs', '1', 'on'].includes(wantRadio)) {
      setFull(true);
      if (!(saved && saved.on && saved.tokenId)) writeScreen('▶ PRESS PLAY TO START THE RADIO');
    }
  } catch { /* noop */ }

  // --- attract mode: while off, invite the tap ----------------------------
  // First-ever visitors get the full treatment (pulsing display + cycling
  // messages); anyone who has tuned in before gets a calm single invitation.
  const EVER_ON_KEY = 'xtrata.radio.everon';
  const everOn = () => { try { return window.localStorage.getItem(EVER_ON_KEY) === '1'; } catch { return false; } };
  const ATTRACT_MESSAGES = [
    '\u25b6 TAP TO TUNE IN',
    '\u266a MUSIC LIVE FROM THE CHAIN',
    'EVERY SONG INSCRIBED FOREVER',
    '100% ON-CHAIN RADIO'
  ];
  let attractSlot = 0;
  const attractTick = () => {
    if (on || !screenText) return;        // engine owns the screen while on
    if (!everOn()) {
      screenText.textContent = ATTRACT_MESSAGES[attractSlot % ATTRACT_MESSAGES.length];
      attractSlot += 1;
    } else if (!screenText.textContent) {
      screenText.textContent = '\u25b6 TAP TO TUNE IN';
    }
  };
  const applyAttract = () => {
    const off = !on;
    root.classList.toggle('is-attract', off);
    root.classList.toggle('is-attract--strong', off && !everOn());
    if (off) attractTick();
  };
  window.setInterval(() => { if (!on) attractTick(); }, 3600);
  listeners.add((snap) => {
    if (snap.on) { try { window.localStorage.setItem(EVER_ON_KEY, '1'); } catch { /* noop */ } }
    applyAttract();
  });
  applyAttract();

  const chainLike = root.querySelector('.xtrata-radio__chain-like');
  const walletSession = createWalletSessionStore();
  // A passkey-only listener has no Stacks wallet: the pay-per-play panel (when it is running) offers the
  // listening address as the identity, so the heart and likes list follow it.
  const likeIdentity = () => {
    const session = walletSession.load();
    // The panel only offers an identity while it runs passkey-only (no connected, invited wallet), so it wins then.
    const listening = typeof window.XtrataRadioListeningIdentity === 'function' ? window.XtrataRadioListeningIdentity() : undefined;
    if (typeof listening === 'string' && listening) return {...session, isConnected: true, network: 'mainnet', address: listening};
    return session;
  };
  chainState = createRadioOnchainState({wallet: likeIdentity, metadata: id => trackCache.get(String(id)), changed: () => {
    likes = chainState.snapshot().likes.slice(); emit();
  }});
  // force: skip the 60s throttle (focus/visibility) but still respect a failure backoff. manual: explicit user/wallet action, always runs.
  const refreshChainLikes = (force = false, manual = false) => { void chainState.refresh(force, manual); };
  window.addEventListener('focus', () => refreshChainLikes(true));
  window.addEventListener('xtrata:wallet-changed', () => refreshChainLikes(true, true));
  window.addEventListener('storage', event => {
    if (event.key === null || event.key === 'xtrata.v15.1.wallet.session' || event.key === LIKES_KEY || event.key?.startsWith('xtrata.radio.chain.pending:')) refreshChainLikes(true, true);
  });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshChainLikes(true); });
  window.setInterval(() => { if (!document.hidden) refreshChainLikes(); }, 15000);
  refreshChainLikes();
  chainLike?.addEventListener('click', event => {
    event.preventDefault(); event.stopPropagation(); openOnchainLikes(nowPlaying?.tokenId);
  });
  const statsLink = root.querySelector('.xtrata-radio__stats');
  statsLink?.addEventListener('click', event => event.stopPropagation());
  let statsRows = null;
  let statsAt = 0;
  let statsLoading = false;
  const updateStats = snap => {
    const id = snap.nowPlaying?.tokenId;
    if (chainLike) {
      const saved = loadLikes();
      const confirmed = chainState.snapshot();
      const count = confirmed.status === 'ready' && Array.isArray(saved) ? new Set(saved.filter(l => l && !confirmed.likes.some(c => c.tokenId === String(l.tokenId))).map(l => String(l.tokenId))).size : 0;
      chainLike.href = count ? '/radio/endorse?import=1' : '/radio/endorse' + (id ? '?id=' + encodeURIComponent(id) : '');
      chainLike.textContent = count ? 'IMPORT ' + count + ' FAVOURITES ↗' : 'ON-CHAIN ♥';
      chainLike.title = count ? 'Review saved local favourites for on-chain likes. Wallet approval and network fees apply.' : 'Manage confirmed on-chain likes';
    }
    if (!statsLink) return;
    statsLink.href = '/radio/catalogue' + (id ? '?id=' + encodeURIComponent(id) : '');
    const row = statsRows?.find(item => String(item.id) === String(id));
    statsLink.textContent = row ? row.plays + ' PLAYS · STATS ↗' : 'SONG STATS ↗';
    if (!statsLoading && Date.now() - statsAt > 60000) {
      statsLoading = true; statsAt = Date.now();
      fetch('/radio/counts?range=all').then(response => response.ok ? response.json() : null)
        .then(data => { statsRows = data?.tracks || null; }).catch(() => {})
        .finally(() => { statsLoading = false; updateStats(stateSnapshot()); });
    }
  };
  listeners.add(updateStats);
  updateStats(stateSnapshot());

  // Explicit songs: every request for a specific song goes through playToken, so this is the one gate. On a device
  // that has not accepted the warning the page is asked first (it calls allowExplicit, then playToken again).
  const playAsked = api.playToken;
  api.playToken = (id) => { if (allowed(id) && askExplicit(id)) return; playAsked(id); };
  window.XtrataRadio = api;
  // Compile-time preview only. No discovery, signing or payment hook is enabled.
  if (import.meta.env.VITE_RADIO_SUPPORT_PREVIEW === 'true') {
    try { attachRadioSupport(document); } catch { /* support must never block radio */ }
  }
  return api;
};
