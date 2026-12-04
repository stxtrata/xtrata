import { describe, expect, it } from 'vitest';
import {
  DEFAULTS,
  SINGLE_TX_MAX_CHUNKS,
  CHUNK_SIZE,
  MIME_DEFLATE,
  MIME_RAW,
  buildCodecSpec,
  checkSpend,
  decodeInscribed,
  encodeForInscription,
  isAgentCodec,
  reserveSpend,
  resolveAgent,
  resolveLimits,
  walletDisabled,
  type SpendState
} from '../agent-wallet';

const env = (overrides: Record<string, unknown> = {}) =>
  overrides as unknown as Parameters<typeof resolveLimits>[0];

const state = (overrides: Partial<SpendState> = {}): SpendState => ({
  dayMicroStx: 0n,
  lifetimeMicroStx: 0n,
  lastHourCount: 0,
  ...overrides
});

const bearer = (token: string) =>
  new Request('https://xtrata.xyz/agent/whoami', {
    headers: { authorization: `Bearer ${token}` }
  });

describe('resolveLimits', () => {
  it('falls back to the seed-wallet defaults when nothing is configured', () => {
    expect(resolveLimits(env())).toEqual(DEFAULTS);
  });

  it('accepts overrides', () => {
    const limits = resolveLimits(
      env({
        AGENT_MAX_BYTES: '2048',
        AGENT_MAX_PER_TX_USTX: '50000',
        AGENT_DAILY_USTX: '250000',
        AGENT_LIFETIME_USTX: '5000000',
        AGENT_RATE_PER_HOUR: '5'
      })
    );
    expect(limits).toEqual({
      maxBytes: 2048,
      maxPerTxMicroStx: 50_000n,
      dailyMicroStx: 250_000n,
      lifetimeMicroStx: 5_000_000n,
      ratePerHour: 5
    });
  });

  it('never allows maxBytes past what one transaction can carry', () => {
    const limits = resolveLimits(env({ AGENT_MAX_BYTES: '99999999' }));
    expect(limits.maxBytes).toBe(SINGLE_TX_MAX_CHUNKS * CHUNK_SIZE);
  });

  it('ignores junk and negative values rather than treating them as zero', () => {
    // A cap parsed as 0 would be a cap that refuses everything, or worse, one
    // that a later comparison treats as "no limit".
    const limits = resolveLimits(
      env({ AGENT_DAILY_USTX: '-5', AGENT_MAX_BYTES: 'lots', AGENT_RATE_PER_HOUR: '0' })
    );
    expect(limits.dailyMicroStx).toBe(DEFAULTS.dailyMicroStx);
    expect(limits.maxBytes).toBe(DEFAULTS.maxBytes);
    expect(limits.ratePerHour).toBe(DEFAULTS.ratePerHour);
  });
});

describe('walletDisabled', () => {
  it('is off unless explicitly set to 1', () => {
    expect(walletDisabled(env())).toBe(false);
    expect(walletDisabled(env({ AGENT_WALLET_DISABLED: '0' }))).toBe(false);
    expect(walletDisabled(env({ AGENT_WALLET_DISABLED: 'true' }))).toBe(false);
    expect(walletDisabled(env({ AGENT_WALLET_DISABLED: '1' }))).toBe(true);
  });
});

describe('resolveAgent', () => {
  it('accepts the single-agent token', () => {
    const agent = resolveAgent(env({ AGENT_TOKEN_BOARDY: 'secret-1' }), bearer('secret-1'));
    expect(agent?.id).toBe('boardy');
  });

  it('rejects a wrong token', () => {
    expect(resolveAgent(env({ AGENT_TOKEN_BOARDY: 'secret-1' }), bearer('secret-2'))).toBeNull();
  });

  it('rejects a missing header', () => {
    expect(
      resolveAgent(env({ AGENT_TOKEN_BOARDY: 'secret-1' }), new Request('https://x/agent/whoami'))
    ).toBeNull();
  });

  it('rejects an empty presented token even when none is configured', () => {
    expect(resolveAgent(env(), bearer(''))).toBeNull();
  });

  it('resolves per-agent tokens from the JSON map', () => {
    const tokens = JSON.stringify({ boardy: 'tok-a', scout: 'tok-b' });
    expect(resolveAgent(env({ AGENT_TOKENS: tokens }), bearer('tok-b'))?.id).toBe('scout');
    expect(resolveAgent(env({ AGENT_TOKENS: tokens }), bearer('tok-a'))?.id).toBe('boardy');
  });

  it('grants nothing when AGENT_TOKENS is malformed', () => {
    // A broken secret must fail closed. Parsing it loosely, or ignoring the
    // error and falling through to a permissive default, would open the wallet.
    expect(resolveAgent(env({ AGENT_TOKENS: '{not json' }), bearer('tok-a'))).toBeNull();
  });
});

describe('checkSpend', () => {
  const limits = resolveLimits(env());

  it('allows a normal write', () => {
    const decision = checkSpend({ limits, state: state(), costMicroStx: 20_000n, bytes: 400 });
    expect(decision.ok).toBe(true);
  });

  it('refuses an empty payload', () => {
    const decision = checkSpend({ limits, state: state(), costMicroStx: 1n, bytes: 0 });
    expect(decision).toMatchObject({ ok: false, code: 'EMPTY_PAYLOAD' });
  });

  it('refuses a payload over the byte cap', () => {
    const decision = checkSpend({
      limits,
      state: state(),
      costMicroStx: 1n,
      bytes: limits.maxBytes + 1
    });
    expect(decision).toMatchObject({ ok: false, code: 'PAYLOAD_TOO_LARGE' });
  });

  it('refuses once the hourly rate is used up', () => {
    const decision = checkSpend({
      limits,
      state: state({ lastHourCount: limits.ratePerHour }),
      costMicroStx: 1n,
      bytes: 10
    });
    expect(decision).toMatchObject({ ok: false, code: 'RATE_LIMITED' });
  });

  it('refuses a single write above the per-transaction cap', () => {
    const decision = checkSpend({
      limits,
      state: state(),
      costMicroStx: limits.maxPerTxMicroStx + 1n,
      bytes: 10
    });
    expect(decision).toMatchObject({ ok: false, code: 'COST_ABOVE_PER_TX_CAP' });
  });

  it('refuses the write that would cross the daily cap, not just one past it', () => {
    const decision = checkSpend({
      limits,
      state: state({ dayMicroStx: limits.dailyMicroStx - 10n }),
      costMicroStx: 11n,
      bytes: 10
    });
    expect(decision).toMatchObject({ ok: false, code: 'DAILY_CAP_REACHED' });
  });

  it('allows a write that lands exactly on the daily cap', () => {
    const decision = checkSpend({
      limits,
      state: state({ dayMicroStx: limits.dailyMicroStx - 10n }),
      costMicroStx: 10n,
      bytes: 10
    });
    expect(decision.ok).toBe(true);
  });

  it('refuses on the lifetime cap even when the day is quiet', () => {
    const decision = checkSpend({
      limits,
      state: state({ dayMicroStx: 0n, lifetimeMicroStx: limits.lifetimeMicroStx }),
      costMicroStx: 1n,
      bytes: 10
    });
    expect(decision).toMatchObject({ ok: false, code: 'LIFETIME_CAP_REACHED' });
  });
});

describe('codecs', () => {
  it('knows its own codec names', () => {
    expect(isAgentCodec('raw')).toBe(true);
    expect(isAgentCodec('deflate')).toBe(true);
    expect(isAgentCodec('glyph')).toBe(true);
    expect(isAgentCodec('gzip')).toBe(false);
    expect(isAgentCodec(undefined)).toBe(false);
  });

  it('stores raw text as UTF-8 under a text mime', async () => {
    const encoded = await encodeForInscription('hello on chain', 'raw');
    expect(encoded.codec).toBe('raw');
    expect(encoded.mime).toBe(MIME_RAW);
    expect(new TextDecoder().decode(encoded.bytes)).toBe('hello on chain');
  });

  it('stores glyph shorthand byte-for-byte', async () => {
    // The whole point of glyph is that we do not touch it. If this ever
    // transforms the input, an agent's shorthand stops matching its codec spec.
    const shorthand = '@w~2026-12-02|@x:ok|#3';
    const encoded = await encodeForInscription(shorthand, 'glyph');
    expect(new TextDecoder().decode(encoded.bytes)).toBe(shorthand);
    expect(encoded.storedBytes).toBe(new TextEncoder().encode(shorthand).length);
  });

  it('actually compresses repetitive prose', async () => {
    const text = 'the wallet pays the fee because a contract cannot. '.repeat(40);
    const encoded = await encodeForInscription(text, 'deflate');
    expect(encoded.codec).toBe('deflate');
    expect(encoded.mime).toBe(MIME_DEFLATE);
    expect(encoded.storedBytes).toBeLessThan(encoded.inputBytes / 2);
  });

  it('falls back to raw when compression would make it bigger', async () => {
    // DEFLATE adds framing, so very short input grows. Charging more for asking
    // to compress would be indefensible, so the fallback is silent but reported.
    const encoded = await encodeForInscription('hi', 'deflate');
    expect(encoded.codec).toBe('raw');
    expect(encoded.mime).toBe(MIME_RAW);
    expect(encoded.storedBytes).toBeLessThanOrEqual(encoded.inputBytes);
  });

  it('round-trips deflate through the reader', async () => {
    const text = 'remember this exactly: '.repeat(30) + 'and the tail — with unicode éü.';
    const encoded = await encodeForInscription(text, 'deflate');
    expect(await decodeInscribed(encoded.bytes, encoded.mime)).toBe(text);
  });

  it('round-trips raw through the reader', async () => {
    const encoded = await encodeForInscription('plain éü text', 'raw');
    expect(await decodeInscribed(encoded.bytes, encoded.mime)).toBe('plain éü text');
  });

  it('keeps every mime inside the contract string-ascii 64 limit', () => {
    for (const mime of [MIME_RAW, MIME_DEFLATE]) {
      expect(mime.length).toBeLessThanOrEqual(64);
      expect(/^[\x20-\x7e]+$/.test(mime)).toBe(true);
    }
  });
});

describe('buildCodecSpec', () => {
  const spec = buildCodecSpec({
    agent: 'boardy',
    name: 'boardy-glyph-v1',
    description: 'compact memory notation',
    rules: [
      { token: '@w', means: 'wallet' },
      { token: '@x', means: 'Xtrata' }
    ]
  });

  it('is valid JSON an unfamiliar reader can parse', () => {
    const parsed = JSON.parse(spec) as Record<string, unknown>;
    expect(parsed.kind).toBe('xtrata.agent.codec');
    expect(parsed.agent).toBe('boardy');
    expect(parsed.rules).toHaveLength(2);
  });

  it('tells the reader how to find it from a child entry', () => {
    // Without this sentence the spec is just a dictionary; with it the memory is
    // self-describing, which is the entire reason for inscribing it.
    expect(spec).toContain('get-parents');
  });

  it('stores raw, so reading the codec never requires the codec', async () => {
    const encoded = await encodeForInscription(spec, 'raw');
    expect(encoded.mime).toBe(MIME_RAW);
    expect(JSON.parse(await decodeInscribed(encoded.bytes, encoded.mime))).toBeTruthy();
  });
});

describe('reserveSpend', () => {
  /**
   * A stand-in for D1 that records what it was asked and answers with a chosen
   * change count. The SQL's own behaviour (the caps actually holding under
   * simultaneous writers, failed rows not counting, the boundary being
   * inclusive) was checked against real SQLite when this was written; what is
   * pinned here is the contract around it.
   */
  const fakeDb = (meta: Record<string, unknown> | undefined) => {
    const calls: Array<{ sql: string; binds: unknown[] }> = [];
    const statement = (sql: string, binds: unknown[] = []) => ({
      bind: (...next: unknown[]) => statement(sql, next),
      run: async () => {
        calls.push({ sql, binds });
        return /^\s*INSERT/.test(sql) ? { success: true, meta } : { success: true, meta: {} };
      },
      all: async () => ({ results: [] })
    });
    return { calls, DB: { prepare: (sql: string) => statement(sql) } };
  };

  const limits = resolveLimits(env());
  const args = (db: ReturnType<typeof fakeDb>) => ({
    env: env({ DB: db.DB }),
    agent: 'boardy',
    limits,
    costMicroStx: 16_000n,
    bytes: 400,
    codec: 'raw',
    now: 1_800_000_000_000
  });

  it('returns the ledger id when the row was written', async () => {
    const db = fakeDb({ changes: 1 });
    expect(await reserveSpend(args(db))).toMatch(/^[0-9a-f]{32}$/);
  });

  it('returns null when the caps stopped the insert', async () => {
    expect(await reserveSpend(args(fakeDb({ changes: 0 })))).toBeNull();
  });

  it('fails closed when the database does not say a row was written', async () => {
    // "Probably fine" is the wrong default on the one call that authorises a
    // signature: an unconfirmed reservation is no reservation.
    expect(await reserveSpend(args(fakeDb(undefined)))).toBeNull();
    expect(await reserveSpend(args(fakeDb({})))).toBeNull();
  });

  it('enforces the caps inside the insert itself, not in a separate read', async () => {
    const db = fakeDb({ changes: 1 });
    await reserveSpend(args(db));
    const insert = db.calls.find((call) => /^\s*INSERT/.test(call.sql));
    expect(insert).toBeDefined();
    // One statement, conditional on all three caps, counting every row that is
    // not explicitly failed. A plain VALUES insert here is the old race.
    expect(insert!.sql).not.toMatch(/VALUES/i);
    expect(insert!.sql.match(/status != 'failed'/g)).toHaveLength(3);
    const now = 1_800_000_000_000;
    expect(insert!.binds.slice(6)).toEqual([
      'boardy',
      16_000,
      Number(limits.lifetimeMicroStx),
      'boardy',
      now - 24 * 60 * 60 * 1000,
      16_000,
      Number(limits.dailyMicroStx),
      'boardy',
      now - 60 * 60 * 1000,
      limits.ratePerHour
    ]);
  });
});
