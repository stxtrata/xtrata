// session-formats.js — bridges for the 2025 browser sequencer prototypes.
//
// These files were saved by earlier standalone sequencers, not by an Audional or AudioNaut
// editor, so the legacy song bridge does not know them:
//
//   "Polyphonic Sequencer" (v6–v7), "Multi-Sequence Sequencer" (v3–v6),
//   "Multi-Channel Sequencer" (v2)   channels[] of sampler/synth rows, 64-step patterns
//   "Enhanced 64-Step Sequencer" (v1, and its unlabelled first saves)   one sample row + one synth row
//   "OrdSPD-Enhanced" (v5)           a 36-pad kit of on-chain and built-in sounds, no pattern
//
// The converter is pure: it reads the old document and writes a NEW document in the ordinary
// native format (audionaut-workstation/2), which then goes through the same validation and
// normalisation as any saved project. Nothing in the native load path changes, and a file that
// matched none of these shapes before is still not recognised here.
//
// What does not carry over is reported, never guessed: the prototypes' own synth engines
// (./mono-bass.js, ./wurlitzer.js…) were relative files on a dev server that no longer exist, so
// each synth row plays on the closest AudioNaut instrument with that instrument's default patch.

const STEPS = 64;
const MAX_CHANNELS = 64;
const NUM_INSTRUMENTS = 4;
const MAX_SEQUENCES = 64;
const DEFAULT_INSTRUMENTS = [
  ['Synth 1', 'jims10'],
  ['Synth 2', 'fm4'],
  ['Synth 3', 'vox'],
  ['Synth 4', 'pluck']
];
// the prototypes' engines → the nearest AudioNaut instrument
const SYNTH_MATCH = [
  [/rhodes|wurli|epiano|electric.?piano/i, 'tine', 'electric piano'],
  [/bass/i, 'jibass', 'bass'],
  [/organ/i, 'tonewheel', 'organ'],
  [/pluck/i, 'pluck', 'pluck'],
  [/./, 'jims10', 'subtractive synth']
];
const PROTOTYPE_APPS = new Set([
  'Polyphonic Sequencer',
  'Multi-Sequence Sequencer',
  'Multi-Channel Sequencer'
]);

const object = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
const text = (x, max = 24) => (typeof x === 'string' ? x.trim().slice(0, max) : '');
const midi = (n) => Number.isInteger(n) && n >= 0 && n <= 127;
const isAudioData = (v) => typeof v === 'string' && /^data:audio\/[\w.+-]+;base64,/i.test(v);
const ORDINAL = /^[a-f0-9]{64}i\d+$/i;

// Which bridge (if any) reads this document. Native and Audional-song documents never match:
// they carry a `format`, `projectSequences` or the compact numeric keys instead.
export function detectSessionFormat(doc) {
  if (!object(doc) || doc.format || doc.projectSequences || doc['14']) return null;
  if (PROTOTYPE_APPS.has(doc.app) && Array.isArray(doc.channels)) return 'multi-channel';
  if (
    Array.isArray(doc.channels) &&
    doc.channels.length &&
    doc.channels.every((c) => object(c) && (c.type === 'sampler' || c.type === 'synth')) &&
    doc.channels.some((c) => Array.isArray(c.patterns) || Array.isArray(c.steps))
  )
    return 'multi-channel';
  if (doc.app === 'Enhanced 64-Step Sequencer' || doc.meta?.app === 'Enhanced 64-Step Sequencer')
    return 'two-row';
  if (Array.isArray(doc.sampleSteps) && Array.isArray(doc.synthSteps)) return 'two-row';
  if (doc.app === 'OrdSPD-Enhanced' && Array.isArray(doc.pads)) return 'pad-kit';
  return null;
}

export function convertSessionDocument(doc, { filename = '' } = {}) {
  const kind = detectSessionFormat(doc);
  if (!kind) throw new Error('This JSON is not a supported Audional or AudioNaut project.');
  const warnings = [];
  const warn = (message) => warnings.includes(message) || warnings.push(message);
  const base = text(filename.replace(/\.json$/i, ''), 40);
  const out = {
    format: 'audionaut-workstation/2',
    projectName: base || 'Imported session',
    artistName: '',
    bpm: clampBpm(doc.bpm ?? doc.tempo?.bpm),
    swing: 0,
    masterVolume: 0.9,
    continuous: true,
    choke: false,
    fadeMs: 15,
    currentSequence: 0,
    playEmptySequences: false,
    channels: [],
    instruments: DEFAULT_INSTRUMENTS.map(([name, synthId]) => instrument(name, synthId)),
    sequences: []
  };
  const rows = []; // { patterns: [64 cells] per sequence } in channel order
  const synths = []; // { name, synthId, patterns } in instrument order
  substitutions = new Set();
  if (kind === 'multi-channel') readMultiChannel(doc, rows, synths, out, warn);
  else if (kind === 'two-row') readTwoRow(doc, rows, synths, out, warn);
  else readPadKit(doc, rows, out, warn);
  const note = synthNote();
  if (note) warn(note);

  if (rows.length > MAX_CHANNELS) {
    warn(`Only the first ${MAX_CHANNELS} sample rows were imported.`);
    rows.length = MAX_CHANNELS;
  }
  if (synths.length > NUM_INSTRUMENTS) {
    warn(`Only the first ${NUM_INSTRUMENTS} synth rows were imported (AudioNaut has ${NUM_INSTRUMENTS} instruments).`);
    synths.length = NUM_INSTRUMENTS;
  }
  synths.forEach((s, i) => (out.instruments[i] = instrument(s.name, s.synthId)));
  out.channels = rows.map((r) => r.channel);
  while (out.channels.length < 16) out.channels.push(channel(`Channel ${out.channels.length + 1}`));

  const count = Math.min(
    MAX_SEQUENCES,
    Math.max(1, ...rows.map((r) => r.patterns.length), ...synths.map((s) => s.patterns.length))
  );
  for (let q = 0; q < count; q++)
    out.sequences.push({
      steps: out.channels.map((_, ch) => rows[ch]?.patterns[q] || new Array(STEPS).fill(0)),
      notes: out.instruments.map((_, i) => synths[i]?.patterns[q] || [])
    });
  const events = out.sequences.reduce(
    (n, s) =>
      n + s.steps.reduce((m, r) => m + r.filter(Boolean).length, 0) +
      s.notes.reduce((m, r) => m + r.length, 0),
    0
  );
  if (!events) warn('The file has no pattern: its sounds are loaded on an empty grid.');
  return { document: out, report: { kind, app: appName(doc, kind), warnings, events } };
}

function appName(doc, kind) {
  return text(doc.app || doc.meta?.app, 60) ||
    (kind === 'two-row' ? 'Enhanced 64-Step Sequencer' : kind === 'pad-kit' ? 'OrdSPD' : 'browser sequencer');
}

function clampBpm(v) {
  const n = Number(v);
  return Number.isFinite(n) && n >= 20 && n <= 300 ? n : 120;
}

function instrument(name, synthId) {
  return { name: text(name) || 'Synth', synthId, params: null, volume: 0.8, mute: false, solo: false };
}

function channel(name, source = null, extra = {}) {
  return {
    name: text(name) || 'Channel',
    source,
    sampleName: source?.label || '',
    volume: source ? 0.7 : 0.9, // imported one-shots were not gain-staged for this mixer
    pitch: 1,
    reverse: false,
    mute: false,
    solo: false,
    trimStart: 0,
    trimEnd: 1,
    fx: {},
    inserts: [],
    ...extra
  };
}

// A step row saved as an array, or (Polyphonic Sequencer) as an object keyed "0".."63".
function cells(row) {
  if (Array.isArray(row)) return row.slice(0, STEPS);
  if (object(row)) return Array.from({ length: STEPS }, (_, i) => row[i] ?? row[String(i)]);
  return [];
}

function hits(row) {
  const c = cells(row);
  return Array.from({ length: STEPS }, (_, i) => {
    const v = c[i];
    if (v === true) return 1;
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? Math.min(1, n) : 0;
  });
}

// Synth rows: -1 / null / [] is a rest, a MIDI number is a note, an array is a chord.
// Each note lasts one step, as the prototypes retriggered every step.
function notes(row, warn) {
  const out = [];
  cells(row).forEach((v, step) => {
    const list = Array.isArray(v) ? v : [v];
    for (const pitch of list) {
      if (pitch == null || pitch === -1 || pitch === 0 || pitch === false) continue;
      if (midi(pitch)) out.push({ step, dur: 1, pitch, vel: 0.8 });
      else warn('Some synth steps held values that are not MIDI notes and were skipped.');
    }
  });
  return out;
}

function sampleSource(c, warn) {
  const s = object(c.sample) ? c.sample : object(c.instrument?.state?.custom?.source) ? c.instrument.state.custom.source : null;
  const data = s?.dataUrl ?? s?.dataBase64;
  if (isAudioData(data)) return { type: 'file', value: data, label: text(s.name, 60) || 'Imported sample' };
  warn('Some sample rows were saved without their audio; their patterns are kept on empty channels.');
  return null;
}

function synthFor(c, warn) {
  const engine = [c.synthParams?.type, c.synthModule?.url, c.instrument?.state?.moduleId, c.instrument?.url, c.name]
    .filter((x) => typeof x === 'string')
    .join(' ');
  const [, id, label] = SYNTH_MATCH.find(([re]) => re.test(engine)) || SYNTH_MATCH.at(-1);
  const named = text(c.synthModule?.url || c.synthParams?.type || c.instrument?.state?.moduleId, 40)
    .replace(/^\.\/|\.js$/g, '');
  substitutions.add(named ? `${named} → ${label}` : label);
  return id;
}
let substitutions = new Set();
function synthNote() {
  const list = [...substitutions];
  substitutions = new Set();
  return list.length
    ? `The original synth engines were not saved in the file, so synth rows play on AudioNaut instruments with default sounds (${list.join(', ')}).`
    : '';
}

function patternsOf(c) {
  if (Array.isArray(c.patterns) && c.patterns.length) return c.patterns.slice(0, MAX_SEQUENCES);
  if (Array.isArray(c.steps) || object(c.steps)) return [c.steps];
  return [];
}

function readMultiChannel(doc, rows, synths, out, warn) {
  for (const c of doc.channels) {
    if (!object(c)) continue;
    const pats = patternsOf(c);
    if (c.type === 'synth') {
      synths.push({ name: c.name, synthId: synthFor(c, warn), patterns: pats.map((p) => notes(p, warn)) });
    } else if (c.type === 'sampler') {
      const source = sampleSource(c, warn);
      const gain = Number(c.instrument?.state?.params?.gain);
      rows.push({
        channel: channel(c.name || source?.label, source, Number.isFinite(gain) && gain >= 0 && gain <= 1 ? { volume: 0.7 * gain } : {}),
        patterns: pats.map(hits)
      });
    }
  }
  if (Number(doc.numSequences) > 1 && rows.every((r) => r.patterns.length < 2) && synths.every((s) => s.patterns.length < 2))
    warn('The file names more sequences than it saved; only the saved patterns were imported.');
}

function readTwoRow(doc, rows, synths, out, warn) {
  const sampleSteps = doc.steps?.sample ?? doc.sampleSteps ?? doc.patterns?.sampleSteps ?? [];
  const synthSteps = doc.steps?.synth ?? doc.synthSteps ?? doc.patterns?.synthSteps ?? [];
  const source = sampleSource({ sample: object(doc.sample) ? doc.sample : null }, warn);
  rows.push({ channel: channel(source?.label?.replace(/\.\w+$/, '') || 'Sample', source), patterns: [hits(sampleSteps)] });
  substitutions.add('subtractive synth');
  synths.push({ name: 'Synth', synthId: 'jims10', patterns: [notes(synthSteps, warn)] });
}

function readPadKit(doc, rows, out, warn) {
  out.swing = Number.isFinite(+doc.swing) ? Math.max(0, Math.min(1, +doc.swing / 100)) : 0;
  let skipped = 0;
  doc.pads.forEach((p, i) => {
    if (!object(p) || typeof p.sampleKey !== 'string') return;
    const m = /^ord:(.+)$/.exec(p.sampleKey);
    if (!m || !ORDINAL.test(m[1])) {
      skipped++;
      return;
    }
    const label = text(p.sampleName, 60) || `Pad ${i + 1}`;
    const vol = Number(p.vol);
    const trimStart = Number(p.trimS), trimEnd = Number(p.trimE);
    const trim = Number.isFinite(trimStart) && Number.isFinite(trimEnd) && trimStart >= 0 && trimEnd <= 1 && trimStart < trimEnd;
    rows.push({
      channel: channel(`${label}`, { type: 'ordinal', value: m[1].toLowerCase(), label }, {
        volume: 0.7 * (Number.isFinite(vol) ? Math.max(0, Math.min(1, vol)) : 1),
        reverse: !!p.reverse,
        mute: !!p.mute,
        ...(trim && { trimStart, trimEnd })
      }),
      patterns: []
    });
  });
  if (skipped) warn(`${skipped} pad(s) used OrdSPD's own built-in synth sounds, which AudioNaut does not have; they were left out.`);
  if (doc.pads.some((p) => object(p) && p.sampleKey && (p.pitch || p.loopExp)))
    warn('Pad pitch and loop settings were left at their defaults: their units are specific to OrdSPD.');
}
