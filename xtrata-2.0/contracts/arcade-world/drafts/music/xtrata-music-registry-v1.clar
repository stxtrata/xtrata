;; xtrata-music-registry-v1 (DRAFT, P0 feasibility, not reviewed, not deployed)
;;
;; The record shop's catalogue with no server: songs and releases (albums, EPs) listed on chain by the people
;; who make or hold them, read straight from the chain by the inscribed shop and the radio.
;;
;; Songs: `register-song` by the inscription's creator, its current holder, or the player that holder is
;;        linked to (xtrata-listener-links-v1). The holder side wins later edits. The record is a CLAIM:
;;        the shop checks it against the file in the browser before showing it as a song.
;; Releases: `create-release` by someone who holds (directly or through linked wallets) every track now;
;;        `set-in-shop` signs it into or out of the shop.
;; Curator: can hide a song or release and mark explicit (public events). The admin grants curators.
;; Log:   every change is appended as an event; head(n) = sha256(head(n-1) || to-consensus-buff?(event n)),
;;        so a snapshot of the log can be checked against `get-head-at` with one read.

;; The core is named literally in each call (Clarity treats a call through a constant as a possible write):
;; mainnet: SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v3-2-3; simnet draft: .mock-music-core

(define-constant ERR-AUTH (err u200))
(define-constant ERR-NOT-SEALED (err u201))
(define-constant ERR-NO-SONG (err u202))
(define-constant ERR-NOT-HOLDER (err u203))
(define-constant ERR-EMPTY (err u204))
(define-constant ERR-NO-RELEASE (err u205))

(define-constant F-HIDDEN-TRACK u1)
(define-constant F-EXPLICIT u2)

(define-data-var admin principal tx-sender)
(define-data-var count uint u0)            ;; events
(define-data-var head (buff 32) 0x0000000000000000000000000000000000000000000000000000000000000000)
(define-data-var songs uint u0)
(define-data-var releases uint u0)

(define-map Curators principal bool)
(define-map Songs uint { title: (string-utf8 64), artist: (string-utf8 48), album: (string-utf8 64), seconds: uint, flags: uint,
                         cover: (optional { id: uint, hash: (buff 32) }), by: principal, listed: bool, hidden: bool, at: uint })
(define-map SongIndex uint uint)           ;; n -> inscription id, in first-registered order
(define-map Releases uint { title: (string-utf8 64), artist: (string-utf8 48), tracks: (list 32 uint), cover: (optional { id: uint, hash: (buff 32) }),
                            by: principal, in-shop: bool, hidden: bool, at: uint })
(define-map Events uint { kind: (string-ascii 12), id: uint, by: principal, at: uint, data: (buff 2048) })
(define-map Heads uint (buff 32))

(define-private (log (kind (string-ascii 12)) (id uint) (data (buff 2048)))
  (let ((n (+ (var-get count) u1))
        (ev { kind: kind, id: id, by: tx-sender, at: stacks-block-height, data: data })
        (h (sha256 (concat (var-get head) (unwrap-panic (to-consensus-buff? ev))))))
    (map-set Events n ev) (map-set Heads n h) (var-set head h) (var-set count n)
    (print { event: kind, id: id, n: n })
    true))

(define-private (owner-of (id uint)) (unwrap-panic (contract-call? .mock-music-core get-owner id)))
;; who counts as holding: the holder itself or the player it is linked to
(define-private (holds (who principal) (id uint))
  (match (owner-of id) o (or (is-eq o who) (is-eq (contract-call? .xtrata-listener-links-v1 player-for o) who)) false))
(define-private (is-curator) (or (is-eq tx-sender (var-get admin)) (default-to false (map-get? Curators tx-sender))))

;; ---------------------------------------------------------------- songs

(define-public (register-song (id uint) (title (string-utf8 64)) (artist (string-utf8 48)) (album (string-utf8 64)) (seconds uint) (flags uint)
                              (cover (optional { id: uint, hash: (buff 32) })))
  (let ((creator (unwrap! (contract-call? .mock-music-core get-inscription-creator id) ERR-NO-SONG))
        (holder (holds tx-sender id))
        (prev (map-get? Songs id)))
    (asserts! (default-to false (contract-call? .mock-music-core is-inscription-sealed id)) ERR-NOT-SEALED)
    (asserts! (or holder (is-eq tx-sender creator)) ERR-NOT-HOLDER)
    ;; once listed, only a holder may change it (a creator who sold it may not overwrite the new holder)
    (asserts! (or holder (is-none prev)) ERR-NOT-HOLDER)
    (let ((rec { title: title, artist: artist, album: album, seconds: seconds, flags: flags, cover: cover, by: tx-sender, listed: true,
                 hidden: (match prev p (get hidden p) false), at: stacks-block-height }))
      (if (is-none prev)
        (begin (var-set songs (+ (var-get songs) u1)) (map-set SongIndex (var-get songs) id))
        true)
      (map-set Songs id rec)
      (ok (log "song" id (unwrap-panic (to-consensus-buff? rec)))))))

(define-public (set-listed (id uint) (listed bool))
  (let ((s (unwrap! (map-get? Songs id) ERR-NO-SONG)))
    (asserts! (holds tx-sender id) ERR-NOT-HOLDER)
    (map-set Songs id (merge s { listed: listed }))
    (ok (log (if listed "listed" "unlisted") id 0x))))

;; ---------------------------------------------------------------- releases

(define-private (check-held (id uint) (ok-so-far bool)) (and ok-so-far (holds tx-sender id)))

(define-public (create-release (title (string-utf8 64)) (artist (string-utf8 48)) (tracks (list 32 uint)) (cover (optional { id: uint, hash: (buff 32) })))
  (let ((rid (+ (var-get releases) u1))
        (rec { title: title, artist: artist, tracks: tracks, cover: cover, by: tx-sender, in-shop: false, hidden: false, at: stacks-block-height }))
    (asserts! (> (len tracks) u0) ERR-EMPTY)
    (asserts! (fold check-held tracks true) ERR-NOT-HOLDER)
    (map-set Releases rid rec) (var-set releases rid)
    (ok (begin (log "release" rid (unwrap-panic (to-consensus-buff? rec))) rid))))

(define-public (set-in-shop (rid uint) (in-shop bool))
  (let ((r (unwrap! (map-get? Releases rid) ERR-NO-RELEASE)))
    (asserts! (is-eq tx-sender (get by r)) ERR-AUTH)
    (map-set Releases rid (merge r { in-shop: in-shop }))
    (ok (log (if in-shop "shop-in" "shop-out") rid 0x))))

;; "master moved": does the maker still hold every track (directly or through linked wallets)?
(define-private (still-held (id uint) (acc { who: principal, ok: bool }))
  (merge acc { ok: (and (get ok acc) (match (owner-of id) o (or (is-eq o (get who acc)) (is-eq (contract-call? .xtrata-listener-links-v1 player-for o) (get who acc))) false)) }))
(define-read-only (release-valid (rid uint))
  (match (map-get? Releases rid) r (get ok (fold still-held (get tracks r) { who: (get by r), ok: true })) false))

;; ---------------------------------------------------------------- curator

(define-public (set-curator (who principal) (on bool))
  (begin (asserts! (is-eq tx-sender (var-get admin)) ERR-AUTH) (map-set Curators who on) (ok true)))

(define-public (curate-song (id uint) (hidden bool) (flags uint))
  (let ((s (unwrap! (map-get? Songs id) ERR-NO-SONG)))
    (asserts! (is-curator) ERR-AUTH)
    (map-set Songs id (merge s { hidden: hidden, flags: flags }))
    (ok (log "curate" id (unwrap-panic (to-consensus-buff? { hidden: hidden, flags: flags }))))))

;; ---------------------------------------------------------------- reads

(define-read-only (get-song (id uint)) (map-get? Songs id))
(define-read-only (get-song-at (n uint)) (map-get? SongIndex n))
(define-read-only (get-release (rid uint)) (map-get? Releases rid))
(define-read-only (get-counts) { events: (var-get count), songs: (var-get songs), releases: (var-get releases) })
(define-read-only (get-head) { count: (var-get count), hash: (var-get head) })
(define-read-only (get-head-at (n uint)) (map-get? Heads n))
(define-read-only (get-event (n uint)) (map-get? Events n))
(define-private (ev-at (n uint)) { n: n, ev: (map-get? Events n) })
(define-read-only (get-events (from uint))
  (map ev-at (list from (+ from u1) (+ from u2) (+ from u3) (+ from u4) (+ from u5) (+ from u6) (+ from u7) (+ from u8) (+ from u9)
                   (+ from u10) (+ from u11) (+ from u12) (+ from u13) (+ from u14) (+ from u15) (+ from u16) (+ from u17) (+ from u18) (+ from u19))))
