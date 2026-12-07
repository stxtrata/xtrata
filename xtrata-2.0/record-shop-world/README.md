# XTRATA MUSIC — The Record Shop, World version (test)

A **separate copy** of the record shop (`../record-shop/`) being rebuilt on Xtrata World: catalogue from the chain, no
Xtrata server in the middle, openable as an arcade room. Plan: `claude/record-shop-on-world-plan.md` in the Xtrata
Arcade - World project. **The old shop is not touched**: it stays at `/music/shop/`, built from `../record-shop/`.

| Path | What it is |
|---|---|
| `src/` | The shop's modules (copied), plus `world.js` (data source, arcade room bridge, links), `registry.js` (catalogue from the registry contract's event log) and `clarity.js` (read-only calls, Clarity decoder, SHA-256) |
| `template.html` | Page shell and styles (adds the in-arcade layout rule) |
| `build.mjs` | Writes `dist/Xtrata-Record-Shop-3D.html` and publishes **`../music/shop-world/index.html`** -> `xtrata.xyz/music/shop-world/` |
| `test/` | The old shop's browser suites, plus `l_room.py` (framed exactly as the hall frames a room) and `registry-chain.test.mjs` (chain source against the registry contract on a simnet) |
| `research/` | `p0-song-check.mjs`: the radio's song rules on byte ranges of the live catalogue (P0 proof 3) |

## What differs from the old shop

- **Data source** (`world.js`): `?data=site` (default for now) reads the old shop's catalogue endpoint by full address,
  read-only (`https://xtrata.xyz/music/shop/catalogue`); the copy sends no song lengths to it unless
  `reportLengths: true`. `?data=chain&registry=<contract id>&net=testnet|mainnet[&node=<api base>]` reads
  `xtrata-music-registry-v1`: the whole event log in pages of 20, every event checked against the contract's running
  hash (a node that alters anything is caught and the built-in catalogue is shown instead), folded into songs and
  releases, and turned into exactly the site catalogue's shape, with the same release ids. Signed releases in the shop
  take their songs out of the automatic grouping; hidden, unlisted and hidden-track songs are left off. Editions are not
  on chain yet, so in chain mode the editions wall behaves as with the built-in snapshot. Inside an inscribed room there is
  no query string: these keys go in `XTRATA_SHOP_CONFIG`.
- **As an arcade room**: with `window.XA_ROOM` present it calls `ready()` after its first frames, adds `body.in-room`
  (walk pad to the right, booth panel raised) so the hall's RADIO button has the bottom-left corner, and links never
  navigate the room's frame: `XA_ROOM.open()` when a hall offers it, else a new tab, else (a sandboxed room cannot open
  tabs) the link is copied and shown. Rooms have no storage: the crate is kept for the visit only.
- `test/fork.test.mjs` imports `../src/fork.js` (the old shop's copy still has a fixed path from another machine).

## Test (World additions)

```sh
node test/registry-chain.test.mjs   # needs npm install in ../contracts/arcade-world (the simnet and the music contracts live there)
python3 test/l_room.py              # after npm run build
```

---

*Below: the old shop's README, still true of this copy except where noted above.*

# XTRATA MUSIC — The Record Shop

A first-person 3D record shop for Xtrata Music, served at **`/music/shop/`**.
The whole app is one generated HTML file with three.js r170 bundled (MIT licence text retained in the file).

| Path | What it is |
|---|---|
| `src/` | Source modules (room, CD wall, inspector, CD deck, vinyl bench/turntable, playback, chain streaming, radio, shop UI) |
| `template.html` | Page shell and styles |
| `build.mjs` | Bundles everything and writes `dist/Xtrata-Record-Shop-3D.html` and `../music/shop/index.html` |
| `test/` | Browser suites (Python Playwright + Google Chrome) |

The published page is `../music/shop/index.html`. It must not go in `public/music/`: the site's postbuild step
replaces `dist/music` with the `music/` folder, so a page under `public/music/` never reaches the deployed site.

## Build

```sh
npm ci
npm run build        # regenerates ../music/shop/index.html
```

`build.mjs` passes `tsconfigRaw:'{}'` so the bundle does not inherit the site's TypeScript settings.

## Test

```sh
npm run fixtures     # downloads real on-chain players, a cover and a catalogue snapshot for the streaming suites (not committed)
npm test             # CHROME=/path/to/chrome to override the browser
```

The suites drive the built file from disk with real mouse, keyboard and touch events. `h_stream.py` replays
real downloaded inscriptions through a mocked route; `k_editions.py` puts the real "Test Pressing" edition (and a
few made-up ones) on the artist-editions wall; `j_live.py` serves the page over a local web server with a mocked
live catalogue and length endpoint. Nothing in the browser tests talks to the live site or a wallet. The catalogue and
length rules are tested in `../functions/lib/__tests__/shop-catalogue.test.ts` (`npx vitest run` from the site root).

## Catalogue — new songs and albums appear on their own

On the live site the shop loads `/music/shop/catalogue` (`functions/music/shop/catalogue.ts`, built by
`functions/lib/shop-catalogue.ts`) and only falls back to the snapshot built into the page if that is unavailable, not
JSON, or rejected by `normalize()` (also offline, from `file://`, or with `?nodata`).

- **What is listed:** every song the radio has verified (`radio_metadata`: `status='ready'`, `is_song=1`) whose
  inscription is a sealed HTML player on the shop contract — the players the shop can stream. A new single shows up
  within about a minute of the radio verifying it (the response is edge-cached for 60 s).
- **Albums:** songs whose player names the same artist + album are one release, tracks in inscription order. A release
  id depends only on artist + album (or the song, for a single), so an album keeps its id as songs are added; it moves
  from single to EP (2–5 tracks) to album (6+). A crate saved against the old snapshot ids is carried over by first track.
- **Running lengths:** remembered in D1 (`shop_song_lengths`, created on first use). A song nobody has loaded yet is
  listed at an estimated 3:00 (`est`, shown as `~3:00`). The first time any visitor's browser loads it, the shop reads
  the real length — from the WebM header of the cued opening (`src/media-length.js`; 33 of the 49 snapshot tracks), or
  from the audio element when the whole file or a linked audio inscription is loaded — updates the case, and posts it
  once to `POST /music/shop/lengths {id, seconds}`. The server accepts only verified songs and 3 s–3 h, keeps up to five
  reports from different visitors (salted address hash, never the address) and uses their median, and limits one
  address to 120 reports an hour.
- **Explicit songs** (`EXPLICIT_SONGS` in `src/lib/radio/artist-credits.mjs`) are listed but never played by the shop
  radio, same as the web radio.
- **Single, EP or album** follows one rule shared with artist editions (`src/lib/music-releases/kind.ts`): 1–3 songs
  under 30 min is a single (A-side + B-sides), 4–6 under 30 min an EP, 7 or more (or 30 min or more) an album.

## Artist editions (the right-hand wall)

Numbered, limited runs an artist signed in the radio's Masters tab and put "in the shop" (design:
`claude/editions-design.md` in the Xtrata Music project). The catalogue endpoint merges them in as `editions`
(`functions/lib/shop-catalogue.ts` `editionRelease`, reading `shopEditions` from `functions/lib/radio-releases.ts`);
`null` there means "could not be read just now", and the wall says so instead of looking empty.

- **Where:** their own wall unit on the right-hand wall (`src/editions.js`), with an "ARTIST EDITIONS" sign, a board
  that explains how they differ, and a quick-jump button. CD editions stand as cases, vinyl editions as sleeves,
  newest first, eye-level shelf first. Ids are `ed_<id>`; they never mix with the automatic listing (`cat.editions`,
  not `cat.releases`), though the same song can be in both.
- **What each shows:** the label (title · edition name · format), kind, cover (any image inscription), price ("Free" /
  "2.5 STX"), "N of SIZE sold", "N left" or "Sold out", who released it (primary BNS name, else a short address), and
  notes when present. A shelf tag under each item repeats price and copies left.
- **Status:** only `on-sale` with copies left shows **Buy**. Paused shows "Not on sale right now"; an edition that ended
  by selling out stays as a "Sold out" record; ended by the artist or because a master moved, and anything not
  `inShop`, is not listed at all.
- **Buy** opens `https://radio.xtrata.xyz/radio?release=<id>&buy=1&return=shop` (override with `editionBuyUrl`, `{id}`
  is replaced). The radio reserves, numbers on confirmed payment and keeps one copy per player. The shop never
  numbers, takes payments or holds money, and editions never go in the crate (baskets come with the split contract).
- **Play:** an edition's songs play like any CD (30 s preview) or record (full), in the edition's track order.
- **Words with an edition** (radio stage 2 and 4a, passed through by `editionRelease`):
  - **Human made** (`edition.human`: pressed, or declared later with its date): a round "HUMAN MADE" sticker on the
    case or sleeve (on the wall and in the hand), "✋ Human made" on the shelf tag and in the panel; tapping shows the
    definition the artist signed and "Xtrata does not check it". Find has a "Human made" filter and the editions list a
    "Human made only" switch.
  - **The artist's shop note** (`edition.shopNote`): "From the artist" in the panel. It can change, so it is only ever
    read from the catalogue (cached 30 s), never stored in the page.
  - **Paid per song** (`edition.payout: 'per-song'`): "Paid per song: each sale is split equally between the wallets
    that hold its songs" in the panel, with the signed wording (`PAYOUT_TEXT`) on tap. Buying is the same hand-off to
    the radio, which builds and checks the one payment that pays every song's holder. While a master is listed on a
    marketplace the radio refuses orders with its own message; the edition stays on sale, so the shop shows no pause.
  - **Liner notes and song notes** (printed into the edition): folded "Liner notes" and "Song notes" in the panel.

## What it reads from the network

- `/music/shop/catalogue` (GET) and `/music/shop/lengths` (POST, a song's running length) — see above.
- `https://xtrata.xyz/i/<inscription id>` — each track's on-chain player, for its artwork and audio.
- `/index/page?primary=…&ids=…` (batches of 60) and `/thumb/<contract>/<id>?v=…` — the small stored thumbnails the
  Explorer grid uses (256 px WebP, about 10 KB, cached for a year). Covers load from these first: the artist-editions
  wall, then every cover, then the rest. A song with no thumbnail falls back to the first ~400 KB of its player page, and
  a cover shown from a thumbnail is fetched at full size when someone opens that case or sleeve. Resting the centre
  dot on an artist edition starts loading its first song (the cue for a CD, the whole song for vinyl).
- `https://xtrata.xyz/index/<contract>` — to pick random image inscriptions for the poster frames.
- `https://xtrata.xyz/hiro/mainnet` — one read-only `get-primary` call on the BNS-V2 contract per poster inscriber, so a
  primary BNS name (for example `dyle.btc`) is shown instead of a raw address. A failed lookup leaves the address.
- `https://api.open-meteo.com` and `https://geocoding-api.open-meteo.com` — current weather for the city in
  the visitor's time zone (no location permission is requested). Not yet exercised against the live service.

Offline it still opens, with placeholder artwork and a labelled demo timer instead of audio.

## The Audionaut booth — forking demo

A permanent 9 ft × 6 ft × 8 ft station set into the back wall (`src/booth.js`, quick-jump 8): its open front is flush
with the wall and the booth sits in an alcove behind it. It teaches forking, reuse and attribution in a minute or two.

- **Model** (`src/fork.js`, no three.js, unit-tested in `test/fork.test.mjs`): six starting songs (house, boom bap, lo-fi,
  techno, electro, half-time), each built v1 drums → v2 bass → v3 keys → v4 lead by four placeholder demo makers, plus a
  few demo forks (one already borrows a bassline). Every version is a full 6 × 16 snapshot, and every hit or note stores
  the version where it was made, so any hit can say which song, version and maker it came from and whether it is
  inherited, borrowed or new. Melodic values are scale degrees, so borrowed layers land in the new song's key; steps
  are tempo-free, so they follow its tempo.
- **Fork** copies a version exactly with you as maker, then writes a variation of one layer (chosen, or picked for you).
  **Vary** does another variation; **Borrow** brings a layer from another song; clicking a step edits it. Changes to a
  version that isn't yours start your own fork first. Variations are always in key, must differ from the parent, and
  are checked against every version in the studio so no two are ever identical.
- **Booth**: console grid (inherited, striped = borrowed, white dot = new, gold outline = just changed); FORK / VARY /
  BORROW / PLAY / HEAR PARENT buttons (hear-parent switches without stopping the music); song cards on the left wall;
  layer blocks on the right wall (choose the layer); family tree and credits on the back-wall screen (click a version
  to hear it); RESET DEMO plate. The panel bottom-left (compact on phones) has the same controls plus a Tree & credits
  dialog. Nothing is saved, inscribed or paid for; shares count hits and notes, not money.
- **Information** (`src/booth-info.js`): the back-wall screen has tabs along the top — Tree & credits, Audionals, Why
  on-chain, Forking, Paid plays, Who gets paid, Credits × payments, The studio. Two **Learn** lecterns either side of
  the opening, the (i) on the SONGS and LAYERS signs and the booth's header sign all switch the screen to a topic; the
  panel has the same topics and a Read dialog with links. Each page is marked LIVE, PLANNED, DEMO or IDEA. Payment
  facts follow `docs/radio/XTRATA-MUSIC-THIRD-PARTY-GUIDE.md` (20 Oct 2026); update `booth-info.js` when they change.
  With nobody at the booth the screen cycles the topics; walking up brings the family tree back.
- Sound is synthesised in the browser through the shop's shared AudioContext from a positional source at the console.
  Starting the booth pauses any CD or record, and starting a CD or record stops the booth.

## Sounds

Most handling sounds are synthesised in `src/playback.js` (`app.foley`). Three are short recordings, embedded in
`../src/lib/sounds/foley-samples.js` (about 45 KB, shared with the main radio) and chosen by Jim on 1 Dec 2026:
picking up a CD case or a disc (`pickcd`, Kenney UI Audio `click2`), picking up a record sleeve or a record
(`pickrec`, Kenney RPG Audio `handleSmallLeather`), and the shop radio switch (`switch`, Kenney UI Audio `switch28`).
All Kenney sounds are CC0 (public domain; credit optional). The main radio (`src/home/radio.js`) uses the same switch
for on and off instead of its old static sweep.

## Shop radio

Quiet background (`radioVolume` defaults to 0.09) through four ceiling speakers in the corners. Each speaker is only
heard near it: full volume within about 1.2 m (measured across the floor) and silent beyond about 4.5 m, so the middle of
the shop is quiet; the panners only give direction. Back-left and front-right sound plain, front-left (by the checkout)
is tinny and breaking up, back-right (above the vinyl bench) has blown tweeters and sounds muffled. It fades out
whenever a CD (in its case or the CD player), a record or the Audionaut booth is playing — anywhere in the shop — and
fades back in afterwards.

On phones and tablets (any touch-first screen, and always iPhone / iPad) each song's opening is decoded into a Web Audio
buffer instead of playing through an `<audio>` element. Safari on iOS can send an element's sound straight to the
speaker, skipping the gain nodes, which made the radio loud everywhere on phones. `radioBuffers: true / false` (or
`?radiobuf=1`) overrides the choice; `IPHONE=1 python3 test/h_stream.py` runs the radio checks the phone way.

## Touch

Dragging on the view looks the same way as the mouse: drag left to look left, up to look up. The pad bottom-left walks.

## Posters

Clicking a poster offers it as a print first. The print button is switched off and says so: prints open once the
artist has signed a print collection and set a price. Smaller links below it play the music or find the CD or vinyl.

## Playback rules

- CDs (case audition and CD player): free, each song stops after 30 seconds of playback.
- Vinyl: free, plays in full.
- Shop radio: about 32 seconds from the opening of each song, artist by artist.
- No wallet, no play is registered, no holder is paid.

## Options

Set before the page loads, or use the query string:

```js
window.XTRATA_SHOP_CONFIG = {
  cdPreviewSeconds: 30,      // 0 removes the CD limit
  stream: true,              // false = no on-chain audio or artwork
  catalogueUrl: '…', lengthsUrl: '…', reportLengths: true,  // defaults: catalogue / lengths beside the page
  editionBuyUrl: 'https://radio.xtrata.xyz/radio?release={id}&buy=1&return=shop',
  radio: true, radioSeconds: 32, radioVolume: 0.42,
  sky: 'live',               // 'live' | 'rain' | 'golden'
  weather: true, location: { lat: 53.48, lon: -2.24, name: 'Manchester' },
  randomPosters: true, posterCreators: [/* wallet addresses to limit random posters to */],
  posterInscriptions: [1107]
};
```

`?offline=1` disables every network feature, `?sky=rain` fixes the weather, `?qa=1` exposes the test interface.
