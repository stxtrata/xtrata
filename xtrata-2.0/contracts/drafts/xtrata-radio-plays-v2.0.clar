;; Paid plays, version 2 (DRAFT, testnet only until reviewed).
;; One transaction settles one or several plays. Each play is paid straight from the payer to whoever the
;; song pays right now: its current holder, or the payout address that holder set. The rate is a setting
;; the owner can change within fixed limits.
;; No custody, no treasury and no fee: money only ever moves straight from the payer to a song's payee,
;; every microSTX of the rate goes to that payee, and nothing here could add a fee or move money out. The
;; owner can change the two settings below and hand ownership on, and nothing else.
;; Core selectors are explicit: identical IDs in different cores are distinct masters.

;; ---- limits the owner cannot move ----
(define-constant RATE-MIN u50)      ;; microSTX per play: never less than version 1 paid
(define-constant RATE-MAX u10000)   ;; and never more than this, whatever the owner sets
(define-constant BATCH-MAX u25)     ;; most plays one transaction may settle
(define-constant SLOTS (list u0 u1 u2 u3 u4 u5 u6 u7 u8 u9 u10 u11 u12 u13 u14 u15 u16 u17 u18 u19 u20 u21 u22 u23 u24))

;; ---- settings (owner) ----
(define-data-var owner principal tx-sender)
(define-data-var proposed-owner (optional principal) none)
(define-data-var rate uint u50)    ;; microSTX the song's payee receives for each play
;; Plays a player builds up before it settles: 1 = pay every play, as version 1 did. Published for players
;; to follow and NOT enforced here, so lowering it can never fail a settlement that is already signed.
(define-data-var batch uint u1)

;; ---- records ----
;; One receipt per settlement (the payer's player makes it up; it can never be used twice).
(define-map receipts {payer: principal, receipt: (buff 16)} {plays: uint, paid: uint, skipped: uint, amount: uint, rate: uint, source: uint})
(define-map totals {core: uint, id: uint} uint)   ;; paid plays of a song
(define-map earned {core: uint, id: uint} uint)   ;; microSTX paid for a song through this contract
(define-map played principal uint)                ;; paid plays an address has settled (one write per settlement)
;; Where a song's money goes while `holder` holds it. Keyed by the holder, so an entry stops applying the
;; moment the song moves, with no clean-up, and the new holder can set their own.
(define-map payouts {core: uint, id: uint, holder: principal} principal)

(define-read-only (get-config)
 (ok {version: u2, rate: (var-get rate), batch: (var-get batch), owner: (var-get owner), proposed-owner: (var-get proposed-owner),
  rate-min: RATE-MIN, rate-max: RATE-MAX, batch-max: BATCH-MAX, receipt-bytes: u16,
  core-1: 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v1-1-1,
  core-2: 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v2-1-0,
  core-3: 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v3-2-3,
  plays-v1: 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v1-0}))
(define-read-only (get-receipt (payer principal) (receipt (buff 16)))
 (map-get? receipts {payer: payer, receipt: receipt}))
(define-read-only (get-total (core uint) (id uint))
 (default-to u0 (map-get? totals {core: core, id: id})))
(define-read-only (get-earned (core uint) (id uint))
 (default-to u0 (map-get? earned {core: core, id: id})))
;; Paid plays this address has settled through this contract (version 1 plays are not in it).
(define-read-only (get-played (payer principal))
 (default-to u0 (map-get? played payer)))
;; A song's paid plays in this contract plus version 1's count for it, so a page asks one contract.
(define-read-only (get-total-all (core uint) (id uint))
 (+ (get-total core id) (contract-call? 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v1-0 get-total core id)))
(define-read-only (get-payout (core uint) (id uint) (holder principal))
 (map-get? payouts {core: core, id: id, holder: holder}))
(define-read-only (get-owner (core uint) (id uint))
 (if (is-eq core u3)
  (contract-call? 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v3-2-3 get-owner id)
  (if (is-eq core u2)
   (contract-call? 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v2-1-0 get-owner id)
   (if (is-eq core u1)
    (contract-call? 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v1-1-1 get-owner id)
    (err u101)))))
;; Who a play of this song pays if `payer` settles it now, or why it cannot be paid:
;;   u104 no such song (or its core would not say); u105 the payer holds the song themselves;
;;   u106 a contract holds it and has set no payout address (so plays never pay into a market's escrow);
;;   u113 the payout address is the payer (a transfer to yourself fails, and must not sink a settlement).
;; The settlement uses exactly this, so a player can ask before it signs.
(define-read-only (get-payee (core uint) (id uint) (payer principal))
 (match (get-owner core id)
  found (match found
   holder (if (is-eq holder payer)
    {holder: found, recipient: none, why: u105}
    (match (map-get? payouts {core: core, id: id, holder: holder})
     to (if (is-eq to payer)
      {holder: found, recipient: none, why: u113}
      {holder: found, recipient: (some to), why: u0})
     (if (match (principal-destruct? holder) d (is-some (get name d)) e true)
      {holder: found, recipient: none, why: u106}
      {holder: found, recipient: found, why: u0})))
   {holder: none, recipient: none, why: u104})
  e {holder: none, recipient: none, why: u104}))

;; ---- owner ----
;; Owner calls are made directly, never through another contract (u100), so no contract the owner happens
;; to call can change the settings or propose a new owner behind their back.
(define-private (owner-only)
 (begin
  (asserts! (is-eq tx-sender contract-caller) (err u100))
  (ok (asserts! (is-eq tx-sender (var-get owner)) (err u110)))))
;; Both settings at once, so a change is one event and never half applied.
(define-public (set-settings (new-rate uint) (new-batch uint))
 (begin
  (try! (owner-only))
  (asserts! (and (>= new-rate RATE-MIN) (<= new-rate RATE-MAX)) (err u111))
  (asserts! (and (>= new-batch u1) (<= new-batch BATCH-MAX)) (err u112))
  (var-set rate new-rate)
  (var-set batch new-batch)
  (print {event: "radio-plays-settings", version: u2, rate: new-rate, batch: new-batch, by: tx-sender})
  (ok {rate: new-rate, batch: new-batch})))
;; Handover takes two steps: the owner proposes, and nothing changes until the new owner accepts, so one
;; mistyped address can never lock the settings for good. Proposing yourself withdraws a proposal.
(define-public (set-owner (new-owner principal))
 (begin
  (try! (owner-only))
  (var-set proposed-owner (if (is-eq new-owner tx-sender) none (some new-owner)))
  (print {event: "radio-plays-owner-proposed", version: u2, owner: tx-sender, proposed: (var-get proposed-owner), by: tx-sender})
  (ok new-owner)))
(define-public (accept-owner)
 (let ((previous (var-get owner)))
  (asserts! (is-eq tx-sender contract-caller) (err u100))
  (asserts! (is-eq (some tx-sender) (var-get proposed-owner)) (err u115))
  (var-set owner tx-sender)
  (var-set proposed-owner none)
  (print {event: "radio-plays-owner", version: u2, owner: tx-sender, previous: previous})
  (ok tx-sender)))

;; ---- payout address (the song's current holder) ----
;; Only whoever holds the song now, and only by calling this contract directly (u100): no other contract
;; can redirect a wallet's earnings behind its back. u104 no such song; u114 not its holder.
(define-private (holder-only (core uint) (id uint))
 (begin
  (asserts! (is-eq tx-sender contract-caller) (err u100))
  (asserts! (is-eq tx-sender (unwrap! (try! (get-owner core id)) (err u104))) (err u114))
  (ok tx-sender)))
;; `to` may be any address: another wallet, a multi-sig, or a splitter contract that shares the money out.
(define-public (set-payout (core uint) (id uint) (to principal))
 (let ((holder (try! (holder-only core id))))
  (map-set payouts {core: core, id: id, holder: holder} to)
  (print {event: "radio-payout-set", version: u2, core: core, id: id, holder: holder, payout: to})
  (ok to)))
;; If a song comes back to an earlier holder, the entry they left applies again; this removes it.
(define-public (clear-payout (core uint) (id uint))
 (let ((holder (try! (holder-only core id))))
  (map-delete payouts {core: core, id: id, holder: holder})
  (print {event: "radio-payout-cleared", version: u2, core: core, id: id, holder: holder})
  (ok true)))

;; ---- settling ----
;; One play of a settlement. A play that cannot be paid is reported and skipped, never fatal, so one song
;; changing hands (or going into escrow, or pointing its payout at the payer) between the play and the
;; settlement cannot block the payer's other plays. The payee is checked before the transfer, so the one
;; transfer failure left is the payer running out of money part-way: that aborts the whole settlement
;; (err u1: nothing recorded, receipt unused) and the same plays can be settled after a top-up.
;; `n` is the play's place in the settlement, from 0; with the receipt it names the play.
(define-private (pay-one (core uint) (id uint)
                         (state {receipt: (buff 16), rate: uint, source: uint, n: uint, paid: uint, skipped: uint, amount: uint}))
 (let ((to (get-payee core id tx-sender)) (pay (get rate state)) (next (merge state {n: (+ (get n state) u1)})))
  (asserts! (and (>= core u1) (<= core u3)) (err u101))
  (match (get recipient to)
   who (let ((count (+ (get-total core id) u1)))
    (try! (stx-transfer? pay tx-sender who))
    (map-set totals {core: core, id: id} count)
    (map-set earned {core: core, id: id} (+ (get-earned core id) pay))
    (print {event: "radio-paid-play", version: u2, core: core, id: id, payer: tx-sender, source: (get source state),
     receipt: (get receipt state), n: (get n state), holder: (default-to who (get holder to)), recipient: who, amount: pay, total: count})
    (ok (merge next {paid: (+ (get paid state) u1), amount: (+ (get amount state) pay)})))
   (begin
    (print {event: "radio-play-skipped", version: u2, core: core, id: id, payer: tx-sender, source: (get source state),
     receipt: (get receipt state), n: (get n state), why: (get why to)})
    (ok (merge next {skipped: (+ (get skipped state) u1)}))))))

;; Checks every settlement passes before any play is paid.
;; `max-rate` is the most per play the payer signed for. The current rate is paid when it is at or below
;; that, so a rate cut never fails a settlement; a rise above it pays nothing (u107) until the payer agrees.
;; `source` is a label the payer declares, not proof: 0 listener, 1 house, 2 artist-sponsored, the rest
;; reserved. Anything that must leave house plays out goes by the house wallet's address.
(define-private (open (receipt (buff 16)) (max-rate uint) (source uint) (plays uint))
 (begin
  (asserts! (is-eq tx-sender contract-caller) (err u100))
  (asserts! (is-eq (len receipt) u16) (err u102))
  (asserts! (is-none (map-get? receipts {payer: tx-sender, receipt: receipt})) (err u103))
  (asserts! (<= (var-get rate) max-rate) (err u107))
  (asserts! (and (>= plays u1) (<= plays BATCH-MAX)) (err u108))
  (asserts! (<= source u255) (err u116))
  (ok {receipt: receipt, rate: (var-get rate), source: source, n: u0, paid: u0, skipped: u0, amount: u0})))

(define-private (close (state {receipt: (buff 16), rate: uint, source: uint, n: uint, paid: uint, skipped: uint, amount: uint}))
 (begin
  (map-set receipts {payer: tx-sender, receipt: (get receipt state)}
   {plays: (get n state), paid: (get paid state), skipped: (get skipped state), amount: (get amount state), rate: (get rate state), source: (get source state)})
  (map-set played tx-sender (+ (get-played tx-sender) (get paid state)))
  (ok {paid: (get paid state), skipped: (get skipped state), amount: (get amount state)})))

;; ---- settle, written out: easy to read in an explorer, but a bigger transaction ----
(define-private (step (p {core: uint, id: uint})
                      (acc (response {receipt: (buff 16), rate: uint, source: uint, n: uint, paid: uint, skipped: uint, amount: uint} uint)))
 (pay-one (get core p) (get id p) (try! acc)))
(define-public (settle (plays (list 25 {core: uint, id: uint})) (receipt (buff 16)) (max-rate uint) (source uint))
 (close (try! (fold step plays (open receipt max-rate source (len plays))))))

;; ---- settle, packed: the same thing in the fewest bytes, so the network fee stays small ----
;; data = max rate (2 bytes, big-endian) + source (1 byte) + receipt (16 bytes) + one 5-byte entry per play:
;;        core (1 byte) + song id (4 bytes, big-endian). So 24 bytes for one play, 144 for twenty-five.
;; The header alone is a settlement of no plays (u108, as an empty list is). Anything shorter, or with part of
;; an entry left over, is malformed (u109).
(define-private (num (data (buff 144)) (from uint) (to uint))
 (buff-to-uint-be (unwrap! (as-max-len? (unwrap! (slice? data from to) u0) u16) u0)))
(define-private (step-packed (i uint)
                             (acc (response {data: (buff 144), state: {receipt: (buff 16), rate: uint, source: uint, n: uint, paid: uint, skipped: uint, amount: uint}} uint)))
 (let ((a (try! acc)) (at (+ u19 (* i u5))))
  (ok (merge a {state: (try! (pay-one (num (get data a) at (+ at u1)) (num (get data a) (+ at u1) (+ at u5)) (get state a)))}))))
(define-public (settle-packed (data (buff 144)))
 (let ((size (len data)) (plays (if (>= (len data) u19) (/ (- (len data) u19) u5) u0)))
  (asserts! (and (>= size u19) (is-eq size (+ u19 (* plays u5)))) (err u109))
  (let ((state (try! (open (unwrap! (as-max-len? (unwrap! (slice? data u3 u19) (err u109)) u16) (err u109)) (num data u0 u2) (num data u2 u3) plays))))
   (close (get state (try! (fold step-packed (unwrap! (slice? SLOTS u0 plays) (err u109)) (ok {data: data, state: state}))))))))
