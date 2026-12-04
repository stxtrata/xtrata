#!/usr/bin/env node
// Real songs for the clips: a read-only copy of each player exactly as the live site serves it, kept in
// fixtures/real/ (not committed). With these in place the demo world plays them and not the placeholders.
//   node scripts/howto-recorder/fetch-songs.mjs 6345 2983 2186 2188
//   node scripts/howto-recorder/fetch-songs.mjs 6345 2983 --shop     also the shop's list, and its records' songs and covers
import { mkdir, writeFile } from 'node:fs/promises';
const withShop = process.argv.includes('--shop');
const ids = process.argv.slice(2).map(Number).filter((n) => Number.isSafeInteger(n) && n > 0);
if (!ids.length && !withShop) { console.error('Which songs? Give their numbers, e.g. 6345 2983'); process.exit(2); }
const dir = new URL('./fixtures/real/', import.meta.url);
const CORES = ['xtrata-v3-2-3', 'xtrata-v2-1-0', 'xtrata-v1-1-1'];
await mkdir(dir, { recursive: true });
const content = (id, core) => fetch(`https://xtrata.xyz/runtime/content?contractId=SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.${core}&tokenId=${id}&network=mainnet`);
if (withShop) {
  // The shop exactly as the live site lists it (read-only), with each record's cover image and songs.
  const shopDir = new URL('shop/', dir); await mkdir(shopDir, { recursive: true });
  const list = await (await fetch('https://xtrata.xyz/radio/release/shop')).json();
  await writeFile(new URL('shop.json', shopDir), JSON.stringify(list));
  await writeFile(new URL('config.json', shopDir), JSON.stringify(await (await fetch('https://xtrata.xyz/radio/release/config')).json()));
  for (const e of list.editions ?? []) {
    for (const t of e.tracks ?? []) if (!ids.includes(t.id)) ids.push(t.id);
    if (e.cover != null) for (const core of CORES) { const r = await content(e.cover, core); if (r.ok && (r.headers.get('content-type') || '').startsWith('image/')) { await writeFile(new URL(e.cover + '.webp', shopDir), Buffer.from(await r.arrayBuffer())); break; } }
  }
  console.log(`shop: ${(list.editions ?? []).length} record(s)`);
}
const got = [];
for (const id of ids) {
  let html = null;
  for (const core of CORES) {
    const r = await content(id, core);
    if (r.ok && (r.headers.get('content-type') || '').includes('text/html')) { html = Buffer.from(await r.arrayBuffer()); break; }
  }
  if (!html) { console.error(`#${id}: not found as a player on the live site, skipped`); continue; }
  await writeFile(new URL(id + '.html', dir), html); got.push({ id });
  console.log(`#${id}: ${(html.length / 1e6).toFixed(1)} MB`);
}
await writeFile(new URL('songs.json', dir), JSON.stringify(got));
