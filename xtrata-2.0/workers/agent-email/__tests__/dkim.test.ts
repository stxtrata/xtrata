import { createHash, createSign, generateKeyPairSync } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { verifyDkim, type TxtResolver } from '../dkim';

/**
 * The signer below is written out by hand from RFC 6376 and shares no code with
 * dkim.ts, on purpose: a test that signs with the module's own canonicalisation
 * would pass with the same mistake on both sides. dkim.ts was also checked
 * against a real Postmark-signed message during development; that message
 * carries a personal address and is not in the repo.
 */
const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const KEY_RECORD = `v=DKIM1; k=rsa; p=${publicKey
  .export({ type: 'spki', format: 'der' })
  .toString('base64')}`;

const SELECTOR = 'sel1';
const DOMAIN = 'boardy.ai';

const resolver =
  (records: Record<string, string[]> = { [`${SELECTOR}._domainkey.${DOMAIN}`]: [KEY_RECORD] }): TxtResolver =>
  async (name) =>
    records[name] ?? [];

// Body as sent, with trailing spaces, a run of spaces and trailing blank lines,
// and the relaxed-canonical form of exactly that, worked out by hand.
const BODY = 'XTRATA-INSCRIBE\r\nhello   world  \r\n\r\n\r\n';
const BODY_RELAXED = 'XTRATA-INSCRIBE\r\nhello world\r\n';

const sign = (options: {
  d?: string;
  extraTags?: string;
  h?: string;
  from?: string;
  body?: string;
  bodyCanon?: string;
  key?: typeof privateKey;
} = {}) => {
  const d = options.d ?? DOMAIN;
  const h = options.h ?? 'from:to:subject';
  const from = options.from ?? 'Boardy <boardy@boardy.ai>';
  const bh = createHash('sha256')
    .update(options.bodyCanon ?? BODY_RELAXED, 'latin1')
    .digest('base64');
  const tags = `v=1; a=rsa-sha256; c=relaxed/relaxed; d=${d}; s=${SELECTOR};${
    options.extraTags ? ` ${options.extraTags};` : ''
  } h=${h}; bh=${bh}; b=`;

  // Relaxed header canonicalisation of the three headers and of the signature
  // header itself with an empty b=, in h= order, no CRLF after the last.
  const canonical: Record<string, string> = {
    from: `from:${from}`,
    to: 'to:inscribe@xtrata.xyz',
    subject: 'subject:a test'
  };
  const input =
    h
      .split(':')
      .filter((name) => canonical[name])
      .map((name) => `${canonical[name]}\r\n`)
      .join('') + `dkim-signature:${tags}`;
  const b = createSign('RSA-SHA256').update(input, 'latin1').sign(options.key ?? privateKey, 'base64');

  // Folded and oddly spaced as real mail is, to exercise the relaxed rules.
  const message =
    `DKIM-Signature: ${tags.replace('; h=', ';\r\n\th=')}${b.slice(0, 40)}\r\n ${b.slice(40)}\r\n` +
    `From:   ${from}\r\n` +
    'To: inscribe@xtrata.xyz\r\n' +
    'Subject: a   test  \r\n' +
    '\r\n' +
    (options.body ?? BODY);
  return new Uint8Array(Buffer.from(message, 'latin1'));
};

const verify = (raw: Uint8Array, domain = DOMAIN, resolveTxt = resolver(), now?: number) =>
  verifyDkim(raw, { domain, resolveTxt, now });

describe('verifyDkim', () => {
  it('accepts a signature from the From domain that covers From and the body', async () => {
    expect(await verify(sign())).toEqual({ ok: true, domain: DOMAIN, selector: SELECTOR });
  });

  it('accepts the same message after bare-LF handling upstream is undone', async () => {
    const lf = Buffer.from(sign()).toString('latin1').replace(/\r\n/g, '\n');
    expect((await verify(new Uint8Array(Buffer.from(lf, 'latin1')))).ok).toBe(true);
  });

  it('refuses a valid signature for a different domain: the hole this closes', async () => {
    // Genuinely signed, by a domain the attacker owns, with a forged From.
    const raw = sign({ d: 'attacker.example' });
    const records = { [`${SELECTOR}._domainkey.attacker.example`]: [KEY_RECORD] };
    const result = await verify(raw, DOMAIN, resolver(records));
    expect(result).toEqual({ ok: false, reason: `no DKIM signature for ${DOMAIN}` });
  });

  it('never asks DNS for a key outside the From domain', async () => {
    const asked: string[] = [];
    const spy: TxtResolver = async (name) => {
      asked.push(name);
      return [KEY_RECORD];
    };
    await verify(sign({ d: 'attacker.example' }), DOMAIN, spy);
    expect(asked).toEqual([]);
  });

  it('refuses a subdomain or parent of the From domain', async () => {
    const anyKey: TxtResolver = async () => [KEY_RECORD];
    expect((await verify(sign({ d: 'mail.boardy.ai' }), DOMAIN, anyKey)).ok).toBe(false);
    expect((await verify(sign({ d: 'ai' }), DOMAIN, anyKey)).ok).toBe(false);
  });

  it('refuses a body changed after signing', async () => {
    const result = await verify(sign({ body: `${BODY}appended\r\n` }));
    expect(result.ok).toBe(false);
    expect(!result.ok && result.reason).toMatch(/body does not match/);
  });

  it('refuses a signed header changed after signing', async () => {
    const changed = Buffer.from(sign()).toString('latin1').replace('a   test', 'another');
    const result = await verify(new Uint8Array(Buffer.from(changed, 'latin1')));
    expect(result).toEqual({
      ok: false,
      reason: 'the signature does not verify against the published key'
    });
  });

  it('refuses an l= tag even when the signature is otherwise valid', async () => {
    const result = await verify(sign({ extraTags: 'l=10' }));
    expect(!result.ok && result.reason).toMatch(/l= tag/);
  });

  it('refuses a signature that does not cover From', async () => {
    const result = await verify(sign({ h: 'to:subject' }));
    expect(!result.ok && result.reason).toMatch(/does not cover the From header/);
  });

  it('refuses a second From header', async () => {
    const doubled = `From: someone@else.example\r\n${Buffer.from(sign()).toString('latin1')}`;
    const result = await verify(new Uint8Array(Buffer.from(doubled, 'latin1')));
    expect(!result.ok && result.reason).toMatch(/exactly one From/);
  });

  it('honours x= expiry', async () => {
    const raw = sign({ extraTags: 'x=1000' });
    expect((await verify(raw, DOMAIN, resolver(), 999_000)).ok).toBe(true);
    const late = await verify(raw, DOMAIN, resolver(), 1_001_000);
    expect(late).toEqual({ ok: false, reason: 'the signature has expired' });
  });

  it('refuses when the key is missing, revoked or unreachable', async () => {
    const name = `${SELECTOR}._domainkey.${DOMAIN}`;
    expect((await verify(sign(), DOMAIN, resolver({}))).ok).toBe(false);
    expect((await verify(sign(), DOMAIN, resolver({ [name]: ['v=DKIM1; k=rsa; p='] }))).ok).toBe(false);
    const down: TxtResolver = async () => {
      throw new Error('timeout');
    };
    const result = await verify(sign(), DOMAIN, down);
    expect(!result.ok && result.reason).toMatch(/could not fetch the signing key: timeout/);
  });

  it('refuses a key under 1024 bits', async () => {
    const weak = generateKeyPairSync('rsa', { modulusLength: 512 });
    const record = `k=rsa; p=${weak.publicKey.export({ type: 'spki', format: 'der' }).toString('base64')}`;
    const name = `${SELECTOR}._domainkey.${DOMAIN}`;
    // Signed with the weak key itself, so the only thing wrong is its size.
    const raw = sign({ key: weak.privateKey });
    expect((await verify(raw, DOMAIN, resolver({ [name]: [record] }))).ok).toBe(false);
  });

  it('refuses a message with no signature at all, and an empty domain', async () => {
    const bare = new Uint8Array(Buffer.from('From: boardy@boardy.ai\r\n\r\nhi\r\n', 'latin1'));
    expect(await verify(bare)).toEqual({ ok: false, reason: 'the message carries no DKIM signature' });
    expect((await verify(sign(), '')).ok).toBe(false);
  });
});
