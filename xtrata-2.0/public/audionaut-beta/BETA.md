# AudioNaut beta

The community beta at `/audionaut-beta/` is the same studio as Beta Pro. Its studio files are generated from `public/audionaut-beta-pro/` by `npm run sync:audionaut-beta` (`scripts/sync-audionaut-beta.mjs`), so every studio change reaches both editions at once. Do not edit Beta's studio files by hand; this edition's own files (the open front door, gate tests and notes) are listed in `BETA_OWNED` in that script. It was first promoted from beta-pro release `bfabf8363092` (PR #744).

The community Beta is open to everyone: no wallet or Audionaut NFT is required. Beta and Beta Pro always receive the same workstation updates, while Beta Pro and the original edition retain their membership gates. Each edition retains its own browser project database and preferences. To move a song between editions, export a portable project and open it in the other edition.

Build beta with `npm run build:audionaut-beta` from `xtrata-2.0`. Run the browser and audio checks with `node public/audionaut-beta/tools/pro-suite.mjs`.
