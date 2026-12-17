# Paid plays, version 2 (draft, testnet only)

`contracts/drafts/xtrata-radio-plays-v2.0.clar` · tests `contracts/clarinet/tests/xtrata-radio-plays-v2.0.test.ts` ·
testnet run `contracts/clarinet/scripts/plays-v2-testnet-rehearsal.mjs`

Not live, not wired into the player. Version 1 (`contracts/live/xtrata-radio-plays-v1.0.clar`) is unchanged and stays
in use. This is Part A of `PLAYS-V2-HOUSE-PLAYS-BRIEF.md` (revised 10 Dec 2026), built on 10 Dec 2026 and revised on
11 Dec 2026. Parts B, C and D are not started.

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

Both go through the same code, share receipts and print the same events.

## Rules

**Paying**

- The payer signs a maximum rate. The contract pays its current rate when that is at or below the maximum, so a rate
  cut never fails a settlement. If the rate has risen above it, nothing is paid (`u107`) until the payer agrees.
- A receipt (one per settlement, per payer) works once (`u103`).
- A settlement holds 1 to 25 plays. None is refused (`u108`), whether that is an empty list or packed data that is
  the header alone. More than 25 never reaches the contract: the packed data and the list are sized for 25, so the
  network refuses a bigger call before any of the contract's own checks run.
- A play that cannot be paid is reported (`radio-play-skipped`, with the reason) and skipped, and the rest are paid.
  The four reasons are `u104`, `u105`, `u106` and `u113` in the table below. The payee is checked before any money
  moves. Without `u113`, a holder could point a song at the house wallet and sink every house settlement that
  contained it.
- The one failure left is the payer running out of money part-way. That undoes the whole settlement (`u1`, nothing
  recorded, receipt unused), so the same plays can be settled after a top-up.
- The same song may appear several times in one settlement. It is paid and counted each time.
- Each settlement carries a source tag, one byte the payer declares: 0 listener, 1 house, 2 artist-sponsored, the rest
  reserved. It is in every event and on the receipt. It is a label, not proof.

**Payout address**

- `set-payout core id to` and `clear-payout core id`. Only the song's current holder can call them, and only directly:
  a call that arrives through another contract is refused (`u100`), so no contract can redirect a wallet's earnings
  behind its back. Not the holder: `u114`.
- The address may be anything: another wallet, a multi-sig, or a splitter contract.
- **The address is not checked.** Point a song at an address nobody controls, this contract's own address included,
  and that holder's earnings from the song are lost for as long as it stays set. Clearing or changing it stops the
  loss. Nothing already paid there can be brought back.
- The entry is kept under the holder who set it. When the song moves it stops applying, with no clean-up, and the new
  holder can set their own. If the song comes back to an earlier holder, their old entry applies again, which is what
  `clear-payout` is for.
- A contract that holds a song can set a payout address only by calling as itself, and may name itself. The existing
  markets cannot, so a listed song still earns nothing until it is sold or unlisted, as in version 1.

**Owner**

- `set-owner` only proposes. Nothing changes until the proposed address calls `accept-owner` (`u115` for anyone else).
  Proposing again replaces the proposal, and proposing yourself withdraws it.
- Owner calls must also be made directly (`u100`).

**Every error code**

| Code | Meaning | What happens |
|---|---|---|
| `u1` | the payer ran out of money part-way (the network's own code for a failed transfer) | the whole settlement is undone |
| `u100` | the call came through another contract | refused |
| `u101` | unknown core | refused (a whole settlement, if one play names it) |
| `u102` | the receipt is not 16 bytes | refused |
| `u103` | the receipt has already been used by this payer | refused |
| `u104` | no such song | that play is skipped; a payout call is refused |
| `u105` | the payer holds the song | that play is skipped |
| `u106` | a contract holds the song and has set no payout address | that play is skipped |
| `u107` | the current rate is above the signed maximum | refused |
| `u108` | no plays: an empty list, or packed data that is the header alone | refused |
| `u109` | malformed packed data: shorter than the header, or part of an entry left over | refused |
| `u110` | not the owner | refused |
| `u111` | rate outside 50 to 10,000 | refused |
| `u112` | batch outside 1 to 25 | refused |
| `u113` | the payout address is the payer | that play is skipped |
| `u114` | not the song's current holder (`set-payout`, `clear-payout`) | refused |
| `u115` | not the proposed owner (`accept-owner`) | refused |
| `u116` | source over 255 (written-out call only) | refused |

## Events and reads

| Event | When | Carries |
|---|---|---|
| `radio-paid-play` | each paid play | core, id, payer, source, receipt, n (its place in the settlement), holder, recipient, amount, total |
| `radio-play-skipped` | each skipped play | core, id, payer, source, receipt, n, why |
| `radio-plays-settings` | settings change | rate, batch, by |
| `radio-payout-set`, `radio-payout-cleared` | a holder sets or clears | core, id, holder, and the payout address when set |
| `radio-plays-owner-proposed` | handover, step 1 | owner, proposed, by |
| `radio-plays-owner` | handover, step 2 | owner (the new one), previous |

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

**Size and fee.** Sizes are for `xtrata-radio-plays-v2-0`, one signature and one STX post-condition, from the real
signed transactions the script's `--dry` run builds. The network's minimum fee is the transaction's size in microSTX.
The holder and mining columns keep the listener at 350 a play, as the brief's table does.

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
keeps every play. Decided on 11 Dec 2026: the round numbers stay, and new players are funded with the exact amount
(see "Decided" below).

**When the fee is not enough.** A fee can fail in two ways. The node can refuse the transaction outright as too low.
Or the node takes it and no miner picks it up, so it sits, and every later transaction from the same wallet sits
behind it, because a wallet's transactions confirm in order. The answer to both is to offer more for the same
settlement, up to a ceiling:

| Plays | First offer | Unconfirmed after 10 minutes | After another 10 | After that |
|---|---|---|---|---|
| 1 to 13 | 300 | 600 | 1,000 | it waits, and its plays stay owed |
| 14 | 305 | 610 | 1,000 | it waits |
| 25 | 360 | 720 | 1,000 | it waits |

- Refused as too low: it goes again at once, at the fee the node asked for, or at double when the node did not say.
- Never under the transaction's own size, and never over 1,000 microSTX, the most the wallet box signs for a play
  today. A settlement cannot be built with a fee above that at all.
- A raise is the same settlement again: the same plays, the same receipt and the same place in the wallet's queue.
  Only one of them can ever be mined, and the receipt could not be used twice even if two were, so a raise can
  never pay an artist twice.
- A raise comes out of the payer's balance. The artists are paid the same rate either way.
- A raise only goes out if the wallet can still pay every play at the signed maximum, the new fee, and keep its
  return reserve. Otherwise the settlement would fail part-way and the higher fee would be spent for nothing.

These are sums in `settle.ts`, tested. Nothing sends a settlement yet, so nothing raises one yet: that is Part B. The
10 minutes and the 1,000 are starting values for the testnet run to confirm or change.

**Execution cost: simulated only.** Printed by `node scripts/plays-v2-testnet-rehearsal.mjs --sim` on 11 Dec 2026
(00:07 UTC), with version 2 deployed as Clarity 4. As Clarity 3 it prints the same figures, and so do the contract
tests when run with `-- --costs`. "Largest share of a block" is the biggest part of any one of a block's limits the
transaction uses, which is its count of reads in every row. The fee is what a player would pay: 300, or the
transaction's size where that is larger.

| Settlement | Runtime | Reads | Read bytes | Writes | Written bytes | Largest share of a block | Fee | Fee for the work, against a version 1 play |
|---|---|---|---|---|---|---|---|---|
| Version 1, one play | 102,516 | 12 | 53,050 | 3 | 210 | 0.08% (reads) | 300 | the same |
| Version 2, 1 play | 236,205 | 19 | 64,665 | 5 | 383 | 0.13% (reads) | 300 | 1.6 times less |
| Version 2, 6 plays | 1,015,613 | 69 | 318,513 | 20 | 1,048 | 0.46% (reads) | 300 | 5.8 times less |
| Version 2, 10 plays | 1,641,321 | 109 | 521,613 | 32 | 1,580 | 0.73% (reads) | 300 | 9.1 times less |
| Version 2, 25 plays | 4,004,691 | 259 | 1,283,103 | 77 | 3,575 | 1.73% (reads) | 360 | 18 times less |

A block's limits in the simulator: runtime 5,000,000,000, reads 15,000, read bytes 100,000,000, writes 15,000,
written bytes 15,000,000.

**What that says about the limit of 25**

- The work grows evenly: 10 reads for each play on top of 9 for the settlement. At 25 plays that is 10.4 reads a
  play, against 12 for a play on version 1 today. Nothing in the simulated cost argues for lowering 25.
- A 25-play settlement is still one large transaction: about 22 times the work of one version 1 play (259 reads
  against 12) for 1.2 times the fee (360 against 300). For each unit of work it offers a miner about 18 times less
  than a play does today. A six-play settlement at the 300 fee offers about 6 times less (69 reads against 12, for
  the same fee).
- When blocks have room, that makes no difference. When they are full, a miner that chooses by fee for the work may
  leave a 25-play settlement waiting, or want more than the 360 minimum. This is the brief's "a miner may want more
  than the minimum for that much work", with a number on it. The number comes from the simulator. Nothing here has
  been measured on a network.

## Proof

- **Simulated:** 25 tests, run as Clarity 3 and as Clarity 4 (50 in all), covering every item in the brief's test
  list. One of them, the cost check, only runs with costs switched on:
  `cd contracts/clarinet && npx vitest run tests/xtrata-radio-plays-v2.0.test.ts -- --costs`
- The tests were checked against deliberately broken copies of the contract (a fee skimmed, a call that pays into
  another contract, the batch enforced, the owner changed at once, a payout address ignored, and so on): 31 breaks,
  and every one fails the test that should catch it.
- **`settle.ts`:** 23 tests, including the real transaction built at every size from 1 to 25 plays, and the fee
  ladder. 11 deliberate breaks of the ladder each fail the test that should catch them.
- **Testnet: not run for this revision.** The script is written and can be repeated. It has been run end to end only
  against a local stand-in for the testnet API backed by the simulator, which checks the script's logic and nothing
  about the real network.

  ```
  cd xtrata-2.0/contracts/clarinet
  node scripts/plays-v2-testnet-rehearsal.mjs          # the full pass on testnet, or carry on from where it stopped
  node scripts/plays-v2-testnet-rehearsal.mjs --dry    # every transaction built and its size printed; no network
  node scripts/plays-v2-testnet-rehearsal.mjs --sim    # the execution-cost table above, from the local simulation; no network
  node scripts/plays-v2-testnet-rehearsal.mjs --fresh  # forget the saved wallets and start again
  ```

  The full pass deploys with throwaway wallets it makes itself, walks every rule above on chain, then measures 1, 6,
  10 and 25 plays at the 300 fee and at exactly the byte size, three rounds each: real bytes, the execution cost the
  chain charged, and how long each took to confirm.
- The earlier draft's testnet run (16 of 16 steps on `ST2TWXJXAMKPR1ECZCMJHNC932QBF78NVWJMCQRCV.plays-v2-gmex`) was
  for the old layout and limits. Its sizes, 249 bytes for five plays and 274 for ten, agree with the size rule above
  for that shorter name and the 18-byte header it had.

## In the code so far

`src/lib/listening-wallet/settle.ts` (tested, imported by nothing yet): the packed format, the one transaction shape a
settlement may be (Deny mode, a ceiling of plays x signed maximum), the size of that transaction, a fee that is never
under it or over the ceiling, the fee ladder for a settlement that is refused or left waiting, and the sums for plays
left and amounts at any setting. `SETTLE_CONTRACT` is `null` until a reviewed contract is on mainnet.

## Decided

Jim left these four to the builder on 11 Dec 2026. None of them changes the contract.

| Question | Decision | Why |
|---|---|---|
| At rate 300, batch 6, a player funded for 50 plays covers 49 | Keep the round numbers. When version 2 goes live, fund new players with the exact amount the sums give (`amountForPlaysAt` in `settle.ts`): at most 250 microSTX more a player. Players funded before then may end one play short | 50, 250 and 1,000 are what listeners see. Multiples of six would not be |
| Should the contract refuse its own address as a payout address? | No. The address stays unchecked | It would stop one bad address out of all the bad ones, and only by hard-coding the contract's own name, because Clarity 3 and Clarity 4 share no way for a contract to name itself. A wrong address only ever costs the holder who set it. The check belongs on the screen where an artist sets the address, when that is built |
| May a former holder clear the entry they left? | No. Only the current holder, as the brief says | An entry does nothing while someone else holds the song. It is useful that it survives a round trip: a song listed on a market and then unlisted comes back with its payout address in place |
| Owner calls must be made directly | Keep | Without it, a contract the owner was tricked into calling could propose a new owner and get round the two-step handover. A multi-sig or a DAO can still own the contract by calling as itself |

## Beyond the brief

Small additions made while building. Strike any that should not stand.

- Owner calls must be made directly, the same rule the brief sets for payout addresses. Without it, the two-step
  handover could be walked through by any contract the owner was tricked into calling. (Kept: see "Decided".)
- The fee ladder in `settle.ts`, agreed with Jim on 11 Dec 2026. The brief sets the minimum fee and says a miner may
  want more; it does not say what to do then.
- `get-payee` and `get-payout`, so a player can see where a play would go before it signs.
- `radio-paid-play` names the holder as well as the recipient, since the two now differ when a payout address is set.
- The source tag is also on the receipt and on `radio-play-skipped`.
- `u116`, so the written-out call cannot carry a source the packed call could not.
- Proposing yourself as owner withdraws a proposal.

## Not done

- The testnet pass and its measurements: real fee floor, real execution cost, and how long each size takes to confirm
  at the 300 fee and at the minimum fee. The limit of 25 is not confirmed until they are in.
- Nothing in the wallet box, the radio page, the award counting or the play statistics knows this contract. The
  public feed's event reader (`public/radio/paid-play-event.mjs`) accepts only version 1 events: it looks for
  version 1's contract address, requires an amount of exactly 50, and reads a recipient only when it is a wallet.
  Version 2 events come from another contract, carry other amounts and may name a contract as the recipient.
- Nothing sends a settlement, so nothing sends one again at a higher fee. The live version 1 player never raises a
  fee on its own (the fee is fixed at 300, a refused play is marked failed, and a payment not seen for 30 minutes
  can only be cleared by the listener). Version 2 needs the ladder wired in before it goes live, because one
  settlement left waiting holds up every later one from the same wallet.
- Listener players carrying plays over (Part B), house-paid plays (Part C) and the readers (Part D).
- No independent review of the contract. No mainnet deploy without Jim.
