;; Paid plays, version 2 (DRAFT, testnet only until reviewed).
;; One transaction settles 1 to 25 plays. Each play is paid straight from the payer to the song's payee:
;; the current holder, or the payout address that holder has set here.
;; No custody, no treasury and NO FEE: this contract never takes STX and has no setting that could add a
;; fee. Every microSTX of the rate goes to the song's payee. The owner can change the two settings below,
;; hand the settings on (in two steps), and nothing else.
;; Every call that changes anything must be made directly (tx-sender is contract-caller), so no other
;; contract can spend, redirect earnings or change settings behind a wallet's back.
;; Core selectors are explicit: identical IDs in different cores are distinct masters.

;; ---- limits the owner cannot move ----
(define-constant RATE-MIN u50)      ;; microSTX per play: never less than version 1 paid
(define-constant RATE-MAX u10000)   ;; and never more than this, whatever the owner sets
(define-constant BATCH-MAX u25)     ;; most plays one transaction may settle
(define-constant HEAD u19)          ;; packed data before the first play: max rate (2) + source (1) + receipt (16)
(define-constant PLAY-INDEX (list u0 u1 u2 u3 u4 u5 u6 u7 u8 u9 u10 u11 u12 u13 u14 u15 u16 u17 u18 u19 u20 u21 u22 u23 u24))

;; ---- settings (owner) ----
(define-data-var owner principal tx-sender)
(define-data-var pending-owner (optional principal) none)
(define-data-var rate uint u50)    ;; microSTX the payee receives for each play
(define-data-var batch uint u1)    ;; plays a player builds up before it settles. Published, NOT enforced:
                                   ;; lowering it can never fail a settlement that is already signed.

;; ---- records ----
;; One receipt per settlement (the payer's player makes it up; it can never be used twice).
(define-map receipts {payer: principal, receipt: (buff 16)} {plays: uint, paid: uint, skipped: uint, amount: uint, rate: uint, source: uint})
(define-map totals {core: uint, id: uint} uint)   ;; paid plays of a song
(define-map earned {core: uint, id: uint} uint)   ;; microSTX paid for a song through this contract
(define-map played principal uint)                ;; paid plays an address has settled: one write per settlement
;; Where a holder wants a song's money sent. Keyed by the holder who set it, so it stops applying the
;; moment the song moves and needs no clean-up. It applies again if the song returns to that holder.
(define-map payouts {core: uint, id: uint, holder: principal} principal)

(define-read-only (get-config)
 (ok {version: u2, rate: (var-get rate), batch: (var-get batch), owner: (var-get owner), pending-owner: (var-get pending-owner),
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
;; Paid plays this address has settled through this contract (skipped plays are not counted).
(define-read-only (get-played (payer principal))
 (default-to u0 (map-get? played payer)))
;; A song's paid plays on version 1 and version 2 together, so a page asks one contract.
(define-read-only (get-total-all (core uint) (id uint))
 (+ (get-total core id)
    (contract-call? 'SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v1-0 get-total core id)))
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

;; ---- owner ----
;; Both settings at once, so a change is one event and never half applied.
(define-public (set-settings (new-rate uint) (new-batch uint))
 (begin
  (asserts! (is-eq tx-sender contract-caller) (err u100))
  (asserts! (is-eq tx-sender (var-get owner)) (err u110))
  (asserts! (and (>= new-rate RATE-MIN) (<= new-rate RATE-MAX)) (err u111))
  (asserts! (and (>= new-batch u1) (<= new-batch BATCH-MAX)) (err u112))
  (var-set rate new-rate)
  (var-set batch new-batch)
  (print {event: "radio-plays-settings", version: u2, rate: new-rate, batch: new-batch, by: tx-sender})
  (ok {rate: new-rate, batch: new-batch})))
;; Handing the settings on takes two steps: the owner proposes, and nothing changes until the proposed
;; address itself accepts. A mistyped address can therefore never lock the settings: propose again.
(define-public (set-owner (new-owner principal))
 (begin
  (asserts! (is-eq tx-sender contract-caller) (err u100))
  (asserts! (is-eq tx-sender (var-get owner)) (err u110))
  (var-set pending-owner (some new-owner))
  (print {event: "radio-plays-owner-proposed", version: u2, owner: (var-get owner), proposed: new-owner})
  (ok new-owner)))
(define-public (accept-owner)
 (begin
  (asserts! (is-eq tx-sender contract-caller) (err u100))
  (asserts! (is-eq (some tx-sender) (var-get pending-owner)) (err u116))
  (print {event: "radio-plays-owner", version: u2, owner: tx-sender, previous: (var-get owner)})
  (var-set owner tx-sender)
  (var-set pending-owner none)
  (ok tx-sender)))

;; ---- payout address (the song's current holder) ----
;; Any address: another wallet, a multi-sig, or a splitter contract that shares the money out by its own
;; rules. Only the holder, calling directly, can set or clear their own entry.
(define-private (holds (core uint) (id uint))
 (ok (asserts! (is-eq (some tx-sender) (match (get-owner core id) found found e none)) (err u115))))
(define-public (set-payout (core uint) (id uint) (payout principal))
 (begin
  (asserts! (is-eq tx-sender contract-caller) (err u100))
  (try! (holds core id))
  (map-set payouts {core: core, id: id, holder: tx-sender} payout)
  (print {event: "radio-payout-set", version: u2, core: core, id: id, holder: tx-sender, payout: payout})
  (ok payout)))
(define-public (clear-payout (core uint) (id uint))
 (begin
  (asserts! (is-eq tx-sender contract-caller) (err u100))
  (try! (holds core id))
  (print {event: "radio-payout-cleared", version: u2, core: core, id: id, holder: tx-sender})
  (ok (map-delete payouts {core: core, id: id, holder: tx-sender}))))

;; ---- settling ----
;; Who a play pays, or why it cannot be paid. Decided before any transfer, so the only transfer that can
;; fail is the payer running out of money, and that aborts the whole settlement.
;;   u104 no such song (or its core would not say); u105 the payer holds the song themselves;
;;   u113 the holder's payout address is the payer; u106 a contract holds it and has set no payout address.
(define-private (payee (core uint) (id uint))
 (match (get-owner core id)
  found (match found
   holder (if (is-eq holder tx-sender)
    {recipient: none, holder: none, why: u105}
    (match (map-get? payouts {core: core, id: id, holder: holder})
     payout (if (is-eq payout tx-sender)
      {recipient: none, holder: none, why: u113}
      {recipient: (some payout), holder: (some holder), why: u0})
     (if (match (principal-destruct? holder) d (is-some (get name d)) e true)
      {recipient: none, holder: none, why: u106}
      {recipient: (some holder), holder: (some holder), why: u0})))
   {recipient: none, holder: none, why: u104})
  e {recipient: none, holder: none, why: u104}))

;; One play of a settlement. A play that cannot be paid is reported and skipped, so one song changing
;; hands (or going into escrow) between the play and the settlement cannot block the payer's other
;; plays. `n` is the play's place in the settlement, from 0; with the receipt it names the play.
;; The same song may appear several times: each is paid and counted.
(define-private (pay-one (core uint) (id uint)
                         (state {receipt: (buff 16), rate: uint, source: uint, n: uint, paid: uint, skipped: uint, amount: uint}))
 (let ((next (merge state {n: (+ (get n state) u1)})))
  (asserts! (and (>= core u1) (<= core u3)) (err u101))
  (let ((to (payee core id)) (pay (get rate state)))
   (match (get recipient to)
    who (let ((count (+ (get-total core id) u1)))
     (try! (stx-transfer? pay tx-sender who))
     (map-set totals {core: core, id: id} count)
     (map-set earned {core: core, id: id} (+ (get-earned core id) pay))
     (print {event: "radio-paid-play", version: u2, core: core, id: id, payer: tx-sender,
      receipt: (get receipt state), n: (get n state), source: (get source state),
      recipient: who, holder: (default-to who (get holder to)), amount: pay, total: count})
     (ok (merge next {paid: (+ (get paid state) u1), amount: (+ (get amount state) pay)})))
    (begin
     (print {event: "radio-play-skipped", version: u2, core: core, id: id, payer: tx-sender,
      receipt: (get receipt state), n: (get n state), source: (get source state), why: (get why to)})
     (ok (merge next {skipped: (+ (get skipped state) u1)})))))))

;; Checks every settlement passes before any play is paid.
;; `max-rate` is the most the payer signed for: the play is paid at the CURRENT rate when that is at or
;; below it, so a rate cut never fails a settlement and a rise can never take more than was signed.
;; `source` is the payer's own label for the settlement (0 listener, 1 house, 2 artist-sponsored, the rest
;; reserved). It is carried in every event and is NOT proof of anything: go by the payer's address.
(define-private (open (receipt (buff 16)) (max-rate uint) (source uint) (plays uint))
 (begin
  (asserts! (is-eq tx-sender contract-caller) (err u100))
  (asserts! (is-eq (len receipt) u16) (err u102))
  (asserts! (is-none (map-get? receipts {payer: tx-sender, receipt: receipt})) (err u103))
  (asserts! (<= (var-get rate) max-rate) (err u107))
  (asserts! (and (>= plays u1) (<= plays BATCH-MAX)) (err u108))
  (asserts! (<= source u255) (err u114))
  (ok {receipt: receipt, rate: (var-get rate), source: source, n: u0, paid: u0, skipped: u0, amount: u0})))

(define-private (close (state {receipt: (buff 16), rate: uint, source: uint, n: uint, paid: uint, skipped: uint, amount: uint}))
 (begin
  (map-set receipts {payer: tx-sender, receipt: (get receipt state)}
   {plays: (get n state), paid: (get paid state), skipped: (get skipped state), amount: (get amount state),
    rate: (get rate state), source: (get source state)})
  (if (> (get paid state) u0)
   (map-set played tx-sender (+ (get-played tx-sender) (get paid state)))
   true)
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
(define-private (num (data (buff 144)) (from uint) (to uint))
 (buff-to-uint-be (unwrap! (as-max-len? (unwrap! (slice? data from to) u0) u16) u0)))
(define-private (step-packed (i uint)
                             (acc (response {data: (buff 144), state: {receipt: (buff 16), rate: uint, source: uint, n: uint, paid: uint, skipped: uint, amount: uint}} uint)))
 (let ((a (try! acc)) (at (+ HEAD (* i u5))))
  (ok (merge a {state: (try! (pay-one (num (get data a) at (+ at u1)) (num (get data a) (+ at u1) (+ at u5)) (get state a)))}))))
(define-public (settle-packed (data (buff 144)))
 (let ((size (len data)))
  (asserts! (and (>= size HEAD) (is-eq (mod (- size HEAD) u5) u0)) (err u109))
  (let ((plays (/ (- size HEAD) u5))
        (state (try! (open (unwrap! (as-max-len? (unwrap! (slice? data u3 HEAD) (err u109)) u16) (err u109))
                           (num data u0 u2) (num data u2 u3) plays))))
   (close (get state (try! (fold step-packed (unwrap! (slice? PLAY-INDEX u0 plays) (err u108)) (ok {data: data, state: state}))))))))
