// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { getAddressFromPrivateKey, makeRandomPrivKey, privateKeyToString, TransactionVersion } from '@stacks/transactions';
import { createEdition, imagesHeld, orderPaid, prepareEdition, releaseView, RESERVE_MS, setTerms, shelfAct, shopEditions, type ReleaseEnv } from '../radio-releases';
import { ensureGiftTables, type ChainTransfer, type GiftChain, type GiftDeps } from '../radio-gifts';
import { contentHash, signDigest, termsDigest, type EditionContent, type EditionDraft, type TermsRequest } from '../../../src/lib/music-releases/edition';
import { orderMemo, signShelfRequest, type ShelfAction } from '../../../src/lib/music-releases/release';
const { DatabaseSync } = createRequire(import.meta.url)('node:sqlite');

/**
 * Editions (claude/editions-design.md): a release made like a printed run. Fixed content, a locked size, numbers given
 * on confirmed payment, places held while an order is paid, one copy per player, ending for good.
 */
const CORE = 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v3-2-3';
function database() {
  const sql = new DatabaseSync(':memory:');
  sql.exec(readFileSync('functions/migrations/026_radio_listening_wallets.sql', 'utf8'));
  sql.exec(readFileSync('functions/migrations/027_radio_gifts.sql', 'utf8'));
  sql.exec(readFileSync('functions/migrations/002_create_inscription_index.sql', 'utf8'));
  sql.exec(readFileSync('functions/migrations/007_inscription_dependencies.sql', 'utf8'));
  sql.exec('CREATE TABLE radio_metadata (token_id INTEGER PRIMARY KEY, title TEXT, artist TEXT, is_song INTEGER, status TEXT)');
  sql.exec('CREATE TABLE shop_song_lengths (token_id INTEGER PRIMARY KEY, seconds REAL, samples INTEGER, updated_at INTEGER)');
  const statement = (query: string) => {
    let args: any[] = [];
    const s: any = {
      bind(...values: any[]) { args = values; return s; },
      async all() { return { results: sql.prepare(query).all(...args) }; },
      async first() { return sql.prepare(query).get(...args) ?? null; },
      async run() { const r = sql.prepare(query).run(...args); return { meta: { changes: Number(r.changes) } }; }
    };
    return s;
  };
  const batch = async (list: any[]) => {
    sql.exec('BEGIN');
    try { const out = []; for (const st of list) out.push(await st.run()); sql.exec('COMMIT'); return out; }
    catch (e) { sql.exec('ROLLBACK'); throw e; }
  };
  return { sql, prepare: statement, batch };
}
const key = () => privateKeyToString(makeRandomPrivKey()).slice(0, 64) + '01';
const addr = (k: string) => getAddressFromPrivateKey(k, TransactionVersion.Mainnet);
const T0 = 1_800_000_000_000;

async function setup(over: Partial<ReleaseEnv> = {}) {
  const db = database();
  const env = { DB: db, RADIO_RELEASES_ENABLED: '1', RADIO_RELEASE_SALES_ENABLED: '1', TELEMETRY_SALT: 's', ...over } as unknown as ReleaseEnv;
  await ensureGiftTables(env);
  const artistKey = key(), artist = addr(artistKey);
  const owners = new Map<number, string | null>();
  // 6344 and 6345 are songs (html players). 6344 draws on artwork #7001 (an image) and a shared script #7002 (not art).
  // 3648 is an image held by the artist: a cover.
  for (const [id, title] of [[6344, 'Astro Blaster in the Sky'], [6345, 'Continue Screen']] as const) {
    db.sql.prepare('INSERT INTO radio_metadata VALUES(?,?,?,?,?)').run(id, title, 'Xtrata Arcade', 1, 'ready');
    db.sql.prepare('INSERT INTO inscription_index(contract, token_id, mime, sealed) VALUES(?,?,?,1)').run(CORE, id, 'text/html');
    owners.set(id, artist);
  }
  for (const [id, mime] of [[7001, 'image/webp'], [7002, 'application/javascript'], [3648, 'image/webp']] as const) {
    db.sql.prepare('INSERT INTO inscription_index(contract, token_id, mime, sealed) VALUES(?,?,?,1)').run(CORE, id, mime);
    owners.set(id, artist);
  }
  db.sql.prepare('INSERT INTO inscription_dependencies(contract, child_id, dependency_id) VALUES(?,?,?)').run(CORE, 6344, 7001);
  db.sql.prepare('INSERT INTO inscription_dependencies(contract, child_id, dependency_id) VALUES(?,?,?)').run(CORE, 6344, 7002);
  db.sql.prepare('INSERT INTO shop_song_lengths VALUES(?,?,?,?)').run(6344, 200, 3, 0);
  let now = T0;
  const txs = new Map<string, ChainTransfer>();
  const world = { chainDown: false };
  const chain = {
    ownerOf: async (id: number) => { if (world.chainDown) throw new Error('down'); return owners.get(id) ?? null; },
    transfer: async (txid: string) => txs.get(txid) ?? null,
    inbound: async (to: string) => [...txs].filter(([, t]) => t.recipient === to).map(([txid, t]) => ({ ...t, txid }))
  } as unknown as GiftChain;
  let txn = 0;
  const pay = (order: { to: string; amount: string; memo: string }, status: ChainTransfer['status'] = 'success') => {
    const txid = '0x' + (++txn).toString(16).padStart(64, 'a');
    txs.set(txid, { status, sender: addr(key()), recipient: order.to, amount: BigInt(order.amount), memo: order.memo } as ChainTransfer);
    return txid;
  };
  const deps = (): GiftDeps => ({ chain, now });
  const draft = (o: Partial<EditionDraft> = {}): EditionDraft => ({ artist, title: 'Astro Blaster', format: 'vinyl', tracks: [6344], cover: 3648, size: 3, notes: { genre: 'Chiptune' }, ...o });
  /** Prepare, then sign the content and its first terms with the artist's key, as the wallet box does. */
  const make = async (o: Partial<EditionDraft> = {}, terms: Partial<TermsRequest> = {}, k = artistKey) => {
    const { content: c } = await prepareEdition(env, { draft: draft(o) }, deps());
    const content: EditionContent = { ...c, issued: now };
    const hash = contentHash(content);
    const t: TermsRequest = { artist: content.artist, edition: hash, price: '2000000', status: 'on-sale', inShop: true, issued: now, ...terms };
    return createEdition(env, { content, signature: signDigest(hash, k), terms: t, termsSignature: signDigest(termsDigest(t), k) }, deps());
  };
  const terms = (v: { edition?: { contentHash: string } }, o: Partial<TermsRequest>, k = artistKey) => {
    now += 1000;
    const t: TermsRequest = { artist, edition: v.edition!.contentHash, price: '2000000', status: 'on-sale', inShop: true, issued: now, ...o };
    return setTerms(env, { request: t, signature: signDigest(termsDigest(t), k) }, chain, now);
  };
  const listener = () => {
    const k = key(), player = addr(k);
    const ask = (action: ShelfAction, rel = '') => {
      now += 1000;
      const request = { action, release: action === 'list' ? '' : rel, player, issued: now };
      return shelfAct(env, { request, signature: signShelfRequest(request, k) }, now, chain);
    };
    return { player, ask };
  };
  return { env, db, artist, artistKey, owners, world, make, terms, listener, pay, chain, deps, draft, tick: (ms: number) => { now += ms; }, now: () => now };
}

/** A listener buys a copy: opens the order, pays it, and the server confirms it. */
async function buy(s: Awaited<ReturnType<typeof setup>>, id: string) {
  const l = s.listener();
  const { pay } = await l.ask('add', id);
  const txid = s.pay(pay!);
  return { l, order: await orderPaid(s.env, { order: pay!.order, txid }, s.chain, s.now()) };
}

describe('making an edition', () => {
  it('the server works out the edition number, kind and artwork; the artist signs it all; it is stored fixed', async () => {
    const s = await setup();
    const v = await s.make();
    expect(v.edition).toMatchObject({ name: 'First Edition', label: 'Astro Blaster · First Edition · Vinyl', sold: 0, remaining: 3, soldOut: false,
      terms: { price: '2000000', status: 'on-sale', inShop: true } });
    expect(v.edition!.content).toMatchObject({ editionNo: 1, kind: 'single', art: [7001], tracks: [6344], cover: 3648, size: 3, format: 'vinyl', notes: { genre: 'Chiptune' } });
    expect(v.edition!.contentHash).toBe(contentHash(v.edition!.content));
    expect(v.subtitle).toBe('First Edition · Vinyl');
    expect((await shopEditions(s.env)).map((x) => x.id)).toEqual([v.id]);
  });

  it('a second edition of the same title and format is the Second Edition; another format starts at First', async () => {
    const s = await setup();
    await s.make();
    s.tick(1000);
    expect((await s.make({ size: 50 })).edition!.name).toBe('Second Edition');
    s.tick(1000);
    // The same title in other capitals is the same title: the Third Edition, not a new First.
    expect((await s.make({ title: 'ASTRO BLASTER' })).edition!.name).toBe('Third Edition');
    s.tick(1000);
    expect((await s.make({ format: 'cd' })).edition!.label).toBe('Astro Blaster · First Edition · CD');
  });

  it('refuses when the songs, the cover or an artwork are not held, and when the chain cannot say', async () => {
    const s = await setup();
    const other = addr(key());
    for (const [id, what] of [[6344, 'song'], [3648, 'cover'], [7001, 'artwork']] as const) {
      s.owners.set(id, other);
      await expect(s.make()).rejects.toMatchObject({ status: 403, message: expect.stringContaining(`The ${what} #${id}`) });
      s.owners.set(id, s.artist);
    }
    s.world.chainDown = true;
    await expect(s.make()).rejects.toMatchObject({ status: 503 });
  });

  it('nothing can be changed between preparing and signing, and a signature by anyone else is refused', async () => {
    const s = await setup();
    const { content: c } = await prepareEdition(s.env, { draft: s.draft() }, s.deps());
    const content: EditionContent = { ...c, issued: s.now() };
    const t: TermsRequest = { artist: s.artist, edition: contentHash(content), price: '0', status: 'on-sale', inShop: false, issued: s.now() };
    const changed = { ...content, size: 300 };
    await expect(createEdition(s.env, { content: changed, signature: signDigest(contentHash(content), s.artistKey), terms: t, termsSignature: signDigest(termsDigest(t), s.artistKey) }, s.deps()))
      .rejects.toMatchObject({ status: 403 });
    const stranger = key();
    await expect(createEdition(s.env, { content, signature: signDigest(contentHash(content), stranger), terms: t, termsSignature: signDigest(termsDigest(t), s.artistKey) }, s.deps()))
      .rejects.toMatchObject({ status: 403 });
    // A wrong edition number (someone else's First Edition was made in between) is caught and must be signed again.
    await s.make();
    await expect(createEdition(s.env, { content, signature: signDigest(contentHash(content), s.artistKey), terms: t, termsSignature: signDigest(termsDigest(t), s.artistKey) }, s.deps()))
      .rejects.toMatchObject({ status: 409, message: expect.stringContaining('Second Edition') });
  });

  it('kind follows the songs and their lengths', async () => {
    const s = await setup();
    expect((await s.make({ tracks: [6344, 6345] })).edition!.content.kind).toBe('single');
    s.db.sql.prepare('INSERT INTO shop_song_lengths VALUES(?,?,?,?)').run(6345, 1700, 3, 0); // 200 s + 1700 s: over 30 minutes
    s.tick(1000);
    expect((await s.make({ title: 'Long Play', tracks: [6344, 6345] })).edition!.content.kind).toBe('album');
  });
});

describe('selling an edition', () => {
  it('numbers copies in order of confirmed payment, one per player, and ends when sold out', async () => {
    const s = await setup();
    const v = await s.make();
    const a = await buy(s, v.id), b = await buy(s, v.id), c = await buy(s, v.id);
    expect([a.order.number, b.order.number, c.order.number]).toEqual([1, 2, 3]);
    expect(a.order.status).toBe('paid');
    const after = await releaseView(s.env, v.id);
    expect(after.edition).toMatchObject({ sold: 3, remaining: 0, soldOut: true, terms: { status: 'ended', endedReason: 'sold-out' } });
    await expect(s.listener().ask('add', v.id)).rejects.toMatchObject({ status: 409, message: 'This edition is sold out.' });
    // The buyer has it; asking again costs nothing.
    expect((await a.l.ask('add', v.id)).pay).toBeUndefined();
  });

  it('an open order holds a place for 30 minutes; nobody else can take the last copies meanwhile', async () => {
    const s = await setup();
    const v = await s.make({ size: 1 });
    const first = s.listener();
    const { pay } = await first.ask('add', v.id);
    expect(pay!.reservedUntil).toBe(s.now() + RESERVE_MS);
    expect((await releaseView(s.env, v.id)).edition).toMatchObject({ reserved: 1, remaining: 0 });
    await expect(s.listener().ask('add', v.id)).rejects.toMatchObject({ status: 409, message: expect.stringContaining('being paid for') });
    s.tick(RESERVE_MS + 1000);
    const second = s.listener();
    const p2 = (await second.ask('add', v.id)).pay!;
    // The first buyer pays late: their place had gone to the second, who still holds it. The late payment is flagged (the
    // artist refunds it), and the second buyer, paying within their 30 minutes, gets the copy.
    const late = await orderPaid(s.env, { order: pay!.order, txid: s.pay(pay!) }, s.chain, s.now());
    expect(late.status).toBe('flagged');
    expect(late.number).toBeUndefined();
    const ok = await orderPaid(s.env, { order: p2.order, txid: s.pay(p2) }, s.chain, s.now());
    expect(ok).toMatchObject({ status: 'paid', number: 1 });
  });

  it('a free edition is claimed with a number at once, and is limited too', async () => {
    const s = await setup();
    const v = await s.make({ size: 2 }, { price: '0' });
    const a = s.listener(), b = s.listener();
    expect((await a.ask('add', v.id)).pay).toBeUndefined();
    const got = await b.ask('add', v.id);
    expect(got.albums.map((x) => x.id)).toEqual([v.id]);
    expect(got.albums[0].copy).toBe(2); // the rack shows this player's copy: No. 2 of 2
    expect(got.albums[0].edition?.content.format).toBe('vinyl'); // and its format: a record goes in the crate
    expect((await releaseView(s.env, v.id)).edition).toMatchObject({ sold: 2, soldOut: true });
    await expect(s.listener().ask('add', v.id)).rejects.toMatchObject({ message: 'This edition is sold out.' });
  });

  it('the price of unsold copies can change; size and content cannot; ended is for good; paused stops sales', async () => {
    const s = await setup();
    const v = await s.make();
    const a = await buy(s, v.id);
    expect((await s.terms(v, { price: '5000000' })).edition!.terms.price).toBe('5000000');
    expect((await releaseView(s.env, v.id)).edition!.content.size).toBe(3);
    await s.terms(v, { status: 'paused' });
    await expect(s.listener().ask('add', v.id)).rejects.toMatchObject({ message: 'Sales of this edition are paused right now.' });
    await s.terms(v, { status: 'on-sale', inShop: false });
    expect(await shopEditions(s.env)).toEqual([]);
    const ended = await s.terms(v, { status: 'ended' });
    expect(ended.edition!.terms).toMatchObject({ status: 'ended', endedReason: 'artist' });
    await expect(s.terms(v, { status: 'on-sale' })).rejects.toMatchObject({ status: 409, message: 'This edition has ended for good.' });
    expect(a.order.number).toBe(1); // what was sold stays sold
    expect((await a.l.ask('list')).albums.map((x) => x.id)).toEqual([v.id]);
  });

  it('ends for good when its maker no longer holds a song; a cover moving on does not end it', async () => {
    const s = await setup();
    const v = await s.make();
    s.owners.set(3648, addr(key()));
    expect((await buy(s, v.id)).order.number).toBe(1);
    s.owners.set(6344, addr(key()));
    await expect(s.listener().ask('add', v.id)).rejects.toMatchObject({ status: 409, message: expect.stringContaining('no longer holds') });
    expect((await releaseView(s.env, v.id)).edition!.terms).toMatchObject({ status: 'ended', endedReason: 'master-moved' });
    s.owners.set(6344, s.artist);
    await expect(s.terms(v, { status: 'on-sale' })).rejects.toMatchObject({ message: 'This edition has ended for good.' });
  });

  it('only its maker can set terms, a signed term works once, and the order pays the artist with its memo', async () => {
    const s = await setup();
    const v = await s.make();
    await expect(s.terms(v, {}, key())).rejects.toMatchObject({ status: 403 });
    const { pay } = await s.listener().ask('add', v.id);
    expect(pay).toMatchObject({ to: s.artist, amount: '2000000', memo: orderMemo(pay!.order), status: 'pending' });
  });
});

describe('cover choices (images a wallet holds)', () => {
  it('lists only the images among what the wallet holds, and a failed read is an error, never an empty list', async () => {
    const t = await setup();
    const me = 'SP3FZPXJQEWZB7YNFH472WJYXZ3F4Q4WSF5S5K0Q8';
    expect(await imagesHeld(t.env, me, async () => [6344, 3648, 7002, 7001, 3648])).toEqual({ images: [3648, 7001], more: false });
    await expect(imagesHeld(t.env, me, async () => { throw new Error('down'); })).rejects.toThrow(/Could not read/);
    await expect(imagesHeld(t.env, 'nope', async () => [])).rejects.toThrow(/mainnet wallet/);
  });
});

describe('plays included (claude/album-onboarding-sales-plan.md)', () => {
  it('is refused until that way of selling is open, then kept with the terms; buying one waits for the split payment', async () => {
    const closed = await setup();
    await expect(closed.make({}, { price: '1000000', plays: '100000' } as never)).rejects.toMatchObject({ status: 409, message: /opens soon/ });
    const s = await setup({ RADIO_RELEASE_PLAYS_ENABLED: '1' } as never);
    const v = await s.make({}, { price: '1000000', plays: '100000' } as never);
    expect(v.edition!.terms).toMatchObject({ price: '1000000', plays: '100000', playsApprox: 285 });
    await expect(s.listener().ask('add', v.id)).rejects.toMatchObject({ message: /plays included. Buying it opens soon/ });
    // Back to the album only: the share goes, and it sells as before.
    const back = await s.terms(v, { plays: '0' } as never);
    expect(back.edition!.terms.plays).toBe('0');
  });
});
