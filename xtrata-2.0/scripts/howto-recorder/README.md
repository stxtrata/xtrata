# How-to recorder

Makes the how-to clips and written guides for Xtrata Music. It drives the real radio page and the real wallet box in
Chromium with a virtual passkey, on the claim harness's world (`scripts/claim-harness`): the server and the chain are
mocked, so nothing is ever signed or broadcast, and no real funds are involved.

Plan and status: project doc `claude/how-to-content-studio-brief.md`.

## Run it

From `xtrata-2.0`:

```
VITE_LISTENING_WALLET_PARENTS=https://radio.xtrata.test npm run build:listening-wallet   # same build the claim harness needs
node scripts/howto-recorder/make-fixtures.mjs        # once: placeholder demo songs
node scripts/howto-recorder/fetch-songs.mjs 6345 2983 2186 2188 --shop   # once: real songs and the shop's list, copied read-only from the live site
node scripts/howto-recorder/record.mjs onboarding    # plays the clip in Chromium and records it
node scripts/howto-recorder/finish.mjs onboarding    # captioned MP4 + written guide

node scripts/howto-recorder/record.mjs claim-free-player --phone   # the free-player wall, phone-sized
node scripts/howto-recorder/finish.mjs claim-free-player --phone

node scripts/howto-recorder/record.mjs buy-in-shop --phone         # buying a record with the player (needs --shop above)
node scripts/howto-recorder/finish.mjs buy-in-shop --phone

node scripts/howto-recorder/record.mjs release-music [--phone]      # releasing a single, EP, album or compilation
# also: add-plays, find-music, like-songs, come-back (all --phone), manage-release [--phone]
# inscribe-song [--phone]: the inscription wizard (xtrata.xyz/music/) up to the point the wallet is needed
node scripts/howto-recorder/finish.mjs release-music [--phone]
```

Needs ffmpeg on the PATH and a Chromium (`npx playwright install chromium`, or `CHROME_PATH=/path/to/chrome`).
Output: `scripts/howto-recorder/results/<clip>-desktop/` (`<clip>-desktop.mp4`, `<clip>-guide.md`, `shots/`). Not committed.

Note: the first command builds the wallet box for the test address into `dist-listening-wallet/`. Rebuild it the
normal way before deploying the wallet box from this checkout.

## Pieces

| File | What it is |
| --- | --- |
| `clips/<name>.mjs` | One how-to: steps of `caption → what a person does`. Things are found by the words on them. |
| `lib/demo-world.mjs` | The harness world plus demo songs, funds that arrive, and the free-player wall (`/players`) with its starter gifts. Routes are added on top; the harness is not edited. |
| `lib/stage.mjs` | Human-paced pointer and presses, the screen recording (timed frames), step screenshots, the timeline. |
| `record.mjs` | Runs a clip and saves the recording. Lists any request the demo world did not know. |
| `finish.mjs` | Cuts the waits, draws the pointer and captions, lays the song's audio under the video, writes the MP4 and the guide. |
| `lib/songs.mjs` | Finds the clips' songs (real if fetched, else placeholders) and the audio inside them. |
| `make-fixtures.mjs` | Placeholder songs (generated tones and covers) in the shape of real players. Used only when there are no real ones. |
| `fetch-songs.mjs` | Copies real players from the live site into `fixtures/real/` (not committed). The demo world then plays those. |

## Writing a clip

```js
await stage.step('Press "Add plays".', async () => { await stage.press('Add plays'); await stage.see('Copy address'); },
  { hold: 3, guide: 'Press **Add plays** and pick how many you want.' });
world.fund(87_500);                                             // money lands on the player (microSTX)
await stage.cut(() => stage.see(/plays left/, { during: world.nudge }));   // a wait the viewer should not sit through
```

- `stage.press('words on the button')`, or `stage.press({ box: '#p-ok' })` for the wallet box's main button.
- `stage.see(text)` waits until the screen says it. A clip that cannot find something stops and saves `failed.png`.
- `opening: [6345, 2983]` on a clip: the station holds just these songs and starts on the first (staging; see `demo-world.mjs`). `world.openStation()` ends it.
- Captions follow the newcomer wording rule: player, plays, passkey, music.

## The inscription wizard

`inscribe-song` records the real wizard page as built from the repo (`vite build -c vite.agent-one.config.ts`, then the `xtrata-agent-one/wizard` and `music` folders) from a `wizkit/` folder beside `scripts/`, with its audio converter (ffmpeg.wasm, normally fetched from a CDN) served from the published npm packages. The conversion, the player and the preview are real. The fee quote is worked out with the live contract's own sums (checked against its answers on 2 Dec 2026). No wallet is connected: connecting, paying and the finished inscription are filmed on a real device.

## Known limits (stage 0)

- Songs and the shop's list are real once fetched. Sales happen in the demo world only: an order, the payment the wallet box signs (never broadcast), the copy arriving. Counts, likes and featured albums from the live site are not there yet.
- `release-music` needs the artist's songs in `fixtures/real/` (2186 to 2190, 1122, 1731, 6344, 3645, 3646) and the live counts as `fixtures/real/counts.json` (xtrata.xyz/radio/counts?range=all; fetched by hand so far). The clip's `artist` option says which songs the player holds and which sit in a second wallet joined under it; that second wallet is made up for the recording.
- Releases are made in the demo world only: the server's part (working the edition out, storing it, listing it in the shop) is imitated in `demo-world.mjs`; the wallet box's signature is real but goes nowhere.
- `fetch-songs.mjs --shop` is untested: the shop files for the first recording were copied by hand.
- Buying from the player needs more than the 1 STX a player that is not backed up should hold (price 1 STX plus the fee), so the buy clip shows the "Back up your player" and "Too much" warnings.
- Paid plays and likes settle in the demo world: the wallet box signs the real contract call, the demo chain accepts it (never broadcast), a play comes off the player and a like is recorded. The plays contract's source is read from `contracts/live/` and the song's holder is made up.
- A clip can name a `soundtrack` song. It runs under the video until the radio itself starts playing; the sound fades over the last 3 seconds.
- The page reads a player's balance at most every 30 seconds, so funds take up to 30 s to show; that wait is cut.
- `onboarding` has only been run at desktop size; `claim-free-player` only at phone size (Chromium dressed as Safari).
- The wall is served at the radio's test address with its link to the radio pointed there too; on the live site it is xtrata.xyz/players linking to radio.xtrata.xyz.
- Sound is the song's own audio laid under the video where the recording heard the radio playing (the screen recording itself is silent). Clicks and other page sounds are not included.
- Recorded so far only in Claude's Linux workspace with Google Chrome, not yet on the Mac.
