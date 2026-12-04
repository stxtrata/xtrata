/**
 * /agent/*, the HTTP surface an AI agent uses to inscribe on Xtrata.
 *
 * Built for an agent that can make HTTP calls but cannot sign a transaction, so
 * this endpoint signs on its behalf from a capped hot wallet. See
 * functions/lib/agent-wallet.ts for why that trade-off exists and what bounds it.
 *
 *   GET  /agent/guide     the manual, in plain text, with live values (no auth)
 *   GET  /agent/whoami    identity, balance, caps, what is left today (auth)
 *   POST /agent/estimate   size and cost for a payload, spends nothing (auth)
 *   POST /agent/inscribe   the real thing (auth)
 *   GET  /agent/memory     everything this agent has inscribed (auth)
 *   POST /agent/codec      inscribe a codec spec, to parent later entries to (auth)
 *
 * The ORDER of checks in handleInscribe is deliberate: everything free happens
 * before anything that costs, and the ledger row is written before the broadcast.
 * A spend that lands on chain but leaves no ledger row is the one failure that
 * would let the caps be walked past, so it is the one the sequencing protects.
 */
import {
  AnchorMode,
  FungibleConditionCode,
  PostConditionMode,
  TransactionVersion,
  broadcastTransaction,
  bufferCV,
  getAddressFromPrivateKey,
  listCV,
  makeContractCall,
  makeStandardSTXPostCondition,
  stringAsciiCV,
  uintCV
} from '@stacks/transactions';
import { badRequest, jsonResponse, notFound, serverError } from '../lib/utils';
import type { Env } from '../lib/db';
import {
  AGENT_ALLOWED_FUNCTION,
  AGENT_CORE_CONTRACT,
  CHUNK_SIZE,
  SINGLE_TX_MAX_CHUNKS,
  buildCodecSpec,
  checkSpend,
  encodeForInscription,
  isAgentCodec,
  readLedger,
  readSpendState,
  reserveSpend,
  resolveAgent,
  resolveLimits,
  settleSpend,
  walletDisabled,
  type Agent,
  type AgentLimits
} from '../lib/agent-wallet';
import {
  fetchAccount,
  fetchMintedTokenId,
  getIdByHash,
  ownerOf,
  inscriptionExists,
  isPaused,
  network,
  quoteSingleTxFee
} from './chain';
import { buildGuide } from '../lib/agent-guide';
import { chunkBytes, computeExpectedHash } from '../../src/lib/chunking/hash';
import { DEFAULT_TOKEN_URI } from '../../src/lib/mint/constants';

const [CORE_ADDRESS, CORE_NAME] = AGENT_CORE_CONTRACT.split('.');

const NO_STORE = { 'Cache-Control': 'private, no-store' };

/** Floor, and what every inscription paid before the fee scaled with size. */
export const MINER_FEE_FLOOR = 5_000n;
/**
 * Ceiling. The original worry still stands: an unbounded fee drains the wallet,
 * and the caps do not police the miner fee because costMicroStx only tracks the
 * protocol fee. 60k covers roughly 40 KB of transaction, comfortably over the
 * 16 KB default maxBytes, and a test pins that relationship so raising maxBytes
 * without revisiting this is caught here rather than by a FeeTooLow in
 * production.
 */
export const MINER_FEE_CEILING = 60_000n;

/**
 * The miner fee, scaled to the size of the transaction.
 *
 * It used to be a flat 5,000 uSTX, on the reasoning that an estimate can spike
 * with mempool conditions and a wallet whose per-transaction cost moves
 * underneath its own cap is a wallet whose caps mean nothing. That reasoning is
 * still right about estimates and was wrong about flatness: Stacks nodes price
 * mempool admission by transaction LENGTH, at roughly 1 uSTX per byte. A flat
 * fee silently capped this wallet at about 5 KB while the contract accepts 32
 * chunks, and the first 8.5 KB inscription was rejected with FeeTooLow.
 *
 * So it scales with the serialised length, with a floor and a hard ceiling. Not
 * an estimate: a function of a number we already know before signing, which
 * keeps the cost predictable in the way the caps need.
 */
/**
 * Serialised length of a built transaction. The library has returned a hex
 * string in some versions and a Uint8Array in others, and getting this wrong
 * would double or halve the fee silently.
 */
export const txByteLength = (tx: { serialize: () => Uint8Array | string }): number => {
  const out = tx.serialize();
  return typeof out === 'string' ? out.replace(/^0x/, '').length / 2 : out.byteLength;
};

/**
 * An upper bound on the serialised size of the mint transaction, from numbers
 * known before it is built.
 *
 * The cost has to be quoted, checked against the caps and reserved in the
 * ledger before there is a transaction to measure, and the fee is a function of
 * that transaction's size. When the fee became size-based, the two places that
 * quote the cost went on calling minerFee with no size at all; the result was
 * NaN, BigInt(NaN) throws, and every estimate and every inscription failed with
 * the generic error, including ones that had worked that morning.
 *
 * So the quote uses this bound and the broadcast uses the measured size. The
 * bound is the payload, 5 bytes of framing per chunk, 17 per relationship id,
 * the two strings, and a fixed allowance for everything else (measured at about
 * 300 bytes; a test pins that the bound is never below the real size). The
 * ledger therefore records at most a few hundred uSTX more than was paid, never
 * less, which is the side to be wrong on.
 */
export const TX_FIXED_OVERHEAD_BYTES = 512;

export const estimateTxBytes = (shape: {
  payloadBytes: number;
  chunks: number;
  mimeLength: number;
  tokenUriLength: number;
  relationships: number;
}) =>
  TX_FIXED_OVERHEAD_BYTES +
  shape.payloadBytes +
  shape.chunks * 5 +
  shape.mimeLength +
  shape.tokenUriLength +
  shape.relationships * 17;

export const minerFee = (env: Env, serializedBytes: number) => {
  // A size that is not a number must not reach BigInt: it throws, and the
  // caller's catch turns that into an error that explains nothing.
  if (!Number.isFinite(serializedBytes) || serializedBytes < 0) {
    throw new Error('minerFee: serialised size is required');
  }
  const raw = String(env.AGENT_MINER_FEE_USTX ?? '').trim();
  if (/^\d+$/.test(raw) && BigInt(raw) > 0n) return BigInt(raw);
  // 1.5x the length: a node pricing at 1 uSTX/byte gets 50% headroom without
  // the fee tracking mempool spikes. No flat addition, so everything under
  // ~3.3 KB still pays the floor and nothing that already worked gets dearer.
  const scaled = BigInt(Math.ceil(serializedBytes * 1.5));
  if (scaled < MINER_FEE_FLOOR) return MINER_FEE_FLOOR;
  if (scaled > MINER_FEE_CEILING) return MINER_FEE_CEILING;
  return scaled;
};

const normalizePrivateKey = (value: unknown) => {
  const raw = String(value ?? '').trim();
  const key = raw.startsWith('0x') || raw.startsWith('0X') ? raw.slice(2) : raw;
  if (!/^[0-9a-fA-F]+$/.test(key)) {
    throw new Error('AGENT_WALLET_KEY must be hex');
  }
  if (key.length !== 64 && key.length !== 66) {
    throw new Error('AGENT_WALLET_KEY must be 32-byte hex (optionally +01 compressed flag)');
  }
  return key;
};

const fail = (code: string, message: string, status = 400) =>
  jsonResponse({ ok: false, error: code, message }, status, NO_STORE);

/** Ids are uint on chain; the contract takes at most 50 in each relationship list. */
const parseIdList = (value: unknown, label: string): bigint[] => {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value)) throw new Error(`${label} must be an array of inscription ids`);
  if (value.length > 50) throw new Error(`${label} takes at most 50 ids`);
  return value.map((entry) => {
    const raw = String(entry ?? '').trim();
    if (!/^\d+$/.test(raw)) throw new Error(`${label} contains a non-numeric id: ${raw}`);
    return BigInt(raw);
  });
};

/**
 * The core asserts `(> (len token-uri-string) u0)` and answers ERR-INVALID-URI
 * (u107) on a blank one, so an empty string is not a valid "no metadata" value:
 * it aborts the mint after the miner fee has been spent.
 *
 * The app refuses to guess here on a person's behalf (see resolveMintTokenUri:
 * default metadata is inscribed only when someone ticks the box for it). An
 * HTTP-only agent has no box to tick, so the choice is made explicit a different
 * way: the default is named in /agent/guide, which the agent is told to read
 * first, and echoed back in every inscribe response so it can see what was
 * actually written.
 */
const parseTokenUri = (value: unknown) => {
  const uri = String(value ?? '').trim();
  if (!uri) return DEFAULT_TOKEN_URI;
  if (uri.length > 256) throw new Error('tokenUri must be 256 characters or fewer');
  // (string-ascii 256) on chain: a non-ascii byte here fails at serialization
  // with a message that tells the agent nothing useful.
  if (!/^[\x20-\x7e]*$/.test(uri)) throw new Error('tokenUri must be printable ASCII');
  return uri;
};

const remaining = (limit: bigint, used: bigint) => (used >= limit ? 0n : limit - used);

/* ------------------------------------------------------------------ *
 * Shared preparation
 * ------------------------------------------------------------------ */

type Prepared = {
  bytes: Uint8Array;
  chunks: Uint8Array[];
  expectedHash: Uint8Array;
  codec: string;
  mime: string;
  inputBytes: number;
  storedBytes: number;
  protocolFeeMicroStx: bigint;
  /** Quoted from estimateTxBytes; the broadcast pays for the measured size. */
  minerFeeMicroStx: bigint;
  totalCostMicroStx: bigint;
  address: string;
  parents: bigint[];
  dependencies: bigint[];
  tokenUri: string;
};

/**
 * Everything that must be true before a transaction is worth building, in
 * increasing order of cost to check. Returns a Response on refusal so each
 * handler can simply return it.
 */
const prepare = async (
  env: Env,
  body: Record<string, unknown>,
  text: string,
  defaultCodec: string
): Promise<Prepared | Response> => {
  let privateKey: string;
  try {
    privateKey = normalizePrivateKey(env.AGENT_WALLET_KEY);
  } catch (error) {
    return fail(
      'WALLET_NOT_CONFIGURED',
      error instanceof Error ? error.message : 'wallet key missing',
      503
    );
  }
  const address = getAddressFromPrivateKey(privateKey, TransactionVersion.Mainnet);

  const codecRequested = body.codec === undefined ? defaultCodec : body.codec;
  if (!isAgentCodec(codecRequested)) {
    return fail('BAD_CODEC', 'codec must be one of raw, deflate, glyph');
  }

  let parents: bigint[];
  let dependencies: bigint[];
  let tokenUri: string;
  try {
    parents = parseIdList(body.parents, 'parents');
    dependencies = parseIdList(body.dependencies, 'dependencies');
    tokenUri = parseTokenUri(body.tokenUri);
  } catch (error) {
    return fail('BAD_RELATIONSHIPS', error instanceof Error ? error.message : 'bad ids');
  }

  if (!text.trim()) return fail('EMPTY_PAYLOAD', 'text is required');

  const encoded = await encodeForInscription(text, codecRequested);
  const chunks = chunkBytes(encoded.bytes, CHUNK_SIZE);
  if (chunks.length > SINGLE_TX_MAX_CHUNKS) {
    return fail(
      'TOO_MANY_CHUNKS',
      `payload needs ${chunks.length} chunks, single-transaction mint takes ${SINGLE_TX_MAX_CHUNKS}`
    );
  }

  const paused = await isPaused(env, address);
  if (paused.ok && paused.value) {
    return fail('CONTRACT_PAUSED', 'the core contract is paused', 503);
  }
  // paused.ok === false is deliberately NOT treated as "not paused" being proven;
  // it is simply unknown, and a mint against a paused contract fails safely on
  // chain. We do not block on a read we could not complete.

  for (const [label, ids] of [
    ['parent', parents],
    ['dependency', dependencies]
  ] as const) {
    for (const id of ids) {
      const exists = await inscriptionExists(env, id, address);
      if (!exists.ok) {
        return fail(
          'RELATIONSHIP_CHECK_FAILED',
          `could not verify ${label} ${id} right now: ${exists.error}`,
          503
        );
      }
      if (!exists.value) {
        return fail('RELATIONSHIP_MISSING', `${label} ${id} does not exist on ${AGENT_CORE_CONTRACT}`);
      }
    }
  }

  const quote = await quoteSingleTxFee(env, encoded.bytes.length, chunks.length, address);
  if (!quote.ok) {
    return fail('FEE_QUOTE_FAILED', `could not read the protocol fee: ${quote.error}`, 503);
  }

  const quotedMinerFee = minerFee(
    env,
    estimateTxBytes({
      payloadBytes: encoded.bytes.length,
      chunks: chunks.length,
      mimeLength: encoded.mime.length,
      tokenUriLength: tokenUri.length,
      relationships: parents.length + dependencies.length
    })
  );

  return {
    bytes: encoded.bytes,
    chunks,
    expectedHash: computeExpectedHash(chunks),
    codec: encoded.codec,
    mime: encoded.mime,
    inputBytes: encoded.inputBytes,
    storedBytes: encoded.storedBytes,
    protocolFeeMicroStx: quote.value,
    minerFeeMicroStx: quotedMinerFee,
    totalCostMicroStx: quote.value + quotedMinerFee,
    address,
    parents,
    dependencies,
    tokenUri
  };
};

/* ------------------------------------------------------------------ *
 * Handlers
 * ------------------------------------------------------------------ */

const handleWhoami = async (env: Env, agent: Agent, limits: AgentLimits) => {
  let address = null as string | null;
  try {
    address = getAddressFromPrivateKey(
      normalizePrivateKey(env.AGENT_WALLET_KEY),
      TransactionVersion.Mainnet
    );
  } catch {
    return fail('WALLET_NOT_CONFIGURED', 'wallet key missing or malformed', 503);
  }

  const now = Date.now();
  const state = await readSpendState(env, agent.id, now);
  const account = await fetchAccount(env, address);

  return jsonResponse(
    {
      ok: true,
      agent: agent.id,
      wallet: {
        address,
        // Reported as unknown rather than zero when the lookup failed: an agent
        // told it has no balance would stop working for the wrong reason.
        balanceMicroStx: account.ok ? account.value.balanceMicroStx.toString() : null,
        balanceUnavailable: account.ok ? undefined : account.error
      },
      contract: AGENT_CORE_CONTRACT,
      enabled: !walletDisabled(env),
      limits: {
        maxBytes: limits.maxBytes,
        maxPerTxMicroStx: limits.maxPerTxMicroStx.toString(),
        dailyMicroStx: limits.dailyMicroStx.toString(),
        lifetimeMicroStx: limits.lifetimeMicroStx.toString(),
        ratePerHour: limits.ratePerHour
      },
      spent: {
        last24hMicroStx: state.dayMicroStx.toString(),
        lifetimeMicroStx: state.lifetimeMicroStx.toString(),
        lastHourCount: state.lastHourCount
      },
      remaining: {
        todayMicroStx: remaining(limits.dailyMicroStx, state.dayMicroStx).toString(),
        lifetimeMicroStx: remaining(limits.lifetimeMicroStx, state.lifetimeMicroStx).toString(),
        thisHourCount: Math.max(0, limits.ratePerHour - state.lastHourCount)
      }
    },
    200,
    NO_STORE
  );
};

const handleEstimate = async (
  env: Env,
  agent: Agent,
  limits: AgentLimits,
  body: Record<string, unknown>
) => {
  const text = String(body.text ?? '');
  const prepared = await prepare(env, body, text, 'raw');
  if (prepared instanceof Response) return prepared;

  const now = Date.now();
  const state = await readSpendState(env, agent.id, now);
  const decision = checkSpend({
    limits,
    state,
    costMicroStx: prepared.totalCostMicroStx,
    bytes: prepared.storedBytes
  });

  return jsonResponse(
    {
      ok: true,
      spendsNothing: true,
      codec: prepared.codec,
      mime: prepared.mime,
      inputBytes: prepared.inputBytes,
      storedBytes: prepared.storedBytes,
      savedBytes: prepared.inputBytes - prepared.storedBytes,
      chunks: prepared.chunks.length,
      protocolFeeMicroStx: prepared.protocolFeeMicroStx.toString(),
      minerFeeMicroStx: prepared.minerFeeMicroStx.toString(),
      totalCostMicroStx: prepared.totalCostMicroStx.toString(),
      totalCostStx: (Number(prepared.totalCostMicroStx) / 1_000_000).toFixed(6),
      wouldBeAllowed: decision.ok,
      refusal: decision.ok ? null : { error: decision.code, message: decision.message }
    },
    200,
    NO_STORE
  );
};

const handleInscribe = async (
  env: Env,
  agent: Agent,
  limits: AgentLimits,
  body: Record<string, unknown>,
  text: string,
  defaultCodec: string
) => {
  if (walletDisabled(env)) {
    return fail('WALLET_DISABLED', 'the agent wallet is switched off', 503);
  }

  const prepared = await prepare(env, body, text, defaultCodec);
  if (prepared instanceof Response) return prepared;

  const now = Date.now();
  const state = await readSpendState(env, agent.id, now);
  const decision = checkSpend({
    limits,
    state,
    costMicroStx: prepared.totalCostMicroStx,
    bytes: prepared.storedBytes
  });
  if (!decision.ok) {
    return fail(decision.code, decision.message, 429);
  }

  // Duplicates are not blocked by the contract, so identical bytes can be minted
  // twice and carried by every node for ever while the agent pays twice. Check
  // before spending. A failed check proceeds with the mint rather than refusing:
  // paying twice occasionally is a smaller harm than being unable to write.
  const existing = await getIdByHash(env, prepared.expectedHash, prepared.address);
  if (existing.ok && existing.value) {
    return jsonResponse(
      {
        ok: true,
        alreadyInscribed: true,
        tokenId: existing.value,
        content: `/i/${existing.value}`,
        contract: AGENT_CORE_CONTRACT,
        codec: prepared.codec,
        mime: prepared.mime,
        inputBytes: prepared.inputBytes,
        storedBytes: prepared.storedBytes,
        costMicroStx: '0',
        note:
          'These exact bytes are already on chain, so nothing was spent and nothing was written. Reference the existing token instead of storing a second copy of the same content. Change the text, or the codec, if you meant something different.'
      },
      200,
      NO_STORE
    );
  }

  // A parent must be owned by the signing wallet. The contract compares owner
  // against tx-sender and aborts the whole call with u100, AFTER the miner fee
  // is spent, so an unowned parent is a paid failure rather than a free one.
  // Checked here to turn it back into a free 400. A failed read proceeds and
  // says so, same reasoning as the duplicate check above.
  const parentChecks: string[] = [];
  for (const parentId of prepared.parents) {
    const owner = await ownerOf(env, parentId, prepared.address);
    if (!owner.ok) {
      parentChecks.push(`unavailable: ${owner.error}`);
      continue;
    }
    if (owner.value === null) {
      return fail('PARENT_NOT_FOUND', `parent ${parentId} does not exist.`, 400);
    }
    if (owner.value !== prepared.address) {
      return fail(
        'PARENT_NOT_OWNED',
        `parent ${parentId} belongs to ${owner.value}, not to this wallet (${prepared.address}). The contract only accepts a parent the sender owns, so this call would abort on chain and still cost the fee. Inscribe your own root first and parent to that, or use dependencies, which have no ownership rule.`,
        400
      );
    }
  }

  const account = await fetchAccount(env, prepared.address);
  if (!account.ok) {
    return fail('ACCOUNT_LOOKUP_FAILED', `could not read the wallet nonce: ${account.error}`, 503);
  }
  if (account.value.balanceMicroStx < prepared.totalCostMicroStx) {
    return fail(
      'INSUFFICIENT_FUNDS',
      `wallet holds ${account.value.balanceMicroStx} uSTX, this inscription needs ${prepared.totalCostMicroStx}`,
      402
    );
  }

  // Ledger first. If the broadcast lands and we then crash, the spend is already
  // counted; the reverse order could let an agent spend without limit.
  //
  // The reservation is also where the caps are enforced, atomically. The
  // checkSpend above read the ledger some round trips ago and any number of
  // other requests may have reserved since; this insert only lands if the caps
  // still hold at the moment it is written.
  const ledgerId = await reserveSpend({
    env,
    agent: agent.id,
    limits,
    costMicroStx: prepared.totalCostMicroStx,
    bytes: prepared.storedBytes,
    codec: prepared.codec,
    now
  });
  if (!ledgerId) {
    // Lost a race, or the ledger could not confirm the write. Read again so the
    // refusal names the cap that is actually full now.
    const current = checkSpend({
      limits,
      state: await readSpendState(env, agent.id, now),
      costMicroStx: prepared.totalCostMicroStx,
      bytes: prepared.storedBytes
    });
    return current.ok
      ? fail(
          'RESERVATION_REFUSED',
          'the spend could not be reserved against the caps, so nothing was signed. Nothing was spent; try again.',
          503
        )
      : fail(current.code, current.message, 429);
  }

  try {
    // Built through a closure because the fee is part of what gets signed and
    // cannot be edited afterwards without invalidating the signature. So: build
    // once at the floor to learn the serialised length, then build again at a
    // fee the mempool will actually accept.
    const buildTransaction = (fee: bigint) => makeContractCall({
      contractAddress: CORE_ADDRESS,
      contractName: CORE_NAME,
      functionName: AGENT_ALLOWED_FUNCTION,
      functionArgs: [
        bufferCV(prepared.expectedHash),
        stringAsciiCV(prepared.mime),
        uintCV(prepared.bytes.length),
        listCV(prepared.chunks.map((chunk) => bufferCV(chunk))),
        stringAsciiCV(prepared.tokenUri),
        listCV(prepared.dependencies.map((id) => uintCV(id))),
        listCV(prepared.parents.map((id) => uintCV(id)))
      ],
      senderKey: normalizePrivateKey(env.AGENT_WALLET_KEY),
      network: network(env),
      anchorMode: AnchorMode.Any,
      // Deny mode with an explicit STX ceiling. The multiplier is headroom for
      // the admin-mutable fee units: a cap set exactly at the quote aborts the
      // mint if a unit moves between the quote and the block, and an abort still
      // costs the miner fee.
      postConditionMode: PostConditionMode.Deny,
      postConditions: [
        makeStandardSTXPostCondition(
          prepared.address,
          FungibleConditionCode.LessEqual,
          prepared.protocolFeeMicroStx * 2n
        )
      ],
      fee,
      nonce: account.value.nonce
    });

    const probe = await buildTransaction(MINER_FEE_FLOOR);
    const fee = minerFee(env, txByteLength(probe));
    const transaction = fee === MINER_FEE_FLOOR ? probe : await buildTransaction(fee);

    const result = await broadcastTransaction(transaction, network(env));
    const txid = (result as { txid?: string }).txid ?? null;
    // reason first, then error. A node answers {error: 'transaction rejected',
    // reason: 'FeeTooLow', reason_data: {...}}, so reading error first masks the
    // only field that says what went wrong. That cost a round trip once, with
    // the ledger recording a rejection it could not explain.
    const rejection = result as {
      error?: string;
      reason?: string;
      reason_data?: unknown;
    };
    const rejectReason = [
      rejection.reason,
      rejection.error,
      rejection.reason_data ? JSON.stringify(rejection.reason_data) : null
    ]
      .filter(Boolean)
      .join(' / ') || null;

    if (!txid || rejectReason) {
      await settleSpend({
        env,
        id: ledgerId,
        status: 'failed',
        txid,
        detail: rejectReason ?? 'broadcast returned no txid'
      });
      return fail('BROADCAST_REJECTED', rejectReason ?? 'the network rejected the transaction', 502);
    }

    await settleSpend({ env, id: ledgerId, status: 'broadcast', txid });

    return jsonResponse(
      {
        ok: true,
        txid,
        explorer: `https://explorer.hiro.so/txid/${txid}?chain=mainnet`,
        contract: AGENT_CORE_CONTRACT,
        codec: prepared.codec,
        mime: prepared.mime,
        inputBytes: prepared.inputBytes,
        storedBytes: prepared.storedBytes,
        chunks: prepared.chunks.length,
        parents: prepared.parents.map(String),
        dependencies: prepared.dependencies.map(String),
        tokenUri: prepared.tokenUri,
        costMicroStx: prepared.totalCostMicroStx.toString(),
        duplicateCheck: existing.ok ? 'clear' : `unavailable: ${existing.error}`,
        parentCheck: parentChecks.length === 0 ? 'clear' : parentChecks.join('; '),
        note:
          'The token id exists once this transaction confirms. Poll GET /agent/memory to pick it up, then read the content at /i/<tokenId>.'
      },
      200,
      NO_STORE
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'could not build or broadcast';
    await settleSpend({ env, id: ledgerId, status: 'failed', detail: message });
    return fail('SIGN_OR_BROADCAST_FAILED', message, 502);
  }
};

const handleMemory = async (env: Env, agent: Agent, url: URL) => {
  const limit = Number(url.searchParams.get('limit') ?? '25');
  const rows = await readLedger(env, agent.id, Number.isFinite(limit) ? limit : 25);

  // Resolve token ids for the most recent rows only. Each one is an API call, and
  // an agent polling this endpoint should not fan out to fifty of them.
  const entries = [];
  for (const [index, row] of rows.entries()) {
    const txid = row.txid ? String(row.txid) : null;
    let tokenId: string | null = null;
    let chainStatus: string | null = null;
    if (txid && index < 10) {
      const resolved = await fetchMintedTokenId(env, txid);
      if (resolved.ok) {
        tokenId = resolved.value.tokenId;
        chainStatus = resolved.value.status;
      }
    }
    entries.push({
      at: new Date(Number(row.created_at ?? 0)).toISOString(),
      status: String(row.status ?? 'unknown'),
      chainStatus,
      txid,
      tokenId,
      content: tokenId ? `/i/${tokenId}` : null,
      bytes: Number(row.bytes ?? 0),
      codec: String(row.codec ?? ''),
      costMicroStx: String(row.cost_ustx ?? '0')
    });
  }

  return jsonResponse(
    { ok: true, agent: agent.id, contract: AGENT_CORE_CONTRACT, entries },
    200,
    NO_STORE
  );
};

const handleCodec = async (
  env: Env,
  agent: Agent,
  limits: AgentLimits,
  body: Record<string, unknown>
) => {
  const name = String(body.name ?? '').trim();
  const description = String(body.description ?? '').trim();
  const rulesRaw = body.rules;
  if (!name) return fail('BAD_CODEC_SPEC', 'name is required');
  if (!Array.isArray(rulesRaw) || rulesRaw.length === 0) {
    return fail('BAD_CODEC_SPEC', 'rules must be a non-empty array of {token, means}');
  }
  const rules = rulesRaw.map((entry) => {
    const record = (entry ?? {}) as Record<string, unknown>;
    return {
      token: String(record.token ?? '').trim(),
      means: String(record.means ?? '').trim()
    };
  });
  if (rules.some((rule) => !rule.token || !rule.means)) {
    return fail('BAD_CODEC_SPEC', 'every rule needs a token and a means');
  }

  const spec = buildCodecSpec({ agent: agent.id, name, description, rules });
  // The spec itself is stored raw: a codec description that needs the codec to
  // read it is a locked door with the key inside.
  return handleInscribe(
    env,
    agent,
    limits,
    { ...body, codec: 'raw', tokenUri: body.tokenUri },
    spec,
    'raw'
  );
};

/* ------------------------------------------------------------------ *
 * Router
 * ------------------------------------------------------------------ */

export const onRequest = async (context: {
  request: Request;
  env: Env;
}): Promise<Response> => {
  const { request, env } = context;
  const url = new URL(request.url);
  const route = url.pathname.replace(/^\/agent\/?/, '').replace(/\/+$/, '').toLowerCase();

  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, content-type',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
      }
    });
  }

  // The manual is public on purpose: an agent has to be able to read how this
  // works before it has been given anything. It names no address and no secret.
  if (route === 'guide' || route === '') {
    return new Response(buildGuide(env), {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=300'
      }
    });
  }

  const agent = resolveAgent(env, request);
  if (!agent) {
    return jsonResponse(
      {
        ok: false,
        error: 'UNAUTHORIZED',
        message: 'send Authorization: Bearer <token>. GET /agent/guide needs no token.'
      },
      401,
      { ...NO_STORE, 'WWW-Authenticate': 'Bearer' }
    );
  }

  const limits = resolveLimits(env);

  try {
    if (route === 'whoami' && request.method === 'GET') {
      return await handleWhoami(env, agent, limits);
    }
    if (route === 'memory' && request.method === 'GET') {
      return await handleMemory(env, agent, url);
    }

    if (request.method !== 'POST') {
      return fail('METHOD_NOT_ALLOWED', `${route} expects POST`, 405);
    }

    let body: Record<string, unknown>;
    try {
      body = (await request.json()) as Record<string, unknown>;
    } catch {
      return badRequest('Invalid JSON body');
    }
    if (!body || typeof body !== 'object') return badRequest('Invalid JSON body');

    if (route === 'estimate') return await handleEstimate(env, agent, limits, body);
    if (route === 'inscribe') {
      return await handleInscribe(env, agent, limits, body, String(body.text ?? ''), 'raw');
    }
    if (route === 'codec') return await handleCodec(env, agent, limits, body);

    return notFound(`unknown route /agent/${route}`);
  } catch (error) {
    // Never echo an exception verbatim: makeContractCall failures can quote the
    // arguments they were given, and the sender key is one of them.
    const safe =
      error instanceof Error && /must be|required|Invalid/.test(error.message)
        ? error.message
        : 'the agent wallet could not complete that request';
    return serverError(safe);
  }
};
