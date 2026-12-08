// Review fixes, first pass (Dec 2026):
//   1. Live edits (faders, knobs, routing, effects) keep the compiled playback plan;
//      musical edits (steps, trims, mute, tempo) still rebuild it.
//   2. Deleting a Mixer bus is fully undoable, including the tracks routed to it.
//   3. Mixer levels above +3.5 dB survive save and reopen.
//   4. Switching instrument while the roll edits a timeline MIDI clip leaves clip
//      editing, so new notes go to the instrument that is shown.
//   5. Stoploss no longer adds the native compressor's hidden makeup gain: quiet
//      material passes at unity and loud material stays at its ceiling.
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

  const errors = logs.filter((line) => /pageerror|error:/.test(line) && !/Web MIDI|MIDI access|requestMIDIAccess|Permission/i.test(line));
  ok(errors.length === 0, `No page errors (${errors.join(' | ')})`);
  console.log(`PASS ${checks} review-fix checks (${ED})`);
} finally {
  await b.close(); srv.close();
}
