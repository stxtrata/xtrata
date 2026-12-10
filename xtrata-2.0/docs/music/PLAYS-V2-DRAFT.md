# Paid plays, version 2 (draft, testnet only)

`contracts/drafts/xtrata-radio-plays-v2.0.clar` · tests `contracts/clarinet/tests/xtrata-radio-plays-v2.0.test.ts` ·
testnet run `contracts/clarinet/scripts/plays-v2-testnet-rehearsal.mjs`

Not live, not wired into the player. Version 1 (`contracts/live/xtrata-radio-plays-v1.0.clar`) is unchanged and stays
in use. This is Part A of `PLAYS-V2-HOUSE-PLAYS-BRIEF.md` (revised 10 Dec 2026), built on 10 Dec 2026. Parts B, C and D
are not started.

## What it does

One transaction settles 1 to 25 plays. Each play is paid straight from the payer to whoever the song pays right now:
its current holder, or the payout address that holder set. The contract is never a stop on the way and takes no fee:
every microSTX of the rate reaches the song's payee, and nothing in the contract could add a fee later.

Two settings, changed together by the owner (`set-settings rate batch`):

| Setting | Meaning | Starts at | Fixed limits |
|---|---|---|---|
| `rate` | microSTX the song's payee gets for each play | 50 (as version 1) | 50 to 10,000 |
| `batch` | plays a player builds up before it settles | 1 (as version 1) | 1 to 25 |

`batch` is published in `get-config` for players to follow. The contract does not enforce it: the only size rule is the
fixed 25, so lowering `batch` can never fail a settlement that is already signed. The decided first live setting is
rate 300, batch 6, set by the owner after deploying.

The owner can change those two numbers and hand ownership on, and nothing else.

## Two ways to call it

- `settle-packed (data (buff 144))`: max rate (2 bytes) + source (1) + receipt (16), then core (1) and song id (4) for
  each play. 24 bytes for one play, 144 for 25. **This is the one the player would use.**
- `settle (plays (list 25 {core, id})) receipt max-rate source`: the same thing written out. Easier to read in an
  explorer, but a much bigger transaction.

Both go through the same code and share receipts.

## Rules

**Paying**

- The payer signs a maximum rate. The contract pays its current rate when that is at or below the maximum, so a rate
  cut never fails a settlement. If the rate has risen above it, nothing is paid (`u107`) until the payer agrees.
- A receipt (one per settlement, per payer) works once (`u103`).
- A play that cannot be paid is reported (`radio-play-skipped`) and skipped, and the rest are paid:

  | Code | Why the play is skipped |
  |---|---|
  | `u104` | no such song |
  | `u105` | the payer holds the song |
  | `u106` | a contract holds the song and has set no payout address, so plays never pay into a market's escrow |
  | `u113` | the payout address is the payer |

  The payee is checked before any money moves. Without `u113`, a holder could point a song at the house wallet and
  sink every house settlement that contained it.
- The one failure left is the payer running out of money part-way. That undoes the whole settlement (`err u1`, nothing
  recorded, receipt unused), so the same plays can be settled after a top-up.
- The same song may appear several times in one settlement. It is paid and counted each time.
- Each settlement carries a source tag, one byte the payer declares: 0 listener, 1 house, 2 artist-sponsored, the rest
  reserved. It is in every event and on the receipt. It is a label, not proof.

**Payout address**

- `set-payout core id to` and `clear-payout core id`. Only the song's current holder can call them, and only directly:
  a call that arrives through another contract is refused (`u100`), so no contract can redirect a wallet's earnings
  behind its back. Not the holder: `u114`.
- The address may be anything: another wallet, a multi-sig, or a splitter contract.
- The entry is kept under the holder who set it. When the song moves it stops applying, with no clean-up, and the new
  holder can set their own. If the song comes back to an earlier holder, their old entry applies again, which is what
  `clear-payout` is for.
- A contract that holds a song can set a payout address only by calling as itself. The existing markets cannot, so a
  listed song still earns nothing until it is sold or unlisted, as in version 1.

**Owner**

- `set-owner` only proposes. Nothing changes until the proposed address calls `accept-owner` (`u115` for anyone else).
  Proposing again replaces the proposal, and proposing yourself withdraws it.
- Owner calls must also be made directly (`u100`).

**Other refusals**

Unknown core `u101`, bad receipt `u102`, no plays `u108`, malformed packed data `u109`, not the owner `u110`, rate out
of limits `u111`, batch out of limits `u112`, source over 255 in the written-out call `u116`.

More than 25 plays never reaches the contract. The packed data and the list are sized for 25, so the network refuses a
bigger call before any of the contract's own checks run. `u108` is therefore only ever seen for an empty list.

## Events and reads

| Event | When | Carries |
|---|---|---|
| `radio-paid-play` | each paid play | core, id, payer, source, receipt, n (its place in the settlement), holder, recipient, amount, total |
| `radio-play-skipped` | each skipped play | core, id, payer, source, receipt, n, why |
| `radio-plays-settings` | settings change | rate, batch, by |
| `radio-payout-set`, `radio-payout-cleared` | a holder sets or clears | core, id, holder, and the payout address when set |
| `radio-plays-owner-proposed`, `radio-plays-owner` | handover, step 1 and step 2 | owner, by, and who is proposed in step 1 |

| Read | Answers |
|---|---|
| `get-config` | settings, limits, owner, proposed owner, the three cores and version 1's address |
| `get-receipt payer receipt` | what one settlement did: plays, paid, skipped, amount, rate, source |
| `get-total core id`, `get-earned core id` | a song's paid plays and microSTX through this contract |
| `get-total-all core id` | this contract's total plus version 1's, added inside the contract |
| `get-played payer` | paid plays that address has settled here (one write per settlement) |
| `get-payout core id holder` | the payout address that holder set, if any |
| `get-payee core id payer` | who a play would pay right now, or the skip code. The settlement uses the same answer |

`get-total-all` calls version 1 by its mainnet name, so anywhere else (the simulator, testnet) version 1 has to be
deployed first under that name as a stand-in.

## What a settlement costs

Sizes are for `xtrata-radio-plays-v2-0`, one signature and one STX post-condition. The network's minimum fee is the
transaction's size in microSTX. The holder and mining columns keep the listener at 350 a play, as the brief's table does.

| Plays | Bytes | At the 300 fee: holder / mining, per play | At the minimum fee: holder / mining, per play |
|---|---|---|---|
| 1 | 240 | 50 / 300 | 110 / 240 |
| 6 | 265 | 300 / 50 | 305 / 44 |
| 10 | 285 | 320 / 30 | 321 / 29 |
| 25 | 360 | 335 / 14 (the fee is 360: 300 is under the minimum) | 335 / 14 |

Each size is 212 bytes, plus the contract's name (23), plus 5 a play. Up to 13 plays fit the 300 fee. From 14 up the
fee has to be at least the size. These match the brief's table to the byte.

One thing the sums show: at rate 300, batch 6, a player funded today for 50 plays covers 49. Whole settlements cost
exactly 350 a play, but the last, smaller one still pays a whole network fee. A player funded for a multiple of six
keeps every play.

Execution cost in the simulator (the same as Clarity 3 and as Clarity 4):

| Plays | Runtime | Reads | Bytes read | Writes | Bytes written | Largest share of one block |
|---|---|---|---|---|---|---|
| 1 | 235,972 | 19 | 64,432 | 5 | 383 | 0.13% (reads) |
| 6 | 1,015,380 | 69 | 318,280 | 20 | 1,048 | 0.46% |
| 10 | 1,641,088 | 109 | 521,380 | 32 | 1,580 | 0.73% |
| 25 | 4,004,458 | 259 | 1,282,870 | 77 | 3,575 | 1.73% |

A version 1 play is 12 reads and 53,050 bytes read. Six plays here come to 11.5 reads and 53,047 bytes each, and 25
plays to 10.4 and 51,315 each, so settling in batches does not load the chain more per play than version 1 does.

## Proof

- **Simulated:** 23 tests, run as Clarity 3 and as Clarity 4 (46 in all), covering every item in the brief's test list.
  One of them, the cost check, only runs with costs switched on:
  `cd contracts/clarinet && npx vitest run tests/xtrata-radio-plays-v2.0.test.ts -- --costs`
- **`settle.ts`:** 16 tests, including the real transaction built at every size from 1 to 25 plays.
- **Testnet: not run for this revision.** The script is written and can be repeated:
  `cd contracts/clarinet && node scripts/plays-v2-testnet-rehearsal.mjs` (`--dry` builds every transaction and prints
  its size without touching a network). It deploys with throwaway wallets it makes itself, walks every rule above on
  chain, then measures 1, 6, 10 and 25 plays at the 300 fee and at the byte size: real bytes, the execution cost the
  chain charged, and how long each took to confirm. It has been run end to end only against a local stand-in for the
  testnet API backed by the simulator, which checks the script's logic and nothing about the real network.
- The earlier draft's testnet run (16 of 16 steps on `ST2TWXJXAMKPR1ECZCMJHNC932QBF78NVWJMCQRCV.plays-v2-gmex`) was
  for the old layout and limits. Its sizes, 249 bytes for five plays and 274 for ten, agree with the size rule above
  for that shorter name and the 18-byte header it had.

## In the code so far

`src/lib/listening-wallet/settle.ts` (tested, imported by nothing yet): the packed format, the one transaction shape a
settlement may be (Deny mode, a ceiling of plays x signed maximum), the size of that transaction, a fee that is never
under it, and the sums for plays left and amounts at any setting. `SETTLE_CONTRACT` is `null` until a reviewed contract
is on mainnet.

## Beyond the brief

Small additions made while building. Strike any that should not stand.

- Owner calls must be made directly, the same rule the brief sets for payout addresses. Without it, the two-step
  handover could be walked through by any contract the owner was tricked into calling.
- `get-payee` and `get-payout`, so a player can see where a play would go before it signs.
- `radio-paid-play` names the holder as well as the recipient, since the two now differ when a payout address is set.
- The source tag is also on the receipt and on `radio-play-skipped`.
- `u116`, so the written-out call cannot carry a source the packed call could not.
- Proposing yourself as owner withdraws a proposal.

## Not done

- The testnet pass and its measurements: real fee floor, real execution cost, and how long each size takes to confirm
  at the 300 fee and at the minimum fee. The limit of 25 is not confirmed until they are in.
- Nothing in the wallet box, the radio page, the award counting or the play statistics knows this contract.
- Listener players carrying plays over (Part B), house-paid plays (Part C) and the readers (Part D).
- No independent review of the contract. No mainnet deploy without Jim.
