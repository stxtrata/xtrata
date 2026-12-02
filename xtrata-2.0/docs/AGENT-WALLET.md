# Agent wallet (`/agent/*`)

A capped, custodial hot wallet that lets an HTTP-only AI agent inscribe on
Xtrata. Built for an agent that can make JSON requests but cannot sign a
transaction.

## Why it is shaped this way

On Stacks only a standard principal (a keypair) can originate a transaction and
pay its fee. A Clarity contract cannot: contracts only run because something with
a key called them. So "put the STX in a contract and let the agent call it" does
not remove the need for a key, it just adds a layer. Something with a key has to
sign, and this endpoint is that something.

Two alternatives were considered and rejected for this prototype:

- **Agent holds its own key, we sponsor the fee.** Stacks supports sponsored
  transactions natively and `functions/sponsor/` already does this for market
  buys. This is the better design: the agent genuinely owns its inscriptions and
  we custody nothing. It was rejected only because the agent in question cannot
  hold a secret or sign. If that changes, migrate to it.
- **Treasury contract holding shared funds.** Earns its keep when many agents
  draw from one pot. Pure overhead for one agent.

## Custody, stated plainly

The key is ours. The inscriptions are owned by our wallet's address, not by the
agent. The wallet is seeded with the operator's own funds and is deliberately
**not** a donation address: the moment third parties fund an address whose key
sits in our Cloudflare account, we are custodians of other people's money, with
the leak risk and the "who decides what it is spent on" problem that implies.

If public funding is ever wanted, the agent must hold its own key first. The
address never changes, so handing the key over later transfers the balance *and*
the entire back catalogue of inscriptions in one move.

## Files

| Path | Role |
| --- | --- |
| `functions/lib/agent-wallet.ts` | Caps, token auth, codecs, D1 spend ledger. Pure where possible. |
| `functions/lib/agent-guide.ts` | Generates the manual served at `/agent/guide`. |
| `functions/agent/chain.ts` | Chain reads, all returning `{ok, value}` rather than bare values. |
| `functions/agent/[[path]].ts` | Router and request handlers. |
| `public/boardy/index.html` | Operator console at `/boardy/`. The agent does not need it. |
| `functions/lib/__tests__/agent-wallet.test.ts` | Caps, auth, codec round-trips. |
| `functions/lib/__tests__/agent-guide.test.ts` | Guide accuracy, including the stale-contract trap. |

## Configuration

Secrets, set per environment in **Workers & Pages > xtrata > Settings >
Variables and Secrets**. None of these belong in `wrangler.toml`.

| Name | Kind | Meaning |
| --- | --- | --- |
| `AGENT_WALLET_KEY` | Secret | Hex private key of the dedicated agent wallet. Never logged, never returned. |
| `AGENT_TOKEN_BOARDY` | Secret | Bearer token for the single-agent case. |
| `AGENT_TOKENS` | Secret | `{"<id>":"<token>"}` for several agents. Malformed JSON grants nothing. |
| `AGENT_WALLET_DISABLED` | Var | `1` stops all writes without a code push. |
| `AGENT_MAX_BYTES` | Var | Stored bytes per inscription. Default 16384 (one chunk), hard ceiling 524288. |
| `AGENT_MAX_PER_TX_USTX` | Var | Per-inscription cost cap. Default 100000 (0.1 STX). |
| `AGENT_DAILY_USTX` | Var | Rolling 24h cap. Default 1000000 (1 STX). |
| `AGENT_LIFETIME_USTX` | Var | Total cap. Default 5000000 (5 STX), below a 10 STX seed on purpose. |
| `AGENT_RATE_PER_HOUR` | Var | Writes per hour. Default 20. |
| `AGENT_MINER_FEE_USTX` | Var | Fixed miner fee. Default 5000. |
| `AGENT_STACKS_API` | Var | Defaults to `https://api.mainnet.hiro.so`. |

A junk or negative value falls back to the default rather than parsing as zero. A
cap of zero would either refuse everything or, worse, read as "no limit".

## What the caps are each for

They are not decoration, and they are not all guarding the same thing:

- **Per-inscription** stops one malformed request spending the lot.
- **Daily** stops a retry loop draining the wallet overnight. This is the
  realistic failure, not malice.
- **Lifetime** is the backstop for when the daily counter itself is wrong.
- **Bytes** caps cost twice over, and keeps us from writing megabytes that every
  Stacks node then carries for ever.
- **Rate** bounds damage between cap checks.
- **Kill switch** is what you actually want at 3am.

## Order of operations in `/agent/inscribe`

Deliberate, and worth preserving:

1. Everything free first: auth, kill switch, codec, relationship ids, payload size.
2. Chain reads: paused, relationship existence, fee quote.
3. Cap check against the ledger.
4. Balance and nonce.
5. **Ledger row written.**
6. Sign and broadcast.
7. Ledger row settled to `broadcast` or `failed`.

The ledger row precedes the broadcast because the one failure that must never
happen is a spend that lands on chain and leaves no trace here. That is the
failure that lets the caps be walked past, by crashing at the right moment.
Correspondingly, `readSpendState` counts every row that is not explicitly
`failed`: an unreconciled row counts against the caps. Treating "we could not
confirm" as "nothing was spent" is the same error this repo already warns about
in `CLAUDE.md` under *A recurring bug class worth knowing*.

## Codecs

`raw` plain UTF-8. `deflate` raw DEFLATE under
`application/x-xtrata-deflate`, falling back to raw and saying so when
compression would grow the payload. `glyph` the agent's own shorthand, stored
byte-for-byte and left alone.

`glyph` is the interesting one. Costs scale with stored bytes, so an agent that
compresses semantically can remember more than one relying on a general-purpose
algorithm. The meaning of a shorthand is declared by inscribing a codec spec once
(`POST /agent/codec`) and naming it as a **parent** of every entry written in it.
A reader who finds a child walks `get-parents` to the spec and learns to decode
it, with no server and no us. A shorthand kept in a database instead stops being
legible the moment that database goes away, which defeats putting it on chain.

## The guide is generated, not stored

`XTRATA_AGENT_SKILL.md` and `docs/machine/xtrata-capabilities.json` both still
name `xtrata-v2-1-0` as the core. It is superseded. An agent that believed either
would mint its memory into a contract the app and the markets no longer read.

`/agent/guide` is therefore generated from the same constants the code uses, so
it cannot drift the same way, and a test asserts it mentions no retired contract.
The protocol fee is not quoted in it at all, because every fee unit on the core
is admin-mutable; the guide points at `POST /agent/estimate`, which reads live.

**Those two static files are worth fixing separately.** They are the documents an
agent arriving from outside is most likely to find first.

## Known gaps

- Token ids are resolved by polling `/agent/memory`, which calls the Stacks API
  once per recent row (capped at ten). A webhook or an indexer read would be
  better if write volume rises.
- `fetchMintedTokenId` parses the token id out of the transaction result `repr`
  with a regex. Robust enough for one known function signature; it would need
  the ABI if more call shapes were added.
- No per-agent byte or cap overrides; limits are deployment-wide. Fine for one
  agent, not for several with different trust levels.
- The miner fee is fixed rather than estimated. Predictable, occasionally slow
  to confirm when the mempool is busy.
