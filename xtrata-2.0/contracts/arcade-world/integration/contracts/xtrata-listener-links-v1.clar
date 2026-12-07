;; xtrata-listener-links-v1 (not deployed)
;;
;; "Your wallets" on chain: Stacks wallets (Xverse, Leather) joined under one Xtrata Music player
;; (the passkey's own wallet), so that songs, releases and edition copies held by any of them count
;; as the player's, with no server keeping the links.
;;
;; Every change is the SAME SIP-018 statement the radio already asks both sides to sign
;; (src/lib/listening-wallet/listener.ts `listenerData`): domain { name "xtrata.xyz/radio/listener",
;; version "1", chain-id u1 }, message { purpose, action, listener, wallet, issued }, where listener and
;; wallet are addresses written as text and issued is milliseconds. The contract rebuilds the statement
;; from its arguments, hashes it exactly as SIP-018 does, recovers who signed it and compares.
;; Anyone may submit a signed statement (it cannot be changed without breaking the signature).
;;
;;  join     both the player and the wallet sign      one player per wallet at a time, <= 10 per player
;;  leave    either side signs (wallet alone may leave listener "" = whichever player it is under)
;;  primary  both sign                                cooling-off: joined >= 7 days ago, changed <= once per 7 days
;;  hide/show either side signs                       only a listing flag: on chain every link is public
;;
;; A statement is used once (its digest is kept). It must be fresh: issued at most MAX-AGE-MS before the
;; block's time and at most 60 s after it. Players and wallets are standard addresses (never contracts:
;; a contract cannot sign). Migration: until `close-migration`, the admin may replay statements from before
;; this contract (join, leave, primary, hide/show), in order, with the freshness and cooling-off checks
;; skipped; signatures are still checked, so the admin can only record what both sides really signed.
;; After `close-migration` the admin has no power over anyone's links.

(define-constant ERR-AUTH (err u100))
(define-constant ERR-SIG (err u101))
(define-constant ERR-USED (err u102))
(define-constant ERR-STALE (err u103))
(define-constant ERR-SAME (err u104))
(define-constant ERR-TAKEN (err u105))
(define-constant ERR-FULL (err u106))          ;; a player has at most 10 wallets (the list type below)
(define-constant ERR-NOT-MEMBER (err u107))
(define-constant ERR-COOLING (err u108))
(define-constant ERR-CLOSED (err u109))
(define-constant ERR-ACTION (err u110))
(define-constant ERR-ADDR (err u111))          ;; a contract address where a wallet address is needed

(define-constant INTERFACE "xtrata-listener-links/1")
(define-constant MAX-AGE-MS u3600000)          ;; 1 hour on chain (the radio allows 15 min to sign)
(define-constant AHEAD-MS u60000)
(define-constant COOLING-S u604800)            ;; 7 days

(define-constant SIP018-PREFIX 0x534950303138)
(define-constant DOMAIN-HASH
  (sha256 (unwrap-panic (to-consensus-buff? { name: "xtrata.xyz/radio/listener", version: "1", chain-id: u1 }))))

(define-constant P-JOIN "Join this wallet to an Xtrata Music player as the same holder; that player may sign compilations of its songs; no spending permission")
(define-constant P-LEAVE "Take this wallet out of an Xtrata Music player; no spending permission")
(define-constant P-PRIMARY "Make this wallet the main name of an Xtrata Music player; no spending permission")
(define-constant P-HIDE "Hide this wallet from the public list of an Xtrata Music player; no spending permission")
(define-constant P-SHOW "Show this wallet in the public list of an Xtrata Music player; no spending permission")

(define-data-var admin principal tx-sender)
(define-data-var pending-admin (optional principal) none)
(define-data-var migrating bool true)
(define-data-var version uint u0)
(define-data-var migrating-call bool false)    ;; true only inside a migrate-* call
(define-data-var leaving principal tx-sender)  ;; scratch for the list filter in leave

(define-map Members principal { player: principal, joined-at: uint, hidden: bool })
(define-map Wallets principal (list 10 principal))
(define-map Primary principal { wallet: principal, set-at: uint, previous: (optional principal) })
(define-map Used (buff 32) bool)

;; ---------------------------------------------------------------- statements

(define-read-only (purpose-of (action (string-ascii 8)))
  (if (is-eq action "join") (some P-JOIN)
  (if (is-eq action "leave") (some P-LEAVE)
  (if (is-eq action "primary") (some P-PRIMARY)
  (if (is-eq action "hide") (some P-HIDE)
  (if (is-eq action "show") (some P-SHOW) none))))))

;; a wallet address, not a contract
(define-read-only (is-wallet (p principal))
  (match (principal-destruct? p) d (is-none (get name d)) e (is-none (get name e))))

;; an address as the text the radio signs ("" for a contract address, which never reaches a statement)
(define-read-only (text-of (p principal))
  (default-to "" (as-max-len? (unwrap-panic (to-ascii? p)) u64)))

;; The SIP-018 digest the wallets sign: sha256(prefix || sha256(domain) || sha256(message)).
(define-read-only (statement-digest (action (string-ascii 8)) (listener (string-ascii 64)) (wallet (string-ascii 64)) (issued uint))
  (match (purpose-of action)
    purpose (ok (sha256 (concat (concat SIP018-PREFIX DOMAIN-HASH)
      (sha256 (unwrap-panic (to-consensus-buff? { purpose: purpose, action: action, listener: listener, wallet: wallet, issued: issued }))))))
    ERR-ACTION))

(define-read-only (signed-by (digest (buff 32)) (sig (buff 65)) (who principal))
  (match (secp256k1-recover? digest sig) key (is-eq (principal-of? key) (ok who)) e false))

(define-private (now-ms) (* stacks-block-time u1000))
(define-private (fresh (issued uint))
  (or (var-get migrating-call)
      (and (<= issued (+ (now-ms) AHEAD-MS)) (<= (now-ms) (+ issued MAX-AGE-MS)))))

(define-private (use (digest (buff 32)))
  (begin (asserts! (is-none (map-get? Used digest)) ERR-USED) (map-set Used digest true) (ok true)))

;; `by`: who signed when one side was enough; none when both signed
(define-private (bump (event (string-ascii 16)) (player principal) (wallet principal) (by (optional principal)))
  (begin (var-set version (+ (var-get version) u1))
    (print { event: event, player: player, wallet: wallet, by: by, migrated: (var-get migrating-call), version: (var-get version) }) true))

;; ---------------------------------------------------------------- changes

(define-private (do-join (player principal) (wallet principal) (issued uint) (player-sig (buff 65)) (wallet-sig (buff 65)))
  (begin
    (asserts! (and (is-wallet player) (is-wallet wallet)) ERR-ADDR)
    (asserts! (not (is-eq player wallet)) ERR-SAME)
    (asserts! (fresh issued) ERR-STALE)
    (let ((digest (try! (statement-digest "join" (text-of player) (text-of wallet) issued)))
          (list-now (default-to (list) (map-get? Wallets player))))
      (asserts! (and (signed-by digest player-sig player) (signed-by digest wallet-sig wallet)) ERR-SIG)
      (asserts! (is-none (map-get? Members wallet)) ERR-TAKEN)
      ;; a player is never itself a wallet under another player, and a joined wallet never has wallets of its own
      (asserts! (is-none (map-get? Members player)) ERR-TAKEN)
      (asserts! (is-eq (len (default-to (list) (map-get? Wallets wallet))) u0) ERR-TAKEN)
      (try! (use digest))
      (map-set Members wallet { player: player, joined-at: stacks-block-time, hidden: false })
      (map-set Wallets player (unwrap! (as-max-len? (append list-now wallet) u10) ERR-FULL))
      (ok (bump "join" player wallet none)))))

(define-private (not-leaving (w principal)) (not (is-eq w (var-get leaving))))

;; leave: `signer` is the side that signed (the player or the wallet). `any-listener` true: the wallet signed with
;; listener "" (whichever player it is under). A wallet that leaves while it is the main name takes the main name with it.
(define-private (do-leave (wallet principal) (issued uint) (signer principal) (sig (buff 65)) (any-listener bool))
  (let ((m (unwrap! (map-get? Members wallet) ERR-NOT-MEMBER))
        (player (get player m))
        (digest (try! (statement-digest "leave" (if any-listener "" (text-of player)) (text-of wallet) issued))))
    (asserts! (or (is-eq signer wallet) (and (is-eq signer player) (not any-listener))) ERR-AUTH)
    (asserts! (fresh issued) ERR-STALE)
    (asserts! (signed-by digest sig signer) ERR-SIG)
    (try! (use digest))
    (var-set leaving wallet)
    (map-delete Members wallet)
    (map-set Wallets player (filter not-leaving (default-to (list) (map-get? Wallets player))))
    (match (map-get? Primary player) p (if (is-eq (get wallet p) wallet) (map-delete Primary player) true) true)
    (ok (bump "leave" player wallet (some signer)))))

(define-private (do-primary (player principal) (wallet principal) (issued uint) (player-sig (buff 65)) (wallet-sig (buff 65)))
  (let ((m (unwrap! (map-get? Members wallet) ERR-NOT-MEMBER)))
    (asserts! (is-eq (get player m) player) ERR-NOT-MEMBER)
    (asserts! (fresh issued) ERR-STALE)
    (let ((digest (try! (statement-digest "primary" (text-of player) (text-of wallet) issued)))
          (prev (map-get? Primary player)))
      (asserts! (and (signed-by digest player-sig player) (signed-by digest wallet-sig wallet)) ERR-SIG)
      (asserts! (or (var-get migrating-call) (>= stacks-block-time (+ (get joined-at m) COOLING-S))) ERR-COOLING)
      (asserts! (or (var-get migrating-call) (match prev p (>= stacks-block-time (+ (get set-at p) COOLING-S)) true)) ERR-COOLING)
      (try! (use digest))
      (map-set Primary player { wallet: wallet, set-at: stacks-block-time, previous: (match prev p (some (get wallet p)) none) })
      (ok (bump "primary" player wallet none)))))

(define-private (do-hidden (wallet principal) (hidden bool) (issued uint) (signer principal) (sig (buff 65)))
  (let ((m (unwrap! (map-get? Members wallet) ERR-NOT-MEMBER))
        (digest (try! (statement-digest (if hidden "hide" "show") (text-of (get player m)) (text-of wallet) issued))))
    (asserts! (or (is-eq signer wallet) (is-eq signer (get player m))) ERR-AUTH)
    (asserts! (fresh issued) ERR-STALE)
    (asserts! (signed-by digest sig signer) ERR-SIG)
    (try! (use digest))
    (map-set Members wallet (merge m { hidden: hidden }))
    (ok (bump (if hidden "hide" "show") (get player m) wallet (some signer)))))

(define-public (join (player principal) (wallet principal) (issued uint) (player-sig (buff 65)) (wallet-sig (buff 65)))
  (do-join player wallet issued player-sig wallet-sig))
(define-public (leave (wallet principal) (issued uint) (signer principal) (sig (buff 65)) (any-listener bool))
  (do-leave wallet issued signer sig any-listener))
(define-public (set-primary (player principal) (wallet principal) (issued uint) (player-sig (buff 65)) (wallet-sig (buff 65)))
  (do-primary player wallet issued player-sig wallet-sig))
(define-public (set-hidden (wallet principal) (hidden bool) (issued uint) (signer principal) (sig (buff 65)))
  (do-hidden wallet hidden issued signer sig))

;; ---------------------------------------------------------------- migration (admin, until closed)
;; Replays statements signed before this contract existed. Same checks as above except freshness and the
;; main-name cooling-off. A failed call changes nothing (the whole call is rolled back).

(define-private (migration-open)
  (begin (asserts! (is-eq contract-caller (var-get admin)) ERR-AUTH) (asserts! (var-get migrating) ERR-CLOSED) (ok (var-set migrating-call true))))

(define-public (migrate-join (player principal) (wallet principal) (issued uint) (player-sig (buff 65)) (wallet-sig (buff 65)))
  (begin (try! (migration-open))
    (let ((r (do-join player wallet issued player-sig wallet-sig))) (var-set migrating-call false) r)))
(define-public (migrate-leave (wallet principal) (issued uint) (signer principal) (sig (buff 65)) (any-listener bool))
  (begin (try! (migration-open))
    (let ((r (do-leave wallet issued signer sig any-listener))) (var-set migrating-call false) r)))
(define-public (migrate-primary (player principal) (wallet principal) (issued uint) (player-sig (buff 65)) (wallet-sig (buff 65)))
  (begin (try! (migration-open))
    (let ((r (do-primary player wallet issued player-sig wallet-sig))) (var-set migrating-call false) r)))
(define-public (migrate-hidden (wallet principal) (hidden bool) (issued uint) (signer principal) (sig (buff 65)))
  (begin (try! (migration-open))
    (let ((r (do-hidden wallet hidden issued signer sig))) (var-set migrating-call false) r)))

(define-public (close-migration)
  (begin (asserts! (is-eq contract-caller (var-get admin)) ERR-AUTH) (var-set migrating false)
    (print { event: "migration-closed", by: contract-caller }) (ok true)))

(define-public (propose-admin (who principal))
  (begin (asserts! (is-eq contract-caller (var-get admin)) ERR-AUTH) (var-set pending-admin (some who))
    (print { event: "admin-proposed", who: who }) (ok true)))
(define-public (accept-admin)
  (begin (asserts! (is-eq (some contract-caller) (var-get pending-admin)) ERR-AUTH)
    (var-set admin contract-caller) (var-set pending-admin none)
    (print { event: "admin-set", who: contract-caller }) (ok true)))

;; ---------------------------------------------------------------- reads

(define-read-only (get-interface) INTERFACE)
(define-read-only (get-admin) { admin: (var-get admin), pending: (var-get pending-admin), migrating: (var-get migrating) })
(define-read-only (get-player-of (wallet principal)) (map-get? Members wallet))
(define-read-only (get-wallets (player principal)) (default-to (list) (map-get? Wallets player)))
(define-read-only (get-primary (player principal)) (map-get? Primary player))
(define-read-only (is-used (digest (buff 32))) (default-to false (map-get? Used digest)))
(define-read-only (get-version) (var-get version))
(define-read-only (get-time) stacks-block-time)
;; The player a holder counts for: the player itself, or the player a joined wallet is under.
(define-read-only (player-for (who principal)) (match (map-get? Members who) m (get player m) who))
