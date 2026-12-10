#!/usr/bin/env node
/**
 * Paid plays, version 2: a full pass on Stacks TESTNET, with throwaway wallets made by this script.
 * (docs/music/PLAYS-V2-DRAFT.md, docs/music/PLAYS-V2-HOUSE-PLAYS-BRIEF.md Part A.)
 *
 *   cd xtrata-2.0/contracts/clarinet
 *   node scripts/plays-v2-testnet-rehearsal.mjs            # run, or carry on from where it stopped
 *   node scripts/plays-v2-testnet-rehearsal.mjs --dry      # build every transaction and print its size; touches no network
 *   node scripts/plays-v2-testnet-rehearsal.mjs --sim      # the four measured settlements in the local simulation: execution cost, no network
 *   node scripts/plays-v2-testnet-rehearsal.mjs --fresh    # forget the saved wallets and start again
 *
 * It never touches mainnet: every transaction is built for testnet and the API address must not be a mainnet one.
 * The wallets are random keys made here, funded from the public testnet faucet, and kept only in a file in the
 * system temp folder (never in the repo). They hold testnet coins, which are worth nothing.
 *
 * What it does, in order:
 *   1. makes eight wallets: xtrata (stands in for the Xtrata project wallet and owns the settings), artist-1, artist-2,
 *      listener, house, payout (where artist-1 sends a song's money), new-owner, poor
 *   2. gets testnet STX from the faucet
 *   3. deploys the Xtrata core as the repo's simulation uses it, a stand-in for paid plays version 1 under its real
 *      name (version 2 reads its count), and version 2 from contracts/drafts under the name it is planned to have
 *   4. inscribes four tiny songs and hands them to the two artists, the listener and a contract
 *   5. MEASURES settlements of 1, 6, 10 and 25 plays: the real bytes, the fee each was accepted at (after proving the
 *      node refuses one microSTX less than the transaction's size) and the execution cost the chain charged
 *   6. walks the rules: skipped plays, payout addresses, the signed maximum, the batch setting not being enforced,
 *      calls through another contract, a payer running out of money, the two-step owner handover
 *   7. tries twenty-six plays (more than the fixed limit), reads everything back from the chain and writes a report
 *      next to the wallets
 *
 * STACKS_API      the testnet API to use (default https://api.testnet.hiro.so)
 * PLAYS_CLARITY   3 or 4: the Clarity version version 2 is deployed as (default 4)
 * PLAY_FEE        the player's usual network fee, microSTX (default 300). A transaction bigger than that many bytes pays its size.
 * FEE_RATE        microSTX per byte offered for the deployments (default 1)
 */
import { createHash, randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  Cl, ClarityVersion, Pc, PostConditionMode, cvToHex, cvToJSON, hexToCV, makeContractCall, makeContractDeploy,
  makeSTXTokenTransfer, privateKeyToAddress
} from '@stacks/transactions';

const HERE = dirname(fileURLToPath(import.meta.url));
const CLARINET = join(HERE, '..');
const APP = join(CLARINET, '..', '..');
const DRY = process.argv.includes('--dry');
const SIM = process.argv.includes('--sim');
const API = (process.env.STACKS_API || 'https://api.testnet.hiro.so').replace(/\/+$/, '');
const RATE = Number(process.env.FEE_RATE || 1);
const PLAY_FEE = Number(process.env.PLAY_FEE || 300);
const CLARITY = Number(process.env.PLAYS_CLARITY || 4);
const WAIT_MS = Number(process.env.WAIT_MS || 5000); // between looks at a transaction that has not confirmed yet
const STATE_DIR = join(tmpdir(), 'xtrata-plays-v2-rehearsal');
const STATE = join(STATE_DIR, 'state.json');
const MAINNET = 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X';
const V1 = 'xtrata-radio-plays-v1-0';     // its real name: version 2 names it in get-total-all
const V2 = 'xtrata-radio-plays-v2-0';     // the name it is planned to have, so the measured sizes are mainnet's
const PROXY = 'plays-v2-proxy';
/** What the brief's table expects (docs/music/PLAYS-V2-HOUSE-PLAYS-BRIEF.md, "What each batch size pays"). */
const BRIEF = { 1: { bytes: 240, fee: 300 }, 6: { bytes: 265, fee: 300 }, 10: { bytes: 285, fee: 300 }, 25: { bytes: 360, fee: 360 } };
/** A block's limits, as the repo's simulation reports them, to say what share of a block a settlement uses. */
const BLOCK = { runtime: 5_000_000_000, read_count: 15_000, read_length: 100_000_000, write_count: 15_000, write_length: 15_000_000 };
if (/mainnet/i.test(API)) { console.error('Refusing: STACKS_API looks like mainnet. This script is for testnet only.'); process.exit(1); }
if (![3, 4].includes(CLARITY)) { console.error('PLAYS_CLARITY must be 3 or 4.'); process.exit(1); }
if (process.argv.includes('--fresh')) rmSync(STATE_DIR, { recursive: true, force: true });

const log = (...a) => console.log(...a);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sha = (b) => createHash('sha256').update(b).digest();
/** Xtrata's hash of a file: a chain over its chunks, starting from 32 zero bytes. */
const xtrataHash = (chunks) => chunks.reduce((h, c) => sha(Buffer.concat([h, c])), Buffer.alloc(32));
const bytesOf = (tx) => { const s = tx.serialize(); return typeof s === 'string' ? Buffer.from(s, 'hex') : Buffer.from(s); };
const pct = (n, of) => (100 * n / of).toFixed(of > 1e6 ? 4 : 2) + '%';
const v2Source = () => readFileSync(join(APP, 'contracts', 'drafts', 'xtrata-radio-plays-v2.0.clar'), 'utf8');
const v1Source = () => readFileSync(join(APP, 'contracts', 'live', 'xtrata-radio-plays-v1.0.clar'), 'utf8');

/** The contract's packed data: max rate (2) + source (1) + receipt (16) + core (1) and song id (4) for each play. */
function pack(plays, receipt, max, source = 0) {
  const out = Buffer.alloc(19 + 5 * plays.length);
  out.writeUInt16BE(max, 0); out[2] = source; receipt.copy(out, 3);
  plays.forEach((p, i) => { out[19 + 5 * i] = p.core ?? 3; out.writeUInt32BE(p.id ?? p, 20 + 5 * i); });
  return out;
}
/** A receipt that is the same every time the script is run again for the same step. */
const receiptFor = (label) => sha(Buffer.from('plays-v2-rehearsal:' + label)).subarray(0, 16);

// ================================================================ --sim: execution cost in the local simulation
if (SIM) {
  const { initSimnet } = await import('@stacks/clarinet-sdk');
  process.chdir(CLARINET);
  const simnet = await initSimnet('./Clarinet.toml', false, { trackCosts: true, trackCoverage: false });
  const a = simnet.getAccounts(), admin = a.get('deployer'), alice = a.get('wallet_1'), bob = a.get('wallet_2'), carol = a.get('wallet_3');
  const say = console.log; console.log = () => {}; // the simulation prints every event a contract emits
  const ok = (r, what) => { if (r.result.type !== 'ok' && r.result.type !== 'true') throw new Error(`${what}: ${JSON.stringify(r.result, (k, v) => (typeof v === 'bigint' ? String(v) : v))}`); return r; };
  ok(simnet.deployContract(V1, v1Source().replaceAll(MAINNET, admin), { clarityVersion: 4 }, admin), 'deploy v1');
  ok(simnet.deployContract(V2, v2Source().replaceAll(MAINNET, admin), { clarityVersion: CLARITY }, admin), 'deploy v2');
  ok(simnet.callPublicFn('xtrata-v3-2-3', 'set-paused', [Cl.bool(false)], admin), 'unpause');
  const mint = (n, owner) => {
    const data = Buffer.from('rehearsal song ' + n), hash = xtrataHash([data]);
    return Number(ok(simnet.callPublicFn('xtrata-v3-2-3', 'mint-single-tx', [Cl.buffer(hash), Cl.stringAscii('audio/mpeg'), Cl.uint(data.length), Cl.list([Cl.buffer(data)]), Cl.stringAscii('rehearsal:' + n)], owner), 'mint').result.value.value['token-id'].value);
  };
  const s1 = mint(1, alice), s2 = mint(2, carol);
  ok(simnet.callPublicFn(V2, 'set-settings', [Cl.uint(300), Cl.uint(6)], admin), 'settings');
  const shape = (c) => ({ runtime: c.runtime, read_count: c.readCount, read_length: c.readLength, write_count: c.writeCount, write_length: c.writeLength });
  const rows = [];
  const one = ok(simnet.callPublicFn(V1, 'play', [Cl.uint(3), Cl.uint(s1), Cl.buffer(receiptFor('sim-v1'))], bob), 'v1 play');
  rows.push({ what: 'version 1, one play', plays: 1, cost: shape(one.costs.total) });
  for (const n of [1, 6, 10, 25]) {
    const plays = Array.from({ length: n }, (_, i) => (i % 2 ? s2 : s1));
    const r = ok(simnet.callPublicFn(V2, 'settle-packed', [Cl.buffer(pack(plays, receiptFor('sim-' + n), 300, n === 25 ? 1 : 0))], bob), `${n} plays`);
    rows.push({ what: `version 2, ${n} play${n > 1 ? 's' : ''}`, plays: n, cost: shape(r.costs.total) });
  }
  console.log = say;
  log(`Execution cost in the local simulation (version 2 as Clarity ${CLARITY}; no network was touched)\n`);
  log('| Settlement | Runtime | Reads | Read bytes | Writes | Written bytes | Largest share of a block |');
  log('|---|---|---|---|---|---|---|');
  for (const r of rows) {
    const share = Object.entries(r.cost).map(([k, v]) => [k, v / BLOCK[k]]).sort((x, y) => y[1] - x[1])[0];
    log(`| ${r.what} | ${r.cost.runtime.toLocaleString('en')} | ${r.cost.read_count} | ${r.cost.read_length.toLocaleString('en')} | ${r.cost.write_count} | ${r.cost.write_length.toLocaleString('en')} | ${(100 * share[1]).toFixed(2)}% (${share[0].replace('_', ' ')}) |`);
  }
  mkdirSync(STATE_DIR, { recursive: true });
  writeFileSync(join(STATE_DIR, 'sim.json'), JSON.stringify({ when: new Date().toISOString(), clarity: CLARITY, block: BLOCK, rows }, null, 2));
  log(`\nSaved: ${join(STATE_DIR, 'sim.json')}`);
  process.exit(0);
}

// ================================================================ state: wallets and progress, in the temp folder only
mkdirSync(STATE_DIR, { recursive: true });
const state = !DRY && existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : { keys: {}, done: {}, steps: [], nonces: {} };
const save = () => { if (!DRY) writeFileSync(STATE, JSON.stringify(state, (k, v) => (typeof v === 'bigint' ? v.toString() : v), 2), { mode: 0o600 }); };
const key = (name) => (state.keys[name] ??= randomBytes(32).toString('hex') + '01');
const addr = (name) => privateKeyToAddress(key(name), 'testnet');
const WALLETS = ['xtrata', 'artist-1', 'artist-2', 'listener', 'house', 'payout', 'new-owner', 'poor'];
for (const n of WALLETS) key(n);
save();
const X = addr('xtrata');

// ================================================================ the chain
async function api(path, init) {
  for (let attempt = 0; ; attempt++) {
    try {
      const r = await fetch(API + path, init);
      if (r.status === 429 || r.status >= 500) throw new Error('http ' + r.status);
      return r;
    } catch (e) { if (attempt >= 6) throw new Error(`Cannot reach ${API}${path}: ${e.message}${e.cause ? ' (' + (e.cause.code || e.cause.message) + ')' : ''}`); await sleep(2000 * (attempt + 1)); }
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
async function waitFor(txid) {
  for (let i = 0; i < 240; i++) {
    const j = await getJson(`/extended/v1/tx/${txid}`);
    if (j && j.tx_status && j.tx_status !== 'pending') {
      // Twenty-five plays print fifty events: fetch the rest if the API gave only the first page.
      for (let page = 0; page < 10 && (j.events?.length ?? 0) < (j.event_count ?? 0); page++) {
        const more = await getJson(`/extended/v1/tx/${txid}?event_offset=${j.events.length}&event_limit=50`);
        if (!more?.events?.length) break;
        j.events.push(...more.events);
      }
      return j;
    }
    await sleep(WAIT_MS);
  }
  throw new Error(`Transaction ${txid} did not confirm in ${Math.round(240 * WAIT_MS / 60000)} minutes. Run the script again to carry on.`);
}
const broadcast = async (tx) => { const r = await api('/v2/transactions', { method: 'POST', headers: { 'content-type': 'application/octet-stream' }, body: bytesOf(tx) }); return { ok: r.ok, text: await r.text() }; };
/** What a mined transaction did: the STX it moved to each address, what the contract printed, and what it cost to run. */
function outcome(done) {
  const transfers = {}, prints = [];
  for (const e of done.events ?? []) {
    if (e.event_type === 'stx_asset' && e.asset?.asset_event_type === 'transfer') transfers[e.asset.recipient] = (transfers[e.asset.recipient] ?? 0) + Number(e.asset.amount);
    if (e.event_type === 'smart_contract_log') prints.push(e.contract_log?.value?.repr ?? '');
  }
  const cost = done.execution_cost_runtime === undefined ? null : {
    runtime: done.execution_cost_runtime, read_count: done.execution_cost_read_count, read_length: done.execution_cost_read_length,
    write_count: done.execution_cost_write_count, write_length: done.execution_cost_write_length
  };
  return { transfers, prints, cost };
}

/**
 * One step: build the transaction (first to learn its size, then with the fee that size calls for), send it, wait for
 * it, and note what it did and cost. A step that already finished in an earlier run is skipped.
 *   expect      'success', or the way the step is meant to fail once mined
 *   fee         (bytes) => microSTX to offer. Calls offer the player's fee or their own size; deployments offer FEE_RATE a byte.
 *   probeFloor  first offer one microSTX less than the transaction's size, which the node must refuse
 *   mayRefuse   the node may refuse to take the transaction at all (an argument too big for the function): that also passes
 */
async function step(id, title, who, build, { expect = 'success', fee: feeFor = (bytes) => Math.max(PLAY_FEE, bytes), probeFloor = false, mayRefuse = false } = {}) {
  if (state.done[id]) { log(`  = ${title} (done earlier)`); return state.done[id]; }
  const nonce = await nextNonce(who);
  const size = bytesOf(await build({ fee: 0, nonce })).length;
  let fee = feeFor(size);
  if (DRY) { const rec = { id, title, who, bytes: size, fee }; state.steps.push(rec); log(`  ~ ${title}: ${size} bytes, would offer ${fee} microSTX`); return (state.done[id] = rec); }
  let floor, sent = null;
  if (probeFloor) {
    const low = await broadcast(await build({ fee: size - 1, nonce }));
    floor = { offered: size - 1, refused: !low.ok, said: low.text.slice(0, 200) };
    log(`    one below its size (${size - 1}): ${low.ok ? 'TAKEN, which was not expected' : 'refused, ' + (/FeeTooLow/.test(low.text) ? 'FeeTooLow' : low.text.slice(0, 80))}`);
    if (low.ok) { fee = size - 1; sent = low; } // the node has it now, at that fee and this nonce: follow that one
  }
  for (let attempt = 0; attempt < 6; attempt++) {
    sent ??= await broadcast(await build({ fee, nonce }));
    if (sent.ok) {
      const txid = '0x' + JSON.parse(sent.text).replace(/^0x/, '');
      state.nonces[who] = nonce; save();
      log(`  > ${title}: sent ${txid} (${size} bytes, fee ${fee})`);
      const done = await waitFor(txid);
      const rec = { id, title, who, txid, bytes: size, offered: fee, fee: Number(done.fee_rate), status: done.tx_status, result: done.tx_result?.repr, block: done.block_height, floor, ...outcome(done) };
      state.steps.push(rec);
      if (done.tx_status !== expect && !(mayRefuse && done.tx_status !== 'success')) { save(); throw new Error(`${title}: expected ${expect}, got ${done.tx_status} ${done.tx_result?.repr ?? ''}`); }
      log(`    ${done.tx_status} ${done.tx_result?.repr ?? ''}`);
      state.done[id] = rec; save();
      return rec;
    }
    if (/FeeTooLow/i.test(sent.text) && attempt < 5) { fee *= 2; sent = null; log(`    fee too low, offering ${fee}`); continue; }
    if (mayRefuse) {
      const rec = { id, title, who, bytes: size, offered: fee, status: 'refused by the node', result: sent.text.slice(0, 300) };
      state.steps.push(rec); log(`  x ${title}: the node would not take it (${size} bytes): ${sent.text.slice(0, 160)}`);
      state.done[id] = rec; save();
      return rec;
    }
    throw new Error(`${title}: the node refused it: ${sent.text.slice(0, 300)}`);
  }
}
const common = (who, o) => ({ senderKey: key(who), network: 'testnet', fee: o.fee, nonce: o.nonce });
const deploy = (id, who, contractName, codeBody, clarityVersion) => step(id, `deploy ${contractName}`, who, (o) =>
  makeContractDeploy({ ...common(who, o), contractName, codeBody, clarityVersion, postConditionMode: PostConditionMode.Allow }), { fee: (bytes) => Math.max(180, Math.ceil(bytes * RATE)) });
/** A call that moves nothing of the sender's: Deny mode with no post-conditions, so it could not if it tried. `allow` is for handing a song on. */
const call = (id, title, who, contractName, functionName, functionArgs, { allow = false, ...opts } = {}) => step(id, title, who, (o) =>
  makeContractCall({ ...common(who, o), contractAddress: X, contractName, functionName, functionArgs, postConditionMode: allow ? PostConditionMode.Allow : PostConditionMode.Deny, postConditions: [] }), opts);
const send = (id, title, who, recipient, amount) => step(id, title, who, (o) => makeSTXTokenTransfer({ ...common(who, o), recipient, amount }));
/**
 * A settlement, in the one shape the player's code allows (src/lib/listening-wallet/settle.ts): `settle-packed`, Deny
 * mode, and a ceiling of plays x the signed maximum on what may leave the payer.
 */
const settle = (id, title, who, plays, { max = 300, source = 0, receipt = receiptFor(id), via = V2, fn = 'settle-packed', ...opts } = {}) => step(id, title, who, (o) =>
  makeContractCall({
    ...common(who, o), contractAddress: X, contractName: via, functionName: fn, functionArgs: [Cl.buffer(pack(plays, receipt, max, source))],
    postConditionMode: PostConditionMode.Deny, postConditions: [Pc.principal(addr(who)).willSendLte(plays.length * max).ustx()]
  }), opts);
/** The same settlement written out, for the size comparison. */
const settleWritten = (id, title, who, plays, { max = 300, source = 0, ...opts } = {}) => step(id, title, who, (o) =>
  makeContractCall({
    ...common(who, o), contractAddress: X, contractName: V2, functionName: 'settle',
    functionArgs: [Cl.list(plays.map((p) => Cl.tuple({ core: Cl.uint(3), id: Cl.uint(p) }))), Cl.buffer(receiptFor(id)), Cl.uint(max), Cl.uint(source)],
    postConditionMode: PostConditionMode.Deny, postConditions: [Pc.principal(addr(who)).willSendLte(plays.length * max).ustx()]
  }), opts);

// ================================================================ run
const checks = [];
const check = (what, ok, detail = '') => { checks.push({ what, ok: !!ok, detail: String(detail) }); log(`  ${ok ? 'OK  ' : 'FAIL'} ${what}${detail ? ' — ' + detail : ''}`); };
/** A settlement must end as told: the summary the contract returned, and the STX each address really received. */
function settled(rec, what, { paid, skipped, amount }, to = {}) {
  if (DRY) return;
  const got = (k) => Number(new RegExp(`\\(${k} u(\\d+)\\)`).exec(rec.result ?? '')?.[1] ?? -1);
  check(`${what}: ${paid} paid, ${skipped} skipped, ${amount} microSTX`, got('paid') === paid && got('skipped') === skipped && got('amount') === amount, rec.result);
  const want = Object.fromEntries(Object.entries(to).map(([name, v]) => [name.includes('.') ? name : addr(name), v]));
  const same = Object.keys({ ...want, ...rec.transfers }).every((a) => (want[a] ?? 0) === (rec.transfers?.[a] ?? 0));
  check(`${what}: the money went where it should, and nowhere else`, same, JSON.stringify(Object.fromEntries(Object.entries(rec.transfers ?? {}).map(([a, v]) => [WALLETS.find((w) => addr(w) === a) ?? a, v]))));
}
const failedWith = (rec, what, code) => { if (!DRY) check(`${what} (u${code})`, new RegExp(`\\(err u${code}\\)`).test(rec.result ?? '') && Object.keys(rec.transfers ?? {}).length === 0, `${rec.status} ${rec.result}`); };
const skipsOf = (rec) => (rec.prints ?? []).filter((p) => p.includes('radio-play-skipped')).map((p) => Number(/\(why u(\d+)\)/.exec(p)?.[1]));

log(`Paid plays version 2 rehearsal on TESTNET${DRY ? ' (dry run: no network)' : ''}\n  API ${API}\n  version 2 as Clarity ${CLARITY}, player fee ${PLAY_FEE}\n  xtrata ${X}\n  listener ${addr('listener')}\n  house ${addr('house')}\n  wallets and progress: ${DRY ? '(dry run: nothing is saved)' : STATE}\n`);

log('1. Testnet STX from the faucet');
if (!DRY && (await balance(X)) < 50_000_000n) {
  if (!state.faucet) {
    const r = await api(`/extended/v1/faucets/stx?address=${X}`, { method: 'POST' });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || j.success === false) { console.error(`  The faucet said no (${r.status} ${JSON.stringify(j).slice(0, 200)}).\n  Send some testnet STX to ${X} from any testnet faucet, then run this again.`); process.exit(2); }
    state.faucet = j.txId || j.txid || true; save();
    log(`  asked: ${state.faucet}`);
  }
  for (let i = 0; i < 120 && (await balance(X)) < 50_000_000n; i++) await sleep(5000);
  if ((await balance(X)) < 50_000_000n) { console.error('  The faucet coins have not arrived yet. Run this again in a few minutes.'); process.exit(2); }
}
log(`  balance ${DRY ? '(dry run)' : Number(await balance(X)) / 1e6 + ' STX'}`);

log('2. The Xtrata core, a stand-in for paid plays version 1, and version 2');
const src = (f) => readFileSync(join(CLARINET, 'contracts', f), 'utf8');
await deploy('d-trait', 'xtrata', 'sip009-nft-trait', src('sip009-nft-trait.clar'), ClarityVersion.Clarity2);
await deploy('d-v1', 'xtrata', 'xtrata-v1-1-1', src('xtrata-v1.1.1.clar'), ClarityVersion.Clarity3);
await deploy('d-v2', 'xtrata', 'xtrata-v2-1-0', src('xtrata-v2.1.0.clar'), ClarityVersion.Clarity3);
await deploy('d-v3', 'xtrata', 'xtrata-v3-2-3', src('xtrata-v3.2.3.clar'), ClarityVersion.Clarity3);
await call('core-unpause', 'unpause the core', 'xtrata', 'xtrata-v3-2-3', 'set-paused', [Cl.bool(false)]);
await deploy('d-plays-v1', 'xtrata', V1, v1Source().replaceAll(MAINNET, X), ClarityVersion.Clarity4);
await deploy('d-plays-v2', 'xtrata', V2, v2Source().replaceAll(MAINNET, X), CLARITY === 4 ? ClarityVersion.Clarity4 : ClarityVersion.Clarity3);
await deploy('d-proxy', 'xtrata', PROXY,
  `;; Rehearsal only: proves version 2 refuses a call that arrives through another contract.\n(define-public (go (data (buff 144))) (contract-call? .${V2} settle-packed data))\n(define-public (point (id uint) (to principal)) (contract-call? .${V2} set-payout u3 id to))\n`,
  CLARITY === 4 ? ClarityVersion.Clarity4 : ClarityVersion.Clarity3);

log('3. Four songs, and something for each wallet to pay network fees with');
const song = {};
for (const [name, holder] of [['a', 'artist-1'], ['b', 'artist-2'], ['own', 'listener'], ['held', `${X}.${V1}`]]) {
  const data = Buffer.from(`plays v2 rehearsal song ${name} ${X}`);
  const rec = await call(`s-${name}`, `inscribe song ${name}`, 'xtrata', 'xtrata-v3-2-3', 'mint-single-tx',
    [Cl.buffer(xtrataHash([data])), Cl.stringAscii('audio/mpeg'), Cl.uint(data.length), Cl.list([Cl.buffer(data)]), Cl.stringAscii(`rehearsal:song-${name}`)]);
  song[name] = DRY ? Object.keys(song).length : Number(/token-id u(\d+)/.exec(rec.result)[1]);
  const to = holder.includes('.') ? Cl.contractPrincipal(...holder.split('.')) : Cl.standardPrincipal(addr(holder));
  await call(`s-${name}-to`, `hand song ${name} (#${song[name]}) to ${holder.includes('.') ? 'a contract' : holder}`, 'xtrata', 'xtrata-v3-2-3', 'transfer', [Cl.uint(song[name]), Cl.standardPrincipal(X), to], { allow: true });
}
const A = song.a, B = song.b;
for (const [who, amount] of [['listener', 1_000_000n], ['house', 1_000_000n], ['artist-1', 100_000n], ['artist-2', 100_000n], ['new-owner', 100_000n], ['poor', 1_000n]]) {
  await send(`f-${who}`, `fund ${who} (${Number(amount) / 1e6} STX)`, 'xtrata', addr(who), amount);
}
const mix = (n) => Array.from({ length: n }, (_, i) => (i % 2 ? B : A));
const share = (n, rate) => ({ 'artist-1': Math.ceil(n / 2) * rate, 'artist-2': Math.floor(n / 2) * rate });

log('4. One play on version 1, so version 2 has something of version 1 to add');
await step('v1-play', 'the listener pays for one play of song a on version 1', 'listener', (o) => makeContractCall({
  ...common('listener', o), contractAddress: X, contractName: V1, functionName: 'play', functionArgs: [Cl.uint(3), Cl.uint(A), Cl.buffer(receiptFor('v1-play'))],
  postConditionMode: PostConditionMode.Deny, postConditions: [Pc.principal(addr('listener')).willSendEq(50).ustx()]
}));

log('5. Measured settlements: 1, 6, 10 and 25 plays');
const m1 = await settle('m-1', 'ONE play at the starting settings (50 a play)', 'listener', [A], { max: 50, probeFloor: true });
settled(m1, 'one play', { paid: 1, skipped: 0, amount: 50 }, { 'artist-1': 50 });
await call('set-300-6', 'the owner sets the first live setting: 300 a play, batch 6', 'xtrata', V2, 'set-settings', [Cl.uint(300), Cl.uint(6)]);
const m6 = await settle('m-6', 'SIX plays at 300', 'listener', mix(6), { probeFloor: true });
settled(m6, 'six plays', { paid: 6, skipped: 0, amount: 1800 }, share(6, 300));
await call('set-300-5', 'the owner lowers the batch setting to 5', 'xtrata', V2, 'set-settings', [Cl.uint(300), Cl.uint(5)]);
const m10 = await settle('m-10', 'TEN plays at 300, with the batch setting at 5 (it is advice, not a rule)', 'listener', mix(10), { probeFloor: true });
settled(m10, 'ten plays', { paid: 10, skipped: 0, amount: 3000 }, share(10, 300));
const m25 = await settle('m-25', 'TWENTY-FIVE plays at 300, paid by the house (source 1)', 'house', mix(25), { source: 1, probeFloor: true });
settled(m25, 'twenty-five plays', { paid: 25, skipped: 0, amount: 7500 }, share(25, 300));
if (!DRY) check('every event of the house settlement carries source 1', m25.prints.length === 25 && m25.prints.every((p) => p.includes('(source u1)')), `${m25.prints.length} events`);
const w6 = await settleWritten('w-6', 'six plays written out (the bigger, easier-to-read call)', 'listener', mix(6));
settled(w6, 'six plays written out', { paid: 6, skipped: 0, amount: 1800 }, share(6, 300));

log('6. Plays that cannot be paid are skipped, and the rest still pay');
const sk = await settle('skip', 'five plays: the payer\'s own song, a song that does not exist and one a contract holds are skipped', 'listener', [A, song.own, 999_999, song.held, B]);
settled(sk, 'skips', { paid: 2, skipped: 3, amount: 600 }, { 'artist-1': 300, 'artist-2': 300 });
if (!DRY) check('the three skips say why: 105, 104, 106', JSON.stringify(skipsOf(sk)) === '[105,104,106]', JSON.stringify(skipsOf(sk)));

log('7. Payout addresses');
await call('p-set', 'artist-1 points song a at the payout wallet', 'artist-1', V2, 'set-payout', [Cl.uint(3), Cl.uint(A), Cl.standardPrincipal(addr('payout'))]);
const p1 = await settle('p-pays', 'two plays of song a now pay the payout wallet', 'listener', [A, A]);
settled(p1, 'payout address', { paid: 2, skipped: 0, amount: 600 }, { payout: 600 });
failedWith(await call('p-other', 'artist-2 tries to point song a somewhere (must be refused: not the holder)', 'artist-2', V2, 'set-payout', [Cl.uint(3), Cl.uint(A), Cl.standardPrincipal(addr('artist-2'))], { expect: 'abort_by_response' }), 'a non-holder cannot set a payout address', 115);
failedWith(await call('p-proxy', 'artist-1 tries through another contract (must be refused)', 'artist-1', PROXY, 'point', [Cl.uint(A), Cl.standardPrincipal(addr('artist-2'))], { expect: 'abort_by_response' }), 'a holder acting through another contract cannot either', 100);
await call('p-house', 'artist-2 points song b at the house wallet itself', 'artist-2', V2, 'set-payout', [Cl.uint(3), Cl.uint(B), Cl.standardPrincipal(addr('house'))]);
const p2 = await settle('p-113', 'a house settlement with that song in it: skipped, and the other play still pays', 'house', [B, A], { source: 1 });
settled(p2, 'payout address equal to the payer', { paid: 1, skipped: 1, amount: 300 }, { payout: 300 });
if (!DRY) check('the skip says why: 113', JSON.stringify(skipsOf(p2)) === '[113]', JSON.stringify(skipsOf(p2)));
await call('p-clear-b', 'artist-2 clears it', 'artist-2', V2, 'clear-payout', [Cl.uint(3), Cl.uint(B)]);
await call('p-clear-a', 'artist-1 clears theirs', 'artist-1', V2, 'clear-payout', [Cl.uint(3), Cl.uint(A)]);
const p3 = await settle('p-cleared', 'after clearing, the holders are paid again', 'house', [B, A], { source: 1 });
settled(p3, 'cleared payout addresses', { paid: 2, skipped: 0, amount: 600 }, { 'artist-1': 300, 'artist-2': 300 });

log('8. A call through another contract, a used receipt, and the signed maximum');
failedWith(await settle('x-proxy', 'a settlement sent through another contract (must be refused)', 'listener', [A], { via: PROXY, fn: 'go', expect: 'abort_by_response' }), 'a settlement through another contract', 100);
failedWith(await settle('x-again', 'the six-play receipt used a second time (must be refused)', 'listener', [A], { receipt: receiptFor('m-6'), expect: 'abort_by_response' }), 'a receipt works once', 103);
await call('set-200', 'the owner CUTS the rate to 200', 'xtrata', V2, 'set-settings', [Cl.uint(200), Cl.uint(6)]);
const c1 = await settle('max-cut', 'two plays signed at a maximum of 300 settle at 200 each', 'listener', [A, B], { max: 300 });
settled(c1, 'after a rate cut', { paid: 2, skipped: 0, amount: 400 }, { 'artist-1': 200, 'artist-2': 200 });
await call('set-400', 'the owner RAISES the rate to 400', 'xtrata', V2, 'set-settings', [Cl.uint(400), Cl.uint(6)]);
failedWith(await settle('max-rise', 'two plays signed at a maximum of 300 (must be refused: the rate is 400)', 'listener', [A, B], { max: 300, receipt: receiptFor('max-shared'), expect: 'abort_by_response' }), 'a rise above the signed maximum pays nothing', 107);
const c2 = await settle('max-agree', 'the same two plays and the same receipt, signed at a maximum of 400', 'listener', [A, B], { max: 400, receipt: receiptFor('max-shared') });
settled(c2, 'once the payer agrees to 400', { paid: 2, skipped: 0, amount: 800 }, { 'artist-1': 400, 'artist-2': 400 });
await call('set-300-6b', 'the owner puts it back to 300 and 6', 'xtrata', V2, 'set-settings', [Cl.uint(300), Cl.uint(6)]);

log('9. A payer who runs out of money part-way');
// poor holds 1,000. The first try pays its 300 fee and has 700 left: two plays of 300, not three.
failedWith(await settle('poor-1', 'three plays from a wallet that can pay for two (must be refused whole)', 'poor', [A, B, A], { receipt: receiptFor('poor-shared'), expect: 'abort_by_response' }), 'running out part-way aborts everything', 1);
await send('poor-topup', 'a top-up for the poor wallet (600 microSTX)', 'xtrata', addr('poor'), 600n);
const po = await settle('poor-2', 'the very same three plays and receipt, after the top-up', 'poor', [A, B, A], { receipt: receiptFor('poor-shared') });
settled(po, 'the same plays after a top-up', { paid: 3, skipped: 0, amount: 900 }, { 'artist-1': 600, 'artist-2': 300 });

log('10. Handing the settings on, in two steps');
await call('o-propose', 'the owner proposes new-owner', 'xtrata', V2, 'set-owner', [Cl.standardPrincipal(addr('new-owner'))]);
if (!DRY) {
  // Looked at once, between the two steps, and kept: a later run that carries on must not read it after the handover.
  const c = (state.seen ??= {})['o-pending'] ??= await (async () => { const c = (await read(V2, 'get-config')).value.value; return { owner: c.owner.value, pending: c['pending-owner'].value?.value ?? null }; })();
  save();
  check('proposing changes nothing yet', c.owner === X && c.pending === addr('new-owner'), `owner ${c.owner}, proposed ${c.pending}`);
}
failedWith(await call('o-thief', 'the listener tries to accept (must be refused)', 'listener', V2, 'accept-owner', [], { expect: 'abort_by_response' }), 'nobody else can accept', 116);
await call('o-still', 'the owner can still change the settings meanwhile', 'xtrata', V2, 'set-settings', [Cl.uint(300), Cl.uint(6)]);
await call('o-accept', 'new-owner accepts', 'new-owner', V2, 'accept-owner', []);
failedWith(await call('o-old', 'the old owner tries to change the settings (must be refused)', 'xtrata', V2, 'set-settings', [Cl.uint(500), Cl.uint(6)], { expect: 'abort_by_response' }), 'the old owner is out', 110);

log('11. More than the fixed limit (last, so a transaction the network will not take can hold nothing else up)');
const m26 = await settle('m-26', 'twenty-six plays (must be refused)', 'house', mix(26), { source: 1, mayRefuse: true });
if (!DRY) check('twenty-six plays were refused and nothing was paid', m26.status !== 'success' && Object.keys(m26.transfers ?? {}).length === 0, `${m26.status}: ${m26.result}`);

// ================================================================ read it all back
const report = { api: API, when: new Date().toISOString(), clarity: CLARITY, xtrata: X, plays: `${X}.${V2}`, songs: song, measured: [], steps: state.steps, checks };
const byId = Object.fromEntries(state.steps.map((s) => [s.id, s]));
for (const n of [1, 6, 10, 25]) {
  const s = byId['m-' + n];
  report.measured.push({ plays: n, bytes: s.bytes, briefBytes: BRIEF[n].bytes, fee: s.fee ?? s.offered, briefFee: BRIEF[n].fee, floor: s.floor, cost: s.cost ?? null, txid: s.txid });
}
if (!DRY) {
  log('12. Reading it back from the chain');
  const num = async (fn, args) => Number((await read(V2, fn, args)).value);
  const c = (await read(V2, 'get-config')).value.value;
  check('the settings are 300 and 6, the limits 50 to 10,000 and 25, and new-owner owns them', c.rate.value === '300' && c.batch.value === '6' && c['rate-max'].value === '10000' && c['batch-max'].value === '25' && c.owner.value === addr('new-owner') && c['pending-owner'].value === null, `owner ${c.owner.value}`);
  // Paid plays of each song on version 2, counted from the steps above.
  const paidOf = (id) => state.steps.filter((s) => s.status === 'success').reduce((t, s) => t + (s.prints ?? []).filter((p) => p.includes('radio-paid-play') && p.includes('(version u2)') && p.includes(`(id u${id})`)).length, 0);
  for (const [name, id] of [['a', A], ['b', B]]) {
    const total = await num('get-total', [Cl.uint(3), Cl.uint(id)]), all = await num('get-total-all', [Cl.uint(3), Cl.uint(id)]);
    check(`song ${name}: get-total is the paid plays this run saw`, total === paidOf(id), `${total} on chain, ${paidOf(id)} counted`);
    check(`song ${name}: get-total-all adds version 1's ${name === 'a' ? 'one play' : 'none'}`, all === total + (name === 'a' ? 1 : 0), `${all}`);
  }
  const earnedSeen = (id) => state.steps.filter((s) => s.status === 'success').reduce((t, s) => t + (s.prints ?? []).filter((p) => p.includes('radio-paid-play') && p.includes('(version u2)') && p.includes(`(id u${id})`)).reduce((x, p) => x + Number(/\(amount u(\d+)\)/.exec(p)[1]), 0), 0);
  for (const [name, id] of [['a', A], ['b', B]]) { const e = await num('get-earned', [Cl.uint(3), Cl.uint(id)]); check(`song ${name}: get-earned is every microSTX paid for it`, e === earnedSeen(id), `${e}`); }
  const paidBy = (who) => state.steps.filter((s) => s.who === who && s.status === 'success' && /\(paid u\d+\)/.test(s.result ?? '')).reduce((t, s) => t + Number(/\(paid u(\d+)\)/.exec(s.result)[1]), 0);
  for (const who of ['listener', 'house', 'poor', 'artist-1']) { const p = await num('get-played', [Cl.standardPrincipal(addr(who))]); check(`get-played for ${who} is its paid plays (skipped ones not counted)`, p === paidBy(who), `${p}`); }
  check('the contract holds no STX', (await balance(`${X}.${V2}`)) === 0n);
  check('the payout wallet holds exactly what was paid to it', (await balance(addr('payout'))) === 900n, String(await balance(addr('payout'))));
  const taken = state.steps.filter((s) => s.id.startsWith('m-') && s.floor);
  check('the node refused every measured settlement at one microSTX under its size', taken.length === 4 && taken.every((s) => s.floor.refused), taken.map((s) => `${s.bytes}: ${s.floor.refused ? 'refused' : 'TAKEN'}`).join(', '));
}

log(`\nMeasured${DRY ? ' (sizes only: a dry run sends nothing, so there is no accepted fee or execution cost)' : ''}`);
log('| Plays | Bytes | Brief says | Fee accepted | Brief says | Runtime | Reads | Read bytes | Writes | Written bytes | Largest share of a block |');
log('|---|---|---|---|---|---|---|---|---|---|---|');
for (const m of report.measured) {
  const c = m.cost, top = c ? Object.entries(c).map(([k, v]) => [k, v / BLOCK[k]]).sort((x, y) => y[1] - x[1])[0] : null;
  log(`| ${m.plays} | ${m.bytes}${m.bytes === m.briefBytes ? '' : ' (DIFFERS)'} | ${m.briefBytes} | ${DRY ? `would offer ${m.fee}` : m.fee}${m.fee === m.briefFee ? '' : ' (DIFFERS)'} | ${m.briefFee} | ${c ? c.runtime.toLocaleString('en') : '-'} | ${c ? c.read_count : '-'} | ${c ? c.read_length.toLocaleString('en') : '-'} | ${c ? c.write_count : '-'} | ${c ? c.write_length.toLocaleString('en') : '-'} | ${top ? pct(top[1] * BLOCK[top[0]], BLOCK[top[0]]) + ' (' + top[0].replace('_', ' ') + ')' : '-'} |`);
}
const w = byId['w-6'], x26 = byId['m-26'];
log(`\nSix plays written out: ${w.bytes} bytes${DRY ? `, would offer ${w.fee}` : `, accepted at ${w.fee}`} (packed: ${byId['m-6'].bytes}).`);
log(`Twenty-six plays: ${x26.bytes} bytes${DRY ? '' : `, ${x26.status}`}.`);

const out = join(STATE_DIR, DRY ? 'dry-run.json' : 'report.json');
writeFileSync(out, JSON.stringify(report, (k, v) => (typeof v === 'bigint' ? v.toString() : Buffer.isBuffer(v) ? undefined : v), 2));
log(`\n${DRY ? 'Dry run' : 'Rehearsal'} finished. ${checks.filter((c) => !c.ok).length} check(s) failed of ${checks.length}.\nReport: ${out}`);
if (!DRY && checks.some((c) => !c.ok)) process.exit(1);
