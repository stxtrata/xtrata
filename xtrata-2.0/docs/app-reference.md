# App Reference Map

Purpose: one-stop map of where code lives and which files to touch for common updates.

## Strategic focus (Protocol Team mode)

- Keep the first-party app and marketplace live and reliable, but treat them as reference implementations.
- Prioritize protocol-layer stability, SDK tooling, and third-party builder experience.
- Default new reusable logic to SDK-oriented modules (or SDK-ready helpers) before app-specific UI logic.
- Add "Built using Xtrata Protocol" positioning in product copy where appropriate, while preserving existing UX.
- Preserve backwards compatibility for core mint/view flows while extracting reusable primitives.

## SDK-first decision filter (read before implementation)

1) Is this feature useful to external builders (marketplaces, games, launchpads, creator tools)?
2) If yes, define the reusable interface first (types, function contracts, errors), then wire first-party UI.
3) Put protocol-facing behavior behind testable helpers; avoid burying contract logic inside screen components.
4) Keep first-party modules as examples of SDK usage, not the only way to access protocol capabilities.

## SDK operating mode (third-party build ready)

- SDK implementation is complete and release-automated. Operate in maintenance/release mode using:
  - `docs/sdk/README.md` (current start points and release commands)
  - `docs/sdk/test-gates.md` (required tests and release quality gates)
  - `docs/sdk/changelog.md` (tracked delivery history)
- Historical planning docs are archived in `docs/sdk/archive/`.
- Maintenance loop for SDK increments:
  1. Implement changes in `packages/xtrata-sdk` and/or `packages/xtrata-reconstruction`.
  2. Add or update tests in the same change set.
  3. Update quickstarts, compatibility notes, and troubleshooting when behavior changes.
  4. Run `npm run sdk:release:dry-run`.
  5. Regenerate and commit `docs/sdk/changelog.md`.
- Minimum quality bar for merged SDK work:
  - Unit coverage for new public helpers.
  - Integration or smoke test coverage for affected workflows.
  - Example usage that can run in a clean environment.
  - Documentation updates for developer onboarding and migration impact.

## Top-level layout and navigation

- `index.html` is the active public homepage entry point. It is a self-contained inline HTML/CSS/JS app, so homepage-facing copy, layout, wallet, viewer, and inscription-flow changes must be applied here when they are meant to affect the public home experience.
- `src/App.tsx` owns the main layout, section order, anchor buttons, collapse state, deploy panel, and high-level app state wiring.
- `src/styles/app.css` owns layout tokens, widths, grid sizing, square preview frames, and global layout rules.
- `src/main.tsx` boots the app and wires providers (React Query) and global CSS.
- `src/lib/theme/preferences.ts` owns theme mode catalog/persistence and document-level theme application.

## Public homepage

- The root `index.html` now carries the public homepage UI directly with inline styles and scripts, including homepage wallet connect, inscription preparation, transaction logs, viewer grid, token preview, examples, and explorer mode.
- Treat `src/PublicApp.tsx`/`src/SimplePublicHome.tsx` as React public-app references or alternate surfaces, not the only homepage implementation. If a requested change affects public homepage behavior or wording, make the effective change in `index.html` and mirror it in React modules only when those modules still expose the same user-facing surface.
- For inscription UX changes, keep the homepage inline mint flow aligned with `src/screens/MintScreen.tsx`: preserve begin -> batch/chunk -> seal order, keep resume/recovery messaging consistent, and do not hide errors.
- `public/create-routing.js` owns the public Create/Wizard selection boundary and IndexedDB file handoff. Standard Create accepts exactly one file up to and including 512 KB; larger files, multiple files, and folder drops route to `/wizard/`. `src/lib/create-routing.js` re-exports the same helper for the bundled homepage, while `proofzero/index.html` and `xtrata-agent-one/wizard/index.html` consume its public browser API.

## Screens and shared UI

- `src/screens/MintScreen.tsx` owns mint UI, file selection, cost/fee display, mint flow steps, and mint preview.
- `src/screens/CollectionMintScreen.tsx` owns batch mint UI (multi-file upload + batch seal) into the core contract.
- `src/screens/CollectionMintAdminScreen.tsx` owns collection-mint admin UI (per-collection settings + core allowlist).
- `src/screens/PreinscribedCollectionAdminScreen.tsx` owns pre-inscribed escrow sale admin UI (sale settings, allowlist, and inventory operations).
- `src/screens/PreinscribedCollectionSaleScreen.tsx` owns the pre-inscribed sale buyer UI in admin app context (sale status, token availability checks, and buy flow).
- `src/screens/CampaignConsoleScreen.tsx` owns the campaign console (drafts, assets, AI copy, post runner).
- `src/screens/ViewerScreen.tsx` owns the collection viewer grid, selection logic, and detailed preview panel.
- `src/screens/MyWalletScreen.tsx` owns the wallet grid, pagination, selection, and wallet preview panel.
- `src/screens/MarketScreen.tsx` owns the aggregate market browser (STX, USDCx, and sBTC listing filters), selected-listing detail view, and advanced direct market actions.
- `src/screens/CommerceScreen.tsx` owns the dedicated USDCx commerce UI (contract selection, listing lookup, listing creation, purchase, and entitlement checks).
- `src/screens/PublicCommerceScreen.tsx` wraps the public-facing commerce view around the default registry contract.
- `src/screens/VaultScreen.tsx` owns the dedicated sBTC vault UI (contract selection, vault lookup, tier checks, premium access checks, and owner vault actions).
- `web/migrate.html` and `src/migrate-ui.ts` own the standalone migration scan, quote, blocker review, and existing wallet-signed migration flow.
- `src/lib/migration/quote.ts` provides reusable all-source holdings classification, market-escrow merging, summaries, and itemised protocol/mining quote calculations for migration surfaces.
- `src/components/TokenCardMedia.tsx` renders grid cell media (image/audio/video/html/text) and handles per-token loading.
- `src/components/TokenContentPreview.tsx` renders the large preview, resolves content, and exposes preview actions.

## Xtrata Music

- `music/index.html` is the independent `/music/` inscription page: optional metadata/artwork, original or optimised audio, single and mixed-output batch jobs, quotes and recovery.
- `xtrata-agent-one/wizard/music-player.js` owns the independent versioned Music player, validated appearance settings, self-contained HTML generation and creation-time waveform peaks. Legacy wizard templates remain separate.
- `xtrata-agent-one/wizard/music-appearance.js` owns Classic/Sleeve/Studio cards, appearance controls and preview sizing, reused by the single and per-track editors. `scripts/music-player-smoke.mjs` verifies exported player layouts and keyboard playback with local generated audio.
- `xtrata-agent-one/wizard/music-editor.js` adds per-track editing, draft-only IndexedDB storage, preview and quote invalidation. It never stores wallet keys.
- `xtrata-agent-one/wizard/music-build.js` defines the neutral output contract and versioned `xtrata-music` metadata record. Raw audio uses its real MIME type; packaged releases use `text/html`.
- `xtrata-agent-one/wizard/audio-processing.js` owns shared FFmpeg extraction and File-identity caching. Both the legacy `suno-build.js` adapter and the neutral builder consume it; preserve the script ordering in both wizard entry points.
- `src/agent-one/music-fees.ts` defines the opt-in Economy budget, durable non-secret control record, transaction accounting and top-up verification. `agent-core.ts` integrates fee waits, saved nonces, exact-transaction retries and confirmed speed-ups; legacy Standard jobs retain their existing fee policy.
- `docs/plans/MUSIC-ECONOMY-SPEED-UP.md` records payment invariants and rollout limits. `scripts/music-speed-smoke.mjs` checks mobile review, wallet cancellation, pending-payment reloads and zero-payment upgrades with simulated wallets.
- The page uses the existing agent core with `origin: 'music'`, and the existing init/upload/seal, delivery and recovery machinery. `/music/` intentionally uses the single-threaded encoder so wallet popups retain the standard browser context.
- `docs/plans/XTRATA-MUSIC-RELEASE.md` records scope, verification and promotion notes. `scripts/music-browser-smoke.mjs` exercises simulated payment workflows; `scripts/music-audio-smoke.mjs` tests real local audio preparation without payments.
- `docs/plans/RADIO-MUSIC-BALANCE-INTEGRATION.md` is the current production plan
  for the optional local **Support as you listen** Music Wallet, including passive
  capability detection, radio balance/status UI, paged sanitised transaction
  history, playback idempotence and free-listening fallback. The deployed helper
  and backend wizard have completed four mainnet test payments, but ordinary radio
  playback is not yet connected to the signer.
- `docs/plans/RADIO-MUSIC-BALANCE-TEST-HARNESS.md` defines the cumulative gated
  implementation loop: existing baselines, hostile schema tests, passive UI,
  companion crash recovery, authenticated bridge/lease races, playback semantics,
  Playwright failures, packaging, separately authorised disposable-wallet canary
  and opt-in rollback. Its default path is offline and cannot broadcast.

## Artist manager portal

- `music/shop/index.html` is the 3D record shop at `/music/shop/`: one generated, self-contained file
  (three.js r170 bundled). Source, build and browser tests live in `record-shop/`; run `npm run build`
  there to regenerate and publish it. It has no wallet code and makes no payments. It streams artwork and
  audio from each track's on-chain player through `/i/<id>` and picks random poster images through
  `/index/<contract>`; CDs stop after a 30-second preview, vinyl plays in full. Poster dialogs lead with a disabled "buy as a print" action (no print sales exist yet) and
  show an inscriber's primary BNS name via a read-only BNS-V2 `get-primary` call through `/hiro/mainnet`.
  The page must live under `music/`, not `public/music/`: the
  postbuild step (`scripts/copy-static-apps.mjs`) replaces `dist/music` with `music/`, which deletes anything Vite
  copied there from `public/`. The Audionaut booth (`record-shop/src/booth.js`, model in `record-shop/src/fork.js`, explainer pages in `record-shop/src/booth-info.js`) is a
  permanent in-shop forking demo: fork, vary, borrow and edit songs built from credited layers, with a family tree and
  credits. Browser synthesis only; placeholder makers; no saving, inscribing or payments; links to `/audionaut/`. The
  shop radio is quiet, localised per speaker and silent while any CD, record or the booth plays; it never plays
  explicit songs. The catalogue is live: `GET /music/shop/catalogue` (`functions/lib/shop-catalogue.ts`) lists every
  radio-verified HTML song on the shop contract, grouped into albums by artist + album in inscription order, with the
  built-in snapshot as fallback. Running lengths are learnt by the first browser to load a song and remembered through
  `POST /music/shop/lengths` (D1 `shop_song_lengths`, median of up to five visitors, 120 reports/hour per address).
  Artist editions (numbered, limited, signed in the radio's Masters tab and listed "in the shop") come in the same
  response as `editions` and stand on their own wall on the right; Buy opens the radio's order page
  (`radio.xtrata.xyz/radio?release=<id>&buy=1&return=shop`). The shop never numbers copies or takes payments.
  See `record-shop/README.md`.
- `music/artist/` provides `/music/artist/`, royalty overview, collection list and
  a planned pay-per-play reporting page. `src/music-artist/routes.ts` is the
  collection/link registry; `functions/lib/music-artist.ts` maps each collection
  to its verifier. Portal identity reuses the existing root-scoped signed cookie
  through `/api/music/artist/session`.
- `music/artist/royalties/collections/audionauts-1-0/`, `src/audionaut-royalties/page.ts` and
  `functions/api/audionaut-royalties.ts` provide the wallet-authenticated Audionaut
  artist ledger and live song/payment CSV export. `functions/lib/audionaut-royalties.ts`
  verifies minted identities, the first-song receiving holders and historical
  5 STX receipts. `functions/lib/audionaut-royalty-automation.ts` and
  `workers/audionaut-royalties/` discover tagged payments every five minutes,
  resume history scans and preserve ambiguous transfers for admin assignment.
  `functions/lib/audionaut-royalty-chain.ts` reuses the Hiro proxy key pool/cache
  with a bounded request deadline; failed verification preserves sign-in for
  retry while hiding the ledger. Concurrent snapshot reads are shared.
  `functions/lib/audionaut-royalty-admin.ts` reserves per-edition manual Xtrata
  payments and reconciles submitted IDs. `audionaut-royalty-sales.ts` verifies
  incoming collection-sale proof for Xtrata-retained royalties. Only the exact
  Xtrata canary address gets browser payment buttons; the cron never signs.
  Migration 025 adds attempt history and verified sale caches.
  Migrations 023/024 and `docs/plans/AUDIONAUT-ROYALTIES.md` describe operation.

- `src/config/manage.ts` defines `MANAGE_PATH`, parses `VITE_ARTIST_ALLOWLIST`, and exposes helpers for the gate; the same allowlist drives the `/manage` entry point.
- `src/manage/ArtistManagerGate.tsx` handles wallet connect/disconnect, theme selection, and allowlist validation before rendering `CollectionManagerApp`.
- `src/manage/ManageWalletContext.tsx` reuses the shared wallet adapter/session store to isolate the manage portal session from the public app.
- `src/manage/CollectionManagerApp.tsx` composes the collapse-aware panels (`SdkToolkitPanel`, `CollectionListPanel`, `OwnerOversightPanel`, `DeployWizardPanel`, `CollectionSettingsPanel`, `AssetStagingPanel`, `PublishOpsPanel`, and `DiagnosticsPanel`).
- `src/manage/components/SdkToolkitPanel.tsx` provides quick-start guidance, context-aware SDK snippets, and allowlist boundary notes for third-party builders.
- `functions/collections/*` responds to the `CollectionList`/`CollectionRecord` endpoints, deploy/readiness checks, asset manifest uploads, reservation CRUD, publish action, owner oversight snapshots, and R2 upload URLs using the `DB`/`COLLECTION_ASSETS` bindings (legacy fallbacks: `ASSETS`, `R2`).
- `functions/collections/[collectionId]/fee-guidance.ts` serves backend mining-fee guidance (begin/upload/seal estimates) based on the largest staged asset chunk profile.
- `functions/lib/collections.ts` implements slug normalization and storage-limit helpers; `functions/lib/__tests__/collections.test.ts` guards them via Vitest.
- `functions/lib/fee-guidance.ts` owns chunk-based mining-fee assumptions and estimate generation for collection guidance responses.
- `functions/lib/collection-deploy.ts` validates whether a draft has a confirmed on-chain deploy transaction before upload/publish operations.
- `functions/collections/health.ts` provides the `/collections/health` check used by the diagnostics panel to confirm D1 connectivity, table counts, storage bindings, and runtime inscription cache budget warnings.
- `src/lib/telemetry/*`, `functions/log.ts`, and `functions/migrations/009_telemetry.sql` provide privacy-scrubbed journey/error telemetry with bounded retention and idempotent D1 issue rollups. `functions/debug.ts` and `functions/debug/data.ts` expose the fail-closed, `DEBUG_VIEW_KEY`-protected health dashboard; `TELEMETRY-AND-ISSUE-LOGGING-PLAN.md` records its deployment prerequisites.
- Replacing unminted files after publishing (uploads stay locked): `src/manage/components/ReplaceFilesPanel.tsx` (Artwork & metadata → Replace unminted files) drives `functions/collections/[collectionId]/replacements.ts` → `functions/lib/collection-replacement.ts`. Requires the creator (or admin), a paused and non-finalized contract, and files neither minted nor reserved (fresh chain reads; a failed read refuses). Steps: upload (canonical hash, new storage key, original kept) → register new hashes (`set-registered-token-uri-batch`) → clear old ones (`clear-registered-token-uri`) → finish, which swaps the asset rows in place (same ids/paths/count) only when the chain confirms, clears `inventoryRegistration` and archives the record in `inventoryReplacementHistory`. Progress lives in collection metadata `inventoryReplacement` and is re-derived from the chain, so every step is resumable. An open replacement adds a failing launch check. Asset preview URLs carry `v=<hash>` (`buildCollectionAssetPreviewUrl`) so replaced bytes are never served from cache. Model and checks: `src/lib/collections/inventory-replacement.ts`; Audionauts case and canary: `canaries/audionauts-replacement/README.md`.

## Bounty ticket tracker (Zero Authority DAO bounty)

- `public/bounty/zdao/tracker/1/index.html` is the public, read-only ticket tracker. It reads public contract calls through `/hiro/mainnet`, so there is no server state for tickets. `ledger-reader.js` is the incremental reader (also used by the Bounty Ticket Ledger artifact): it remembers the newest transactions per contract and only fetches what is new. `scripts/bounty-tracker-bake.mjs` bakes the latest saved state into the page.
- Ticket kinds live in the page's `KINDS` and `SOURCES` tables. Add a kind there and in `ledger-reader.js` (`DEFAULT_CFG.sources`) together.
- The page has a **Live draw** section (countdown, then an in-browser seeded draw from the first Bitcoin block after the cut-off; see CHANGELOG-2.0.md 2026-10-07). Ticket weights live in `KINDS[].w` (Audionaut 5, chess 2) and `TEAM` lists wallets excluded from the draws; both must match the offline draw script. All three draws are computed in-page: a win takes one ticket (`winners` in `handles.json`; add each draw's winners there before the next draw), inscriptions count by size from Draw 2 (`inp`), and `?liveTest=`, `?liveTest2=`, `?liveTest3=` rehearse a draw at a chosen cut-off. Wizard inscriptions are credited to the wallet that receives them (a direct transfer by the minter within 6 hours; see CHANGELOG-2.0.md 2026-10-12). Bump `ATT` in `ledger-reader.js` whenever the way a mint is credited changes, so saved states are read again. The page passes `DRAWS` to the ledger reader, so keep the baked state's `draws`/`w` (the bake script does).
- `handles.json` holds team-confirmed X handles and winners. Wallet-signed handles live in D1 (`bounty_handles`, migration 020) behind `functions/bounty/handles.ts`; `functions/lib/bounty-handle.ts` is shared by the page bundle (`src/bounty-tracker/wallet.ts`, built to `wallet.js` by `npm run build:bounty-tracker`) and the function. A signature proves wallet control only, so self-linked handles are labelled as such. Wallet work follows `docs/WALLET-PLAYBOOK.md`.
- The page opens with a sticky wallet bar (`#mebar`, drawn by `paintWallet()`): connect when signed out; address, standing, tickets and the X handle (add/edit inline) when connected. It re-renders only when its inputs change (`barKey`) so an open handle input is not wiped by a refresh. The checker follows the connected wallet (`syncChecker`); the leaderboard only highlights your row.
- Tests: `src/bounty-tracker/__tests__/reader.test.ts`, `functions/bounty/__tests__/handles.test.ts`.

## Contracts, network, and wallet plumbing

- `src/data/contract-registry.json` stores the named contract list used by the selector.
- `src/data/market-registry.json` stores the app-side market contract list used by the selector, including optional payment-token metadata for STX, USDCx, and sBTC settlement-aware market flows.
- `src/data/commerce-registry.json` stores the app-side commerce contract list used for USDCx listing/purchase helpers.
- `src/data/vault-registry.json` stores the app-side vault contract list used for sBTC premium/reserve helpers.
- `src/lib/contract/registry.ts` loads the registry, normalizes entries, and exposes selection helpers.
- `src/lib/contract/config.ts` defines contract config types and helpers like `getContractId`.
- `src/lib/contract/client.ts` builds contract call options and read-only callers.
- `src/lib/contract/read-only.ts` wraps read-only calls with retry behavior.
- `src/lib/contract/selection.ts` manages contract selection logic for UI defaults.
- `src/lib/contract/fungible-assets.ts` maps known SIP-010 token contracts used by first-party commerce and vault flows to the asset metadata needed for wallet post-conditions.
- `src/lib/commerce/registry.ts`, `src/lib/commerce/contract.ts`, `src/lib/commerce/client.ts`, `src/lib/commerce/parsers.ts`, and `src/lib/commerce/types.ts` provide registry loading, contract-id parsing, transaction builders, and read-only helpers for `xtrata-commerce`.
- `src/lib/vault/registry.ts`, `src/lib/vault/contract.ts`, `src/lib/vault/client.ts`, `src/lib/vault/parsers.ts`, and `src/lib/vault/types.ts` provide registry loading, contract-id parsing, transaction builders, and read-only helpers for `xtrata-vault`.
- `contracts/clarinet/contracts/xtrata-collection-mint-v1.5.clar` is the undeployed v3.2.3 collection candidate. `scripts/contract-variants.mjs` generates its pinned mainnet copy. `docs/plans/COLLECTION-MINT-V1.5-AND-STORAGE.md` records helper policy, the staging cleanup design, core chunk-purge limitations and remaining integration; existing app/SDK defaults remain v1.4.
- `contracts/live/xtrata-drops-v1.1.clar` is deployed on mainnet as `SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-drops-v1-1`. It adds immutable multi-batch campaign policy, permanent creator/operator separation, sequential campaign editions, and claimant-bound BNS attestations while preserving the v1.0 legacy drop and relayer read surface.
- `src/deploy-console.ts`, `web/deploy-console.html`, and `src/lib/deploy/drops-v1-1.ts` provide the guarded Drops v1.1 mainnet deployment card, sponsor/BNS-attestor setup buttons, source checks, and copyable local audit log. `scripts/mainnet-deploy-contract.mjs xtrata-drops-v1-1` is the CLI fallback.
- `src/lib/deploy/proof-of-free-v1.ts` and the `proof-of-free-v1` card in `src/deploy-console.ts` provide the Living Synth v3 engine-first deployment gate. The card verifies the sealed `text/javascript` Xtrata inscription against the pinned candidate SHA-256, generates the dedicated Clarity source byte-identically with the CLI release generator, preflights/downloads/deploys it, configures sponsor and BNS attestor, creates strict inactive campaign `0`, and verifies the immutable config plus empty campaign on-chain.
- The same deploy console contains a dedicated gated Proof of Free Living Synth sequence backed by `src/lib/deploy/living-synth.ts`. It deploys the gateway before the registry, verifies each on-chain interface and registry state transition, requires typed confirmation for the irreversible gateway lock and public unpause, validates engine inscription MIME, exposes tested recording-fee and recipient controls (0.001–1 STX, default 0.1 STX to the deployer), validates edition manifests and individual mappings, and audits all 32 mosaic pages before go-live. Its immutable deploy copies are `contracts/live/xtrata-v3-2-3-gateway.clar` and `contracts/live/proof-of-free-living-synth-v1.clar`; keep them byte-aligned with the development/test sources in the separate `Proof-of-Free/Living-Synth-v1/contracts/` project. Both live copies are also registered in `scripts/mainnet-deploy-contract.mjs` as Clarity 4 CLI fallbacks.
- `src/collection-drop.ts`, `web/collection-drop.html`, and `src/lib/drops/collection-admin.ts` provide the separate, wallet-gated Drops v1.1 collection operations console. It resolves the current `jim.btc` owner, also permits the main Xtrata signer, and exposes campaign/operator/existing-inscription actions. The public `/drops` reader now includes both legacy v1.0 drops and v1.1 campaign drops.
- `src/lib/drops/campaign-attestation.ts`, `functions/sponsor/[[path]].ts`, `src/lib/market/sponsor-client.ts`, and `src/lib/drops/sponsored-claim.ts` implement the v1.1 public claim bridge: current BNS ownership verification, canonical claimant-bound Clarity signing, five-argument wallet inspection, pre-fee signature validation, sponsorship, and normal reimbursement/refund settlement. Production requires a `BNS_ATTESTATION_PRIVATE_KEY` Pages secret matching the contract's configured hash160.
- `functions/collection-drop/registry.ts` reconstructs the public, claimed-only campaign edition registry from allowlisted campaign-controller print events. It supports legacy Drops v1.1 zero-based editions and dedicated `proof-of-free-v1` one-based editions. For PoF it reads the engine fingerprint and current strict policy directly from `get-collection-config` and `get-campaign`, returns the verified envelope required by the recursive master, returns CORS JSON, and edge-caches the result. Dedicated PoF routing requires an exact `POF_CONTRACT_ID` environment value.
- `functions/sponsor/[[path]].ts` recognises an explicitly `SPONSOR_MARKETS`-allowlisted `*.proof-of-free-v1` controller as the same five-argument campaign-claim ABI as Drops v1.1. Contract-name recognition chooses parsing only; the exact contract ID allowlist remains the sponsorship authority.
- `src/lib/utils/amounts.ts` parses and formats fixed-decimal SIP-010 token amounts used by commerce and vault forms.
- `src/lib/utils/tab-guard.ts` manages multi-tab activity so only one tab performs heavy reads.
- `src/lib/network/config.ts` defines network defaults and endpoints.
- `src/lib/network/stacks.ts` builds Stacks network objects.
- `src/lib/network/guard.ts` and `src/lib/network/rate-limit.ts` protect against aggressive polling.
- `src/lib/bns/config.ts`, `src/lib/bns/helpers.ts`, `src/lib/bns/hooks.ts`, and `src/lib/bns/resolver.ts` handle BNS name/address resolution, caching, and UI-facing hooks.
- `functions/hiro/[network]/[[path]].ts` proxies Hiro API calls and injects API keys when present.
- `functions/bnsv2/[network]/[[path]].ts` proxies BNSv2 API lookups used for address-to-name resolution.
- `functions/explorer/[[path]].ts` proxies Explorer HTML pages used by BNS name/address scraping.
- `src/lib/wallet/session.ts` and `src/lib/wallet/storage.ts` persist wallet sessions.
- `src/lib/wallet/adapter.ts` centralizes wallet request calls and types.

## Forever Twins (collection linking + escrow display)

The Forever Twins system links an Xtrata inscription id to its original
collection token (e.g. Bitcoin Pepe #44 ⇄ Xtrata #512) and resolves the real
owner when the twin is held in escrow. The helper/escrow contract for each
collection is itself the on-chain twin index — it owns a `Bindings` map keyed
by the original (local) token id storing `{ xtrata-id, xtrata-escrowed, ... }`
and emits an `inscribed` print event carrying `{ token-id, xtrata-id }`.

- `src/lib/twins/registry.ts` is the single source of truth: `FOREVER_TWIN_COLLECTIONS`
  lists each ported collection (name, item noun, helper/escrow contract id,
  source contract id, source asset name, master contract). Helper lookups:
  `getCollectionByHelperId`, `getCollectionsForMaster`, `isForeverTwinHelper`.
- `src/lib/twins/hiro.ts` provides the cross-contract read layer (read-only
  `call-read`, contract event streaming, and Clarity decoding) used to read any
  helper or source contract regardless of the selected app contract.
- `src/lib/twins/resolver.ts` builds the xtrata-id → local-id reverse index from
  the helper's `inscribed` events (the contract has no reverse lookup), confirms
  the live `get-binding`, and exposes `resolveTwinOwnership` which returns escrow
  state, the effective owner (the current source NFT holder when escrowed), and
  the local collection number + name. `clearTwinCaches` forces a rebuild.
- `src/lib/twins/index.ts` is the barrel export consumed by the viewers.
- Consumers: `src/screens/ViewerScreen.tsx` (React Details/header panels show the
  `Escrowed` badge, real owner, and collection token) and the standalone
  `index.html` Xplorer (`PEPE_ESCROW_RESOLVERS` registry + `buildTwinReverseIndex`
  + `resolvePepeEscrowHolder` render the same in the Selected inscription panel).
- Escrow model: on `inscribe` the twin is minted to the helper (`xtrata-escrowed = true`,
  original stays with the holder); `swap-pepe-for-xtrata` releases the twin
  (`xtrata-escrowed = false`); `swap-xtrata-for-pepe` re-escrows it. A twin is
  escrowed when its on-chain owner is a registered helper contract.

### Adding a new Forever Twin collection (or contract)

To onboard a new collection — and keep the standalone viewer in sync — do all of:

1. Append an entry to `FOREVER_TWIN_COLLECTIONS` in `src/lib/twins/registry.ts`
   with `key`, `name`, `itemNoun`, `network`, `masterContractId`,
   `helperContractId`, `sourceContractId`, `sourceAssetName` (and optional
   `claimUrl`). No other React code changes — the resolver and `ViewerScreen`
   are fully generic over the registry.
2. Mirror the entry in `index.html`'s `PEPE_ESCROW_RESOLVERS` map (keyed by the
   helper contract id) so the standalone Xplorer resolves the same collection.
   This is the one intentional duplication because `index.html` is a
   self-contained bundle; keep the two in lockstep.
3. Confirm the new helper contract matches the expected shape: a `Bindings` map
   keyed by local token id with `xtrata-id` + `xtrata-escrowed`, a `get-binding`
   read-only, and an `inscribed` print event with `token-id` + `xtrata-id`. If a
   future contract diverges, extend the registry entry with the differing
   function/field names rather than branching in the resolver.
4. Add the collection to `forever-twins/data/contracts.json` reference data and
   `docs/contract-inventory.md` for provenance.
5. Add/extend tests in `src/lib/twins/__tests__/resolver.test.ts`.

### Preservation checker (first testable version, `/nftcheck/`; `/checker`, `/nft-checker`, `/nftchecker` and `/nft-check` redirect there; the data calls stay at `/checker/lookup` and `/checker/requests`)

A page where someone pastes an NFT link, a contract or a wallet address and sees how well the art behind it is preserved. Design decision (26 Oct 2026): only tell people about what they look up or hold, no public browsable list of collections, noindex, and a request button on every report card.

- `public/nftcheck/index.html` is the whole page (one file, no build step). Everything from the server is rendered as text, never as HTML. Nothing is put in the page URL.
- `functions/checker/lookup.ts` (`POST /checker/lookup`, body `{ q }`) answers with report cards. `q` can be a contract id, a Stacks wallet address, a link containing either, or a collection link or name. Wallets are read from Hiro (`/extended/v1/tokens/nft/holdings`, 200 a time, at most 5 pages, key rotation through `lib/hiro-keys.ts`) and the answer says if it read only part. A collection is found by contract id or by an exact name / slug only: there is no partial matching and no list. Failed is never shown as empty: no research data, an unreadable file or a failed holdings read are errors that say so (503 / 500 / 502), and an empty wallet is a separate, explained answer. POST, not GET, so a wallet address never lands in a URL or log. Rate limit 120 lookups and 20 wallet reads an hour per salted-hash IP, in the same D1 table as the request form (different key prefix); a missing counter table does not block a lookup.
- The research data is read from **R2** (`COLLECTION_ASSETS`, key `_system/checker/checker-data.json`, kept private, cached five minutes, a stale copy is used for up to an hour if R2 fails). It is built by `forever-twins/ft-harness/checker/export_checker_data.py` and uploaded by hand: see that folder's README. The `_system/` prefix cannot collide with a collection's own files (collection ids never start with an underscore).
- `functions/checker/requests.ts` (`POST /checker/requests`, D1 tables from `functions/migrations/031_checker_requests.sql`) stores requests to re-test a collection, add an open helper for it, or assess one the census has not covered. It stores no wallet and no IP, has no public read (triage queries are in the migration), and rate limits by a salted hash of the IP.
- Wallet results page: totals tiles, status chips as filters, sort / name filter, compact expandable rows (tags from `tagsFor()` in lookup.ts), one-tap "Ask us to check this" on uncovered collections (posts an `assess` request with no role). Requests are limited to 15 an hour per salted-hash IP.
- Demand counters: `functions/migrations/032_checker_demand.sql` (`checker_demand`). `recordDemand()` in lookup.ts is best-effort and anonymous (UTC day + contract id + source + covered + counts; never the wallet, IP or pasted text); it records contract/link lookups and each collection found in a read wallet. Triage queries are in the migration header.
- Tests: `functions/checker/__tests__/lookup.test.ts` (fake R2, fake Hiro, in-memory SQLite) and `requests.test.ts`; `__tests__/fixtures/checker-data.sample.json` is a seven-collection slice of the dataset.
- `forever-twins/ft-harness/checker/` builds the dataset: `export_checker_data.py` folds the census buckets and the older risk ratings into one public scale, `checker-verdicts.json` holds the hand-checked layer, and `ft-frozen-flags.cjs` reads each collection's "frozen" flag from chain (not yet run). Its README explains the scale, the cautions (detection is by name; sample-based) and how to rebuild. The generated `out/` folder is git-ignored.
- Not built yet: connecting a wallet in the browser (the page reads a public address instead), live twin counts from the helpers, `.btc` name lookup, a Gamma link that carries only a token id.

## Protocol, chunking, and viewer data

- `src/lib/protocol/types.ts` defines protocol types for inscriptions.
- `src/lib/protocol/clarity.ts` maps protocol values to clarity values.
- `src/lib/protocol/parsers.ts` parses contract read-only responses into app types.
- `src/lib/chunking/hash.ts` hashes and slices files for chunked minting.
- `src/lib/collection-mint/mining-fee-guidance.ts` defines shared types/formatting for backend mining-fee guidance rendered in manage/public collection pages.
- `src/lib/mint/dependencies.ts` parses and validates recursive parent IDs for minting.
- `src/lib/viewer/queries.ts` builds React Query calls for viewer data.
- `src/lib/viewer/content.ts` resolves content bytes, batch reads, and media handling.
- `src/lib/viewer/cache.ts` owns the IndexedDB cache and keying.
- `src/lib/viewer/model.ts` shapes viewer data records for grids and previews.
- `src/lib/viewer/ownership.ts` maps wallet ownership data for the wallet grid.
- `src/lib/viewer/recursive.ts` resolves recursive dependencies when viewing.
- `src/lib/viewer/relationships.ts` fetches parent IDs and scans for child relationships.
- `src/lib/viewer/types.ts` defines viewer models.
- `functions/runtime/content.ts` serves reconstructed raw inscription bytes at `/runtime/content`.
- `functions/runtime/cache-purge.ts` is a protected operational route for
  purging a token from runtime cache during preview cold-request validation; it
  requires `RUNTIME_CACHE_ADMIN_TOKEN`.
- `functions/inscription/*` provides readable aliases such as `/inscription/:tokenId` and the explicit `/inscription/:network/:contractAddress/:contractName/:tokenId` route.
- `functions/i/*` provides the compact `/i/:tokenId` alias for byte-sensitive recursive references. It must stay behaviorally equivalent to `/inscription/:tokenId`.
- `src/lib/market/actions.ts` centralizes market list/cancel validation helpers.
- `src/lib/market/settlement.ts` centralizes market settlement asset detection, price parsing/formatting, and buy post-condition building for STX and first-party SIP-010 market flows.
- `src/lib/market/listing-resolution.ts` resolves page-scoped listing data when activity indexes are incomplete.
- `src/lib/drops/sponsored-claim.ts` normalizes Xverse/Leather signed sponsored-transaction envelopes, performs the reusable free-claim transaction safety inspection, and polls relayer jobs to a terminal state.
- `src/home/main.js` owns the public `/drops` claim-round orchestration and embedded diagnostic timeline; `functions/sponsor/[[path]].ts` independently validates and reserves each sponsored drop before broadcast. My Xtrata's `Drop It` action hands the selected token to `/drops?drop=<tokenId>`, which opens and prefills the creation form while retaining an explicit wallet confirmation for the creator's refundable sponsorship deposit.

## SDK and ecosystem docs

- `src/PublicApp.tsx` docs module includes the `sdk-tooling` topic, which follows the same summary-first and expandable-detail pattern as other docs sections.
- `src/PublicApp.tsx` docs module includes the `ai-agent-training` topic and external AI docs links for package index + track-specific guides (`aibtc` and generic).
- `XTRATA_AGENT_SKILL.md` is the self-contained agent training reference for autonomous xtrata inscription workflows (contract API, fees, workflows, and aibtc integration).
- `docs/ai-skills/README.md` is the AI training package index and onboarding entry point.
- `docs/ai-skills/aibtc-agent-training.md` is the track-specific guide for aibtc MCP agents.
- `docs/ai-skills/generic-agent-training.md` is the track-specific guide for non-aibtc AI agents and frameworks.
- `docs/product-contract-ui-reference.md` maps first-party product ownership and UI boundaries for core, market, commerce, vault, and collection-sale contracts.
- `docs/standards/README.md` indexes protocol/product standards for third-party integration.
- `docs/standards/xtrata-collection-manifest-standard.md` defines the Xtrata Collection Manifest standard for collection identity, item mapping, provenance, reconstruction, marketplace display, validation, rights, and preservation context.
- `docs/standards/xtrata-manifest-validation.md` defines expected validator behavior, validation levels, error codes, canonicalization, signatures, and validation report shape.
- `schemas/xtrata-collection-manifest.schema.json` is the draft machine-readable schema for Xtrata Collection Manifest validation.
- `docs/standards/xtrata-manifest-templates/README.md` is the active entry point for the modular manifest template package.
- `docs/standards/xtrata-manifest-templates/00-manifest-index.json` indexes root templates, specialist folders, and shared template standards.
- `docs/standards/xtrata-manifest-templates/collections/*.json` contains collection templates for marketplace, preservation, audiovisual, and full composable use cases.
- `docs/sdk/README.md` defines SDK mission, package boundaries, and implementation posture.
- `docs/sdk/test-gates.md` defines required tests and release-quality gates.
- `docs/sdk/changelog.md` tracks completed delivery iterations.
- `docs/sdk/compatibility-matrix.md` tracks protocol/template version support and SDK readiness status.
  - Active collection-mint SDK target: `xtrata-collection-mint-v1.4` (`v1.0`/`v1.1` archived for new SDK work).
  - SDK implementation status: fully implemented and release-automated.
- `docs/sdk/quickstart-first-30-minutes.md` is the beginner onboarding path.
- `docs/sdk/quickstart-simple-mode.md` is the default onboarding path for low-friction SDK integration.
- `docs/sdk/quickstart-workflows.md` provides high-level write transaction plans for mint and market flows.
- `docs/sdk/troubleshooting.md` and `docs/sdk/migration-guide.md` capture integration operations and upgrades.
- `docs/sdk/changelog.md` and `docs/sdk/release-notes-template.md` support release operations.
- `docs/sdk/archive/` stores completed planning/history docs.
- `examples/xtrata-example-marketplace` and `examples/xtrata-example-campaign-engine` are starter integration shells.
- `docs/LEGAL/README.md` is the legal-signature implementation index for one-time wallet consent gates (public mint + collection deploy).
- `docs/LEGAL/signature-message-spec.md` defines the canonical signed message and required anti-replay/domain-binding fields.
- `docs/LEGAL/implementation-plan.md` maps the planned Pages Functions/API + frontend gate integration points.
- `docs/LEGAL/data-model-and-retention.md` defines D1 schema and audit retention rules for signature records.
- `docs/LEGAL/rollout-and-test-plan.md` defines phased rollout and verification gates before enforcement.

## Optimisation planning docs

- `OPTIMISATION/README.md` defines optimisation program goals, scope, and baseline commands.
- `OPTIMISATION/baseline-2026-02-17.md` tracks current performance/code-size baseline snapshots.
- `OPTIMISATION/identified-areas.md` lists grouped optimisation opportunities and primary targets.
- `OPTIMISATION/triage-plan.md` defines phased execution priorities and acceptance criteria.

## Tests and fixtures

- `src/lib/**/__tests__/*.test.ts` covers unit tests for protocol, viewer, network, contract, and wallet utilities.
- `src/lib/contract/__tests__/config.test.ts`, `src/lib/contract/__tests__/fungible-assets.test.ts`, and `src/lib/contract/__tests__/post-conditions.test.ts` cover generic contract-id parsing plus fungible/NFT post-condition helpers used by the new commerce and vault screens.
- `src/lib/commerce/__tests__/*.test.ts` covers commerce registry, contract-id parsing, Clarity response parsing, and transaction/read-only helper behavior.
- `src/lib/vault/__tests__/*.test.ts` covers vault registry, contract-id parsing, Clarity response parsing, and transaction/read-only helper behavior.
- `src/lib/utils/__tests__/amounts.test.ts` covers fixed-decimal SIP-010 amount parsing/formatting used by commerce and vault input handling.
- `src/home/__tests__/drops-sponsored-claim.test.ts`, `src/lib/drops/__tests__/sponsored-claim.test.ts`, `src/lib/wallet/__tests__/connect.test.ts`, and `functions/sponsor/__tests__/handler.test.ts` cover the public sponsored-only wiring, Xverse/Leather response normalization, signed free-claim inspection, status polling, exact NFT post-conditions, same-drop concurrency, and complete settlement.
- `src/lib/collection-mint/__tests__/mining-fee-guidance.test.ts` validates collection mining-fee guidance label formatting.
- `src/lib/skills/__tests__/xtrata-agent-skill.test.ts` validates the embedded AI training package (`XTRATA_AGENT_SKILL.md` + companion scripts) for required coverage and syntax checks.
- `functions/lib/__tests__/fee-guidance.test.ts` and `functions/lib/__tests__/collection-fee-guidance-route.test.ts` cover backend mining-fee estimate math and route payload behavior.
- `packages/xtrata-sdk/src/__tests__/*.test.ts` covers SDK public helper/unit behavior.
- `packages/xtrata-reconstruction/src/__tests__/*.test.ts` covers deterministic reconstruction helpers.
- `scripts/contract-variants.mjs` syncs and verifies SIP-009 trait variants for clarinet/testnet/mainnet.
- SDK smoke scripts live in `scripts/sdk/`:
  - `pack-smoke.sh` (tarball install/import validation).
  - `examples-tarball-smoke.sh` (example apps validated against packed SDK artifacts).
  - `docs-validate.mjs` (SDK docs link + command reference validation).
  - `version-check.mjs` (publish-ready version checks for SDK packages).
  - `changelog-generate.mjs` (generates `docs/sdk/changelog.md` from iteration history).
  - `release-dry-run.sh` (end-to-end release rehearsal + dry-run publish outputs).
- Xtrata AI skill companion scripts live in `scripts/`:
  - `xtrata-mint-example.js` (complete begin/upload/seal flow reference).
  - `xtrata-transfer-example.js` (ownership-checked transfer flow reference).
  - `xtrata-query-example.js` (metadata/content/read-only query reference).
- SDK CI/release workflows:
  - `.github/workflows/ci.yml` (Node 20/22 SDK gates).
  - `.github/workflows/sdk-release.yml` (release rehearsal + artifact upload).

## Update types (simple -> complex)

1) Text copy, labels, and button titles.
Files: `index.html`, `src/App.tsx`, `src/screens/MintScreen.tsx`, `src/screens/ViewerScreen.tsx`, `src/screens/MyWalletScreen.tsx`, `src/components/TokenContentPreview.tsx`, `src/PublicApp.tsx`, `src/SimplePublicHome.tsx`.
Notes: prefer in-place edits; keep strings short for tight layouts. If the copy appears on the public homepage, the effective change must be present in `index.html`.

2) Layout spacing, widths, and overall page density.
Files: `index.html`, `src/styles/app.css`, `src/App.tsx`.
Notes: use CSS variables and layout classes where available; for the homepage, update the inline CSS in `index.html`. Avoid horizontal shifts and preserve stable responsive widths.

3) Grid layout, square sizing, and preview sizing for viewer or wallet.
Files: `src/styles/app.css`, `src/screens/ViewerScreen.tsx`, `src/screens/MyWalletScreen.tsx`, `src/components/TokenCardMedia.tsx`, `src/components/TokenContentPreview.tsx`.
Notes: keep the square frame constraints in CSS and only control selection in screens.

4) Add or reorder modules/sections in the UI.
Files: `src/App.tsx`, `src/styles/app.css`.
Notes: add anchors and collapse wiring if a new module is added.

5) Contract list changes or new default contract.
Files: `src/data/contract-registry.json`, `src/lib/contract/registry.ts`, `src/lib/contract/selection.ts`.
Notes: keep contract id formatting consistent with `getContractId`.

5a) Contract read-only additions (protocol helpers or diagnostics).
Files: `docs/contract-inventory.md`, `src/lib/contract/client.ts`, `src/lib/protocol/parsers.ts`.
Notes: add helpers as read-only calls, ensure parsers and docs are updated.

6) Deploy flow UI and deploy logic updates.
Files: `src/App.tsx`, `src/lib/contract/client.ts`, `src/lib/network/stacks.ts`, `src/lib/wallet/adapter.ts`.
Notes: deploy UI lives in App; transaction building lives in contract client.

7) Wallet connect, disconnect, and session persistence changes.
Files: `src/lib/wallet/session.ts`, `src/lib/wallet/storage.ts`, `src/lib/wallet/adapter.ts`, `src/App.tsx`.
Notes: session persistence is separated from UI state and should stay that way.

8) Mint flow changes (file validation, hashing, fee logic, transaction steps).
Files: `index.html`, `src/screens/MintScreen.tsx`, `src/lib/chunking/hash.ts`, `src/lib/protocol/clarity.ts`, `src/lib/contract/client.ts`, `src/lib/wallet/adapter.ts`.
Notes: keep the three-step mint flow in MintScreen and the inline homepage flow; avoid hiding errors. User-facing recovery/resume copy must stay supportive and consistent across both surfaces.

9) Viewer data fetching, caching, and content decoding.
Files: `src/lib/viewer/queries.ts`, `src/lib/viewer/content.ts`, `src/lib/viewer/cache.ts`, `src/components/TokenCardMedia.tsx`, `src/components/TokenContentPreview.tsx`.
Notes: cache key changes must update both cache and queries.

10) Protocol parsing or contract read-only response changes.
Files: `src/lib/protocol/parsers.ts`, `src/lib/protocol/types.ts`, `src/lib/contract/read-only.ts`.
Notes: add or update tests in `src/lib/protocol/__tests__/`.

11) Network changes or new endpoint configuration.
Files: `src/lib/network/config.ts`, `src/lib/network/stacks.ts`, `src/lib/network/types.ts`.
Notes: ensure tests or guards in `src/lib/network/__tests__/` still pass.

## API keys and env notes (local + Pages)

- **Hiro API key**
  - Local dev: set `HIRO_API_KEYS` (comma/newline list) in `.env.local`; fallback supports `HIRO_API_KEY`.
  - Pages Functions: set runtime env keys for `/functions/hiro`:
    - preferred: `HIRO_API_KEYS` list
    - optional numbered fallback: `HIRO_API_KEY_1`, `HIRO_API_KEY_2`, ...
    - legacy single key: `HIRO_API_KEY`
  - On `401/403/429`, the proxy tries the next configured Hiro key automatically.
  - Optional build flag: `VITE_HIRO_API_KEY` only indicates key presence in the UI.
  - Pages note: set variables for both **Production** and **Preview** environments
    (the `*.pages.dev` URL uses Preview) to avoid 429s on preview builds.
- **BNS resolution proxies**
  - BNS name/address resolution prefers BNSv2 APIs first, then Hiro name APIs, then Explorer HTML fallback.
  - `/functions/bnsv2/[network]/[[path]].ts` proxies BNSv2 API requests.
  - Optional BNSv2 overrides: `VITE_BNSV2_API_BASE`, `VITE_BNSV2_API_BASE_MAINNET`, `VITE_BNSV2_API_BASE_TESTNET`.
  - Pages Functions runtime overrides: `BNSV2_API_BASE_MAINNET`, `BNSV2_API_BASE_TESTNET`.
  - `/functions/explorer` remains the HTML fallback path.
  - Optional Explorer overrides: `VITE_STACKS_EXPLORER_BASE`, `VITE_STACKS_EXPLORER_BASE_MAINNET`, `VITE_STACKS_EXPLORER_BASE_TESTNET`.
  - Explorer runtime override: `STACKS_EXPLORER_BASE`.
12) New media types or preview behavior.
Files: `src/components/TokenCardMedia.tsx`, `src/components/TokenContentPreview.tsx`, `src/lib/viewer/content.ts`.
Notes: keep rendering logic consistent between grid and preview.

13) SDK surface additions (types, client wrappers, reusable flows).
Files: `docs/sdk/*.md`, `packages/xtrata-sdk/**`, `src/lib/contract/**`, `src/lib/protocol/**`.
Notes: define stable interfaces and error models before UI adoption.

14) Reconstruction library work (deterministic assembly and verification).
Files: `packages/xtrata-reconstruction/**`, `src/lib/viewer/content.ts`, `src/lib/chunking/hash.ts`, `docs/sdk/compatibility-matrix.md`.
Notes: keep outputs deterministic and independently verifiable.

15) Third-party starter integrations and examples.
Files: `examples/**`, `docs/sdk/README.md`, `docs/sdk/quickstart-first-30-minutes.md`.
Notes: examples must prove end-to-end integration with minimal custom code.

16) SDK hardening and release readiness.
Files: `docs/sdk/test-gates.md`, `docs/sdk/changelog.md`, `docs/sdk/release-notes-template.md`, `packages/xtrata-sdk/**`, `packages/xtrata-reconstruction/**`, `examples/**`, `.github/workflows/ci.yml`, `.github/workflows/sdk-release.yml`.
Notes: every phase must add tests and pass defined release gates before progressing.

## Radio listening analytics (opt-in, September 2026)

The website and hosted embeds use `src/lib/radio/play-counter.ts` to observe
playback independently of audio delivery. `functions/radio/plays.ts` accepts
bounded cumulative observations into D1 after migration 011 and explicit
`RADIO_COUNTER_ENABLED=1` activation. `/radio/stats.html` uses the existing debug
sign-in to show partial, qualified, completed and repeat plays over selected
periods. These are browser-reported analytics, not verified people or votes.
Rules, privacy choices, limitations, deployment settings and testing notes are in
[Radio play counter](plans/RADIO-PLAY-COUNTER.md). Migration 012 adds permanent anonymous daily summaries. Migration 013 adds cached artist/title extraction from inscribed players and transactional current browser-like totals. `/radio/counts` is the public API; `/radio/catalogue.html` is its sortable song catalogue. The private session API is `/debug/radio-sessions`, displayed on `/radio/stats.html`. See [statistics access and rollout](plans/RADIO-STATISTICS-PUBLIC-AND-PRIVATE.md).

## Collection storage automation (opt-in, September 2026)

`COLLECTION_STORAGE_V2=1` enables verified immutable uploads and tracked manifests
following migration 010. The collection storage worker can automatically verify
sealed content twice, wait through a grace period, verify a separate recovery
copy, and remove staging bytes. Recovery previews preserve existing asset URLs.
Exceptions appear in the Storage cleanup panel; normal files need no approval.
Core chunks and recovery copies are never purged. Deployment bindings, writer
locking, recovery retention requirements and validation notes are documented in
[Collection storage automation](plans/COLLECTION-STORAGE-AUTOMATION.md).


## Collection v1.5 manager and public mint integration

New standard manager deployments use v1.5 with the exact v3.2.3 target for the
wallet network. `CollectionInventoryPanel` provides guided hash registration.
`packages/xtrata-sdk/src/collection-v15.ts` supplies strict granular fee reads and
bigint staged quotes; `CollectionMintLivePage` rechecks fees before payable steps
and validates collection receipts. SDK deployment target selection is explicit;
legacy generic workflow defaults remain unchanged. See
[implementation and activation notes](plans/COLLECTION-V1.5-CLIENT-INTEGRATION.md).

- X-Chess 2.6.0 manual deployment uses the X-Chess card in `src/deploy-console.ts`, pinned checks in `src/lib/deploy/xchess.ts`, and exact source `contracts/live/xchess-browser-house-v2.clar` (source inscription #3048). It repeats preflight at wallet opening and verifies deployed source bytes afterward. Engine #3049 is a per-match board term. See `docs/notes/xchess-2.6.0-manual-deployment.md`.

Radio catalogue thumbnails: migration 014 caches inscribed artwork, served through `/radio/artwork`; the catalogue shows lazy-loaded covers with stable placeholders. See `docs/plans/RADIO-STATISTICS-PUBLIC-AND-PRIVATE.md`.

Radio scrolling metadata includes an `ALBUM:` section after title and artist when inscription metadata supplies an album. Current JSON, legacy album strings, structured inAlbum names, and visible album labels are supported. Tracks without albums retain the existing sequence; no database migration is required.

Wallet-paid on-chain song endorsements are implemented at `/radio/endorse` with separate catalogue counts, explicit like/unlike wallet approval and optional 25-song imports. Activation requires deploying `contracts/live/xtrata-radio-likes-v1.0.clar` and configuring `RADIO_LIKES_CONTRACT`; it is disabled by default. No platform fee or automatic import. See `docs/radio/ONCHAIN-LIKES.md` for architecture, validation and deployment.

The deploy console (`web/deploy-console.html#radio-likes-deployment`) includes Radio on-chain likes v1.0 with pinned source, a fresh preflight at wallet opening, Clarity 4 deployment, and post-deployment source verification plus the Cloudflare configuration value.

The radio heart and Liked playlist read only confirmed on-chain likes for the connected mainnet wallet through `src/lib/radio/onchain-state.ts`. Heart actions open `/radio/endorse` for explicit wallet approval. Existing local favourites are retained for optional reviewed imports, with an import offer in the radio; the radio no longer writes or automatically syncs browser favourites. Wallet changes invalidate the previous wallet’s displayed state, and failed chain reads never fall back to local likes.

Radio likes migration recovery: the radio now visibly offers preserved local favourites in a dialog once per browser session, and the heart opens wallet guidance even without a selected song. Production Wrangler configuration now references the verified deployed radio likes contract; this takes effect on the next production deployment. Preview remains disabled until explicitly configured. See `docs/radio/ONCHAIN-LIKES.md` for verification and test notes.

Radio endorsement diagnostics: `/radio/endorse` includes a bounded local step log (`[radio:likes]` in the console) and visible wallet progress, distinguishing Xverse account preflight/reconnection from the actual signing request. Optional wallet progress callbacks do not change signing behavior. See the on-chain likes guide for reported timeout context and validation.

On-chain likes review shows a transaction-size-based minimum relay fee suggestion, batch total and per-song cost. It updates with the selection and remains visible during wallet approval; users choose custom fees in their wallet, with no automatic override.

Confirmed on-chain favourites now remove their matching browser-local entries on radio/endorsement state refresh. Pending imports defer cleanup; unconfirmed songs survive. Older successful imports are reconciled as well, preventing repeated import prompts.

The standalone `/radio` page now has header wallet controls showing the complete connected address, Connect/Switch wallet, and Disconnect. `src/radio-likes/wallet.ts` uses the shared wallet adapter and persisted session, refreshes on focus/storage changes, and signals the radio to reload wallet-scoped likes immediately after an action. `build:radio-wallet` generates `/radio/wallet.js` and is included in prebuild. Controls wrap on narrow screens and report errors without initiating payments. Two mocked wallet UI tests and both wallet/radio builds passed.

Catalogue on-chain totals use bounded retries per 25-song batch and preserve successful batches when another fails. Responses expose `onchain_likes_status`; the catalogue explains partial/unavailable totals and offers its existing Refresh control. Totals are global contract counts, not the current listener’s endorsement flag.

Radio album metadata: the player snapshot now includes `album`, allowing `/radio` to display an Album line alongside artist/title when supplied. Existing scrolling ticker support remains. The public catalogue displays a sortable/searchable Album column immediately after Song, including it in song details. Migration `016_radio_album.sql` adds nullable `radio_metadata.album`: NULL prompts bounded reinspection of existing immutable HTML; empty string records a completed check with no album. The report also supports inline JSON album strings, album.name and inAlbum.name. Missing albums display as unavailable rather than invented names. Validation: 19 targeted metadata/ticker/catalogue tests, radio build and relevant JavaScript lint passed.

Radio import prompts wait for a successful read of the connected wallet’s on-chain likes. No automatic popup is shown on page load. Confirmed matches are cleaned even if another transaction remains pending; manual guidance remains available while wallet state is unresolved.

Single-song radio likes/unlikes request 200 microSTX (0.0002 STX) and show a prominent custom-fee card before/during wallet approval. Batch imports keep their separately calculated suggestion. Wallet final fee control remains with the user; the UI instructs correcting a higher fee or cancelling.

Radio hearts now link directly to a selected-song endorsement review (`action=review`), using confirmed wallet state to choose like/unlike. Endorsement counts retry failed batches, retain successes, read state after transaction confirmation and refresh while visible when no review/signing is active.

Radio state exposes `likesStatus`; `/radio` uses it to distinguish loading/failure from a confirmed empty list. Failed batches retain the same wallet’s in-memory last-confirmed likes while successful batches update independently. Each failed read retries once.

Radio favourite names: metadata report and artwork reads now retain previously cached fields when an optional album/artwork refresh is pending or failed. Confirmed wallet likes can also display metadata from the radio’s already-loaded track cache, without additional media downloads or changing like membership. Eighteen catalogue/state tests, radio build and radio lint passed. A live D1 diagnostic query was denied with Cloudflare error 7403, so no live backfill was performed.

Radio reload recovery: saved-track resume publishes `nowPlaying` (title, artist, album, cover, link) before playback and emits again after starting, restoring the full-page artwork without skipping. Wallet restoration signals the radio when the observed address changes. Wallet-list consumers request catalogue metadata with `chainLikes=0`, avoiding redundant global-total reads before their own wallet-state reads; the public catalogue continues loading totals by default. Failed/partial radio likes reads become eligible for the next 15-second tick. `/radio` also exposes Refresh likes without reconnecting. Validation: 34 targeted tests, all three radio builds and radio JS lint passed.

Radio chain-read authentication: catalogue totals, wallet states, configuration and transaction confirmation now use the existing server-side Hiro API keys instead of anonymous fetches. Rejected credentials have a bounded alternate-key attempt within one timeout; safe server diagnostics expose operation/status only. Twenty targeted tests passed. See `docs/radio/ONCHAIN-LIKES.md` for live failure evidence and deployment verification.

Paid listening prototype plan: `docs/plans/RADIO-PAID-PLAYS-PROTOTYPE.md` describes a new immutable helper for atomic 50-microSTX holder payments and paid-start receipts, a recoverable local listening wallet, bounded automatic signing, durable duplicate-safe queue and optional radio UI. Offline candidate serialization measured 240–257 bytes including payment post-condition; the 200-microSTX fee/3,600-start promise remains a feasibility gate. Planning only; no deployed contract, funded wallet or enabled automatic payments.

Paid-play contract candidate implemented: `xtrata-radio-plays-v1.0.clar` and `/web/deploy-console.html#radio-plays-deployment`. Canary includes local test commands, offline 257-byte fee measurement, pinned-source/core-ABI preflight, explicit Clarity 4 publish and post-deploy source/config verification. Nine simnet and twenty canary/regression tests pass; production build passes. Not deployed; listening-wallet integration and automatic payments remain disabled. See `docs/radio/PAID-PLAYS-DEPLOYMENT.md`.

Paid-play test command: `npm run test:radio-plays` from xtrata-2.0, or npm --prefix with an absolute project path from anywhere. The runner locates both installed Vitest versions relative to itself and never downloads a runner. Canary instructions now explicitly identify the required project directory.

Music Balance integration plan (17 September 2026): `docs/plans/RADIO-MUSIC-BALANCE-INTEGRATION.md` supersedes the earlier browser subscription proposal for production planning. Recommends a local OS-protected companion with a paired native-messaging extension, `/music-balance` setup, one shared radio paid-start observer, uninterrupted free fallback, persistent opt-in/top-up policy, durable payment recovery and withdrawal before launch. Initial desktop compatibility is explicit; no code activation or new payments performed by this plan.

## Website Music Support lounge

- Public `/music/lounge`: `music/lounge.html` with `public/radio/music-hub.{js,css}` and the shared chain reader.
- Audible start identity: `src/lib/radio/audible-start.js` (select before `play()`).
- Chrome bridge: `extensions/music-support/`; exact production lounge origin only.
- Companion pairing/local consent: `scripts/wizard/music-web-bridge.mjs` and
  `music-web-approval.{html,js}`, routed by `radio-plays-server.mjs`.
- Distribution and walkthrough: `scripts/music-support/package.mjs`,
  `docs/radio/MUSIC-LOUNGE.md`. Existing native-host prototype remains separate.
- Browser integration: `scripts/radio-support/web-lounge-smoke.mjs`, simulated only.

## Desktop Music and public download hub (current)

`/music/lounge` is now the customer download/news/help hub, using
`public/radio/music-hub.{css,js}` and `music-releases.json`. The independent app
is in `desktop/music`; it embeds the local lounge and creates a separate wallet
in OS app data. No extension or Node installation is required by app users.
See `docs/radio/DESKTOP-MUSIC.md` for builds, release signing and simulated tests.
The previous web/extension player moved to `/radio/browser-lounge` as an advanced
experimental path. It is no longer the main onboarding route.
The former `/radio/lounge` address permanently redirects to `/music/lounge`.

Desktop/local playlist refreshes run automatically every three minutes. A manual
Refresh songs action explicitly bypasses the local media-service catalogue cache,
so newly indexed songs can be loaded immediately without restarting the app.

The public hub and local lounge now include a read-only live reader for confirmed
`xtrata-radio-plays-v1-0` print events. `public/radio/chain-activity.js` reads the
Hiro v2 contract-log endpoint, validates the exact contract/event schema and
renders recent 50-microSTX holder payments with catalogue metadata and explorer
links. The public site uses the existing `/hiro/mainnet` proxy; the loopback app
uses the direct public API. No wallet connection or payment authority is used.
The source distribution also includes `AI AGENT - INSTALL.md` and the reusable
`skills/xtrata-music-support-installer/SKILL.md`; the canonical agent guide is
`docs/radio/AI-MUSIC-SUPPORT-INSTALL.md`.

First desktop preview: `music-v0.1.0-preview.1` provides Apple-silicon Mac DMG/ZIP
downloads through GitHub Releases. The hub labels unsigned previews explicitly;
stable downloads retain the signed-release gate. `DESKTOP-PREVIEW-TESTING.md`
covers installation, free playback, optional support and restart checks. Its
quarantine-removal command is a checksum-gated last resort after **Open Anyway**,
and is explicitly described as bypassing Gatekeeper for that app bundle.
