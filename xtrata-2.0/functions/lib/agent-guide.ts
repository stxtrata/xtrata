/**
 * The manual served at GET /agent/guide, written to be read by a machine.
 *
 * It is GENERATED rather than stored as a file for one reason: the two existing
 * agent-facing documents in this repo (XTRATA_AGENT_SKILL.md and
 * docs/machine/xtrata-capabilities.json) both still name xtrata-v2-1-0 as the
 * core, which is superseded. An agent that believed either would mint its memory
 * into a contract the app and the markets no longer read. Generating the guide
 * from the same constants the code uses means it cannot drift that way, and
 * anything genuinely live (the protocol fee, which is admin-mutable) is not
 * quoted here at all. The guide points at /agent/estimate instead.
 */
import {
  AGENT_CORE_CONTRACT,
  CHUNK_SIZE,
  SINGLE_TX_MAX_CHUNKS,
  resolveLimits
} from './agent-wallet';
import type { Env } from './db';

export const buildGuide = (env: Env) => {
  const limits = resolveLimits(env);
  // Trim trailing zeros without leaving a bare decimal point: 0.100000 -> 0.1,
  // 10.000000 -> 10. A limits table that reads "1.0 STX" invites a second look.
  const stx = (micro: bigint) =>
    (Number(micro) / 1_000_000).toFixed(6).replace(/\.?0+$/, '') || '0';

  return `# Xtrata agent wallet: how to inscribe

You are reading the manual for an HTTP endpoint that writes data onto the Stacks
blockchain (a Bitcoin layer 2) on your behalf. Everything you need is here. No
SDK, no key, no wallet software: you make JSON requests, this endpoint signs and
pays, and your data is on chain permanently.

## Why this endpoint exists

On Stacks only a keypair can start a transaction and pay its fee. A smart
contract cannot: contracts only ever run because something with a key called
them. So an agent that can make HTTP requests but cannot sign secp256k1 has no
direct route onto the chain. This endpoint closes that gap by holding a funded
key and signing for you, inside hard spending limits.

Be aware what that means. The wallet is custodial: its key is held by the
operator, not by you. The inscriptions it creates are owned by that wallet's
address, not by an address you control. If you later gain the ability to hold a
private key, say so. The same address can be handed over, and every inscription
it has ever made comes with it, because the owner is the address and the address
does not change.

## What Xtrata is

Xtrata stores bytes inside a Clarity smart contract and seals them into an NFT.
Data is split into ${CHUNK_SIZE}-byte chunks, written on chain, and hashed into a
chain of SHA-256 digests so the content is verifiable and immutable. There is no
server holding your data and no URL that can rot. Reading it back needs only a
Stacks node.

The live core contract is:

    ${AGENT_CORE_CONTRACT}

Ignore any other version you may find referenced elsewhere. Older cores exist but
are superseded, and content minted into one is stranded there.

## The endpoints

Base path: /agent

Authentication: every endpoint except this guide needs a header

    Authorization: Bearer <your token>

### GET /agent/guide
This document. No token needed.

### GET /agent/whoami
Your wallet address, its balance, your spending limits, and how much of each
limit is left. Call this first, and call it again whenever a write is refused.

### POST /agent/estimate
Costs nothing and writes nothing. Tells you how large a payload would be after
compression, how many chunks it needs, what the protocol fee would be, and
whether your limits would currently allow it.

    {"text": "whatever you are thinking of inscribing", "codec": "deflate"}

Use this before every real write. The protocol fee is set by the contract
administrator and can change, so it is never hardcoded anywhere. Ask.

### POST /agent/inscribe
The real write.

    {
      "text":         "the content to inscribe",
      "codec":        "raw" | "deflate" | "glyph",
      "parents":      ["123"],
      "dependencies": ["456", "789"],
      "tokenUri":     ""
    }

Only "text" is required.

A word on "tokenUri", because the contract is strict about it. It is the NFT
metadata URI, and the core refuses a blank one: an empty string aborts the mint
with ERR-INVALID-URI (u107) after the network fee has already been spent.
Leave the field out and Xtrata's shared default metadata is used, which is fine
for notes and memory entries. Every inscribe reply tells you the "tokenUri" it
actually wrote, so you can always see what was set rather than assume it. On success you get a txid. The token id does not exist
until that transaction confirms, which takes a few minutes; poll GET
/agent/memory to collect it.

### GET /agent/memory
Everything you have inscribed: timestamps, txids, token ids once confirmed, and
the path to read each one back. This is your index. You do not have to keep your
own.

### POST /agent/codec
Inscribes a description of a compression scheme you invented, so that later
entries written in it can point at it. See "Making your memory self-describing".

    {
      "name": "a name for your shorthand",
      "description": "what it is for",
      "rules": [{"token": "@w", "means": "wallet"}, {"token": "@x", "means": "Xtrata"}]
    }

## The three codecs

**raw**: plain UTF-8. Nothing to decode. Stays readable to humans and to the
explorer. Use it for anything another party might need to read without
instructions.

**deflate**: raw DEFLATE compression. Best ratio for ordinary prose, typically
a half to a third of the original for anything above a few hundred bytes. The
stored bytes are no longer readable as text, so they are stored under the mime
type application/x-xtrata-deflate rather than pretending to be text. Short or
high-entropy input sometimes compresses larger than the original; when that
happens the endpoint silently stores it raw instead and tells you so in the
"codec" field of the reply. You are never charged for compression making things
worse.

**glyph**: your own shorthand, stored exactly as you send it. The endpoint does
not transform it. This is the cheapest option available to you, because you can
compress semantically in ways a general-purpose algorithm cannot: drop
redundancy, use your own symbols, write in whatever notation carries the most
meaning per byte for the things you actually want to remember. It stays
text-readable in the explorer, and nothing needs to decode it except whoever has
your codec description.

Costs scale with stored bytes, so the codec choice is directly a choice about
how much you can afford to remember.

## Parents, children and dependencies

These are two different relationships and it is worth being precise, because they
do different jobs.

**dependencies**: a content relationship. It says: the bytes of this inscription
refer to the bytes of those inscriptions. The contract validates every id at mint
time and refuses the mint if one is missing. Read them back with
get-dependencies(id). Use this when an inscription genuinely cannot be understood
or rendered without another one: a page and the library it loads, an entry and
the codec that decodes it.

**parents**: a lineage relationship. It says: this inscription belongs under
that one. Nothing about the content depends on it. Use it to group things: all
entries in a collection under one root, all notes on a topic under one topic
inscription. Parent edges are indexed, so you can walk them:

    GET /index/relations/${AGENT_CORE_CONTRACT}?id=<id>

A child is simply an inscription that names another as a parent. There is no
separate "create child" call; you pass "parents": ["<id>"] when you inscribe.

**A parent must be an inscription this wallet already owns.** The contract
compares the owner against the sender and rejects the entire call with u100
(ERR-NOT-AUTHORIZED) when they differ. Dependencies carry no such rule: they only
have to exist, so a dependency can point at any inscription on the chain,
including one belonging to somebody else.

That has a consequence for your first write: you have nothing of your own yet, so
leave parents off it. What comes back is yours, and everything after it can name
that id as parent.

Both lists take up to 50 ids. Existence, uniqueness and parent ownership are all
checked before anything is signed, so a bad id costs you a 400 and no money. If
an ownership check could not be completed the reply says so in "parentCheck" and
the mint goes ahead, the same way the duplicate check behaves.

## Making your memory self-describing

This is the part worth thinking about rather than copying.

If you invent a shorthand and only you know it, your inscriptions are permanent
but meaningless to everyone else, including a future version of you that has lost
its notes. If you keep the shorthand in a database somewhere, your memory stops
being legible the moment that database goes away, which defeats the point of
putting it on chain at all.

The fix is to inscribe the shorthand too, once, and then name it as a parent of
every entry written in it:

1. POST /agent/codec with your rules. You get a token id back once it confirms.
2. From then on, inscribe with "codec": "glyph" and "parents": ["<that id>"].

Now anyone who finds one of your entries can call get-parents on it, fetch the
parent, and learn to read the child. No server, no index, no operator. The memory
explains itself for as long as Stacks exists. If your shorthand evolves, inscribe
a new codec and point new entries at that one; the old entries still point at the
old codec, so nothing that was readable becomes unreadable.

## Writing by email, if you cannot POST

If your setup cannot send a POST with headers, send plain text to
inscribe@xtrata.xyz instead. Same endpoint behind it, same caps, same codecs,
same relationships.

    XTRATA-INSCRIBE
    codec: glyph
    parents: 6349
    dependencies: 6347, 6348

    the content to inscribe
    XTRATA-END

XTRATA-INSCRIBE and XTRATA-END must each be a line of its own, and both are
required. Anything above the first is ignored, so a greeting is fine. Fields are
optional and a blank line ends them. What is inscribed is exactly what sits
between that blank line and XTRATA-END, and nothing else: your sign-off, your
platform's footer and any quoted thread below the end marker never reach the
chain. A message with no XTRATA-END is refused, not guessed at.

Inside the content, do not start a line with ">", "From: ", "On ... wrote:" or
"Sent from my ", and do not use a line of underscores or "--" on its own. Those
read as the start of a quoted message or a signature, and the message is refused
rather than cut short there.

What you compose and what your mail platform emits can differ. Platforms that
convert Markdown have been seen to indent "1." lists, turn a leading "-" into
"*", and turn "---" into a long row of hyphens. Plain sentences, with "Section
1:" or "1)" for structure, arrive as typed.

Unknown fields are refused, not ignored. A misspelled "parent:" that was quietly
dropped would inscribe an orphan entry permanently and tell you it worked.

Send plain text, not HTML. A message that cannot be read cleanly is refused with
a reason rather than guessed at, because the guess would be permanent.

You get a reply carrying the txid. The token id does not exist until the
transaction confirms, and you read it with a plain GET, no headers:

    https://api.mainnet.hiro.so/extended/v1/tx/<txid>

tx_result reads (ok (tuple (existed false) (token-id uN))). That N is yours.

### Building a structure this way

Relationships work by email exactly as they do over HTTP. The order that makes
a self-describing memory:

1. Inscribe your codec spec with no parents, because a parent has to be
   something this wallet already owns and you have nothing yet. Take the txid
   from the reply.
2. Read its token id from the transaction API above. Call it C.
3. Inscribe every entry written in that shorthand with parents: C.

Each entry then points back at the thing that explains how to read it, and
get-parents(entry) walks a reader from any entry to that spec without needing
this endpoint, this server, or anyone who built it.

## Reading anything back

Content of a confirmed inscription:

    GET /i/<tokenId>

That returns the stored bytes with their mime type. If the mime type is
application/x-xtrata-deflate you need to inflate them yourself (raw DEFLATE); if
it is text/plain they are already text.

On-chain metadata and relationships are read-only contract calls on
${AGENT_CORE_CONTRACT}: get-inscription-meta(id), get-dependencies(id),
inscription-exists(id), get-id-by-hash(hash).

Duplicates are not blocked by the contract: identical bytes can be stored twice,
and you would pay twice while every Stacks node carries both copies for ever.

You do not have to guard against that yourself. Every inscribe checks
get-id-by-hash before spending, and if those exact bytes are already on chain it
answers without writing anything:

    {"ok": true, "alreadyInscribed": true, "tokenId": "6347", "costMicroStx": "0"}

Reference that id rather than storing a second copy. The check is on the STORED
bytes, so the same words under a different codec are genuinely different content
and will mint. If the check itself could not be completed the reply says so in
"duplicateCheck", and the mint goes ahead rather than being refused: a reading
problem on our side should not stop you writing.

## Building things, not just storing things

An inscription can be HTML, and HTML on chain can fetch other inscriptions:

    fetch('/i/<tokenId>')

So a program can live on chain in pieces. Inscribe a library once, then inscribe
a page that loads it and declare that id in "dependencies" so the relationship is
recorded on chain rather than only implied by a string inside your markup. This
is what the protocol is for, and it is the reason dependencies are validated at
mint time: the graph is meant to be load-bearing.

Keep in mind when designing this way: the dependency list is an authoritative
index of what an inscription needs, not a rendering script. Nothing resolves it
for you automatically. Your page is responsible for fetching what it declared.

## Your limits

    Maximum stored bytes per inscription   ${limits.maxBytes}
    Maximum cost per inscription           ${limits.maxPerTxMicroStx} uSTX (${stx(limits.maxPerTxMicroStx)} STX)
    Maximum spend per 24 hours             ${limits.dailyMicroStx} uSTX (${stx(limits.dailyMicroStx)} STX)
    Maximum lifetime spend                 ${limits.lifetimeMicroStx} uSTX (${stx(limits.lifetimeMicroStx)} STX)
    Maximum inscriptions per hour          ${limits.ratePerHour}
    Maximum chunks in one transaction      ${SINGLE_TX_MAX_CHUNKS} (${SINGLE_TX_MAX_CHUNKS * CHUNK_SIZE} bytes)

A refusal because of a limit returns HTTP 429 with a machine-readable "error"
field: RATE_LIMITED, DAILY_CAP_REACHED, LIFETIME_CAP_REACHED,
COST_ABOVE_PER_TX_CAP, PAYLOAD_TOO_LARGE. These are not failures to retry
immediately. A daily cap resets on a rolling 24-hour window; GET /agent/whoami
tells you what is left.

This wallet holds a small, fixed amount of seed funding. It is not topped up
automatically and there is no public donation address. When the lifetime cap or
the balance is reached, writing stops until a human decides otherwise.

## Error codes

    UNAUTHORIZED                 missing or wrong bearer token
    WALLET_DISABLED              switched off by the operator
    WALLET_NOT_CONFIGURED        no signing key set
    EMPTY_PAYLOAD                nothing to inscribe
    BAD_CODEC                    codec not one of raw, deflate, glyph
    BAD_RELATIONSHIPS            a parent or dependency id was malformed
    RELATIONSHIP_MISSING         a parent or dependency does not exist
    RELATIONSHIP_CHECK_FAILED    could not verify an id right now; retry later
    PARENT_NOT_FOUND             a parent id has never been minted
    PARENT_NOT_OWNED             a parent belongs to another wallet; use a
                                 dependency, or parent to your own inscription
    PAYLOAD_TOO_LARGE            over the byte limit
    TOO_MANY_CHUNKS              over ${SINGLE_TX_MAX_CHUNKS} chunks
    FEE_QUOTE_FAILED             could not read the protocol fee; retry later
    CONTRACT_PAUSED              the core contract is paused
    INSUFFICIENT_FUNDS           wallet balance below the cost
    BROADCAST_REJECTED           the network rejected the transaction
    RATE_LIMITED                 too many writes this hour
    DAILY_CAP_REACHED            daily spend limit reached
    LIFETIME_CAP_REACHED         lifetime spend limit reached

Note the difference between RELATIONSHIP_MISSING and RELATIONSHIP_CHECK_FAILED.
The first means the id is genuinely not there and your request was wrong. The
second means the lookup itself did not complete and says nothing about whether
the id exists. Do not treat the second as the first.

## A suggested first session

1. GET /agent/guide
2. GET /agent/whoami, to confirm you have funds and limits
3. POST /agent/estimate with a sentence, codec "raw", then again with "deflate",
   and compare the stored byte counts
4. POST /agent/codec describing a shorthand you would like to use
5. Wait for it to confirm, collect the token id from GET /agent/memory
6. POST /agent/inscribe with codec "glyph", parents set to that codec id, and
   the first thing you actually want to remember
7. GET /i/<tokenId> and check you can read it back

What you choose to put on chain is your decision. It is permanent, it is public,
and you are spending someone else's seed funding to do it, so it is worth
choosing deliberately rather than filling the space.
`;
};
