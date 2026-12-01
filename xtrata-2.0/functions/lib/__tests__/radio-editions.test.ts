// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { getAddressFromPrivateKey, makeRandomPrivKey, privateKeyToString, TransactionVersion } from '@stacks/transactions';
import { createEdition, declareHuman, giveCopy, imagesHeld, setShopNote, orderPaid, prepareEdition, releaseView, RESERVE_MS, setTerms, shelfAct, shopEditions, type ReleaseEnv } from '../radio-releases';
import { ensureGiftTables, shelfFor, type ChainTransfer, type GiftChain, type GiftDeps, type SplitPayment } from '../radio-gifts';
import { contentHash, HUMAN_DEFINITIONS, humanDigest, shopNoteDigest, signDigest, termsDigest, type EditionContent, type EditionDraft, type HumanRequest, type ShopNoteRequest, type TermsRequest } from '../../../src/lib/music-releases/edition';
import { orderMemo, playsMemo, SEND_MANY, signGiveRequest, signShelfRequest, type ShelfAction } from '../../../src/lib/music-releases/release';
import { slotHash } from '../../../src/lib/listening-wallet/slots';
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
    inbound: async (to: string) => [...txs].filter(([, t]) => t.recipient === to).map(([txid, t]) => ({ ...t, txid })),
    splitPayment: async (txid: string) => splits.get(txid) ?? null,
    splitPaymentsTo: async (to: string) => [...splits].filter(([, p]) => p.legs.some((l) => l.to === to)).map(([txid, p]) => ({ ...p, txid }))
  } as unknown as GiftChain;
  const splits = new Map<string, SplitPayment>();
  /** One send-many payment, as a wallet makes it for a split order (or tampered with, for the tests that refuse it). */
  const paySplit = (order: { order: string; split?: any }, change: Partial<SplitPayment> = {}, status: SplitPayment['status'] = 'success') => {
    const txid = '0x' + (++txn).toString(16).padStart(64, 'b');
    const sp = order.split;
    splits.set(txid, { status, sender: addr(key()), contract: SEND_MANY, fn: 'send-many',
      legs: [{ to: sp.artist, ustx: BigInt(sp.artistAmount), memo: orderMemo(order.order) }, { to: sp.playsTo, ustx: BigInt(sp.plays), memo: playsMemo(order.order) }], ...change });
    return txid;
  };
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
    const ask = (action: ShelfAction, rel = '', fund?: unknown) => {
      now += 1000;
      const request = { action, release: action === 'list' ? '' : rel, player, issued: now };
      return shelfAct(env, { request, signature: signShelfRequest(request, k), ...(fund ? { fund } : {}) } as never, now, chain);
    };
    /** Proof that a numbered wallet belongs to this player: signed by both keys, as the wallet box does. */
    const wallet = (slot: number, slotKey = key()) => {
      const b = { root: player, slot, address: addr(slotKey), issued: now };
      return { ...b, rootSignature: signDigest(slotHash(b), k), slotSignature: signDigest(slotHash(b), slotKey) };
    };
    /** Give this player's copy of an album to another player, signed with this player's key (as the box does). */
    const give = (rel: string, to: string, signWith = k) => {
      now += 1000;
      const request = { release: rel, from: player, to, issued: now };
      return giveCopy(env, { request, signature: signGiveRequest(request, signWith) }, now);
    };
    return { player, ask, wallet, give };
  };
  return { env, db, artist, artistKey, owners, world, make, terms, listener, pay, paySplit, splits, chain, deps, draft, tick: (ms: number) => { now += ms; }, now: () => now };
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
      await expect(s.make()).rejects.toThrow(`The ${what} #${id}`);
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
      .rejects.toThrow('Second Edition');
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
    await expect(s.listener().ask('add', v.id)).rejects.toThrow('This edition is sold out.');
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
    await expect(s.listener().ask('add', v.id)).rejects.toThrow('being paid for');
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
    await expect(s.listener().ask('add', v.id)).rejects.toThrow('This edition is sold out.');
  });

  it('the price of unsold copies can change; size and content cannot; ended is for good; paused stops sales', async () => {
    const s = await setup();
    const v = await s.make();
    const a = await buy(s, v.id);
    expect((await s.terms(v, { price: '5000000' })).edition!.terms.price).toBe('5000000');
    expect((await releaseView(s.env, v.id)).edition!.content.size).toBe(3);
    await s.terms(v, { status: 'paused' });
    await expect(s.listener().ask('add', v.id)).rejects.toThrow('Sales of this edition are paused right now.');
    await s.terms(v, { status: 'on-sale', inShop: false });
    expect(await shopEditions(s.env)).toEqual([]);
    const ended = await s.terms(v, { status: 'ended' });
    expect(ended.edition!.terms).toMatchObject({ status: 'ended', endedReason: 'artist' });
    await expect(s.terms(v, { status: 'on-sale' })).rejects.toThrow('This edition has ended for good.');
    expect(a.order.number).toBe(1); // what was sold stays sold
    expect((await a.l.ask('list')).albums.map((x) => x.id)).toEqual([v.id]);
  });

  it('ends for good when its maker no longer holds a song; a cover moving on does not end it', async () => {
    const s = await setup();
    const v = await s.make();
    s.owners.set(3648, addr(key()));
    expect((await buy(s, v.id)).order.number).toBe(1);
    s.owners.set(6344, addr(key()));
    await expect(s.listener().ask('add', v.id)).rejects.toThrow('no longer holds');
    expect((await releaseView(s.env, v.id)).edition!.terms).toMatchObject({ status: 'ended', endedReason: 'master-moved' });
    s.owners.set(6344, s.artist);
    await expect(s.terms(v, { status: 'on-sale' })).rejects.toThrow('This edition has ended for good.');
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
    await expect(closed.make({}, { price: '1000000', plays: '100000' } as never)).rejects.toThrow(/opens soon/);
    const s = await setup({ RADIO_RELEASE_PLAYS_ENABLED: '1' } as never);
    const v = await s.make({}, { price: '1000000', plays: '100000' } as never);
    expect(v.edition!.terms).toMatchObject({ price: '1000000', plays: '100000', playsApprox: 285 });
    // Open: buying one needs the buyer's album wallet (the payment is tested below).
    await expect(s.listener().ask('add', v.id)).rejects.toThrow(/needs a wallet/);
    // Back to the album only: the share goes, and it sells as before.
    const back = await s.terms(v, { plays: '0' } as never);
    expect(back.edition!.terms.plays).toBe('0');
  });
});

describe('buying a copy with plays included (one payment: the artist and the buyer\'s album wallet)', () => {
  const open = async () => {
    const s = await setup({ RADIO_RELEASE_PLAYS_ENABLED: '1' } as never);
    const v = await s.make({}, { price: '1000000', plays: '100000' } as never);
    return { s, v };
  };

  it('needs the buyer\'s new album wallet, proven theirs, and opens an order to pay both at once', async () => {
    const { s, v } = await open();
    const l = s.listener();
    await expect(l.ask('add', v.id)).rejects.toThrow(/needs a wallet/);
    const other = s.listener();
    await expect(l.ask('add', v.id, other.wallet(1))).rejects.toThrow(/not one of your player/);
    const proof = l.wallet(1);
    const { pay } = await l.ask('add', v.id, proof);
    expect(pay).toMatchObject({ to: s.artist, amount: '1000000', status: 'pending',
      split: { contract: SEND_MANY, artist: s.artist, artistAmount: '900000', playsTo: proof.address, plays: '100000', playsMemo: playsMemo(pay!.order), slot: 1 } });
  });

  it('is confirmed by the send-many payment: numbered, and the album wallet joins the buyer\'s player with the album', async () => {
    const { s, v } = await open();
    const l = s.listener();
    const proof = l.wallet(2);
    const { pay } = await l.ask('add', v.id, proof);
    const pending = s.paySplit(pay!, {}, 'pending');
    expect(await orderPaid(s.env, { order: pay!.order, txid: pending }, s.chain, s.now())).toMatchObject({ status: 'confirming' });
    s.splits.get(pending)!.status = 'success';
    const done = await orderPaid(s.env, { order: pay!.order }, s.chain, s.now());
    expect(done).toMatchObject({ status: 'paid', number: 1 });
    const shelf = await shelfFor(s.env, l.player);
    expect(shelf.shelf).toEqual([expect.objectContaining({ slot: 2, address: proof.address, state: 'arrived', amount: '100000', source: 'sale', player: expect.objectContaining({ id: v.id }) })]);
    expect(s.db.sql.prepare('SELECT root, slot FROM radio_listening_slots WHERE address=?').get(proof.address)).toMatchObject({ root: l.player, slot: 2 });
    expect((await l.ask('list')).albums[0]).toMatchObject({ id: v.id, copy: 1 });
    // Checking again changes nothing.
    expect(await orderPaid(s.env, { order: pay!.order }, s.chain, s.now())).toMatchObject({ status: 'paid', number: 1 });
    expect((await shelfFor(s.env, l.player)).shelf).toHaveLength(1);
  });

  it('a payment whose txid was lost is found from the album wallet', async () => {
    const { s, v } = await open();
    const l = s.listener();
    const { pay } = await l.ask('add', v.id, l.wallet(1));
    s.paySplit(pay!);
    expect(await orderPaid(s.env, { order: pay!.order }, s.chain, s.now())).toMatchObject({ status: 'paid', number: 1 });
  });

  it('refuses a payment that does not pay exactly this order: wrong share, wrong wallet, a third leg, another contract', async () => {
    const { s, v } = await open();
    const l = s.listener();
    const { pay } = await l.ask('add', v.id, l.wallet(1));
    const sp = pay!.split!;
    const bad: Partial<SplitPayment>[] = [
      { legs: [{ to: sp.artist, ustx: 1_000_000n, memo: orderMemo(pay!.order) }, { to: sp.playsTo, ustx: 0n, memo: playsMemo(pay!.order) }] },
      { legs: [{ to: sp.artist, ustx: 900_000n, memo: orderMemo(pay!.order) }, { to: addr(key()), ustx: 100_000n, memo: playsMemo(pay!.order) }] },
      { legs: [{ to: sp.artist, ustx: 900_000n, memo: orderMemo(pay!.order) }, { to: sp.playsTo, ustx: 100_000n, memo: playsMemo(pay!.order) }, { to: addr(key()), ustx: 1n, memo: '' }] },
      { contract: 'SP000000000000000000002Q6VF78.send-many' }
    ];
    for (const change of bad) await expect(orderPaid(s.env, { order: pay!.order, txid: s.paySplit(pay!, change) }, s.chain, s.now())).rejects.toMatchObject({ status: 400 });
    // A failed payment frees the order to be paid again.
    await expect(orderPaid(s.env, { order: pay!.order, txid: s.paySplit(pay!, {}, 'aborted') }, s.chain, s.now())).rejects.toThrow(/did not go through/);
    expect(await orderPaid(s.env, { order: pay!.order, txid: s.paySplit(pay!) }, s.chain, s.now())).toMatchObject({ status: 'paid' });
  });

  it('one wallet number per album: one already used is refused, so the page tries the next', async () => {
    const { s, v } = await open();
    const a = s.listener();
    const proof = a.wallet(1);
    await a.ask('add', v.id, proof);
    const v2 = await s.make({ format: 'cd' }, { price: '1000000', plays: '100000' } as never);
    await expect(a.ask('add', v2.id, a.wallet(1))).rejects.toThrow(/just taken/);
    expect((await a.ask('add', v2.id, a.wallet(2))).pay?.split?.slot).toBe(2);
  });
});

describe('the split payment, page to chain to server', () => {
  it('what the page asks the wallet to call is exactly what the server reads back from the chain', async () => {
    const { splitArgs } = await import('../../../src/lib/music-releases/release');
    const { parseSplit } = await import('../radio-gifts');
    const { cvToHex } = await import('@stacks/transactions');
    const artist = addr(key()), album = addr(key());
    const args = splitArgs({ artist, artistAmount: '900000', playsTo: album, plays: '100000', memo: 'buy aaaaaaaaaaaaaaaa', playsMemo: 'plays aaaaaaaaaaaaaaaa' });
    const tx = { tx_id: '0x' + 'c'.repeat(64), tx_status: 'success', canonical: true, sender_address: addr(key()), tx_type: 'contract_call',
      contract_call: { contract_id: SEND_MANY, function_name: 'send-many', function_args: [{ hex: cvToHex(args[0]) }] } };
    const p = parseSplit(tx);
    expect(p).toMatchObject({ status: 'success', contract: SEND_MANY, fn: 'send-many' });
    expect(p.legs).toEqual([{ to: artist, ustx: 900_000n, memo: 'buy aaaaaaaaaaaaaaaa' }, { to: album, ustx: 100_000n, memo: 'plays aaaaaaaaaaaaaaaa' }]);
    expect(parseSplit({ ...tx, tx_status: 'pending' }).status).toBe('pending');
    expect(parseSplit({ ...tx, tx_status: 'abort_by_response' }).status).toBe('aborted');
    expect(parseSplit({ ...tx, contract_call: { ...tx.contract_call, function_args: [{ hex: '0x00' }] } }).legs).toEqual([]);
  });
});

describe('giving a copy to another player (claude/player-migration-plan.md)', () => {
  it('moves the copy with its number to the new player, off the old one, and keeps a record of it', async () => {
    const s = await setup();
    const v = await s.make({ size: 3 }, { price: '0' });
    const old = s.listener(), next = s.listener();
    await old.ask('add', v.id);
    const r = await old.give(v.id, next.player);
    expect(r.given).toEqual({ release: v.id, number: 1, to: next.player });
    expect(r.albums).toEqual([]);
    const theirs = (await next.ask('list')).albums;
    expect(theirs.map((x) => [x.id, x.copy])).toEqual([[v.id, 1]]);
    expect((await releaseView(s.env, v.id)).edition).toMatchObject({ sold: 1, remaining: 2 }); // still one copy, not two
    expect(s.db.sql.prepare('SELECT release, number, from_player, to_player FROM radio_release_transfers').all())
      .toEqual([{ release: v.id, number: 1, from_player: old.player, to_player: next.player }]);
    // The old player no longer has it: adding it again is a new copy (No. 2), not the one it gave away.
    await old.ask('add', v.id);
    expect((await old.ask('list')).albums[0].copy).toBe(2);
    // And the new player can give it on again.
    const third = s.listener();
    expect((await next.give(v.id, third.player)).given.number).toBe(1);
  });

  it('works for a paid copy, and after the edition has ended (a copy made is still a copy)', async () => {
    const s = await setup();
    const v = await s.make();
    const { l } = await buy(s, v.id);
    await s.terms(v, { status: 'ended' });
    const next = s.listener();
    expect((await l.give(v.id, next.player)).given.number).toBe(1);
    expect((await next.ask('list')).albums.map((x) => x.copy)).toEqual([1]);
  });

  it('only the copy’s own player can give it, once per signature, and only a copy it has', async () => {
    const s = await setup();
    const v = await s.make({}, { price: '0' });
    const old = s.listener(), next = s.listener();
    await old.ask('add', v.id);
    await expect(old.give(v.id, next.player, key())).rejects.toMatchObject({ status: 403 });
    await expect(next.give(v.id, old.player)).rejects.toThrow('This player has no copy of that album to give.');
    await expect(old.give('0123456789abcdef', next.player)).rejects.toThrow('Only a copy of an edition can be given.');
    await expect(old.give(v.id, old.player)).rejects.toMatchObject({ status: 400 });
  });

  it('a signed give works once', async () => {
    const s = await setup();
    const v = await s.make({}, { price: '0' });
    const k = key(), from = addr(k);
    const other = s.listener();
    // A player whose key the test holds, so the very same signed request can be sent twice.
    s.tick(1000);
    const add = { action: 'add' as const, release: v.id, player: from, issued: s.now() };
    await shelfAct(s.env, { request: add, signature: signShelfRequest(add, k) }, s.now(), s.chain);
    s.tick(1000);
    const request = { release: v.id, from, to: other.player, issued: s.now() };
    const body = { request, signature: signGiveRequest(request, k) };
    await giveCopy(s.env, body, s.now());
    await expect(giveCopy(s.env, body, s.now())).rejects.toThrow(/already used|no copy/);
  });

  it('refuses when the recipient already has a copy or is paying for one; an unpaid reservation makes way', async () => {
    const s = await setup();
    const v = await s.make({ size: 5 });
    const a = await buy(s, v.id), b = await buy(s, v.id);
    await expect(a.l.give(v.id, b.l.player)).rejects.toThrow('That player already has a copy of this album.');
    // Paying right now (a payment is on its way): refused, so the payment is never left without its order.
    const paying = s.listener();
    const { pay } = await paying.ask('add', v.id);
    s.db.sql.prepare('UPDATE radio_release_orders SET txid=? WHERE id=?').run('0x' + 'c'.repeat(64), pay!.order);
    await expect(a.l.give(v.id, paying.player)).rejects.toThrow('is paying for a copy');
    // Only holding a place (nothing paid): the reservation goes, the copy arrives.
    const holding = s.listener();
    await holding.ask('add', v.id);
    expect((await a.l.give(v.id, holding.player)).given.number).toBe(1);
    expect((await holding.ask('list')).albums.map((x) => x.copy)).toEqual([1]);
  });

  it('keeps a copy whose plays sit in an album wallet of the giver', async () => {
    const s = await setup();
    const v = await s.make({}, { price: '0' });
    const old = s.listener();
    await old.ask('add', v.id);
    s.db.sql.prepare('UPDATE radio_release_orders SET plays=1000, plays_to=? WHERE player=?').run(addr(key()), old.player);
    await expect(old.give(v.id, s.listener().player)).rejects.toThrow('album wallet');
  });
});

describe('words on the record, and "human made" (claude/radio-shop-tab-plan.md, stage 2)', () => {
  it('liner notes, song notes and "human made" are printed into the edition and come back with it', async () => {
    const s = await setup();
    const v = await s.make({ notes: { genre: 'Chiptune', liner: 'Made in one winter.\n\nThank you.' }, songNotes: [{ id: 6344, note: 'The first one.' }], humanMade: 'v1' });
    expect(v.edition!.content).toMatchObject({ notes: { liner: 'Made in one winter.\n\nThank you.' }, songNotes: [{ id: 6344, note: 'The first one.' }], humanMade: 'v1' });
    expect(v.edition!.human).toEqual({ how: 'pressed', version: 'v1', definition: HUMAN_DEFINITIONS.v1 });
    expect(v.edition!.contentHash).toBe(contentHash(v.edition!.content));
    // pressed human made: it cannot be declared again
    const h: HumanRequest = { artist: s.artist, edition: v.edition!.contentHash, version: 'v1', issued: s.now() };
    await expect(declareHuman(s.env, { request: h, signature: signDigest(humanDigest(h), s.artistKey) }, s.now())).rejects.toThrow('already declared');
  });

  it('an edition pressed without it can be declared human made later: once, by its artist, for good', async () => {
    const s = await setup();
    const v = await s.make();
    expect(v.edition!.human).toBeUndefined();
    const h: HumanRequest = { artist: s.artist, edition: v.edition!.contentHash, version: 'v1', issued: s.now() };
    const other = key();
    await expect(declareHuman(s.env, { request: { ...h, artist: addr(other) }, signature: signDigest(humanDigest({ ...h, artist: addr(other) }), other) }, s.now())).rejects.toMatchObject({ status: 403 });
    await expect(declareHuman(s.env, { request: h, signature: signDigest(humanDigest(h), other) }, s.now())).rejects.toMatchObject({ status: 403 });
    s.tick(5000);
    const done = await declareHuman(s.env, { request: h, signature: signDigest(humanDigest(h), s.artistKey) }, s.now());
    expect(done.edition!.human).toMatchObject({ how: 'declared', version: 'v1', at: s.now(), issued: h.issued, definition: HUMAN_DEFINITIONS.v1 });
    // the content itself is untouched: its fingerprint is the same
    expect(done.edition!.contentHash).toBe(v.edition!.contentHash);
    s.tick(1000);
    const again = { ...h, issued: s.now() };
    await expect(declareHuman(s.env, { request: again, signature: signDigest(humanDigest(again), s.artistKey) }, s.now())).rejects.toThrow('already declared');
  });

  it('the shop note: its artist sets it, a newer one replaces it, an older one is refused, an empty one takes it away', async () => {
    const s = await setup();
    const v = await s.make();
    const note = (text: string, at = s.now()): { request: ShopNoteRequest; signature: string } => {
      const request: ShopNoteRequest = { artist: s.artist, edition: v.edition!.contentHash, note: text, issued: at };
      return { request, signature: signDigest(shopNoteDigest(request), s.artistKey) };
    };
    const first = note('Pressed this morning.');
    s.tick(1000);
    expect((await setShopNote(s.env, first, s.now())).edition!.shopNote).toMatchObject({ text: 'Pressed this morning.', issued: first.request.issued });
    const second = note('Two left!');
    expect((await setShopNote(s.env, second, s.now())).edition!.shopNote?.text).toBe('Two left!');
    await expect(setShopNote(s.env, first, s.now())).rejects.toThrow('A newer note');
    s.tick(1000);
    expect((await setShopNote(s.env, note(''), s.now())).edition!.shopNote).toBeUndefined();
    const other = key();
    const theirs: ShopNoteRequest = { artist: addr(other), edition: v.edition!.contentHash, note: 'Mine now', issued: s.now() };
    await expect(setShopNote(s.env, { request: theirs, signature: signDigest(shopNoteDigest(theirs), other) }, s.now())).rejects.toMatchObject({ status: 403 });
  });
});

describe('editions from the wallets under a player, paid per song (claude/listener-umbrella-plan.md, stage 4)', () => {
  /** The artist's player with one more wallet joined under it (both signed); that wallet holds song 6345. */
  async function shared(over: Partial<ReleaseEnv> = {}) {
    const s = await setup(over);
    const { applyListener } = await import('../radio-listener');
    const { signListenerStatement } = await import('../../../src/lib/listening-wallet/listener');
    const wk = key(), wallet = addr(wk);
    const request = { action: 'join' as const, listener: s.artist, wallet, issued: s.now() };
    await applyListener(s.env as any, { request, walletSignature: signListenerStatement(request, wk), listenerSignature: signListenerStatement(request, s.artistKey) }, s.now());
    s.owners.set(6345, wallet);
    return { s, wallet };
  }
  /** Pay a per-song order exactly as it asks (or changed, for the tests that refuse it). */
  const payShares = (s: Awaited<ReturnType<typeof setup>>, o: any, legs?: SplitPayment['legs']) => {
    const txid = '0x' + Math.random().toString(16).slice(2).padEnd(64, 'c').slice(0, 64);
    s.splits.set(txid, { status: 'success', sender: addr(key()), contract: SEND_MANY, fn: 'send-many', legs: legs ?? [
      ...o.shares.legs.map((l: any) => ({ to: l.to, ustx: BigInt(l.amount), memo: orderMemo(o.order) })),
      ...(o.shares.playsTo ? [{ to: o.shares.playsTo, ustx: BigInt(o.shares.plays), memo: playsMemo(o.order) }] : [])
    ] });
    return txid;
  };

  it('songs from another wallet under the player are pressed only as paid per song; the payout is in the signed content', async () => {
    const { s } = await shared();
    await expect(s.make({ tracks: [6344, 6345] })).rejects.toThrow(/paid per song/);
    const v = await s.make({ tracks: [6344, 6345], payout: 'per-song' });
    expect(v.edition!.content.payout).toBe('per-song');
    // A song in a wallet that is not under the player is refused, per song or not.
    s.owners.set(6345, addr(key()));
    await expect(s.make({ title: 'Other', tracks: [6344, 6345], payout: 'per-song' })).rejects.toThrow(/not held by this player or any wallet under it/);
  });
  it('each sale pays every song’s holder its equal share in one payment, checked part by part', async () => {
    const { s, wallet } = await shared();
    const v = await s.make({ tracks: [6344, 6345], payout: 'per-song' });
    const l = s.listener();
    const { pay } = await l.ask('add', v.id);
    expect(pay).toMatchObject({ amount: '2000000', shares: { contract: SEND_MANY, legs: [{ to: s.artist, amount: '1000000' }, { to: wallet, amount: '1000000' }] } });
    expect(pay!.split).toBeUndefined();
    // Paid to someone else, or one part short: refused.
    const wrong = payShares(s, pay, [{ to: s.artist, ustx: 1000000n, memo: orderMemo(pay!.order) }, { to: addr(key()), ustx: 1000000n, memo: orderMemo(pay!.order) }]);
    await expect(orderPaid(s.env, { order: pay!.order, txid: wrong }, s.chain, s.now())).rejects.toThrow(/does not pay this order/);
    const done = await orderPaid(s.env, { order: pay!.order, txid: payShares(s, pay) }, s.chain, s.now());
    expect(done).toMatchObject({ status: 'paid', number: 1 });
  });
  it('the share follows the master: a song sold on is paid to its new holder, and the edition carries on', async () => {
    const { s } = await shared();
    const v = await s.make({ tracks: [6344, 6345], payout: 'per-song' });
    const buyer = addr(key());
    s.owners.set(6345, buyer);
    const { pay } = await s.listener().ask('add', v.id);
    expect(pay!.shares!.legs).toEqual([{ to: s.artist, amount: '1000000' }, { to: buyer, amount: '1000000' }]);
    expect((await releaseView(s.env, v.id)).edition!.terms.status).toBe('on-sale');
  });
  it('a master listed on a marketplace pauses sales (nothing taken, no share to a contract); back in a wallet, they resume', async () => {
    const { s, wallet } = await shared();
    const v = await s.make({ tracks: [6344, 6345], payout: 'per-song' });
    s.owners.set(6345, 'SP2KAF9RF86PVX3NEE27DFV1CQX0T4WGR41X3S45C.marketplace-v4');
    await expect(s.listener().ask('add', v.id)).rejects.toThrow(/listed for sale on a marketplace/);
    expect((await releaseView(s.env, v.id)).edition!.terms.status).toBe('on-sale');
    s.owners.set(6345, wallet);
    const { pay } = await s.listener().ask('add', v.id);
    expect(pay!.shares!.legs[1]).toEqual({ to: wallet, amount: '1000000' });
  });
  it('with plays included: the holders’ parts, then the plays into the buyer’s album wallet, all in one payment', async () => {
    const { s, wallet } = await shared({ RADIO_RELEASE_PLAYS_ENABLED: '1' } as never);
    const v = await s.make({ tracks: [6344, 6345], payout: 'per-song' }, { price: '1000001', plays: '100000' } as never);
    const l = s.listener();
    const proof = l.wallet(1);
    const { pay } = await l.ask('add', v.id, proof);
    // 0.900001 STX over 2 songs: 450000 each, 1 microSTX left for the maker (on its own part).
    expect(pay!.shares).toMatchObject({ legs: [{ to: s.artist, amount: '450001' }, { to: wallet, amount: '450000' }], playsTo: proof.address, plays: '100000', slot: 1 });
    const done = await orderPaid(s.env, { order: pay!.order, txid: payShares(s, pay) }, s.chain, s.now());
    expect(done).toMatchObject({ status: 'paid', number: 1 });
    expect((await shelfFor(s.env, l.player)).shelf).toEqual([expect.objectContaining({ address: proof.address, source: 'sale' })]);
  });
  it('an edition from the player’s own songs is paid to the artist exactly as before', async () => {
    const { s } = await shared();
    const v = await s.make({});
    const { pay } = await s.listener().ask('add', v.id);
    expect(pay!.shares).toBeUndefined();
    expect(pay).toMatchObject({ to: s.artist, amount: '2000000' });
  });
});
