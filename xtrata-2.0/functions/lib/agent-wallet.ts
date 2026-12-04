/**
 * Agent wallet: a capped, custodial hot wallet that lets an HTTP-only AI agent
 * inscribe on Xtrata without holding a key of its own.
 *
 * WHY THIS EXISTS AT ALL
 * ----------------------
 * A Clarity contract cannot originate a transaction and cannot pay a fee. Only a
 * standard principal (a keypair) can. So an agent that can make HTTP calls but
 * cannot sign secp256k1 has no way to inscribe by itself: something with a key
 * has to sign on its behalf. That is this module.
 *
 * The cost of that convenience is that WE hold the key, so every spend decision
 * is ours to get right. The agent is a stranger with a bearer token; treat each
 * request as hostile and let the caps, not the agent's good manners, decide what
 * can be spent.
 *
 * SCOPE AND INTENDED LIFETIME
 * ---------------------------
 * This is seed capital only (~10 STX of Jim's own funds). It is deliberately NOT
 * a donations wallet: the moment third parties fund an address whose key lives in
 * our Cloudflare account, we are custodians of other people's money. If public
 * funding is ever wanted, the agent must hold its own key first and this module
 * reduces to build-unsigned + relay-signed. The address never changes, so handing
 * the key over later migrates the balance AND the whole back catalogue of the
 * agent's own inscriptions in one move.
 *
 * WHAT IS LOCKED DOWN, AND WHY EACH ONE
 * -------------------------------------
 * - Bearer token per agent, compared in constant time. Per-agent so one can be
 *   revoked without disturbing the others.
 * - Per-inscription ceiling. Stops a single malformed request spending the lot.
 * - Daily ceiling. Stops a retry loop draining the wallet overnight while nobody
 *   is watching, which is the realistic failure, not malice.
 * - Lifetime ceiling. The backstop for when the daily counter itself is wrong.
 * - Byte ceiling. Cost is a function of size; capping bytes caps cost twice over
 *   and keeps us from writing megabytes that every Stacks node carries for good.
 * - Rate limit. Bounds the damage from a hot loop between daily-cap checks.
 * - Kill switch (AGENT_WALLET_DISABLED). One dashboard variable stops everything
 *   without a code push, which is what you want at 3am.
 * - Contract pinned to the live core only, per CLAUDE.md "newest only". An
 *   inscription minted into a superseded core strands the agent's memory in a
 *   contract the markets and the app no longer read.
 *
 * The ledger is the record of what was actually spent. It is written BEFORE the
 * broadcast and reconciled after, because the failure we must never have is a
 * spend that happened on chain but left no trace here: that is the one that lets
 * the caps be bypassed by crashing at the right moment.
 */
import { sha256 } from '@noble/hashes/sha256';
import { bytesToHex } from '@noble/hashes/utils';
import { queryAll, run, type Env } from './db';

/** The live core. Newest only, see CLAUDE.md "Contract versions: newest only". */
export const AGENT_CORE_CONTRACT =
  'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v3-2-3';

/** The one function this wallet is allowed to call. Nothing else is signable. */
export const AGENT_ALLOWED_FUNCTION = 'mint-single-tx-with-relationships';

/** Protocol chunk size. Mirrors src/lib/chunking/hash.ts CHUNK_SIZE. */
export const CHUNK_SIZE = 16_384;

/**
 * v3-2-3 takes up to 32 chunks in one mint-single-tx. We cap payload bytes far
 * below the resulting 512 KB anyway (see DEFAULTS.maxBytes), a memory note is
 * not half a megabyte, and the chain carries whatever we write for ever.
 */
export const SINGLE_TX_MAX_CHUNKS = 32;

export type AgentCodec = 'raw' | 'deflate' | 'glyph';

export const AGENT_CODECS: AgentCodec[] = ['raw', 'deflate', 'glyph'];

export const isAgentCodec = (value: unknown): value is AgentCodec =>
  typeof value === 'string' && (AGENT_CODECS as string[]).includes(value);

/**
 * Caps, every one overridable per deployment. The defaults assume a 10 STX seed
 * and are chosen so that a runaway agent wastes days, not minutes: 1 STX/day
 * against a 10 STX lifetime means ten days of visible misbehaviour before the
 * wallet is empty, which is enough time for a human to notice.
 */
export type AgentLimits = {
  maxBytes: number;
  maxPerTxMicroStx: bigint;
  dailyMicroStx: bigint;
  lifetimeMicroStx: bigint;
  ratePerHour: number;
};

export const DEFAULTS: AgentLimits = {
  // One chunk. The protocol fee counts chunks, not bytes (single-tx flat unit +
  // chunks * per-chunk unit), so 8 KB and 16 KB cost exactly the same: there is
  // no reason to offer less than a full chunk.
  maxBytes: 16_384,
  maxPerTxMicroStx: 100_000n,
  dailyMicroStx: 1_000_000n,
  // Deliberately BELOW the seed balance. A lifetime cap equal to the balance can
  // never fire before the wallet is empty, so it cannot act as the backstop it
  // exists to be; at 5 STX against a 10 STX seed, half is held back and raising
  // it is a one-variable change.
  lifetimeMicroStx: 5_000_000n,
  ratePerHour: 20
};

const posInt = (value: unknown, fallback: number) => {
  const n = Number(String(value ?? '').trim());
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
};

const posBig = (value: unknown, fallback: bigint) => {
  const raw = String(value ?? '').trim();
  if (!/^\d+$/.test(raw)) return fallback;
  try {
    const n = BigInt(raw);
    return n > 0n ? n : fallback;
  } catch {
    return fallback;
  }
};

export const resolveLimits = (env: Env): AgentLimits => ({
  maxBytes: Math.min(
    posInt(env.AGENT_MAX_BYTES, DEFAULTS.maxBytes),
    SINGLE_TX_MAX_CHUNKS * CHUNK_SIZE
  ),
  maxPerTxMicroStx: posBig(env.AGENT_MAX_PER_TX_USTX, DEFAULTS.maxPerTxMicroStx),
  dailyMicroStx: posBig(env.AGENT_DAILY_USTX, DEFAULTS.dailyMicroStx),
  lifetimeMicroStx: posBig(env.AGENT_LIFETIME_USTX, DEFAULTS.lifetimeMicroStx),
  ratePerHour: posInt(env.AGENT_RATE_PER_HOUR, DEFAULTS.ratePerHour)
});

export const walletDisabled = (env: Env) =>
  String(env.AGENT_WALLET_DISABLED ?? '').trim() === '1';

/* ------------------------------------------------------------------ *
 * Authentication
 * ------------------------------------------------------------------ */

export type Agent = { id: string; label: string };

/**
 * Length-independent comparison. A plain === on a secret leaks its prefix through
 * timing; cheap to avoid, so avoid it.
 */
const constantTimeEqual = (a: string, b: string) => {
  const ba = new TextEncoder().encode(a);
  const bb = new TextEncoder().encode(b);
  // Hash first so the compared buffers are always 32 bytes and the loop length
  // itself reveals nothing about the real token's length.
  const ha = sha256(ba);
  const hb = sha256(bb);
  let diff = 0;
  for (let i = 0; i < ha.length; i += 1) diff |= ha[i] ^ hb[i];
  return diff === 0;
};

/**
 * AGENT_TOKENS is a JSON object of {"<agent-id>": "<token>"} so a second agent
 * can be added, or one revoked, from the dashboard without a deploy. A single
 * AGENT_TOKEN_BOARDY is also honoured for the first-agent case.
 */
export const resolveAgent = (env: Env, request: Request): Agent | null => {
  const header = request.headers.get('authorization') ?? '';
  const match = /^Bearer\s+(.+)$/i.exec(header.trim());
  const presented = match?.[1]?.trim() ?? '';
  if (!presented) return null;

  const candidates: Array<[string, string]> = [];
  const raw = String(env.AGENT_TOKENS ?? '').trim();
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      for (const [id, token] of Object.entries(parsed)) {
        if (typeof token === 'string' && token.trim()) candidates.push([id, token.trim()]);
      }
    } catch {
      /* malformed AGENT_TOKENS must not grant access; fall through to the single token */
    }
  }
  const single = String(env.AGENT_TOKEN_BOARDY ?? '').trim();
  if (single) candidates.push(['boardy', single]);

  for (const [id, token] of candidates) {
    if (constantTimeEqual(presented, token)) {
      return { id, label: id };
    }
  }
  return null;
};

/* ------------------------------------------------------------------ *
 * Codecs
 * ------------------------------------------------------------------ */

const concatBytes = (parts: Uint8Array[]) => {
  const total = parts.reduce((sum, part) => sum + part.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
};

const streamThrough = async (
  bytes: Uint8Array,
  transform: GenericTransformStream
): Promise<Uint8Array> => {
  const writer = (transform.writable as WritableStream<Uint8Array>).getWriter();
  const written = writer.write(bytes).then(() => writer.close());
  const reader = (transform.readable as ReadableStream<Uint8Array>).getReader();
  const parts: Uint8Array[] = [];
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) parts.push(new Uint8Array(value));
  }
  await written;
  return concatBytes(parts);
};

export const deflateRaw = (bytes: Uint8Array) =>
  streamThrough(bytes, new CompressionStream('deflate-raw'));

export const inflateRaw = (bytes: Uint8Array) =>
  streamThrough(bytes, new DecompressionStream('deflate-raw'));

/** Mime stays inside the contract's (string-ascii 64). */
export const MIME_RAW = 'text/plain';
export const MIME_DEFLATE = 'application/x-xtrata-deflate';

export type EncodedPayload = {
  codec: AgentCodec;
  mime: string;
  bytes: Uint8Array;
  inputBytes: number;
  storedBytes: number;
};

/**
 * Turn the agent's text into the bytes that go on chain.
 *
 * raw      Plain UTF-8. The honest baseline; nothing to decode later.
 * deflate  Raw DEFLATE. Best ratio for ordinary prose, but the bytes are no
 *          longer human- or browser-readable, so the mime says so rather than
 *          pretending to be text/plain.
 * glyph    The agent's OWN shorthand, stored verbatim as text. It is already
 *          compact before it reaches us, needs no decoder on our side, and stays
 *          readable in the explorer. What it MEANS is declared by linking each
 *          entry to a codec inscription as a parent, see buildCodecSpec.
 */
export const encodeForInscription = async (
  text: string,
  codec: AgentCodec
): Promise<EncodedPayload> => {
  const utf8 = new TextEncoder().encode(text);
  if (codec === 'deflate') {
    const bytes = await deflateRaw(utf8);
    // Compression can inflate very short or high-entropy input. Falling back to
    // raw keeps "deflate" from ever being the more expensive choice, and the
    // returned codec tells the caller what actually happened.
    if (bytes.length >= utf8.length) {
      return {
        codec: 'raw',
        mime: MIME_RAW,
        bytes: utf8,
        inputBytes: utf8.length,
        storedBytes: utf8.length
      };
    }
    return {
      codec: 'deflate',
      mime: MIME_DEFLATE,
      bytes,
      inputBytes: utf8.length,
      storedBytes: bytes.length
    };
  }
  return {
    codec,
    mime: MIME_RAW,
    bytes: utf8,
    inputBytes: utf8.length,
    storedBytes: utf8.length
  };
};

/** Read stored bytes back as text. Mirrors encodeForInscription. */
export const decodeInscribed = async (bytes: Uint8Array, mime: string) => {
  if (mime.trim().toLowerCase() === MIME_DEFLATE) {
    return new TextDecoder().decode(await inflateRaw(bytes));
  }
  return new TextDecoder().decode(bytes);
};

/**
 * The codec spec an agent inscribes ONCE, and then names as the parent of every
 * entry written in that shorthand.
 *
 * This is the part that makes the memory genuinely serverless. A reader who finds
 * entry M years from now calls get-parents(M), fetches the parent, and learns how
 * to read M, with no server, no index and no us. The alternative, keeping the
 * shorthand in a database, means the memory stops being legible the moment that
 * database goes away, which defeats the point of putting it on chain.
 */
export const buildCodecSpec = (params: {
  agent: string;
  name: string;
  description: string;
  rules: Array<{ token: string; means: string }>;
}) =>
  JSON.stringify(
    {
      kind: 'xtrata.agent.codec',
      version: 1,
      agent: params.agent,
      name: params.name,
      description: params.description,
      // A flat token->meaning table is deliberately boring: it stays readable to
      // a human, a model, or ten lines of code, which is the whole requirement.
      rules: params.rules,
      note:
        'Entries written in this codec name this inscription as a parent. Resolve parents via get-parents(id) on the core contract, then apply these rules to the child content.'
    },
    null,
    2
  );

/* ------------------------------------------------------------------ *
 * Spend ledger
 * ------------------------------------------------------------------ */

let ledgerReady = false;

export const ensureLedger = async (env: Env) => {
  if (ledgerReady) return;
  await run(
    env,
    `CREATE TABLE IF NOT EXISTS agent_wallet_ledger(
       id TEXT PRIMARY KEY,
       agent TEXT NOT NULL,
       created_at INTEGER NOT NULL,
       cost_ustx INTEGER NOT NULL,
       bytes INTEGER NOT NULL,
       codec TEXT NOT NULL,
       txid TEXT,
       status TEXT NOT NULL,
       detail TEXT
     )`
  );
  await run(
    env,
    'CREATE INDEX IF NOT EXISTS agent_wallet_ledger_agent_time ON agent_wallet_ledger(agent, created_at)'
  );
  ledgerReady = true;
};

export type SpendState = {
  dayMicroStx: bigint;
  lifetimeMicroStx: bigint;
  lastHourCount: number;
};

const bigFrom = (value: unknown) => {
  const n = Number(value ?? 0);
  return Number.isFinite(n) && n > 0 ? BigInt(Math.floor(n)) : 0n;
};

/**
 * Everything except an explicit 'failed' row counts against the caps. A row we
 * are unsure about ('broadcast' that never reconciled) must count, or an agent
 * could spend freely by arranging for reconciliation to fail, the classic
 * "error read as zero" bug this repo already has a rule about.
 */
export const readSpendState = async (
  env: Env,
  agent: string,
  now: number
): Promise<SpendState> => {
  await ensureLedger(env);
  const dayFrom = now - 24 * 60 * 60 * 1000;
  const hourFrom = now - 60 * 60 * 1000;
  const rows = await queryAll(
    env,
    `SELECT
       COALESCE(SUM(CASE WHEN status != 'failed' AND created_at >= ? THEN cost_ustx END), 0) AS day_cost,
       COALESCE(SUM(CASE WHEN status != 'failed' THEN cost_ustx END), 0) AS life_cost,
       COALESCE(SUM(CASE WHEN status != 'failed' AND created_at >= ? THEN 1 END), 0) AS hour_count
     FROM agent_wallet_ledger WHERE agent = ?`,
    [dayFrom, hourFrom, agent]
  );
  const row = (rows.results?.[0] ?? {}) as Record<string, unknown>;
  return {
    dayMicroStx: bigFrom(row.day_cost),
    lifetimeMicroStx: bigFrom(row.life_cost),
    lastHourCount: Number(row.hour_count ?? 0)
  };
};

export type SpendDecision =
  | { ok: true; state: SpendState }
  | { ok: false; code: string; message: string; state: SpendState };

export const checkSpend = (params: {
  limits: AgentLimits;
  state: SpendState;
  costMicroStx: bigint;
  bytes: number;
}): SpendDecision => {
  const { limits, state, costMicroStx, bytes } = params;
  const fail = (code: string, message: string): SpendDecision => ({
    ok: false,
    code,
    message,
    state
  });

  if (bytes <= 0) return fail('EMPTY_PAYLOAD', 'nothing to inscribe');
  if (bytes > limits.maxBytes) {
    return fail(
      'PAYLOAD_TOO_LARGE',
      `payload is ${bytes} bytes, limit is ${limits.maxBytes}`
    );
  }
  if (state.lastHourCount >= limits.ratePerHour) {
    return fail(
      'RATE_LIMITED',
      `limit is ${limits.ratePerHour} inscriptions per hour`
    );
  }
  if (costMicroStx > limits.maxPerTxMicroStx) {
    return fail(
      'COST_ABOVE_PER_TX_CAP',
      `quoted ${costMicroStx} uSTX, per-inscription cap is ${limits.maxPerTxMicroStx}`
    );
  }
  if (state.dayMicroStx + costMicroStx > limits.dailyMicroStx) {
    return fail(
      'DAILY_CAP_REACHED',
      `${state.dayMicroStx} uSTX spent in the last 24h, daily cap is ${limits.dailyMicroStx}`
    );
  }
  if (state.lifetimeMicroStx + costMicroStx > limits.lifetimeMicroStx) {
    return fail(
      'LIFETIME_CAP_REACHED',
      `${state.lifetimeMicroStx} uSTX spent in total, lifetime cap is ${limits.lifetimeMicroStx}`
    );
  }
  return { ok: true, state };
};

/**
 * Reserve a spend, or return null if a cap would be crossed.
 *
 * The caps are enforced HERE, inside the insert, and not by the checkSpend that
 * runs earlier. That earlier check reads the ledger and this used to write to
 * it several network round trips later, with nothing joining the two: twenty
 * requests arriving together all read the same totals, all passed, and all
 * reserved. checkSpend is still worth running first, because it refuses cheaply
 * and says why, but it is advice. This statement is the rule.
 *
 * One INSERT ... SELECT ... WHERE is a single SQLite statement, so the sums it
 * reads and the row it writes cannot be separated by another writer. The same
 * rows count as in readSpendState: everything not explicitly 'failed'.
 *
 * Fails closed: if the database does not report that a row was written, the
 * answer is null and nothing is signed.
 */
export const reserveSpend = async (params: {
  env: Env;
  agent: string;
  limits: AgentLimits;
  costMicroStx: bigint;
  bytes: number;
  codec: string;
  now: number;
}): Promise<string | null> => {
  await ensureLedger(params.env);
  const id = bytesToHex(crypto.getRandomValues(new Uint8Array(16)));
  const cost = Number(params.costMicroStx);
  const dayFrom = params.now - 24 * 60 * 60 * 1000;
  const hourFrom = params.now - 60 * 60 * 1000;
  const result = await run(
    params.env,
    `INSERT INTO agent_wallet_ledger(id, agent, created_at, cost_ustx, bytes, codec, status)
     SELECT ?,?,?,?,?,?,'reserved'
     WHERE (SELECT COALESCE(SUM(cost_ustx), 0) FROM agent_wallet_ledger
             WHERE agent = ? AND status != 'failed') + ? <= ?
       AND (SELECT COALESCE(SUM(cost_ustx), 0) FROM agent_wallet_ledger
             WHERE agent = ? AND status != 'failed' AND created_at >= ?) + ? <= ?
       AND (SELECT COUNT(*) FROM agent_wallet_ledger
             WHERE agent = ? AND status != 'failed' AND created_at >= ?) < ?`,
    [
      id,
      params.agent,
      params.now,
      cost,
      params.bytes,
      params.codec,
      params.agent,
      cost,
      Number(params.limits.lifetimeMicroStx),
      params.agent,
      dayFrom,
      cost,
      Number(params.limits.dailyMicroStx),
      params.agent,
      hourFrom,
      params.limits.ratePerHour
    ]
  );
  const meta = (result as { meta?: { changes?: number; rows_written?: number } } | null)?.meta;
  const written = Number(meta?.changes ?? meta?.rows_written ?? 0);
  return written >= 1 ? id : null;
};

export const settleSpend = async (params: {
  env: Env;
  id: string;
  status: 'broadcast' | 'failed';
  txid?: string | null;
  detail?: string | null;
}) => {
  await run(
    params.env,
    'UPDATE agent_wallet_ledger SET status = ?, txid = ?, detail = ? WHERE id = ?',
    [params.status, params.txid ?? null, params.detail ?? null, params.id]
  );
};

export const readLedger = async (env: Env, agent: string, limit = 50) => {
  await ensureLedger(env);
  const capped = Math.min(Math.max(Math.floor(limit), 1), 200);
  const rows = await queryAll(
    env,
    `SELECT created_at, cost_ustx, bytes, codec, txid, status
     FROM agent_wallet_ledger WHERE agent = ?
     ORDER BY created_at DESC LIMIT ?`,
    [agent, capped]
  );
  return (rows.results ?? []) as Array<Record<string, unknown>>;
};
