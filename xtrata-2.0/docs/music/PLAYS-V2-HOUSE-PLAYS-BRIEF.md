# Brief: paid plays version 2, carried-over batches, and house-paid plays

Status: brief only, 8 Dec 2026. Nothing here is built. Written from a planning conversation with Jim.
Needs Jim's go-ahead before code, a security review of the contract, and a separate review of any
wallet box change. Testnet first. No mainnet deploy without Jim.

Read first: `docs/music/PLAYS-V2-DRAFT.md`, `docs/music/NEXT-PAYMENTS.md`, `docs/radio/PAY-PER-PLAY.md`,
`docs/radio/GIFTS.md`, `docs/AGENT-WALLET.md`, `RADIO-EMBED-PLAN.md`.

## Why

1. A play costs 350 microSTX and the holder gets 50. That is the wrong way round. Settling several plays
   in one transaction lets the holder get about 300+ per play at the same cost to the listener.
2. The xtrata.xyz homepage is becoming music-first. A visitor with no player should hear whole songs,
   and each 30-second listen should still pay the holder, paid by Xtrata.
3. Jim wants enough settings in the contract that the model can move without frequent redeploys.

## The model in one picture

One plays contract, three roles:

| Role | Question it answers | Where it lives |
|---|---|---|
| Listener | Who paid, with which receipt, up to what maximum | plays contract |
| Song | Who is owed for this song right now | a small payee resolver contract, replaceable |
| Artist | What has each song earned | plays contract totals and events |

## Part A: contract changes (start from `contracts/drafts/xtrata-radio-plays-v2.0.clar`)

Keep everything the draft does unless listed here.

1. **Payee resolver.** Move "who gets paid for (core, id)" behind a trait. The plays contract holds one
   approved resolver principal and refuses any other. The first resolver returns the current holder, with
   the payout rule in point 2. A later resolver can do splits. This replaces the draft's blanket `u106`
   skip for contract holders (the draft's own comment asks for a reviewed beneficiary resolver).
   Changing the resolver is announced on-chain and only takes effect after the same delay as a fee rise,
   because it can redirect payments.
2. **Payout address, tied to the holder who set it.** Map key `{core, id, holder}` -> payout principal.
   Only the current holder can set or clear their own entry. At payment: read the current holder, look for
   an entry under that same holder, else pay the holder. When the song moves, the old entry no longer
   matches, so it stops with no clean-up and the new holder can set their own. Known quirk: if the song
   returns to an earlier holder, their old entry applies again, hence "clear". Not shown in any interface yet.
3. **Xtrata fee, zero at launch.** Basis points of the per-play rate, paid to a settable address.
   Decided: hard cap 1,000 bps (10%), a rise takes effect 2,016 Bitcoin blocks (about two
   weeks) after it is announced, a cut is immediate. Taken out of the rate, never added on top, so the
   listener's cost does not move silently.
4. **Source tag.** One byte per settlement in the packed data: 0 listener, 1 house, 2 artist-sponsored,
   others reserved. Carried in every `radio-paid-play` event.
5. **Signed maximum.** The payer signs a maximum rate, and the contract pays the current rate when it is
   at or below that. Replaces the exact-match rule (`u107`), so a rate cut never fails a settlement.
6. **Headroom.** Decided fixed limits: rate 50 to 10,000 microSTX, batch up to 25. Measure the real byte
   size, fee floor and execution cost of 25 plays on testnet before fixing the batch limit; lower it if
   the numbers say so. The contract deploys at rate 50, batch 1 (as version 1). Decided first live setting once house plays
   run: rate 320, batch 10, which keeps a listener's cost at 350 a play.
7. **Packed layout becomes:** max rate (2) + source (1) + receipt (16) + 5 bytes per play. Update
   `src/lib/listening-wallet/settle.ts` and its tests to match.

Tests to add: payout entry stops applying after a transfer; a non-holder cannot set one; fee cannot
exceed the cap or take effect early; resolver cannot be swapped early; settlement succeeds after a rate
cut and fails after a rise above the signed maximum; source tag appears in events.

## Part B: listener players carry plays over

Jim's rule: it must remember. One song today and one next week both count, and payment happens when
enough have built up.

- At the 30-second audible mark (`xtrata:radio-listened`, `src/lib/radio/audible-listen.ts`) the player
  adds the song to an owed list that survives closing and reopening.
- Settle when the list reaches the contract's current batch setting.
- Settle at the next unlock, whatever the count, if the oldest owed play is more than 30 days old.
- Keep a copy of the owed list on the server against the listening address, so cleared browser storage or
  a second device does not lose it. The device and server copies are reconciled at unlock.
- A player whose balance cannot cover what it owes plus one more play goes to samples, as today.
- Awards and plays-left sums count an owed play as used.

Accepted for now: a listener who never returns leaves up to batch-minus-one plays unpaid. The
locked-balance design in `NEXT-PAYMENTS.md` stays parked.

The wallet box has to sign the new settlement shape. That is a wallet box change and is reviewed alone.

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
  30 seconds; the server refuses one redeemed early. Cloudflare Turnstile on first use.
- **Tally and settle:** the route only records the play as owed in D1. A scheduled step settles owed
  plays in batches with `settle-packed`, source tag 1, one send in flight at a time, written to the
  ledger with nonce and signed bytes before broadcast (the gift treasury discipline in
  `functions/lib/radio-gifts.ts`).
- **Caps:** reuse the shape of `functions/lib/agent-wallet.ts` (limits, `reserveSpend` before broadcast,
  unreconciled rows count as spent, kill switch). Jim's decision: start generous, with a simple set of
  dials for tightening later. Each dial is a setting, changed without a code change:
  | Dial | Suggested start | Tightens by |
  |---|---|---|
  | House plays per connection | 25 a day | lowering the count or lengthening the window |
  | Daily house budget | 2 STX | lowering it; the hard stop that bounds any abuse |
  | Plays of one song per day | off | switching on if one song is being farmed |
  | Lifetime cap | below the wallet's seed | n/a, backstop |
  | Kill switch | on | `RADIO_HOUSE_ENABLED` off stops all house plays |
  When a dial stops a play, the song still plays as a sample and nothing is owed.
- **Wallet:** a new dedicated wallet funded only by Jim. Never the treasury, sponsor, deployer or a
  personal wallet. Key as a Pages secret. Kill switch `RADIO_HOUSE_ENABLED`.
- **After the free plays:** the player falls back to samples and offers the free starter player.
- House plays never count towards a Music Hero award or a supporter tier.

## Part D: readers

Play counts, the public feed, artist pages, awards and Music Heroes must read version 1 and version 2
together, and show "unavailable" rather than zero when either read fails.

## Order of work

1. Contract changes and tests in simulation, then testnet with throwaway keys. Measure sizes and fees.
2. Independent security review of the contract and the resolver. Jim's go-ahead. Mainnet deploy by Jim.
3. House-paid plays on the embedded player, behind its flag.
4. Readers (Part D).
5. Wallet box review, then listener players move to batches with carry-over.

## Decided by Jim (8 Dec 2026)

- Fee: 10% hard cap, two-week delay on rises.
- House plays: generous to start, with the dials above for tightening.
- Fixed limits: rate up to 10,000 microSTX, batch up to 25 (batch subject to the testnet measurement).
- Homepage: whatever works, feels and looks best. Suggested: the embedded player replaces the current
  home radio tiles and the "your free player" box, so the page has one place to press play. It sits in
  the hero of the music-first homepage (three mockups exist; A, "Artist first", is the suggested one).

- First live setting: rate 320, batch 10.
- Homepage mockup: A, "Artist first", as the new xtrata.xyz/music page.
