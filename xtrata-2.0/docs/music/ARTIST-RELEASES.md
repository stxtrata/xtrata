# Artists release their own music (plan for after the launch)

Status: plan only. Nothing here is built. It starts after the 1,000 players and the Music Hero awards are live.

## The idea

Anyone signed in to the radio with a wallet that holds song masters gets a "Release music" section: pick one or
more of their songs, put them in order, choose a cover inscription, name it. One song is a single, a few an EP,
more an album. Today only a gift admin can make an album; the album, cover, copies-with-plays and share-link
machinery already exist (`functions/lib/radio-gifts.ts`, `src/lib/listening-wallet/gift-players.ts`).

## Three stages, cheapest and safest first

1. **Release (no money through Xtrata).** The artist gets a link and a page. A listener opens it and adds the
   album to their player; it plays with the listener's own plays. The artist earns on every play, because each play
   already pays the song's holder. Only songs the wallet holds can go in (curated compilations of other people's
   songs come later).
2. **Sponsored copies.** The artist funds copies that come with their own plays, to hand out (what the Melophonic
   copies are today). Works for admins now; opening it to every artist needs limits and abuse checks.
3. **Selling.** The buyer pays for their own copy with plays included, plus a premium that goes straight to the
   artist. Reuses the sponsored-copy machinery with the buyer as payer. Last, because it brings pricing, refunds and
   support questions.

## Decided (Jim, 15 Nov 2026)

- **An album a listener adds stays added.** They chose to claim it, even one with no plays of its own, so it is
  in their player from then on, on any device, until they hide or remove it themselves.
- Hide and remove are both offered: hide keeps it but out of sight; remove takes it off their player.

## What "stays added" needs

- A record of "this player has added this album" that follows the player, not the device: kept on the server
  against the player's address, written only with proof the request comes from that player (signed inside the wallet
  box, the same way an album wallet is bound to its player today). Never just browser storage.
- It holds no money and moves none: an added album with no plays of its own is a list of songs the player may play
  with its own plays. Removing it changes nothing on chain.
- A sponsored or bought copy keeps working as now (its own wallet and plays); "remove" for one of those must first
  deal with any plays left in it (move them back to the player, or return them), never strand them.

## Stage 1 answers (Jim, 15 Nov 2026) and what is built

- **Scope:** stage 1 only (free releases, no plays included).
- **Songs:** an artist may only release songs their wallet holds.
- **Who sees a listener's added albums:** only that listener.
- **Add count:** everyone can see how many players have added a release.

Built, and off until `RADIO_RELEASES_ENABLED=1` is set on the `xtrata` Pages project:

- `src/lib/music-releases/release.ts`: the two signed messages (make a release; read or change a shelf).
- `functions/lib/radio-releases.ts`, `functions/radio/release/`: make a release (holder check, 20 a day per
  artist), view one, list an artist's, list the songs a wallet holds, and the private shelf. Tables are created on
  first use (`radio_releases`, `radio_release_shelf`, `radio_release_seen`).
- Wallet box action `listening.signShelf` (feature `shelf`): the player's own key signs every shelf read and change.
  **Needs a wallet box deploy** before the shelf works; until then adding or listing fails with a message and nothing is saved.
- `src/radio-ppp/releases.ts`: the link card (`?release=<id>`), the list of added albums with hide, show and
  remove, and the artist's "Release your music" fold.

Nothing here moves money or sends a transaction. Not yet built: "remove" for a sponsored or bought copy (those
are not on the shelf; they stay as they are).

## Stages 2 and 3 (Jim, 15 Nov 2026): answers and what is built

Answers: an artist may have up to **25 STX** in unclaimed copies at a time; a sale is paid **straight to the artist**;
buyers pay from a **connected Stacks wallet** (or any wallet, by memo) for now, the player's own balance later; the
price buys **the album only** (it plays with the buyer's own plays).

Each has its own switch on the `xtrata` Pages project, and both need `RADIO_RELEASES_ENABLED=1`:

- **Stage 2, `RADIO_RELEASE_COPIES_ENABLED=1`** (also needs gifts on: `RADIO_GIFT_ENABLED=1` and the treasury).
  The artist of a release may fund prefunded batches of it (the machinery gift admins already use,
  `functions/lib/radio-gifts.ts` `createBatch`): one signature, one payment to the gift treasury, N links, each
  giving the album with its own plays; unclaimed copies are refunded to the artist after 30 days. Only for a release
  the signer made, never starter copies. Cap: `RADIO_RELEASE_COPIES_CAP` microSTX (default 25 STX) of one artist's
  money held at once, counting batches still waiting for payment. Gift admins are not capped. Page: "Send copies" on
  a release in "Your releases".
- **Stage 3, `RADIO_RELEASE_SALES_ENABLED=1`.** The artist signs a price (0 = free, else 0.1 to 1,000 STX;
  `POST /radio/release/price`). Adding a priced release opens an order instead (`radio_release_orders`, one per
  player and release); the buyer sends the price to the artist's wallet with the memo `buy <order>`; the server reads
  that transfer from the chain (`POST /radio/release/paid`, by txid or by memo) and only once it has confirmed puts
  the album on the player's shelf. Xtrata never holds the money, takes nothing and cannot refund. A paid album is the
  player's for good (remove and add again is free); players who added it while free keep it; an unpaid order follows
  the price, an order with a payment on its way keeps its price. With sales paused a priced album is neither sold nor
  given away, and a payment already made still counts. A chain that cannot be read is an error, never "unpaid".

- **Plays included, `RADIO_RELEASE_PLAYS_ENABLED=1`** (claude/album-onboarding-sales-plan.md; also needs sales on). An
  edition's signed sale terms may carry a plays share (`plays`, microSTX, at least 0.01 STX and less than the price): that
  part of each copy's price goes into the buyer's player as plays of the album, the rest to the artist. Off by default
  (no such terms can be signed). Buying one: the page makes a new numbered wallet of the buyer's player for the album
  (`/radio/gift/slots` for the number, the wallet box's two-key proof `listening.bindSlot`) and sends it with the
  shelf `add` as `fund`; the order then carries a `split` (artist, artist share, album wallet, plays share). The buyer
  approves ONE call to the public send-many contract (`SP3FBR2AGK5H9QBDH3EEN6DF8EK8JY7RX8QJ5SVTE.send-many-memo`,
  every transfer or none) with a post-condition of exactly the price. The server reads that call from the chain
  (by txid, or from the album wallet's history) and accepts it only with exactly two legs: the artist's share with
  `buy <order>` and the plays share to the order's album wallet with `plays <order>`. Once confirmed the copy is
  numbered and the album wallet joins the buyer's player (bound to the passkey; listed with their albums as a
  numbered wallet, `radio_gifts` source `sale`). Leftover plays return to whoever paid. An album wallet with no plays of its own left plays its songs from the player's
  main credits (wallet box `rootPlay`).

Not built: paying from the player's own balance (needs a new wallet box payment action), plays bundled with a sale,
refunds through Xtrata, editing or deleting a release.

## Moving to another player (30 Nov 2026, claude/player-migration-plan.md)

A player can hand on what it holds to another player, for example an old player made before backup words moving to a new one that has them. It's under You → "⇄ Move to another player" (`src/radio-ppp/move.ts`), and each item is its own tap, confirmed in the wallet box:

1. **Copies of editions are given, not sent.**
   - The box signs `listening.signGive`: an SIP-018 message under the shelf domain with {release, from, to, issued}. The box fills in `from` and the time itself, and shows the full recipient address before signing.
   - `POST /radio/release/give` (`giveCopy`) then moves the order to the recipient with the same copy number, and moves the shelf row with it. It records the change in `radio_release_transfers`.
   - The order and both shelf changes happen in one transaction. They only take effect if the copy really is the recipient's afterwards.
   - It's refused when:
     - the recipient already has a copy;
     - the recipient's payment for a copy is on its way;
     - the copy's plays sit in an album wallet of the giver.
   - The recipient's unpaid reservation (no payment sent) makes way for the given copy.
   - A copy of an ended edition can still be given.
   - No money moves and there's no fee. The box feature flag is `give`.
2. **Songs, covers and the Music Hero record are sent on chain** with the existing `listening.signSendRecord`. That's one Xtrata core `transfer` in Deny mode, which can move only that one inscription. The box panel title now reads "Send an inscription".
   - Sending a song ends its editions (`master-moved`) the next time anyone tries to buy, so the panel says to end editions first.
   - Each send costs a small network fee from the old player, so the STX goes last.
3. **STX:** the panel points returns at the other player, then the normal Return all runs. A gifted player's unused gift still goes back to whoever gave it, as the ledger rule says.

**What stays with the old player:**
- likes and play history (these are on chain from its address);
- its giveaway wall number;
- its record's plaque, which names its address for good;
- editions it signed (they're made again from the new player).

## Words on the record, and "human made" (30 Nov 2026, claude/radio-shop-tab-plan.md)

**Printed into the edition at pressing.** These are signed with the content and fixed for good. They're in the signed data only when used, so editions signed before still verify.
- **Liner notes** (`notes.liner`, up to 4,000 characters, paragraphs kept): inside the booklet for a CD, or on the inner sleeve for vinyl.
- **A note per song** (`songNotes`, up to 500 characters each, for the edition's own songs, in song order).
- **"Human made"** (`humanMade: 'v1'`): the artist's own declaration. The definition text (`HUMAN_DEFINITIONS.v1`) is itself part of what's signed, so a declaration always means exactly what the artist read:

  > Human made: the music, the melodies and the words come from people. Using tools along the way is fine, AI tools included, as long as a person wrote and shaped it. Music generated by an AI from a prompt is not human made.

  The Masters form never ticks it for the artist.

**Signed later, each its own SIP-018 statement.** The wallet box's `listening.signEditionStatement` shows each one in a panel before signing.
- **Declare human made** (`POST /radio/release/edition/human`): for an edition pressed without it. Only once, only by its artist, and never taken back. The shop shows "declared later" with the date. It's refused for an edition pressed human made.
- **Shop note** (`POST /radio/release/edition/note`, up to 1,000 characters): words beside the work in the shop, which the artist can change any time. A newer signed note replaces the older one, and an empty note removes it.

**Where it shows:**
- **Shop tab:**
  - a "Human made" mark, and a "Human made only" filter (remembered on the device);
  - the deal card says "✋ Human made", opening to the definition and the fact that Xtrata does not check it: it is the artist's signed word;
  - the shop note appears as "From the artist".
- **Rack (You and Shop):** with a case open or a record out, the liner notes and song notes show underneath.
- **Edition view** (`/radio/release/view`, `/by`, `/shop`) carries `edition.human` (`how`, `version`, `definition`, and `at` / `issued` / `signature` when declared later) and `edition.shopNote`.

**Needs the wallet box with feature `editionWords`.** The page refuses to send words or "human made" to an older box, because an older box would leave them out of what it signs.

**Later:** the same declaration in the music inscribe wizard, so it's inscribed with each song.

## Open questions

- Whether passkey-only listeners should be able to buy from their player's balance (a wallet box change).
