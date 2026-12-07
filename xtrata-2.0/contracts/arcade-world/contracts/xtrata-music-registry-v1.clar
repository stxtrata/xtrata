;; xtrata-music-registry-v1 (not deployed)
;;
;; The record shop's catalogue with no server: songs and releases (albums, EPs) listed on chain by the people
;; who make or hold them, read straight from the chain by the inscribed shop and the radio.
;;
;; Songs     `register-song` by the inscription's creator, its current holder, or the player that holder is linked
;;           to (xtrata-listener-links-v1). Once listed, only the holder side may change it. The record is a CLAIM:
;;           the shop checks it against the file in the browser, and a curator can record a public verdict.
;; Releases  `create-release` by someone who holds (directly or through linked wallets) every track now;
;;           `update-release` keeps the id; `set-in-shop` signs it into or out of the shop.
;; Curators  (granted by the admin) hide songs and releases, add flags (explicit), record a "checked" verdict,
;;           list songs nobody has listed yet (backfill), and point at a snapshot. A holder can add flags but can
;;           never remove a curator's flag, un-hide, or keep a verdict after changing the listing.
;; Admin     two-step hand-over, grants curators, can pause holders' writes (curators and reads keep working).
;; Log       every change is appended as an event { kind, id, by, at, data }, where data is the consensus bytes of
;;           the change. head(n) = sha256(head(n-1) || to-consensus-buff?(event n)), so a client that reads the
;;           events can prove them against `get-head`, and a snapshot of the first n against `get-head-at`.
;;           Replaying the log gives exactly this contract's catalogue.
;;
;; Authority is the direct caller (contract-caller), so a contract someone is led into calling cannot act for them.
;; The core is called by literal name, one call per line, marked for scripts/make-realcore.mjs, which swaps the
;; simnet stand-in for the real core (mainnet SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v3-2-3).
;; Deploy order: xtrata-listener-links-v1, then this contract.

(define-constant INTERFACE "xtrata-music-registry/1")

(define-constant ERR-AUTH (err u200))
(define-constant ERR-NOT-SEALED (err u201))
(define-constant ERR-NO-SONG (err u202))
(define-constant ERR-NOT-HOLDER (err u203))
(define-constant ERR-EMPTY (err u204))         ;; empty title or empty track list
(define-constant ERR-NO-RELEASE (err u205))
(define-constant ERR-PAUSED (err u206))
(define-constant ERR-RANGE (err u207))         ;; seconds, flags or event number out of range
(define-constant ERR-EXISTS (err u208))        ;; a curator may list only what nobody has listed
(define-constant ERR-HASH (err u209))          ;; snapshot inscription missing, unsealed or hash mismatch

(define-constant F-HIDDEN-TRACK u1)
(define-constant F-EXPLICIT u2)
(define-constant KNOWN-FLAGS u3)
(define-constant MAX-SECONDS u10800)           ;; 3 hours; 0 = length not known

(define-data-var admin principal tx-sender)
(define-data-var pending-admin (optional principal) none)
(define-data-var paused bool false)
(define-data-var count uint u0)                ;; events
(define-data-var head (buff 32) 0x0000000000000000000000000000000000000000000000000000000000000000)
(define-data-var songs uint u0)
(define-data-var releases uint u0)
(define-data-var snapshot (optional { id: uint, hash: (buff 32), n: uint, by: principal, at: uint }) none)

(define-map Curators principal bool)
;; what the lister says
(define-map Songs uint { title: (string-utf8 64), artist: (string-utf8 48), album: (string-utf8 64), seconds: uint, flags: uint,
                         cover: (optional { id: uint, hash: (buff 32) }), by: principal, listed: bool, at: uint })
;; what curators say about it (never touched by the lister, except that re-listing clears `checked`)
(define-map Curation uint { hidden: bool, cflags: uint, checked: (optional { ok: bool, by: principal, at: uint }) })
(define-map SongIndex uint uint)               ;; n -> inscription id, in first-listed order
(define-map Releases uint { title: (string-utf8 64), artist: (string-utf8 48), tracks: (list 32 uint), cover: (optional { id: uint, hash: (buff 32) }),
                            by: principal, in-shop: bool, hidden: bool, at: uint })
(define-map Events uint { kind: (string-ascii 12), id: uint, by: principal, at: uint, data: (buff 2048) })
(define-map Heads uint (buff 32))

;; ---------------------------------------------------------------- the log

(define-private (log (kind (string-ascii 12)) (id uint) (data (buff 2048)))
  (let ((n (+ (var-get count) u1))
        (ev { kind: kind, id: id, by: contract-caller, at: stacks-block-height, data: data })
        (h (sha256 (concat (var-get head) (unwrap-panic (to-consensus-buff? ev))))))
    (map-set Events n ev) (map-set Heads n h) (var-set head h) (var-set count n)
    (print { event: kind, id: id, n: n })
    true))

;; ---------------------------------------------------------------- who may

(define-private (owner-of (id uint))
  (unwrap-panic (contract-call? .mock-xtrata-core get-owner id))) ;; @principal core
;; holding: the holder itself, or the player the holder is linked to
(define-private (holds (who principal) (id uint))
  (match (owner-of id) o (or (is-eq o who) (is-eq (contract-call? .xtrata-listener-links-v1 player-for o) who)) false))
(define-private (sealed (id uint))
  (is-eq (contract-call? .mock-xtrata-core is-inscription-sealed id) (some true))) ;; @principal core
(define-private (is-admin) (is-eq contract-caller (var-get admin)))
(define-private (is-curator) (or (is-admin) (default-to false (map-get? Curators contract-caller))))
(define-private (curation-of (id uint)) (default-to { hidden: false, cflags: u0, checked: none } (map-get? Curation id)))

;; ---------------------------------------------------------------- songs

(define-private (put-song (id uint) (title (string-utf8 64)) (artist (string-utf8 48)) (album (string-utf8 64)) (seconds uint) (flags uint)
                          (cover (optional { id: uint, hash: (buff 32) })) (first bool))
  (let ((said { title: title, artist: artist, album: album, seconds: seconds, flags: flags, cover: cover }))
    (asserts! (> (len title) u0) ERR-EMPTY)
    (asserts! (and (<= seconds MAX-SECONDS) (<= flags KNOWN-FLAGS)) ERR-RANGE)
    (asserts! (sealed id) ERR-NOT-SEALED)
    (if first
      (begin (var-set songs (+ (var-get songs) u1)) (map-set SongIndex (var-get songs) id))
      ;; the listing changed: a verdict on the old listing no longer stands
      (map-set Curation id (merge (curation-of id) { checked: none })))
    (map-set Songs id (merge said { by: contract-caller, listed: true, at: stacks-block-height }))
    (ok (log "song" id (unwrap-panic (to-consensus-buff? said))))))

(define-public (register-song (id uint) (title (string-utf8 64)) (artist (string-utf8 48)) (album (string-utf8 64)) (seconds uint) (flags uint)
                              (cover (optional { id: uint, hash: (buff 32) })))
  (let ((creator (unwrap! (contract-call? .mock-xtrata-core get-inscription-creator id) ERR-NO-SONG)) ;; @principal core
        (holder (holds contract-caller id))
        (first (is-none (map-get? Songs id))))
    (asserts! (not (var-get paused)) ERR-PAUSED)
    ;; the holder always; the creator only while nobody has listed it (a creator who sold it cannot overwrite the holder)
    (asserts! (or holder (and first (is-eq contract-caller creator))) ERR-NOT-HOLDER)
    (put-song id title artist album seconds flags cover first)))

;; Backfill: a curator lists a song nobody has listed (for example songs from before this contract).
;; It never overwrites; the holder can re-list or unlist it at any time.
(define-public (curator-register-song (id uint) (title (string-utf8 64)) (artist (string-utf8 48)) (album (string-utf8 64)) (seconds uint) (flags uint)
                                      (cover (optional { id: uint, hash: (buff 32) })))
  (begin
    (asserts! (is-curator) ERR-AUTH)
    (asserts! (is-none (map-get? Songs id)) ERR-EXISTS)
    (put-song id title artist album seconds flags cover true)))

(define-public (set-listed (id uint) (listed bool))
  (let ((s (unwrap! (map-get? Songs id) ERR-NO-SONG)))
    (asserts! (not (var-get paused)) ERR-PAUSED)
    (asserts! (holds contract-caller id) ERR-NOT-HOLDER)
    (map-set Songs id (merge s { listed: listed }))
    (ok (log (if listed "listed" "unlisted") id 0x))))

;; ---------------------------------------------------------------- releases

(define-private (check-held (id uint) (ok-so-far bool)) (and ok-so-far (holds contract-caller id)))

(define-private (release-ok (title (string-utf8 64)) (tracks (list 32 uint)))
  (begin
    (asserts! (not (var-get paused)) ERR-PAUSED)
    (asserts! (and (> (len title) u0) (> (len tracks) u0)) ERR-EMPTY)
    (asserts! (fold check-held tracks true) ERR-NOT-HOLDER)
    (ok true)))

(define-public (create-release (title (string-utf8 64)) (artist (string-utf8 48)) (tracks (list 32 uint)) (cover (optional { id: uint, hash: (buff 32) })))
  (let ((rid (+ (var-get releases) u1))
        (said { title: title, artist: artist, tracks: tracks, cover: cover }))
    (try! (release-ok title tracks))
    (map-set Releases rid (merge said { by: contract-caller, in-shop: false, hidden: false, at: stacks-block-height }))
    (var-set releases rid)
    (log "release" rid (unwrap-panic (to-consensus-buff? said)))
    (ok rid)))

;; Same id, new words or tracks (an album keeps its id as tracks are added). The maker must hold every track now.
(define-public (update-release (rid uint) (title (string-utf8 64)) (artist (string-utf8 48)) (tracks (list 32 uint)) (cover (optional { id: uint, hash: (buff 32) })))
  (let ((r (unwrap! (map-get? Releases rid) ERR-NO-RELEASE))
        (said { title: title, artist: artist, tracks: tracks, cover: cover }))
    (asserts! (is-eq contract-caller (get by r)) ERR-AUTH)
    (try! (release-ok title tracks))
    (map-set Releases rid (merge r said))
    (ok (log "release-upd" rid (unwrap-panic (to-consensus-buff? said))))))

(define-public (set-in-shop (rid uint) (in-shop bool))
  (let ((r (unwrap! (map-get? Releases rid) ERR-NO-RELEASE)))
    (asserts! (not (var-get paused)) ERR-PAUSED)
    (asserts! (is-eq contract-caller (get by r)) ERR-AUTH)
    (map-set Releases rid (merge r { in-shop: in-shop }))
    (ok (log (if in-shop "shop-in" "shop-out") rid 0x))))

;; "master moved": does the maker still hold every track (directly or through linked wallets)?
(define-private (still-held (id uint) (acc { who: principal, ok: bool }))
  (merge acc { ok: (and (get ok acc) (holds (get who acc) id)) }))
(define-read-only (release-valid (rid uint))
  (match (map-get? Releases rid) r (get ok (fold still-held (get tracks r) { who: (get by r), ok: true })) false))

;; ---------------------------------------------------------------- curators

(define-public (curate-song (id uint) (hidden bool) (cflags uint))
  (begin
    (asserts! (is-curator) ERR-AUTH)
    (asserts! (is-some (map-get? Songs id)) ERR-NO-SONG)
    (asserts! (<= cflags KNOWN-FLAGS) ERR-RANGE)
    (map-set Curation id (merge (curation-of id) { hidden: hidden, cflags: cflags }))
    (ok (log "curate" id (unwrap-panic (to-consensus-buff? { hidden: hidden, flags: cflags }))))))

;; The verdict of one full check of the listing against the file. Cleared when the listing changes.
(define-public (mark-checked (id uint) (passed bool))
  (begin
    (asserts! (is-curator) ERR-AUTH)
    (asserts! (is-some (map-get? Songs id)) ERR-NO-SONG)
    (map-set Curation id (merge (curation-of id) { checked: (some { ok: passed, by: contract-caller, at: stacks-block-height }) }))
    (ok (log "checked" id (unwrap-panic (to-consensus-buff? { ok: passed }))))))

(define-public (curate-release (rid uint) (hidden bool))
  (let ((r (unwrap! (map-get? Releases rid) ERR-NO-RELEASE)))
    (asserts! (is-curator) ERR-AUTH)
    (map-set Releases rid (merge r { hidden: hidden }))
    (ok (log "curate-rel" rid (unwrap-panic (to-consensus-buff? { hidden: hidden }))))))

;; A snapshot: an inscription holding the first n events, so a client can load them in one fetch and prove them
;; against get-head-at(n). The pointer is not part of the catalogue, so it is printed, not logged.
(define-public (set-snapshot (id uint) (hash (buff 32)) (n uint))
  (begin
    (asserts! (is-curator) ERR-AUTH)
    (asserts! (and (> n u0) (<= n (var-get count))) ERR-RANGE)
    (asserts! (sealed id) ERR-HASH)
    (asserts! (is-eq (contract-call? .mock-xtrata-core get-inscription-hash id) (some hash)) ERR-HASH) ;; @principal core
    (var-set snapshot (some { id: id, hash: hash, n: n, by: contract-caller, at: stacks-block-height }))
    (print { event: "snapshot", id: id, n: n })
    (ok true)))

;; ---------------------------------------------------------------- admin

(define-public (set-curator (who principal) (on bool))
  (begin (asserts! (is-admin) ERR-AUTH) (map-set Curators who on)
    (ok (log "curator" u0 (unwrap-panic (to-consensus-buff? { who: who, on: on }))))))

;; stops holders' writes (listing, releases); curators, admin and every read keep working
(define-public (set-paused (value bool))
  (begin (asserts! (is-admin) ERR-AUTH) (var-set paused value)
    (ok (log "paused" u0 (unwrap-panic (to-consensus-buff? { paused: value }))))))

(define-public (propose-admin (who principal))
  (begin (asserts! (is-admin) ERR-AUTH) (var-set pending-admin (some who))
    (print { event: "admin-proposed", who: who }) (ok true)))
(define-public (accept-admin)
  (begin (asserts! (is-eq (some contract-caller) (var-get pending-admin)) ERR-AUTH)
    (var-set admin contract-caller) (var-set pending-admin none)
    (ok (log "admin" u0 (unwrap-panic (to-consensus-buff? { admin: contract-caller }))))))

;; ---------------------------------------------------------------- reads

(define-read-only (get-interface) INTERFACE)
(define-read-only (get-admin) { admin: (var-get admin), pending: (var-get pending-admin), paused: (var-get paused) })
(define-read-only (is-curator-of (who principal)) (or (is-eq who (var-get admin)) (default-to false (map-get? Curators who))))
;; the listing with what curators say about it; the flags that apply are (bit-or flags cflags)
(define-read-only (get-song (id uint)) (match (map-get? Songs id) s (some (merge s (curation-of id))) none))
(define-read-only (get-song-at (n uint)) (map-get? SongIndex n))
(define-read-only (get-release (rid uint)) (map-get? Releases rid))
(define-read-only (get-counts) { events: (var-get count), songs: (var-get songs), releases: (var-get releases) })
(define-read-only (get-snapshot) (var-get snapshot))
(define-read-only (get-head) { count: (var-get count), hash: (var-get head) })
(define-read-only (get-head-at (n uint)) (map-get? Heads n))
(define-read-only (get-event (n uint)) (map-get? Events n))
(define-private (ev-at (n uint)) { n: n, ev: (map-get? Events n) })
(define-read-only (get-events (from uint))
  (map ev-at (list from (+ from u1) (+ from u2) (+ from u3) (+ from u4) (+ from u5) (+ from u6) (+ from u7) (+ from u8) (+ from u9)
                   (+ from u10) (+ from u11) (+ from u12) (+ from u13) (+ from u14) (+ from u15) (+ from u16) (+ from u17) (+ from u18) (+ from u19))))
