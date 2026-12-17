#!/usr/bin/env node
/**
 * Paid plays, version 2: the whole of Part A on Stacks TESTNET, with throwaway wallets made by this script, and the
 * measurements the brief asks for. (docs/music/PLAYS-V2-HOUSE-PLAYS-BRIEF.md Part A, docs/music/PLAYS-V2-DRAFT.md.)
 *
 *   cd xtrata-2.0/contracts/clarinet
 *   node scripts/plays-v2-testnet-rehearsal.mjs            # run, or carry on from where it stopped
 *   node scripts/plays-v2-testnet-rehearsal.mjs --dry      # build every transaction and print its size; touches no network
 *   node scripts/plays-v2-testnet-rehearsal.mjs --sim      # execution cost in the local simulation: one version 1 play, then
 *                                                          # version 2 at 1, 6, 10 and 25 plays; touches no network
 *   node scripts/plays-v2-testnet-rehearsal.mjs --fresh    # forget the saved wallets and start again
 *
 * It never touches mainnet: every transaction is built for testnet, the API must answer with testnet's network id, and
 * its address must not look like a mainnet one. The wallets are random keys made here, funded from the public testnet
 * faucet, and kept only in a file in the system temp folder (never in the repo). They hold testnet coins, which are
 * worth nothing. No personal, deployer or sponsor wallet is read or used.
 *
 * What it does, in order:
 *   1. makes the wallets: xtrata (stands in for the project wallet and owns the contract), two artists, a listener, a
 *      house wallet, a payout address, a new owner, a wallet that runs out of money, a wallet for the one transaction
 *      that is too big, and one wallet per measurement
 *   2. gets testnet STX from the faucet
 *   3. deploys the Xtrata core as the repo's simulation uses it, version 1 of paid plays under its mainnet NAME (the
 *      stand-in `get-total-all` needs), version 2 from contracts/drafts under the name it would have on mainnet (so
 *      every transaction is byte for byte the size it would be there), and a pass-through contract
 *   4. inscribes three songs and walks through every rule in Part A: the starting settings, the first live setting,
 *      the same song several times, payout addresses (set, moved away, returned, cleared), a payout address equal to
 *      the payer (u113), the other skips (u104, u105, u106), a rate cut and a rise, `batch` lowered under a signed
 *      settlement, 26 plays, running out of money part-way, the source tag, and the two-step owner handover
 *   5. measures 1, 6, 10 and 25 plays, each at the 300 fee and at exactly its byte size as the fee: the real bytes, the
 *      execution cost the chain charged, and how long each took to confirm. ROUNDS of them, all sent together, each
 *      from its own wallet so one slow transaction cannot hold up another
 *   6. reads the totals back from the chain and writes a report (JSON and a table) next to the saved wallets
 *
 * STACKS_API     the testnet API to use (default https://api.testnet.hiro.so)
 * HIRO_API_KEY   optional key for that API (sent as x-api-key); without one, requests are spaced out
 * FEE_RATE       microSTX per byte offered for the set-up steps (default 1: the floor)
 * ROUNDS         how many times each size is measured (default 3)
 * CLARITY        Clarity version version 2 is deployed as: 4 (default) or 3
 * POLL_MS        how often it looks for confirmations (default 3000); the confirmation times are only that precise
 */
import { createHash, randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  Cl, ClarityVersion, Pc, PostConditionMode, cvToHex, cvToJSON, hexToCV, makeContractCall, makeContractDeploy, makeSTXTokenTransfer, privateKeyToAddress
} from '@stacks/transactions';

const HERE = dirname(fileURLToPath(import.meta.url));
const CLARINET = join(HERE, '..');
const APP = join(CLARINET, '..', '..');
const DRY = process.argv.includes('--dry');
const SIM = process.argv.includes('--sim');
const API = (process.env.STACKS_API || 'https://api.testnet.hiro.so').replace(/\/+$/, '');
const API_KEY = process.env.HIRO_API_KEY || '';
const RATE = Number(process.env.FEE_RATE || 1);
const ROUNDS = Math.max(1, Math.floor(Number(process.env.ROUNDS || 3)));
const CLARITY = Number(process.env.CLARITY || 4) === 3 ? ClarityVersion.Clarity3 : ClarityVersion.Clarity4;
const POLL = Math.max(250, Number(process.env.POLL_MS || 3000));
const STATE_DIR = join(tmpdir(), 'xtrata-plays-v2-rehearsal');
const STATE = join(STATE_DIR, 'state.json');
const MAINNET = 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X';
const TESTNET_ID = 0x80000000;
const PLAYS = 'xtrata-radio-plays-v2-0';   // the name version 2 would have on mainnet: the same name is the same size
const PLAYS_V1 = 'xtrata-radio-plays-v1-0'; // version 1's mainnet name, which version 2 calls by name
const CORE = 'xtrata-v3-2-3';
const PROXY = 'plays-v2-pass-through';
const PLAYER_FEE = 300;                     // DEFAULT_PLAY_FEE in src/lib/listening-wallet/policy.ts
const LISTENER_COST = 350;                  // what a play costs a listener today: that fee and 50 to the holder
const SIZES = [1, 6, 10, 25];
/** The rows of the table in the brief ("What each batch size pays") that this run measures. */
const BRIEF = {
  1: { bytes: 240, holder300: 50, mining300: 300, holderMin: 110, miningMin: 240 },
  6: { bytes: 265, holder300: 300, mining300: 50, holderMin: 305, miningMin: 44 },
  10: { bytes: 285, holder300: 320, mining300: 30, holderMin: 321, miningMin: 29 },
  25: { bytes: 360, holder300: 335, mining300: 14, holderMin: 335, miningMin: 14 }
};
if (/mainnet|api\.hiro\.so/i.test(API)) { console.error('Refusing: STACKS_API looks like mainnet. This script is for testnet only.'); process.exit(1); }
if (process.argv.includes('--fresh')) rmSync(STATE_DIR, { recursive: true, force: true });

const log = (...a) => console.log(...a);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sha = (b) => createHash('sha256').update(b).digest();
/** Xtrata's hash of a file: a chain over its chunks, starting from 32 zero bytes. */
const xtrataHash = (chunks) => chunks.reduce((h, c) => sha(Buffer.concat([h, c])), Buffer.alloc(32));
const bytesOf = (tx) => { const s = tx.serialize(); return typeof s === 'string' ? Buffer.from(s, 'hex') : Buffer.from(s); };
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
/** max rate (2) + source (1) + receipt (16) + core (1) and song id (4) per play. A play is [song id] or [song id, core]. */
const pack = (plays, receipt, maxRate, source) => Buffer.concat([Buffer.from([maxRate >> 8, maxRate & 255, source]), Buffer.from(receipt, 'hex'),
  ...plays.map(([id, core = 3]) => { const b = Buffer.alloc(5); b[0] = core; b.writeUInt32BE(id, 1); return b; })]);

// ---------------------------------------------------------------- --sim: execution cost in the local simulation, no network
if (SIM) {
  const { initSimnet } = await import('@stacks/clarinet-sdk');
  process.chdir(CLARINET);
  const say = console.log;
  console.log = () => {}; // the simulation prints every event a contract emits
  const simnet = await initSimnet('./Clarinet.toml', false, { trackCosts: true, trackCoverage: false });
  const a = simnet.getAccounts(), admin = a.get('deployer'), alice = a.get('wallet_1'), bob = a.get('wallet_2'), carol = a.get('wallet_3');
  const ok = (r, what) => {
    if (r.result.type !== 'ok' && r.result.type !== 'true') throw new Error(`${what} failed in the simulation: ${JSON.stringify(r.result, (k, v) => (typeof v === 'bigint' ? String(v) : v))}`);
    return r;
  };
  // The same sources and names as the testnet run: the core from the simulation, version 1 as a stand-in, version 2 from drafts.
  const source = (f) => readFileSync(join(APP, 'contracts', f), 'utf8').replaceAll(MAINNET, admin);
  ok(simnet.deployContract(PLAYS_V1, source('live/xtrata-radio-plays-v1.0.clar'), { clarityVersion: 4 }, admin), 'deploying version 1');
  ok(simnet.deployContract(PLAYS, source('drafts/xtrata-radio-plays-v2.0.clar'), { clarityVersion: CLARITY }, admin), 'deploying version 2');
  ok(simnet.callPublicFn(CORE, 'set-paused', [Cl.bool(false)], admin), 'unpausing the core');
  const inscribe = (label, artist) => {
    const data = Buffer.from(`plays v2 simulation: song ${label}`);
    const r = ok(simnet.callPublicFn(CORE, 'mint-single-tx', [Cl.buffer(xtrataHash([data])), Cl.stringAscii('audio/mpeg'), Cl.uint(data.length), Cl.list([Cl.buffer(data)]), Cl.stringAscii(`data:audio/mpeg,simulation-${label}`)], artist), `inscribing song ${label}`);
    return Number(r.result.value.value['token-id'].value);
  };
  const A = inscribe('A', alice), B = inscribe('B', carol);
  ok(simnet.callPublicFn(PLAYS, 'set-settings', [Cl.uint(300), Cl.uint(6)], admin), 'the first live setting');
  const receipt = (label) => sha(Buffer.from(`plays-v2-simulation:${label}`)).subarray(0, 16);
  const old = ok(simnet.callPublicFn(PLAYS_V1, 'play', [Cl.uint(3), Cl.uint(A), Cl.buffer(receipt('v1'))], bob), 'a version 1 play');
  const rows = [{ what: 'Version 1, one play', plays: 1, fee: PLAYER_FEE, cost: old.costs.total }];
  let limit = old.costs.limit;
  for (const n of SIZES) {
    // The settlement the testnet run measures: the two songs in turn, at the fee a player would pay (300, or its size if larger).
    const r = ok(simnet.callPublicFn(PLAYS, 'settle-packed', [Cl.buffer(pack(Array.from({ length: n }, (_, i) => [i % 2 ? B : A]), receipt(n).toString('hex'), 300, 0))], bob), `${plural(n, 'play')}`);
    rows.push({ what: `Version 2, ${plural(n, 'play')}`, plays: n, fee: Math.max(PLAYER_FEE, BRIEF[n].bytes), cost: r.costs.total });
    limit = r.costs.limit;
  }
  console.log = say;
  const KINDS = [['runtime', 'runtime'], ['readCount', 'reads'], ['readLength', 'read bytes'], ['writeCount', 'writes'], ['writeLength', 'written bytes']];
  /** The largest share of one block's limits a transaction uses: how much of a block it takes up. */
  const share = (cost) => KINDS.map(([k, label]) => ({ part: cost[k] / limit[k], label })).sort((x, y) => y.part - x.part)[0];
  /** Fee for each unit of that work, which is what a miner filling a block compares. */
  const feeForWork = (row) => row.fee / share(row.cost).part;
  const num = (x) => x.toLocaleString('en');
  log(`Execution cost in the local simulation (version 2 as Clarity ${CLARITY}; no network was touched)\n`);
  log('| Settlement | Runtime | Reads | Read bytes | Writes | Written bytes | Largest share of a block | Fee | Fee for the work, against a version 1 play |');
  log('|---|---|---|---|---|---|---|---|---|');
  for (const row of rows) {
    const s = share(row.cost);
    row.share = s.part; row.shareOf = s.label; row.timesLessFeeForWork = Math.round(10 * feeForWork(rows[0]) / feeForWork(row)) / 10;
    log(`| ${row.what} | ${num(row.cost.runtime)} | ${row.cost.readCount} | ${num(row.cost.readLength)} | ${row.cost.writeCount} | ${num(row.cost.writeLength)} | ${(100 * s.part).toFixed(2)}% (${s.label}) | ${row.fee} | ${row === rows[0] ? 'the same' : row.timesLessFeeForWork + ' times less'} |`);
  }
  log(`\nA block's limits: ${KINDS.map(([k, label]) => `${label} ${num(limit[k])}`).join(', ')}.`);
  mkdirSync(STATE_DIR, { recursive: true });
  const out = join(STATE_DIR, 'sim.json');
  writeFileSync(out, JSON.stringify({ when: new Date().toISOString(), clarity: CLARITY, limit, rows }, null, 2));
  log(`Saved: ${out}`);
  process.exit(0);
}

// ---------------------------------------------------------------- state: wallets and progress, in the temp folder only
mkdirSync(STATE_DIR, { recursive: true });
const state = !DRY && existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : { keys: {}, done: {}, pending: {}, nonces: {}, moments: {} };
state.pending ??= {};
state.moments ??= {};
state.run ??= randomBytes(8).toString('hex');
const save = () => { if (!DRY) writeFileSync(STATE, JSON.stringify(state, (k, v) => (typeof v === 'bigint' ? v.toString() : v), 2), { mode: 0o600 }); };
const key = (name) => (state.keys[name] ??= randomBytes(32).toString('hex') + '01');
const addr = (name) => privateKeyToAddress(key(name), 'testnet');
const measurer = (n, mode) => `m-${n}-${mode}`; // mode: '300' (the player's fee) or 'min' (the transaction's own size)
const MEASURERS = SIZES.flatMap((n) => [measurer(n, '300'), measurer(n, 'min')]);
for (const n of ['xtrata', 'artist-1', 'artist-2', 'listener', 'house', 'payout', 'new-owner', 'poor', 'over', ...MEASURERS]) key(n);
save();
const X = addr('xtrata');
const nameOf = (a) => Object.keys(state.keys).find((n) => addr(n) === a) ?? a;

// ---------------------------------------------------------------- the chain
let lastCall = 0;
const GAP = Number(process.env.API_GAP_MS || (API_KEY ? 150 : 1300)); // keeps an unkeyed run under the public rate limit
async function api(path, init = {}) {
  for (let attempt = 0; ; attempt++) {
    const wait = lastCall + GAP - Date.now();
    lastCall = Date.now() + Math.max(0, wait);
    if (wait > 0) await sleep(wait);
    try {
      const r = await fetch(API + path, API_KEY ? { ...init, headers: { ...init.headers, 'x-api-key': API_KEY } } : init);
      if (r.status === 429 || r.status >= 500) throw new Error('http ' + r.status);
      return r;
    } catch (e) { if (attempt >= 6) throw new Error(`Cannot reach ${API}${path}: ${e.message}`); await sleep(2000 * (attempt + 1)); }
  }
}
const getJson = async (path) => { const r = await api(path); return r.ok ? r.json() : null; };
const balance = async (a) => DRY ? 0n : BigInt((await getJson(`/extended/v1/address/${a}/stx`))?.balance ?? 0);
async function nextNonce(name) {
  if (DRY) return (state.nonces[name] = (state.nonces[name] ?? -1) + 1);
  const j = await getJson(`/extended/v1/address/${addr(name)}/nonces`);
  return Math.max(Number(j?.possible_next_nonce ?? 0), (state.nonces[name] ?? -1) + 1);
}
async function read(contract, fn, args = []) {
  const r = await api(`/v2/contracts/call-read/${X}/${contract}/${fn}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ sender: X, arguments: args.map((a) => cvToHex(a)) }) });
  const j = await r.json();
  if (!j.okay) throw new Error(`read ${contract}.${fn} failed: ${j.cause}`);
  return cvToJSON(hexToCV(j.result));
}

/** One watcher for every transaction in flight: a single request a tick, however many are waiting. */
const watching = new Map();
let watcher = null, askTogether = true;
async function tick() {
  const ids = [...watching.keys()];
  let found = null;
  if (askTogether && ids.length > 1) {
    const r = await api('/extended/v1/tx/multiple?' + ids.map((t) => 'tx_id=' + t).join('&')).catch(() => null);
    const j = r?.ok ? await r.json().catch(() => null) : null;
    if (j && ids.some((t) => j[t] && typeof j[t].found === 'boolean')) found = Object.fromEntries(ids.map((t) => [t, j[t]?.found ? j[t].result : null]));
    else askTogether = false; // this API does not answer that way: ask for each one from now on
  }
  if (!found) { found = {}; for (const t of ids) found[t] = await getJson(`/extended/v1/tx/${t}`); }
  for (const t of ids) {
    const tx = found[t], w = watching.get(t);
    if (tx?.tx_status === 'pending') w.receipt ??= tx.receipt_time;
    if (tx?.tx_status && tx.tx_status !== 'pending') { watching.delete(t); w.resolve({ tx, seenAt: Date.now(), receipt: w.receipt }); }
    else if (Date.now() - w.since > w.patience) { watching.delete(t); w.reject(new Error(`Transaction ${t} did not confirm in ${Math.round(w.patience / 60_000)} minutes. Run the script again to carry on.`)); }
  }
}
function waitFor(txid, patience = 30 * 60_000) {
  const p = new Promise((resolve, reject) => watching.set(txid, { resolve, reject, since: Date.now(), patience }));
  watcher ??= (async () => { while (watching.size) { await tick().catch(() => {}); await sleep(POLL); } watcher = null; })();
  return p;
}

/** A wallet's transactions are numbered in order, so choosing a number and sending happen one at a time for each wallet. */
const queues = new Map();
const inTurn = (who, fn) => { const run = (queues.get(who) ?? Promise.resolve()).then(fn, fn); queues.set(who, run.catch(() => {})); return run; };

const steps = () => Object.values(state.done);
/**
 * One step: build the transaction (once to learn its size, then with its fee), send it, wait for it, and note what it
 * cost. A step that already finished in an earlier run is skipped, and one that was sent but not seen to confirm is
 * waited for again, not sent twice. A step that ends some other way than expected stops the run.
 *   fee     'size' (default): its byte size x FEE_RATE, doubled if the node says that is too low
 *           'player': what a player pays, the 300 default or the transaction's size where that is larger
 *           a number or (size) => number: exactly that, never raised (the measurements)
 *   expect  'success', 'abort_by_response', or 'any': whatever happens is recorded and the caller judges it (used where
 *           the node is expected to refuse the transaction outright)
 *   result  a pattern the result written on chain must match
 *   patience  how long to wait for it to confirm; with expect 'any', running out is recorded as 'not mined'
 */
async function step(id, title, who, build, { fee = 'size', expect = 'success', result, patience } = {}) {
  if (state.done[id]) { log(`  = ${title} (done earlier)`); return state.done[id]; }
  const finish = (rec) => { state.done[id] = rec; delete state.pending[id]; save(); return rec; };
  const sent = state.pending[id] ?? await inTurn(who, async () => {
    const nonce = await nextNonce(who);
    const size = bytesOf(await build({ fee: 0, nonce })).length;
    let offer = fee === 'size' ? Math.max(180, Math.ceil(size * RATE)) : fee === 'player' ? Math.max(PLAYER_FEE, size) : typeof fee === 'function' ? fee(size) : fee;
    if (DRY) return { id, title, who, bytes: size, fee: offer, status: expect === 'any' ? 'would be refused' : 'not sent' };
    for (let attempt = 0; ; attempt++) {
      const r = await api('/v2/transactions', { method: 'POST', headers: { 'content-type': 'application/octet-stream' }, body: bytesOf(await build({ fee: offer, nonce })) });
      const text = await r.text();
      if (r.ok) {
        const txid = '0x' + JSON.parse(text).replace(/^0x/, '');
        state.nonces[who] = nonce;
        save();
        log(`  > ${title}: sent ${txid} (${size} bytes, fee ${offer})`);
        return (state.pending[id] = { id, title, who, txid, bytes: size, fee: offer, sentAt: Date.now() });
      }
      if (fee === 'size' && /FeeTooLow/i.test(text) && attempt < 5) { offer *= 2; log(`    fee too low, offering ${offer}`); continue; }
      return { id, title, who, bytes: size, fee: offer, status: 'refused', refusal: text.slice(0, 300) };
    }
  });
  if (DRY) { log(`  ~ ${title}: ${sent.bytes} bytes, fee ${sent.fee}`); return (state.done[id] = sent); }
  if (sent.status === 'refused') {
    log(`  x ${title}: the node refused it (${sent.bytes} bytes, fee ${sent.fee}): ${sent.refusal}`);
    if (expect !== 'any') throw new Error(`${title}: the node refused it: ${sent.refusal}`);
    return finish(sent);
  }
  save();
  const waited = await waitFor(sent.txid, patience).catch((e) => { if (expect === 'any') return null; throw e; });
  if (!waited) { log(`  ? ${title}: the node took it but it was not mined in time`); return finish({ ...sent, status: 'not mined' }); }
  const { tx: seen, seenAt, receipt } = waited;
  const done = (await getJson(`/extended/v1/tx/${sent.txid}?event_limit=100`)) ?? seen;
  const events = done.events ?? [];
  const rec = {
    ...sent, status: done.tx_status, result: done.tx_result?.repr, feePaid: Number(done.fee_rate),
    transfers: events.filter((e) => e.event_type === 'stx_asset' && e.asset?.asset_event_type === 'transfer').map((e) => ({ from: e.asset.sender, to: e.asset.recipient, amount: Number(e.asset.amount) })),
    prints: events.filter((e) => e.event_type === 'smart_contract_log').map((e) => e.contract_log?.value?.repr ?? ''),
    eventCount: done.event_count,
    cost: { runtime: done.execution_cost_runtime, readCount: done.execution_cost_read_count, readLength: done.execution_cost_read_length, writeCount: done.execution_cost_write_count, writeLength: done.execution_cost_write_length },
    block: done.block_height, blockTime: done.block_time ?? done.burn_block_time, receiptTime: receipt,
    chainSeconds: receipt && done.block_time ? done.block_time - receipt : undefined, // the node's own clocks: mined minus received
    seconds: Math.round((seenAt - sent.sentAt) / 100) / 10 // from sending to this script seeing it confirmed (it looks every POLL_MS)
  };
  const ok = expect === 'any' || rec.status === expect;
  log(`    ${rec.status} ${rec.result ?? ''} (${rec.seconds}s)`);
  if (!ok || (result && !result.test(rec.result ?? ''))) {
    // Kept for looking at, but not as done: the next run tries the step again.
    (state.failed ??= {})[id] = rec; delete state.pending[id]; save();
    throw new Error(`${title}: expected ${expect}${result ? ' ' + result : ''}, got ${rec.status} ${rec.result ?? ''}`);
  }
  return finish(rec);
}
const common = (who, o) => ({ senderKey: key(who), network: 'testnet', fee: o.fee, nonce: o.nonce });
const deploy = (id, who, contractName, codeBody, clarityVersion) => step(id, `deploy ${contractName}`, who, (o) =>
  makeContractDeploy({ ...common(who, o), contractName, codeBody, clarityVersion, postConditionMode: PostConditionMode.Allow }));
const call = (id, title, who, contractName, functionName, functionArgs, opts) => step(id, title, who, (o) =>
  makeContractCall({ ...common(who, o), contractAddress: X, contractName, functionName, functionArgs, postConditionMode: PostConditionMode.Allow, postConditions: [] }), opts);
const send = (id, title, who, recipient, amount) => step(id, title, who, (o) => makeSTXTokenTransfer({ ...common(who, o), recipient, amount }));

// ---------------------------------------------------------------- a settlement, exactly as a player would send it
/** A receipt nobody has used: fresh for every run, the same if a step is repeated on purpose. */
const receiptFor = (label) => sha(Buffer.from(`plays-v2-rehearsal:${state.run}:${label}`)).subarray(0, 16).toString('hex');
/** settle-packed in Deny mode with one post-condition: at most plays x the signed maximum may leave (settleCallOptions in settle.ts). */
const settleTx = (who, plays, receipt, maxRate, source) => (o) => makeContractCall({
  ...common(who, o), contractAddress: X, contractName: PLAYS, functionName: 'settle-packed', functionArgs: [Cl.buffer(pack(plays, receipt, maxRate, source))],
  postConditionMode: PostConditionMode.Deny, postConditions: [Pc.principal(addr(who)).willSendLte(plays.length * maxRate).ustx()]
});
const checks = [];
const check = (what, ok, detail = '') => { checks.push({ what, ok: !!ok, detail: String(detail) }); log(`  ${ok ? 'OK  ' : 'FAIL'} ${what}${detail ? ' — ' + detail : ''}`); };
/**
 * Checks that read the chain as it stands at one point in the run (the settings just after deploying, say). They are
 * made once and kept: a later run repeats them from the record, because by then the chain has moved on.
 */
async function moment(id, look) {
  if (DRY) return;
  if (state.moments[id]) { for (const c of state.moments[id]) check(c.what, c.ok, c.detail); return; }
  const from = checks.length;
  await look();
  state.moments[id] = checks.slice(from);
  save();
}
/**
 * A settlement that should go through. `pays` says who must receive what, play by play: [song, recipient wallet, amount],
 * in order, for each play that is paid. `skips` are the reasons for the plays that are not, in order.
 */
async function settle(id, title, who, plays, { max = 300, source = 0, fee = 'player', pays = [], skips = [], receipt = id } = {}) {
  const amount = pays.reduce((s, p) => s + p[2], 0);
  const rec = await step(id, title, who, settleTx(who, plays, receiptFor(receipt), max, source), { fee });
  rec.paid = pays.map(([song]) => song);
  rec.payer = who;
  if (DRY) return rec;
  const want = `(ok (tuple (amount u${amount}) (paid u${pays.length}) (skipped u${plays.length - pays.length})))`;
  const got = rec.transfers.map((t) => `${nameOf(t.to)} ${t.amount}`), owed = pays.map((p) => `${p[1]} ${p[2]}`);
  const reasons = rec.prints.filter((p) => p.includes('radio-play-skipped')).map((p) => Number(/\(why u(\d+)\)/.exec(p)?.[1]));
  check(`${title}: the chain's answer`, rec.result === want, rec.result);
  check(`${title}: each payment went to the right address`, JSON.stringify(got) === JSON.stringify(owed) && rec.transfers.every((t) => t.from === addr(who)), got.join(', ') || 'no payments');
  if (skips.length || reasons.length) check(`${title}: the skipped plays give their reasons`, JSON.stringify(reasons) === JSON.stringify(skips), reasons.map((r) => 'u' + r).join(', '));
  check(`${title}: every event carries source ${source}`, rec.prints.length === plays.length && rec.prints.every((p) => p.includes(`(source u${source})`)), `${rec.prints.length} events`);
  save();
  return rec;
}
/** A settlement that must not go through: nothing paid, nothing recorded, the receipt still unused. */
async function refusedSettle(id, title, who, plays, why, { max = 300, source = 0, fee = 'player', receipt = id } = {}) {
  const rec = await step(id, title, who, settleTx(who, plays, receiptFor(receipt), max, source), { fee, expect: 'abort_by_response', result: why });
  if (DRY) return rec;
  check(`${title}: nothing was paid`, rec.transfers.length === 0 && rec.prints.length === 0, rec.result);
  await moment(`${id}-receipt`, async () => check(`${title}: the receipt is still unused`, (await read(PLAYS, 'get-receipt', [Cl.standardPrincipal(addr(who)), Cl.bufferFromHex(receiptFor(receipt))])).value === null));
  return rec;
}
const song = (id) => [Cl.uint(3), Cl.uint(id)];
const who = (name) => Cl.standardPrincipal(addr(name));
const together = (...jobs) => Promise.all(jobs);

// ---------------------------------------------------------------- run
log(`Paid plays version 2 rehearsal on TESTNET${DRY ? ' (dry run: no network)' : ''}\n  API ${API}\n  xtrata ${X}\n  contract ${X}.${PLAYS} (Clarity ${CLARITY})\n  wallets and progress: ${DRY ? '(none kept in a dry run)' : STATE}\n`);
if (!DRY) {
  const info = await getJson('/v2/info');
  if (info?.network_id !== TESTNET_ID) { console.error(`Refusing: ${API} did not answer as testnet (network id ${info?.network_id}).`); process.exit(1); }
}

log('1. Testnet STX from the faucet');
const NEEDED = 20_000_000n;
if (!DRY && !state.done['d-plays'] && (await balance(X)) < NEEDED) {
  if (!state.faucet) {
    const r = await api(`/extended/v1/faucets/stx?address=${X}`, { method: 'POST' });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || j.success === false) { console.error(`  The faucet said no (${r.status} ${JSON.stringify(j).slice(0, 200)}).\n  Send some testnet STX to ${X} from any testnet faucet, then run this again.`); process.exit(2); }
    state.faucet = j.txId || j.txid || true; save();
    log(`  asked: ${state.faucet}`);
  }
  for (let i = 0; i < 120 && (await balance(X)) < NEEDED; i++) await sleep(5000);
  if ((await balance(X)) < NEEDED) { console.error('  The faucet coins have not arrived yet. Run this again in a few minutes.'); process.exit(2); }
}
log(`  balance ${DRY ? '(dry run)' : Number(await balance(X)) / 1e6 + ' STX'}`);

log('2. The contracts: the Xtrata core as the simulation uses it, version 1 as a stand-in, version 2, a pass-through');
const src = (f) => readFileSync(join(CLARINET, 'contracts', f), 'utf8');
const ours = (f) => readFileSync(join(APP, 'contracts', f), 'utf8').replaceAll(MAINNET, X);
const proxySource = `(define-public (go (data (buff 144))) (contract-call? .${PLAYS} settle-packed data))
(define-public (point (core uint) (id uint) (to principal)) (contract-call? .${PLAYS} set-payout core id to))
(define-public (tune (rate uint) (batch uint)) (contract-call? .${PLAYS} set-settings rate batch))`;
// Sent one after another without waiting between: a wallet's transactions confirm in the order they were numbered.
await together(
  deploy('d-trait', 'xtrata', 'sip009-nft-trait', src('sip009-nft-trait.clar'), ClarityVersion.Clarity2),
  deploy('d-v1', 'xtrata', 'xtrata-v1-1-1', src('xtrata-v1.1.1.clar'), ClarityVersion.Clarity3),
  deploy('d-v2', 'xtrata', 'xtrata-v2-1-0', src('xtrata-v2.1.0.clar'), ClarityVersion.Clarity3),
  deploy('d-v3', 'xtrata', CORE, src('xtrata-v3.2.3.clar'), ClarityVersion.Clarity3),
  deploy('d-plays-v1', 'xtrata', PLAYS_V1, ours('live/xtrata-radio-plays-v1.0.clar'), ClarityVersion.Clarity4),
  deploy('d-plays', 'xtrata', PLAYS, ours('drafts/xtrata-radio-plays-v2.0.clar'), CLARITY),
  deploy('d-proxy', 'xtrata', PROXY, proxySource, CLARITY)
);

log('3. Wallets and songs');
const perRound = (n, mode) => n * 300 + (mode === 'min' ? BRIEF[n].bytes : Math.max(PLAYER_FEE, BRIEF[n].bytes));
await together(
  call('core-unpause', 'unpause the core', 'xtrata', CORE, 'set-paused', [Cl.bool(false)]),
  send('f-artist-1', 'give artist-1 enough to inscribe two songs (1 STX)', 'xtrata', addr('artist-1'), 1_000_000n),
  send('f-artist-2', 'give artist-2 enough to inscribe a song (0.5 STX)', 'xtrata', addr('artist-2'), 500_000n),
  send('f-listener', 'give the listener 0.1 STX', 'xtrata', addr('listener'), 100_000n),
  send('f-house', 'give the house wallet 0.02 STX', 'xtrata', addr('house'), 20_000n),
  send('f-new-owner', 'give the new owner enough for one fee', 'xtrata', addr('new-owner'), 5_000n),
  send('f-poor', 'give one wallet a fee and two and a half plays (1,050 microSTX)', 'xtrata', addr('poor'), 1_050n),
  send('f-over', 'give one wallet enough for 26 plays, which it must not be able to send', 'xtrata', addr('over'), 10_000n),
  // Each measuring wallet gets its rounds, one spare settlement (in case the node takes a fee it should refuse) and a little over.
  ...SIZES.flatMap((n) => ['300', 'min'].map((mode) => send(`f-${measurer(n, mode)}`, `fund the wallet that measures ${plural(n, 'play')} at ${mode === 'min' ? 'the minimum fee' : 'the 300 fee'}`, 'xtrata', addr(measurer(n, mode)), BigInt((ROUNDS + 1) * perRound(n, mode) + 2_000))))
);
const inscribe = (id, artist, label) => {
  const data = Buffer.from(`plays v2 rehearsal ${state.run}: song ${label}`);
  return call(id, `${artist} inscribes song ${label}`, artist, CORE, 'mint-single-tx', [Cl.buffer(xtrataHash([data])), Cl.stringAscii('audio/mpeg'), Cl.uint(data.length), Cl.list([Cl.buffer(data)]), Cl.stringAscii(`data:audio/mpeg,rehearsal-${label}`)]);
};
const minted = await together(inscribe('i-a', 'artist-1', 'A'), inscribe('i-b', 'artist-2', 'B'), inscribe('i-c', 'artist-1', 'C'));
// (ok (tuple (existed false) (token-id uN)))
const [A, B, C] = DRY ? [0, 1, 2] : minted.map((rec) => Number(/token-id u(\d+)/.exec(rec.result)[1]));
const NOBODY = 999_999; // no such song
log(`    song A is #${A} (artist-1), B is #${B} (artist-2), C is #${C} (artist-1, about to be held by a contract)`);

log('4. Part A, rule by rule');
await moment('as-deployed', async () => {
  const c = (await read(PLAYS, 'get-config')).value.value;
  check('it deploys at rate 50, batch 1, as version 1', c.rate.value === '50' && c.batch.value === '1', `rate ${c.rate.value}, batch ${c.batch.value}`);
  check('its fixed limits are 50 to 10,000 a play and 25 plays', c['rate-min'].value === '50' && c['rate-max'].value === '10000' && c['batch-max'].value === '25');
  check('it is owned by the wallet that deployed it, with nobody proposed', c.owner.value === X && c['proposed-owner'].value === null);
});
await together(
  call('v1-play', 'the listener pays for one play of A through version 1 (the stand-in)', 'listener', PLAYS_V1, 'play', [...song(A), Cl.bufferFromHex(receiptFor('v1-play'))]),
  settle('s-start', 'one play at the starting rate', 'listener', [[A]], { max: 50, pays: [[A, 'artist-1', 50]] })
);
await call('o-live', 'the owner sets the first live setting: rate 300, batch 6', 'xtrata', PLAYS, 'set-settings', [Cl.uint(300), Cl.uint(6)]);
await settle('s-six', 'six plays in one transaction, the same song several times', 'listener', [[A], [B], [A], [B], [A], [A]],
  { pays: [[A, 'artist-1', 300], [B, 'artist-2', 300], [A, 'artist-1', 300], [B, 'artist-2', 300], [A, 'artist-1', 300], [A, 'artist-1', 300]] });

await together(
  call('p-set', 'artist-1 points song A at a payout address', 'artist-1', PLAYS, 'set-payout', [...song(A), who('payout')]),
  call('p-proxy', 'artist-1 tries the same for song C through another contract (must be refused: u100)', 'artist-1', PROXY, 'point', [...song(C), who('payout')], { expect: 'abort_by_response', result: /\(err u100\)/ }),
  call('p-stranger', 'the listener tries to point song A at themselves (must be refused: u114)', 'listener', PLAYS, 'set-payout', [...song(A), who('listener')], { expect: 'abort_by_response', result: /\(err u114\)/ })
);
await settle('s-payout', 'a play of A now pays the payout address', 'listener', [[A], [B]], { pays: [[A, 'payout', 300], [B, 'artist-2', 300]] });
await call('x-away', 'artist-1 sends song A to artist-2', 'artist-1', CORE, 'transfer', [Cl.uint(A), who('artist-1'), who('artist-2')]);
await settle('s-away', 'with A moved on, the old payout address no longer applies', 'listener', [[A]], { pays: [[A, 'artist-2', 300]] });
await call('x-back', 'artist-2 sends song A back', 'artist-2', CORE, 'transfer', [Cl.uint(A), who('artist-2'), who('artist-1')]);
await settle('s-back', 'with A returned, the payout address applies again', 'listener', [[A]], { pays: [[A, 'payout', 300]] });
await call('p-clear', 'artist-1 clears the payout address', 'artist-1', PLAYS, 'clear-payout', song(A));
await settle('s-cleared', 'once cleared, artist-1 is paid directly', 'listener', [[A]], { pays: [[A, 'artist-1', 300]] });

await together(
  call('h-set', 'artist-2 points song B at the house wallet itself', 'artist-2', PLAYS, 'set-payout', [...song(B), who('house')]),
  call('x-escrow', 'artist-1 sends song C into a contract that has set no payout address', 'artist-1', CORE, 'transfer', [Cl.uint(C), who('artist-1'), Cl.contractPrincipal(X, PLAYS)])
);
await together(
  settle('s-house', 'the house settles three plays; the two whose payout address is the house are skipped (u113)', 'house', [[B], [A], [B]], { source: 1, pays: [[A, 'artist-1', 300]], skips: [113, 113] }),
  settle('s-skips', 'artist-1 settles four plays: their own song (u105), no such song (u104), a song a contract holds (u106), and one that pays', 'artist-1', [[A], [NOBODY], [C], [B]], { source: 2, pays: [[B, 'house', 300]], skips: [105, 104, 106] })
);
await call('h-clear', 'artist-2 clears the payout address', 'artist-2', PLAYS, 'clear-payout', song(B));

await call('o-cut', 'the owner cuts the rate to 200', 'xtrata', PLAYS, 'set-settings', [Cl.uint(200), Cl.uint(6)]);
await settle('s-cut', 'a settlement signed for up to 300 goes through at the new 200', 'listener', [[A], [B]], { pays: [[A, 'artist-1', 200], [B, 'artist-2', 200]] });
await call('o-rise', 'the owner raises the rate to 500', 'xtrata', PLAYS, 'set-settings', [Cl.uint(500), Cl.uint(6)]);
await refusedSettle('s-rise', 'a settlement signed for up to 300 is refused at 500 (u107)', 'listener', [[A], [B]], /\(err u107\)/);
await together(
  call('o-ten', 'the owner sets rate 300, batch 10', 'xtrata', PLAYS, 'set-settings', [Cl.uint(300), Cl.uint(10)]),
  call('o-five', 'then lowers batch to 5', 'xtrata', PLAYS, 'set-settings', [Cl.uint(300), Cl.uint(5)]),
  call('o-proxy', 'the owner tries to change the settings through another contract (must be refused: u100)', 'xtrata', PROXY, 'tune', [Cl.uint(10_000), Cl.uint(25)], { expect: 'abort_by_response', result: /\(err u100\)/ })
);
await settle('s-ten', 'ten plays settle although batch now says 5', 'listener', Array.from({ length: 10 }, (_, i) => [i % 2 ? B : A]),
  { pays: Array.from({ length: 10 }, (_, i) => (i % 2 ? [B, 'artist-2', 300] : [A, 'artist-1', 300])) });
// From a wallet of its own: if a node took this and no miner ever mined it, nothing else would be waiting behind it.
const tooMany = await step('s-26', '26 plays in one transaction (must not go through)', 'over', settleTx('over', Array.from({ length: 26 }, () => [A]), receiptFor('s-26'), 300, 0), { fee: 'player', expect: 'any', patience: 10 * 60_000 });
if (!DRY) check('26 plays are refused', ['refused', 'abort_by_response', 'abort_by_post_condition'].includes(tooMany.status) && !tooMany.transfers?.length,
  tooMany.status === 'refused' ? `by the node, before it was sent on: ${tooMany.refusal}` : `${tooMany.status} ${tooMany.result ?? ''}`);

const three = [[A], [B], [A]];
const short = await refusedSettle('s-poor', 'a wallet with money for two and a half plays settles three: everything is undone (err u1)', 'poor', three, /\(err u1\)/, { receipt: 'poor' });
await moment('poor-after', async () => { const left = await balance(addr('poor')); check('the failed settlement cost that wallet its network fee and nothing else', left === 1_050n - BigInt(short.feePaid), `${left} left of 1050`); });
await send('f-poor-2', 'top that wallet up (450 microSTX)', 'xtrata', addr('poor'), 450n);
await settle('s-poor-2', 'after the top-up, the same three plays settle with the same receipt', 'poor', three, { receipt: 'poor', pays: [[A, 'artist-1', 300], [B, 'artist-2', 300], [A, 'artist-1', 300]] });
await call('o-live-2', 'the owner goes back to the first live setting for the measurements: rate 300, batch 6', 'xtrata', PLAYS, 'set-settings', [Cl.uint(300), Cl.uint(6)]);

log(`5. Measurements: ${SIZES.join(', ')} plays, at the ${PLAYER_FEE} fee and at the byte size, ${plural(ROUNDS, 'round')}`);
const mix = (n) => Array.from({ length: n }, (_, i) => [i % 2 ? B : A]);
const split = (n) => Array.from({ length: n }, (_, i) => (i % 2 ? [B, 'artist-2', 300] : [A, 'artist-1', 300]));
// The fee floor: one microSTX under the byte size must be refused, at every size.
/** A transaction the node should refuse outright. If it is taken and mined after all, its plays were paid: count them. */
const mustRefuse = async (id, title, w, n, fee) => {
  const rec = await step(id, title + ' (the node must refuse)', w, settleTx(w, mix(n), receiptFor(id), 300, 0), { fee, expect: 'any' });
  if (rec.status === 'success') { rec.paid = mix(n).map(([s]) => s); rec.payer = w; save(); }
  return rec;
};
const probes = await together(...SIZES.map((n) => mustRefuse(`probe-${n}`, `${plural(n, 'play')} at one microSTX under the byte size`, measurer(n, 'min'), n, (size) => size - 1)));
if (!DRY) probes.forEach((p, i) => check(`${plural(SIZES[i], 'play')}: a fee of ${p.fee} for ${p.bytes} bytes is refused`, p.status === 'refused', p.status === 'refused' ? p.refusal : `the node TOOK it: ${p.status} ${p.result ?? ''}`));
for (let round = 1; round <= ROUNDS; round++) {
  log(`  round ${round}`);
  await together(...SIZES.flatMap((n) => ['300', 'min'].map(async (mode) => {
    const id = `m${round}-${n}-${mode}`, w = measurer(n, mode), fee = mode === 'min' ? (size) => size : PLAYER_FEE;
    const title = `${plural(n, 'play')} at ${mode === 'min' ? 'the byte size' : 'fee ' + PLAYER_FEE} (round ${round})`;
    if (mode === '300' && BRIEF[n].bytes > PLAYER_FEE) {
      // Bigger than 300 bytes: the 300 fee is under the floor, so there is nothing to time. Shown once.
      if (round > 1) return;
      const rec = await mustRefuse(id, title, w, n, fee);
      if (!DRY) check(`${plural(n, 'play')} cannot go out at the ${PLAYER_FEE} fee`, rec.status === 'refused', rec.refusal ?? `the node TOOK it: ${rec.status} ${rec.result ?? ''}`);
      return;
    }
    const rec = await settle(id, title, w, mix(n), { fee, pays: split(n) });
    rec.measured = { plays: n, mode, round };
    save();
  })));
}

log('6. The owner handover, in two steps');
await call('w-propose', 'the owner proposes a new owner', 'xtrata', PLAYS, 'set-owner', [who('new-owner')]);
await moment('proposed', async () => {
  const c = (await read(PLAYS, 'get-config')).value.value;
  check('nothing changes until the new owner accepts', c.owner.value === X && c['proposed-owner'].value?.value === addr('new-owner'), `owner ${nameOf(c.owner.value)}, proposed ${nameOf(c['proposed-owner'].value?.value)}`);
});
await together(
  call('w-stranger', 'someone else tries to accept (must be refused: u115)', 'listener', PLAYS, 'accept-owner', [], { expect: 'abort_by_response', result: /\(err u115\)/ }),
  call('w-still', 'the old owner can still change the settings meanwhile', 'xtrata', PLAYS, 'set-settings', [Cl.uint(300), Cl.uint(6)])
);
await call('w-accept', 'the new owner accepts', 'new-owner', PLAYS, 'accept-owner', []);
await call('w-old', 'the old owner can no longer change the settings (u110)', 'xtrata', PLAYS, 'set-settings', [Cl.uint(300), Cl.uint(6)], { expect: 'abort_by_response', result: /\(err u110\)/ });

// ---------------------------------------------------------------- read it all back, and the report
const settled = steps().filter((s) => s.paid && s.status === 'success');
const measured = steps().filter((s) => s.measured);
const count = (pick) => settled.reduce((n, s) => n + pick(s), 0);
const report = { api: API, when: new Date().toISOString(), contract: `${X}.${PLAYS}`, clarity: CLARITY, rounds: ROUNDS, songs: { A, B, C }, sizes: {}, steps: steps().map((s) => ({ ...s, prints: undefined })), checks }; // the events' full text stays in state.json
if (!DRY) {
  log('7. Reading it back from the chain');
  const num = async (fn, args, contract = PLAYS) => Number((await read(contract, fn, args)).value);
  const c = (await read(PLAYS, 'get-config')).value.value;
  check('the new owner owns the contract and nobody is proposed', c.owner.value === addr('new-owner') && c['proposed-owner'].value === null, nameOf(c.owner.value));
  for (const [label, id] of [['A', A], ['B', B]]) {
    const here = count((s) => s.paid.filter((x) => x === id).length), v1 = label === 'A' ? 1 : 0;
    check(`song ${label}: get-total is every paid play of it`, (await num('get-total', song(id))) === here, `${here} plays`);
    check(`song ${label}: get-total-all adds version 1's ${plural(v1, 'play')}`, (await num('get-total-all', song(id))) === here + v1 && (await num('get-total', song(id), PLAYS_V1)) === v1, `${here + v1}`);
  }
  check('song C, held by a contract, was never paid', (await num('get-total', song(C))) === 0 && (await num('get-earned', song(C))) === 0);
  for (const w of ['listener', 'house', 'artist-1', 'poor', 'over', ...MEASURERS]) {
    const mine = settled.filter((s) => s.payer === w).reduce((n, s) => n + s.paid.length, 0);
    check(`get-played for ${w} is the plays it paid for`, (await num('get-played', [who(w)])) === mine, `${mine}`);
  }
  check('the contract holds no money', (await balance(`${X}.${PLAYS}`)) === 0n);
}

/** What a holder would get per play if the listener still paid 350 a play, and what mining gets, at a given fee. */
const holder = (n, fee) => Math.floor((LISTENER_COST * n - fee) / n), mining = (n, fee) => Math.round(fee / n);
const median = (xs) => { const s = [...xs].sort((a, b) => a - b); return s.length ? (s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2) : null; };
const table = ['| Plays | Bytes | Brief says | Fee 300: holder / mining a play | Minimum fee: holder / mining a play | Confirmed at fee 300 (s) | Confirmed at byte size (s) | Execution cost (runtime, reads, read bytes, writes, write bytes) |', '|---|---|---|---|---|---|---|---|'];
for (const n of SIZES) {
  const of = (mode) => (DRY ? steps().filter((s) => s.id === `m1-${n}-${mode}`) : measured.filter((s) => s.measured.plays === n && s.measured.mode === mode));
  const any = of('min')[0] ?? of('300')[0], bytes = any?.bytes, fee300 = Math.max(PLAYER_FEE, bytes);
  const times = (mode) => of(mode).filter((s) => s.seconds !== undefined).map((s) => s.seconds);
  const row = {
    plays: n, bytes, brief: BRIEF[n], matchesBrief: bytes === BRIEF[n].bytes,
    at300: { fee: fee300, holder: holder(n, fee300), mining: mining(n, fee300), seconds: times('300'), median: median(times('300')) },
    atMin: { fee: bytes, holder: holder(n, bytes), mining: mining(n, bytes), seconds: times('min'), median: median(times('min')) },
    cost: any?.cost
  };
  report.sizes[n] = row;
  const derived = row.at300.holder === BRIEF[n].holder300 && row.at300.mining === BRIEF[n].mining300 && row.atMin.holder === BRIEF[n].holderMin && row.atMin.mining === BRIEF[n].miningMin;
  check(`${plural(n, 'play')}: ${bytes} bytes, the brief says ${BRIEF[n].bytes}`, row.matchesBrief);
  check(`${plural(n, 'play')}: the per-play sums match the brief's table`, derived, `300 fee ${row.at300.holder}/${row.at300.mining}, minimum ${row.atMin.holder}/${row.atMin.mining}`);
  const secs = (t) => (t.seconds.length ? `${t.seconds.join(', ')} (median ${t.median})` : bytes > PLAYER_FEE && t === row.at300 ? 'cannot be sent: 300 is under the floor' : DRY ? 'not sent' : 'none');
  const cost = row.cost?.runtime !== undefined ? `${row.cost.runtime}, ${row.cost.readCount}, ${row.cost.readLength}, ${row.cost.writeCount}, ${row.cost.writeLength}` : DRY ? 'not sent' : 'not reported';
  table.push(`| ${n} | ${bytes} | ${BRIEF[n].bytes}${row.matchesBrief ? '' : ' (DIFFERS)'} | ${row.at300.holder} / ${row.at300.mining}${fee300 > PLAYER_FEE ? ` (fee ${fee300})` : ''} | ${row.atMin.holder} / ${row.atMin.mining} | ${secs(row.at300)} | ${secs(row.atMin)} | ${cost} |`);
}
log('\n' + table.join('\n'));
const failed = checks.filter((c) => !c.ok).length;
const out = join(STATE_DIR, DRY ? 'dry-run.json' : 'report.json');
writeFileSync(out, JSON.stringify(report, (k, v) => (typeof v === 'bigint' ? v.toString() : v), 2));
writeFileSync(join(STATE_DIR, DRY ? 'dry-run.md' : 'report.md'), `# Paid plays version 2 on testnet${DRY ? ' (dry run)' : ''}\n\n${report.when} · ${report.contract} · Clarity ${CLARITY}\n\n${table.join('\n')}\n\n${checks.map((c) => `- ${c.ok ? 'OK' : 'FAIL'}: ${c.what}${c.detail ? ' — ' + c.detail : ''}`).join('\n')}\n`);
log(`\n${DRY ? 'Dry run' : 'Rehearsal'} finished: ${plural(steps().length, 'step')}, ${failed} of ${plural(checks.length, 'check')} failed.\nReport: ${out} (and the table as .md beside it)`);
if (failed) process.exitCode = 1;
