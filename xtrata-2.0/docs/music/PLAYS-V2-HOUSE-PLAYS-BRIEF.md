# Brief: paid plays version 2, carried-over batches, and house-paid plays

Status: brief only. Written 8 Dec 2026 from a planning conversation with Jim. Revised 10 Dec 2026 with
Jim's decisions of that day and a review of the draft contract and the player code; "What changed on
10 Dec 2026" at the end lists every change and who it came from. Nothing here is built. Needs a
security review of the contract, and a separate review of any wallet box change. Testnet first. No
mainnet deploy without Jim.

Read first: `docs/music/PLAYS-V2-DRAFT.md`, `docs/music/NEXT-PAYMENTS.md`, `docs/radio/PAY-PER-PLAY.md`,
`docs/radio/GIFTS.md`, `docs/AGENT-WALLET.md`, `RADIO-EMBED-PLAN.md`.

## Why

1. A play costs 350 microSTX and the holder gets 50: six times as much goes to mining as to the
   artist. That is the wrong way round. The mining fee is charged once per transaction, so settling six
   plays in one transaction gives the holder 300 a play and mining 50, at the same 350 to the listener.
2. The xtrata.xyz homepage is becoming music-first. A visitor with no player should hear whole songs,
   and each 30-second listen should still pay the holder, paid by Xtrata.
3. Jim wants enough settings in the contract that the model can move without frequent redeploys, and
   wants it built as simple modules: nothing in the way later, and no single module doing too much.

## What each batch size pays

The listener pays 350 a play in every row, or a hair under where the rate rounds down to whole microSTX.
The network's minimum fee is one microSTX for each byte of the transaction. The player pays a flat 300
today, so the table shows both.

| Plays in one transaction | Bytes, which is also the minimum fee | At the 300 fee: holder gets, per play | At the 300 fee: mining, per play | At the minimum fee: holder gets, per play | At the minimum fee: mining, per play | Unpaid if the listener never returns |
|---|---|---|---|---|---|---|
| 1 (what a play pays today) | 240 | 50 | 300 | 110 | 240 | 0 |
| 2 | 245 | 200 | 150 | 227 | 123 | up to 1 |
| 3 | 250 | 250 | 100 | 266 | 83 | up to 2 |
| 4 | 255 | 275 | 75 | 286 | 64 | up to 3 |
| 5 | 260 | 290 | 60 | 298 | 52 | up to 4 |
| **6 (first live setting)** | 265 | **300** | **50** | 305 | 44 | up to 5 |
| 7 | 270 | 307 | 43 | 311 | 39 | up to 6 |
| 8 | 275 | 312 | 38 | 315 | 34 | up to 7 |
| 9 | 280 | 316 | 33 | 318 | 31 | up to 8 |
| 10 | 285 | 320 | 30 | 321 | 29 | up to 9 |
| 25 (the fixed limit) | 360 | 335 | 14 | 335 | 14 | up to 24 |
| 50 (not allowed, for comparison) | 485 | 340 | 10 | 340 | 10 | up to 49 |

Almost all the gain arrives by 5 or 6 plays. From 10 to 50 the holder gains about 20 microSTX a play
while the plays at risk rise from 9 to 49.

The minimum fee is 240 microSTX for the first play and 5 more for each play after it. Paying it in
place of the flat 300 gives the holder 8 more a play at five plays, 5 more at six, and nothing from 13
plays up, where the transaction is already 300 bytes or more. The curve keeps its shape, so the best
batch size does not move: 5 or 6. In the 25 and 50 rows the two fees are the same, because 300 would be
under the minimum.

How these were worked out: each transaction was built with `@stacks/transactions` (the version the
player uses) for `SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v2-0`, with the 19-byte
header of Part A point 7 and one STX post-condition, so the sizes are version 2's own, the one-play row
included. The same method gives exactly the 249 and 274 bytes recorded on testnet for the draft. The
"300 fee" columns use the player's 300 default, or the transaction's size where that is larger. The
"minimum fee" columns use the transaction's size. The 25 and 50 rows have not been sent on any network,
and a miner may want more than the minimum for that much work, so they are the best case.

## The mining fee

Whoever sends a transaction chooses its fee. The contract never sees it, so nothing here changes Part A.
The byte count is only the least the network will accept; how soon a miner takes a transaction at that
fee is a separate question, and the testnet run should measure it (Part A point 6).

Jim's lean (10 Dec): pay by size, with a fallback that raises the fee. Recommended from the review, for
Jim to confirm:

- **House wallet (Part C): the minimum fee, with a fallback.** Send each settlement at its byte size. If
  it has not confirmed after a set wait, send it again at a higher fee with the same nonce. Only one of
  the two can ever confirm, so a resend cannot pay twice. It is a server and nobody is waiting on it.
- **Listener players (Part B): 300 at launch, as today.** At six plays the minimum would add 5 microSTX
  a play. Against that: a fee near the minimum has stuck before (`LIKE_FEE` in
  `src/lib/listening-wallet/policy.ts` records a 193-byte like at 200 that sat unmined for most of an
  hour and held up every play behind it, because a wallet's payments confirm in order), and raising a
  fee means the wallet box signing a replacement, which is more to review in the most sensitive module.
  The fee is already a setting, so it can come down once the measurements show the minimum confirms
  reliably. At 300 and six plays, the listener's 350 a play is exact.

## The model in one picture

One plays contract, three roles:

| Role | Question it answers | Where it lives |
|---|---|---|
| Listener | Who paid, with which receipt, up to what maximum | plays contract |
| Song | Where this song's money goes right now | plays contract: the holder, or the payout address that holder set |
| Artist | What has each song earned | plays contract totals and events |

Splits, publishing and PRS are not in this contract. The song stays in the holder's own wallet. A holder
who wants splits points the song's payout address at a multi-sig or a splitter, which receives the
payments and shares them out by its own rules. That is a separate module, built later, and adding it
changes nothing here.

## Part A: contract changes (start from `contracts/drafts/xtrata-radio-plays-v2.0.clar`)

Keep everything the draft does unless listed here.

1. **Payout address, set by the holder. No resolver.** Map key `{core, id, holder}` -> payout principal,
   with `set-payout` and `clear-payout`. Only the current holder can set or clear their own entry, and
   only by calling this contract directly (`tx-sender` is the holder and equals `contract-caller`), so
   no other contract can redirect a wallet's earnings behind its back. The payout may be any address:
   another wallet, a multi-sig, or a splitter contract. At payment: read the current holder, look for an
   entry under that same holder, else pay the holder. When the song moves, the old entry no longer
   matches, so it stops with no clean-up and the new holder can set their own. Known quirk: if the song
   returns to an earlier holder, their old entry applies again, hence "clear". Each set or clear prints
   an event. Not shown in any interface yet.
   This replaces the 8 Dec payee resolver (a trait, one approved resolver and a delayed swap). Clarity
   only makes a dynamic call to a contract passed in as an argument, so a resolver would ride in every
   settlement: about 40 more bytes each time (which pushes ten plays past the 300 fee), a second
   contract to review, and one switch that redirects every payment at once. A payout address that may
   be a splitter gives splits later with none of that.
2. **A play that cannot be paid is skipped and reported, never fatal.** As the draft, with the new
   cases. `u104` no such song. `u105` the payer holds the song. `u106` a contract holds the song and has
   set no payout address. New `u113`: the payout address is the payer. Check the payee before the
   transfer; do not rely on the transfer failing. Without `u113` a holder could set their payout address
   to the house wallet, the transfer to itself would fail, and every house settlement containing that
   song would abort. The one transfer failure left is the payer running out of money part-way, and that
   aborts the whole settlement (nothing recorded, receipt unused) so the same plays can be settled after
   a top-up.
   Known and accepted for now: the escrow markets (`contracts/live/xtrata-market-*.clar`) hold a song in
   the market contract while it is listed for sale, so a listed song earns nothing from plays until it
   is sold or unlisted, as in version 1.
3. **No Xtrata fee.** The contract has no fee, no fee address and no setting that could add one. Every
   microSTX of the rate goes to the song's payee; the only other cost of a play is the network's mining
   fee. Adding a fee one day would need a new contract: accepted.
4. **Source tag.** One byte per settlement in the packed data: 0 listener, 1 house, 2 artist-sponsored,
   others reserved. Carried in every `radio-paid-play` event. The payer declares it, so it is a label
   and not proof: anything that must leave house plays out goes by the house wallet's address.
5. **Signed maximum.** The payer signs a maximum rate, and the contract pays the current rate when it is
   at or below that. Replaces the exact-match rule (`u107`), so a rate cut never fails a settlement.
6. **Limits and settings.** Fixed limits, decided: rate 50 to 10,000 microSTX, at most 25 plays in a
   settlement. Two owner settings, changed together as in the draft: `rate`, and `batch` (1 to 25). The
   contract enforces only the fixed 25 on a settlement's size (`u108` for none, or more than 25).
   `batch` is published in `get-config` as the number of plays a player builds up before settling and is
   not enforced, so lowering it can never fail a settlement that is already signed. The contract deploys
   at rate 50, batch 1 (as version 1). Decided first live setting: rate 300, batch 6, which keeps a
   listener's cost at 350 a play. Measure the real byte size, fee floor and execution cost of 25 plays
   on testnet before fixing the limit of 25; lower it if the numbers say so. Also send each size (1, 6,
   10 and 25 plays) at exactly its byte size as the fee and record how long it takes to confirm.
7. **Packed layout becomes:** max rate (2) + source (1) + receipt (16) + 5 bytes per play. So 24 bytes
   for one play and 144 for 25. Update `src/lib/listening-wallet/settle.ts` and its tests to match:
   the limits, the layout, "current rate at or below the signed maximum" in place of the equal-rate
   check, and a fee of at least the transaction's size (25 plays are 360 bytes, over the 300 default).
8. **Owner handover in two steps.** `set-owner` only proposes; the new owner takes over by calling
   `accept-owner`. One mistyped address can then never lock the settings for good.
9. **Two reads for the readers (Part D).** `get-played (payer)`: paid plays that address has settled
   through this contract, kept with one write per settlement, not per play. `get-total-all (core, id)`:
   this contract's total for the song plus version 1's `get-total` for it, added inside the contract.
   Version 1 is not on testnet under its mainnet name, so the testnet run needs a stand-in.

Tests to add:

- A payout entry stops applying after a transfer, applies again if the song returns, and stays gone
  once cleared.
- A non-holder cannot set one, and neither can a holder acting through another contract.
- A payout address equal to the payer is skipped (`u113`) and the rest of the settlement still pays.
- A contract holder with no payout address is skipped (`u106`).
- A settlement succeeds after a rate cut and fails after a rise above the signed maximum.
- A settlement of ten plays succeeds after `batch` is lowered to 5; 26 plays are refused.
- The same song several times in one settlement is paid each time and counted each time.
- The payer running out of money part-way aborts everything and leaves the receipt unused.
- The source tag appears in events.
- The owner does not change until the new owner accepts.
- `get-played` and `get-total-all` add up, including with version 1 plays present.

## Part B: listener players carry plays over

Jim's rule: it must remember. One song today and one next week both count, and payment happens when
enough have built up.

This replaces the waiting list in `src/radio-ppp/controller.ts` (`queue`, about line 1753). It does not
sit on top of it. That list lives in memory only, holds ten songs (`QUEUE_MAX`) and drops anything older
than 30 minutes (`QUEUE_TTL_MS`). Each of those would silently lose owed plays once plays are meant to
wait: someone who plays one song and leaves would never pay for it.

- At the 30-second audible mark (`xtrata:radio-listened`, `src/lib/radio/audible-listen.ts`) the player
  writes the play to an owed list that survives closing and reopening: on the device, in the store that
  already holds the payment history, and on the server against the listening address. The play keeps the
  id the listen event already gives it.
- The server's list is the record. The device's copy is for showing counts and for sending again any
  play the server missed. Each owed play belongs to at most one settlement: before signing, the plays
  are marked on the server with that settlement's receipt in one write, a marked play is never signed
  for again, and a settlement that fails or is dropped releases its plays. Without this, two devices, or
  a restored copy, can each settle the same plays.
- A write to a player's owed list must be provably that player's, the way backup proofs and listener
  statements already are (`functions/radio/listening-wallet/backup.ts`, `functions/radio/listener.ts`),
  so nobody else can add plays to it or clear it. Suggested: one statement signed in the wallet box at
  unlock opens a short server session for that player's list, so there is no signature per play.
- Settle when the list reaches the contract's published `batch` setting.
- Settle at the next unlock, whatever the count, if the oldest owed play is more than 30 days old.
- Settle whatever is owed before any money leaves the player (a return or a move). Otherwise a listener
  can hear five songs and take the balance back out.
- A player whose balance cannot cover what it owes plus one more play goes to samples, as today.
- Awards and plays-left sums count an owed play as used.

Accepted for now: a listener who never returns leaves up to batch-minus-one plays unpaid, five at the
first live setting. Only the listener's own passkey can sign, so nothing short of money locked in
advance closes that. The locked-balance design in `NEXT-PAYMENTS.md` stays parked.

The wallet box has to sign the new settlement shape. That is a wallet box change and is reviewed alone.
Today the box bounds what a page can make it sign with a fixed 50 payment and 20 seconds between plays
(`MIN_PLAY_INTERVAL_MS`). It must bound a settlement itself in the same spirit, trusting nothing the
page says: the one settlement contract and function; Deny mode with a ceiling of plays x signed
maximum; at most 25 plays; a signed maximum no higher than the rate the listener approved when
switching paying on; the session budget charged the full ceiling; and a pace no faster than songs can
be heard.

## Part C: house-paid plays (the first live user of version 2)

No key may sit on xtrata.xyz (inscriptions run as that origin) and there is no non-passkey listener key
by design, so the house wallet is server-side.

- **Homepage:** show music through the radio's embedded player served from radio.xtrata.xyz
  (`public/radio/embed.html`). Confirm what the embed shares with `src/radio-ppp/page.ts` first.
  Update, 8 Dec 2026: the music home now exists at `music/index.html` (xtrata.xyz/music/; the inscribe tool
  moved to `music/inscribe/`). It plays whole songs, unpaid, through the site radio engine
  (`/xtrata-radio.js`, `playToken`). Because the house wallet is server-side, that page can call the
  house route at the 30-second mark itself, with no key on xtrata.xyz, so the embedded player is one
  option and not a requirement. The ticket, Turnstile and caps apply either way.
- **Player:** a third mode beside "listener pays" and "samples". The decision is made in `syncGift`
  (`src/radio-ppp/page.ts`, about line 867). With no player unlocked and house plays left for this
  connection, whole songs play and the 30-second mark calls the house route instead of the wallet box.
- **Route:** `POST /radio/house-play`. A ticket is issued at play start (song, server time) and redeemed at
  30 seconds; the server refuses one redeemed early. One open ticket per connection: a new ticket closes
  the one before it, so several tabs cannot each earn a house play at once. Cloudflare Turnstile on
  first use.
- **Tally and settle:** the route only records the play as owed in D1. A scheduled step settles owed
  plays in batches with `settle-packed`, source tag 1, one send in flight at a time, written to the
  ledger with nonce and signed bytes before broadcast (the gift treasury discipline in
  `functions/lib/radio-gifts.ts`). Pages Functions have no schedule of their own, so this is a cron
  Worker like `workers/radio-gift-sweep`. House settlements carry up to the contract's full 25 plays
  whatever `batch` says: the house never walks away, and 25 in a transaction puts about 14 microSTX of
  each play into mining where six would put 50.
- **Caps:** reuse the shape of `functions/lib/agent-wallet.ts` (limits, `reserveSpend` before broadcast,
  unreconciled rows count as spent, kill switch). Jim's decision: start generous, with a simple set of
  dials for tightening later. Each dial is a setting, changed without a code change:
  | Dial | Suggested start | Tightens by |
  |---|---|---|
  | House plays per connection | 25 a day | lowering the count or lengthening the window |
  | Daily house budget | 2 STX | lowering it; the hard stop that bounds any abuse |
  | Songs the house pays for | the songs the music home page plays | shortening the list |
  | Share of the daily budget one song may take | a tenth | lowering the share |
  | Longest wait before owed plays are settled | 1 hour | n/a, lengthen it to save fees when it is quiet |
  | Fee on a house settlement | its byte size; resent 100 higher after 10 minutes unconfirmed, never over 1,000 | n/a, raise the start if the minimum proves slow |
  | Lifetime cap | below the wallet's seed | n/a, backstop |
  | Kill switch | on | `RADIO_HOUSE_ENABLED` off stops all house plays |
  When a dial stops a play, the song still plays as a sample and nothing is owed.
  Why the house list and the share limit (both decided by Jim, 10 Dec): anyone can inscribe a song. With
  every song eligible and no share limit, one person playing their own track from many connections can
  take the whole day's budget, and the artists the homepage is for get nothing that day.
  The house list is one list kept on the server. The music home page shows its songs from it and the
  house route checks against it, so the two cannot drift apart (today the page's list is hard-coded as
  `SONGS` in `music/index.html`). The page's Next button stays inside the list; a song from outside it
  plays as a sample and nothing is owed.
- **Wallet:** a new dedicated wallet funded only by Jim. Never the treasury, sponsor, deployer or a
  personal wallet. Key as a Pages secret. Kill switch `RADIO_HOUSE_ENABLED`.
- **After the free plays:** the player falls back to samples and offers the free starter player.
- House plays never count towards a Music Hero award or a supporter tier. They are paid from the house
  wallet, so `get-played` never credits a listener with them.

## Part D: readers

Play counts, the public feed, artist pages, awards and Music Heroes must count version 1 and version 2
plays together, and show "unavailable" rather than zero when a read fails.

The project rule is one contract version per page (`CLAUDE.md`, "Contract versions: newest only"), so
pages do not read both contracts and merge the answers. They ask version 2, which adds version 1's
count itself (`get-total-all`). A listener's count for awards is `get-played` plus the version 1 count
`functions/lib/radio-awards.ts` already keeps. The public feed reads events, so during the changeover
it has to read both contracts' events: keep that to the feed, and drop the version 1 read once listener
players have moved (Part B). Version 1's history stays where it is; nothing about it is rewritten.

## Order of work

1. Contract changes and tests in simulation, then testnet with throwaway keys. Measure sizes and fees.
2. Independent security review of the contract. Jim's go-ahead. Mainnet deploy by Jim.
3. House-paid plays, behind its flag.
4. Readers (Part D).
5. Wallet box review, then listener players move to batches with carry-over.

## Decided by Jim (8 Dec 2026)

- House plays: generous to start, with the dials above for tightening.
- Fixed limits: rate up to 10,000 microSTX, batch up to 25 (batch subject to the testnet measurement).
- Homepage: whatever works, feels and looks best. Suggested: the embedded player replaces the current
  home radio tiles and the "your free player" box, so the page has one place to press play. It sits in
  the hero of the music-first homepage (three mockups exist; A, "Artist first", is the suggested one).
- Homepage mockup: A, "Artist first", as the new xtrata.xyz/music page.
- No longer standing: a fee capped at 10% with a two-week delay on rises, and a first live setting of
  rate 320, batch 10. Both were replaced on 10 Dec.

## Decided by Jim (10 Dec 2026)

- Plays carry no Xtrata fee at all. A play pays the network's mining fee and everything else goes to
  the artist. The fee setting comes out of the contract entirely.
- First live setting: rate 300, batch 6. The settings stay changeable, so the batch can move if use
  grows.
- The fixed limit stays at 25 plays. 50 was looked at and adds about 5 microSTX a play over 25.
- A song stays in its holder's own wallet. Splits are a payout address pointing at a multi-sig or
  splitter that receives and shares out the money: a separate module. No payee resolver.
- Simple modules: nothing in the way later, and no single module over-complicated.
- The player must remember owed plays across visits and pay them all (Part B).
- The house pays only for songs the music home page plays.
- No song takes more than a tenth of the daily house budget, to keep it fair (was "off" on 8 Dec).

## What changed on 10 Dec 2026

From Jim's decisions: the fee is gone (Part A point 3); the resolver is replaced by the payout address
alone (point 1, and the model table); the first live setting is 300 and 6 (point 6).

From the review of the draft contract and the player code, which Jim said to go ahead with. Strike any
that should not stand:

1. A payout address equal to the payer is skipped, not fatal, so no holder can block house settlements
   (Part A point 2).
2. A song held by a contract is still skipped unless a payout address is set, so plays never pay into
   a market's escrow (point 2).
3. `batch` is a published setting the players follow, not a rule the contract enforces, so lowering it
   cannot fail a signed settlement (point 6).
4. Owner handover takes two steps (point 8).
5. `get-played` and `get-total-all`, so awards and play counts are one read each and pages keep to the
   one-version rule (point 9, Part D).
6. The old in-memory waiting list is replaced, not extended (Part B).
7. The server's owed list is the record and a play belongs to one settlement only (Part B).
8. Owed plays are settled before money leaves a player (Part B).
9. The wallet box bounds a settlement itself (Part B).
10. House plays: one open ticket per connection, settlements of up to 25, a cron Worker for the
    schedule, and the house list and per-song share limit that Jim then decided on (Part C).
11. The test list in Part A, including the same song several times in one settlement.
12. Later the same day: the batch table gained the minimum-fee columns, and "The mining fee" was added
    with a recommended fee for the house wallet and for listener players. The fee rule is Jim's to
    confirm; nothing in the contract depends on it.
