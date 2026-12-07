;; mock-music-core (simnet only): the xtrata-v3-2-3 reads the music registry uses, same signatures.
(define-map Meta uint { owner: principal, creator: principal, sealed: bool })
(define-public (put (id uint) (owner principal) (creator principal) (sealed bool))
  (ok (map-set Meta id { owner: owner, creator: creator, sealed: sealed })))
(define-read-only (get-owner (id uint)) (ok (match (map-get? Meta id) m (some (get owner m)) none)))
(define-read-only (get-inscription-creator (id uint)) (match (map-get? Meta id) m (some (get creator m)) none))
(define-read-only (is-inscription-sealed (id uint)) (match (map-get? Meta id) m (some (get sealed m)) none))
