# Paid plays, version 2 (draft, testnet only)

`contracts/drafts/xtrata-radio-plays-v2.0.clar` · tests `contracts/clarinet/tests/xtrata-radio-plays-v2.0.test.ts` ·
testnet script `contracts/clarinet/scripts/plays-v2-testnet-rehearsal.mjs` · player sums `src/lib/listening-wallet/settle.ts`

Not live, not wired into the player. Version 1 (`contracts/live/xtrata-radio-plays-v1.0.clar`) is unchanged and stays in use.

Revised 10 Dec 2026 to Part A of `PLAYS-V2-HOUSE-PLAYS-BRIEF.md` (points 1 to 9). Parts B, C and D of the brief are not
started. Still needed before mainnet: a testnet pass of this revision (see "Measured"), an independent security
review, and Jim's go-ahead.

## What it does

One transaction settles 1 to 25 plays. Each play is paid straight from the payer to the song's **payee**: the song's
current holder, or the payout address that holder has set. The contract never holds money and takes **no fee**: it
has no fee, no fee address and no setting that could add one. Every microSTX of the rate reaches the payee.

Two settings, changed together by the owner (`set-settings rate batch`):

| Setting | Meaning | Starts at | Fixed limits |
|---|---|---|---|
| `rate` | microSTX the payee gets for each play | 50 (as version 1) | 50 to 10,000 |
| `batch` | plays a player builds up before it settles | 1 (as version 1) | 1 to 25 |

`batch` is published in `get-config` for players to follow. **The contract does not enforce it**: a settlement may
hold fewer or more plays, up to the fixed 25, so lowering `batch` can never fail a settlement that is already signed.

The owner can change those two numbers and hand the settings on, and nothing else. Decided first live setting:
rate 300, batch 6.

## Who a play pays

| Situation | What happens |
|---|---|
| A wallet holds the song, no payout address | The holder is paid |
| The holder has set a payout address | The payout address is paid (another wallet, a multi-sig, a splitter contract) |
| The payer holds the song | Skipped, `u105` |
| The payout address is the payer | Skipped, `u113` (so nobody can break house settlements by pointing a song at the house wallet) |
| A contract holds the song and has set no payout address | Skipped, `u106` (a song listed in an escrow market earns nothing until sold or unlisted, as in version 1) |
| No such song | Skipped, `u104` |

**Payout address** (`set-payout core id address`, `clear-payout core id`, read with `get-payout core id holder`):

- Only the song's current holder can set or clear their own entry, and only by calling the contract directly. A
  holder acting through another contract is refused (`u100`), so no contract can redirect a wallet's earnings
  behind its back. Anyone else is refused (`u115`).
- The entry is kept under the holder who set it. When the song moves it stops applying, with no clean-up, and the
  new holder can set their own.
- Known quirk: if the song returns to an earlier holder, their old entry applies again. That is what `clear-payout`
  is for. A former holder cannot clear an entry while someone else holds the song.
- A contract that holds a song can set its own payout address if it is written to call for itself.
- The address is not checked. One that cannot spend what it receives (this contract's own address included) loses
  that holder's earnings until they clear it. Nobody else is affected.
- Each set or clear prints an event. Nothing in any interface shows payout addresses yet.

## Two ways to call it

- `settle-packed (data (buff 144))`. **The one the player uses.** The data is:

  | Bytes | What |
  |---|---|
  | 2 | the most the payer agrees to pay for a play (big-endian) |
  | 1 | source: 0 listener, 1 house, 2 artist-sponsored, the rest reserved |
  | 16 | receipt |
  | 5 for each play | core (1) and song id (4, big-endian) |

  So 24 bytes for one play and 144 for 25.
- `settle (plays (list 25 {core, id})) receipt max-rate source`: the same thing written out. Easier to read in an
  explorer, but six plays are 546 bytes against 265 packed, and the fee has to cover the size.

Both go through the same code and share receipts.

## Rules

- **Signed maximum.** The payer signs the most they will pay for a play. The contract pays its current rate when
  that is at or below the maximum. A rate cut still settles, at the lower rate. A rise above the maximum pays
  nothing (`u107`) until the payer signs again; the same receipt can then be used.
- A receipt (one for each settlement, for each payer) works once (`u103`).
- No plays: `u108`. More than 25 cannot be sent at all: see "Where this differs from the brief".
- A play that cannot be paid is reported (`radio-play-skipped`, with the reason) and skipped; the rest are paid. The
  reasons are in the table above. They are checked before any transfer is tried.
- The one transfer that can fail is the payer running out of money part-way. That aborts the whole settlement
  (`u1`): nothing is paid or recorded and the receipt stays unused, so the same plays settle after a top-up.
- The same song may appear several times in one settlement. Each is paid and counted.
- Whoever holds the song when the settlement lands decides who is paid.
- **Source** is the payer's own label and not proof. The contract carries it and reads nothing into it. Anything
  that must leave house plays out goes by the house wallet's address, which is in the same event.
- **Owner handover takes two steps.** `set-owner` only proposes. Nothing changes until the proposed address calls
  `accept-owner`. A mistyped address is fixed by proposing again.
- Every call that changes anything must be made directly, not through another contract (`u100`).

| Code | Meaning |
|---|---|
| `u100` | called through another contract |
| `u101` | unknown core (aborts the settlement) |
| `u102` | receipt is not 16 bytes |
| `u103` | receipt already used by this payer |
| `u104` `u105` `u106` `u113` | reasons a play is skipped (see the table above) |
| `u107` | the current rate is above the signed maximum |
| `u108` | a settlement with no plays |
| `u109` | malformed packed data |
| `u110` | not the owner |
| `u111` | rate outside 50 to 10,000 |
| `u112` | batch outside 1 to 25 |
| `u114` | source above 255 (written-out call only) |
| `u115` | not the song's holder (payout address) |
| `u116` | not the proposed owner |
| `u1` | the payer ran out of money (the network's own code) |

## Events and reads

| Event | When | Carries |
|---|---|---|
| `radio-paid-play` | each paid play | core, id, payer, receipt, `n` (place in the settlement), `source`, recipient, holder, amount, running total |
| `radio-play-skipped` | each skipped play | core, id, payer, receipt, `n`, `source`, `why` |
| `radio-payout-set`, `radio-payout-cleared` | a holder sets or clears | core, id, holder, payout |
| `radio-plays-settings` | the owner changes the settings | rate, batch |
| `radio-plays-owner-proposed`, `radio-plays-owner` | each step of a handover | owner, proposed or previous |

| Read | Gives |
|---|---|
| `get-config` | version, rate, batch, owner, proposed owner, the fixed limits, the three cores, version 1's address |
| `get-total core id` | paid plays of a song on version 2 |
| `get-total-all core id` | the same plus version 1's `get-total`, added inside the contract, so a page asks one contract |
| `get-earned core id` | microSTX paid for a song through version 2 |
| `get-played payer` | paid plays an address has settled through version 2 (skipped plays are not counted; one write a settlement) |
| `get-receipt payer receipt` | what a settlement did: plays, paid, skipped, amount, the rate paid, source |
| `get-payout core id holder` | the payout address that holder set, if any |
| `get-owner core id` | the song's holder |

`get-total-all` names version 1 by its mainnet address, so version 1 must exist under that name wherever version 2
is deployed. The tests and the testnet script deploy a copy of version 1 for that.

## What a play costs the listener

The network refuses a fee under one microSTX for each byte of the transaction. Sizes are for the planned mainnet
name, `xtrata-radio-plays-v2-0`.

| Plays in one transaction | Bytes | Network fee | Payee gets, per play | Network, per play | Listener pays, per play |
|---|---|---|---|---|---|
| 1 (as version 1) | 240 | 300 | 50 | 300 | 350 |
| **6 (first live setting)** | 265 | 300 | **300** | 50 | 350 |
| 10 | 285 | 300 | 320 | 30 | 350 |
| 13 (the most that fits a 300 fee) | 300 | 300 | 326 | 23 | 349 |
| 25 (the fixed limit) | 360 | 360 | 335 | 14 | 349 |

One thing the sums show at the first live setting: a player funded for a number of plays that six does not divide
covers one play fewer, because its last, smaller settlement still pays a whole network fee. A 50-play player covers
49 (48, 96, 246, 498 and 996 are exact).

## Measured (10 Dec 2026)

**Sizes: measured, and equal to the brief's table.** Real signed transactions were built for the planned name with
the library the player uses and with the one the testnet script uses.

| Plays | Bytes | Brief says | Fee the size calls for | Brief says |
|---|---|---|---|---|
| 1 | 240 | 240 | 300 | 300 |
| 6 | 265 | 265 | 300 | 300 |
| 10 | 285 | 285 | 300 | 300 |
| 25 | 360 | 360 | 360 | 360 |

**Execution cost: simulated only** (`--sim`; the same as Clarity 3 and as Clarity 4). The last column is the
largest share of a block's limits the transaction uses, which is its count of reads in every row.

| Settlement | Runtime | Reads | Read bytes | Writes | Written bytes | Share of a block |
|---|---|---|---|---|---|---|
| Version 1, one play | 102,516 | 12 | 53,050 | 3 | 210 | 0.08% |
| Version 2, 1 play | 236,434 | 19 | 64,007 | 5 | 383 | 0.13% |
| Version 2, 6 plays | 1,013,252 | 69 | 317,855 | 20 | 1,048 | 0.46% |
| Version 2, 10 plays | 1,636,888 | 109 | 520,955 | 32 | 1,580 | 0.73% |
| Version 2, 25 plays | 3,992,488 | 259 | 1,282,445 | 77 | 3,575 | 1.73% |

What that says about the limit of 25:

- The work grows evenly: about 10 reads for each play on top of about 9 for the settlement. At 25 plays that is
  10.4 reads a play, against 12 for a play on version 1 today. Nothing in the simulated cost argues for lowering 25.
- A 25-play settlement is still one large transaction: about 22 times the work of one version 1 play, for 1.2
  times the fee. In fee for each unit of block space it offers about 18 times less than a play does today (six
  plays: about 6 times less). When blocks have room that makes no difference. When they are full, a miner choosing
  by fee for the work may leave a 25-play house settlement waiting, or want more than the 360 floor. This is the
  brief's "a miner may want more than the floor", now with a number, and it is not measured on a network.

**Testnet: not run for this revision.** The work was done in a cloud workspace whose network settings do not allow
the testnet API (`api.testnet.hiro.so`), so nothing was deployed and no fee was accepted or refused by a real node.
The script is ready and repeatable:

```
cd xtrata-2.0/contracts/clarinet
node scripts/plays-v2-testnet-rehearsal.mjs          # the full pass: throwaway keys, faucet, about 57 transactions
node scripts/plays-v2-testnet-rehearsal.mjs --dry    # every transaction built, sizes printed, no network
node scripts/plays-v2-testnet-rehearsal.mjs --sim    # the execution-cost table above, no network
```

The full pass deploys the core, a copy of version 1 and version 2 (as Clarity 4 unless `PLAYS_CLARITY=3`), measures
settlements of 1, 6, 10 and 25 plays (real bytes, the fee accepted after first proving the node refuses one microSTX
less than the size, and the execution cost charged), then walks the rules and reads everything back: 51 checks. It
prints the comparison with the brief's table and saves a report beside its keys in the system temp folder.

The earlier draft's testnet run (16 of 16 steps on `ST2TWXJXAMKPR1ECZCMJHNC932QBF78NVWJMCQRCV.plays-v2-gmex`: five
plays 249 bytes and ten plays 274, both accepted at fee 300) was for the old layout and a shorter contract name. It
still shows a real node taking a settlement at 300 when its size is under 300. It says nothing about 25 plays.

## Proof

- Contract, simulated: 24 tests, each run as Clarity 3 and as Clarity 4 (48 passes). They cover every test in the
  brief's list. Breaking the contract in 25 separate ways (a fee skimmed, the batch enforced, the owner changed at
  once, and so on) fails the tests every time.
- `settle.ts`: 15 tests, including every row of the brief's table against real transactions.
- Testnet script: the dry run builds all 57 transactions. Its full flow was exercised against a local stand-in for
  the testnet API backed by the simulation (51 of 51 checks, from a fresh start, carried on from a saved state, and
  as Clarity 3). That proves the script's steps and checks against the real contract code. It does not prove
  anything about a real node.

## In the code so far

`src/lib/listening-wallet/settle.ts` (tested, imported by nothing yet): the packed format, the one transaction shape a
settlement may be (Deny mode, a ceiling of plays x the signed maximum, a fee of at least the transaction's size),
"the current rate is at or below the signed maximum" as the check before signing, and the sums for plays left and
amounts at any setting. `SETTLE_CONTRACT` is `null` until a reviewed contract is on mainnet.

## Where this differs from the brief

- **More than 25 plays gets no `u108`.** Clarity fixes the largest argument a function takes (`(buff 144)`,
  `(list 25 ...)`), so an over-long one is refused before the contract's code runs and there is no error code to
  return. The limit is enforced; only the code differs. `u108` is what a settlement with no plays gets.
- **Reserved source values (3 to 255) are carried, not refused.** The contract reads nothing into the tag, and a
  later meaning needs no new contract. `settle.ts` builds only 0, 1 and 2.
- Added, none of it asked for in the brief. Strike any that should not stand:
  - Owner calls (`set-settings`, `set-owner`, `accept-owner`) must be made directly, like payout addresses and
    settlements. Otherwise a contract the owner is tricked into calling could change the settings or propose
    itself as owner.
  - `radio-paid-play` also carries `holder`, because the recipient may now be a payout address.
  - `radio-play-skipped` and the receipt also carry the source.
  - `get-payout`, to read a payout address.

## Not done

- Testnet pass of this revision (above). Mainnet fee behaviour is only indicated by testnet in any case: the size
  rule is the same, how quickly miners pick up a floor fee is not.
- No independent review of the contract.
- Nothing in the wallet box, the radio page, the award counting or the play statistics knows this contract. The
  feed's event reader (`public/radio/paid-play-event.mjs`) accepts only version 1 events: an amount of exactly 50
  and a wallet as recipient. Version 2 events have other amounts, a source and a holder, and the recipient may be a
  contract.
- Carried-over plays, house-paid plays and the readers (Parts B, C and D of the brief).
