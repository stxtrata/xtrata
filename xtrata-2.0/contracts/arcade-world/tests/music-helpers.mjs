// Shared by the music tests: the project's own deployment of xtrata-listener-links-v1 and
// xtrata-music-registry-v1 (Clarinet.toml), radio-made golden vectors, and statement signing.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { Cl, encodeStructuredData, signMessageHashRsv } from '@stacks/transactions';
import { boot, pp } from './helpers.mjs';

export { pp, Cl };
export const LINKS = 'xtrata-listener-links-v1', REG = 'xtrata-music-registry-v1', CORE = 'mock-xtrata-core';
// Made by the radio's real src/lib/listening-wallet/listener.ts (@stacks/transactions v6). Keys are test-only.
export const V = JSON.parse(readFileSync(new URL('./fixtures/music-listener-vectors.json', import.meta.url), 'utf8'));
export const K = { p: V.keys.player, w: V.keys.wallet, x: V.keys.stranger };
export const PURPOSE = {
  join: 'Join this wallet to an Xtrata Music player as the same holder; that player may sign compilations of its songs; no spending permission',
  leave: 'Take this wallet out of an Xtrata Music player; no spending permission',
  primary: 'Make this wallet the main name of an Xtrata Music player; no spending permission',
  hide: 'Hide this wallet from the public list of an Xtrata Music player; no spending permission',
  show: 'Show this wallet in the public list of an Xtrata Music player; no spending permission'
};
export const sha = (b) => createHash('sha256').update(b).digest();
export function digestOf(s) {
  const bytes = encodeStructuredData({
    domain: Cl.tuple({ name: Cl.stringAscii('xtrata.xyz/radio/listener'), version: Cl.stringAscii('1'), 'chain-id': Cl.uint(1) }),
    message: Cl.tuple({ purpose: Cl.stringAscii(PURPOSE[s.action]), action: Cl.stringAscii(s.action), listener: Cl.stringAscii(s.listener), wallet: Cl.stringAscii(s.wallet), issued: Cl.uint(s.issued) })
  });
  return sha(typeof bytes === 'string' ? Buffer.from(bytes.replace(/^0x/, ''), 'hex') : Buffer.from(bytes)).toString('hex');
}
export const sign = (s, key) => signMessageHashRsv({ messageHash: digestOf(s), privateKey: key });
export const sig = (s, key) => Cl.bufferFromHex(sign(s, key));

export async function musicWorld() {
  const { simnet, deployer, W } = await boot({ costs: true });
  const links = (fn, args, who = deployer) => simnet.callPublicFn(LINKS, fn, args, who);
  const linksRo = (fn, args = []) => simnet.callReadOnlyFn(LINKS, fn, args, deployer).result;
  const reg = (fn, args, who) => simnet.callPublicFn(REG, fn, args, who);
  const ro = (fn, args = []) => simnet.callReadOnlyFn(REG, fn, args, deployer).result;
  const nowMs = () => Number(linksRo('get-time').value) * 1000;
  // an inscription in the stand-in core: made by `creator`, held by `owner`
  const put = (id, owner, creator = owner, sealed = true) => {
    simnet.callPublicFn(CORE, 'put', [Cl.uint(id), Cl.buffer(sha(Buffer.from('song' + id))), Cl.uint(1000), Cl.principal(creator), Cl.bool(sealed)], deployer);
    return simnet.callPublicFn(CORE, 'set-owner', [Cl.uint(id), Cl.principal(owner)], deployer);
  };
  const joinNow = (P = K.p, Wl = K.w, pk = P.key, wk = Wl.key) => {
    const s = { action: 'join', listener: P.st, wallet: Wl.st, issued: nowMs() };
    return links('join', [Cl.principal(P.st), Cl.principal(Wl.st), Cl.uint(s.issued), sig(s, pk), sig(s, wk)]);
  };
  return { simnet, deployer, W, links, linksRo, reg, ro, nowMs, put, joinNow };
}
export const song = (id, title = 'Song ' + id, album = '', seconds = 200, flags = 0, artist = 'Test Artist') =>
  [Cl.uint(id), Cl.stringUtf8(title), Cl.stringUtf8(artist), Cl.stringUtf8(album), Cl.uint(seconds), Cl.uint(flags), Cl.none()];
export const release = (title, ids, artist = 'Test Artist') => [Cl.stringUtf8(title), Cl.stringUtf8(artist), Cl.list(ids.map((i) => Cl.uint(i))), Cl.none()];
