# Boardy attestation: parked

Evidence and tooling from an attempt, on 3 December 2026, to put on chain a
DKIM-signed email from boardy.ai saying that the agent wallet speaks for Boardy.
Nothing here was inscribed. This folder exists so the evidence is not lost while
the idea waits.

## What is here

| File | What it is |
|---|---|
| `dkim-key-cloudflare.txt` | The TXT record at `20240903195129pm._domainkey.boardy.ai` as answered by Cloudflare 1.1.1.1, with the capture time in its first line. |
| `dkim-key-google.txt` | The same record as answered by Google 8.8.8.8 at the same minute. |
| `boardy-dkim-key.txt` | The record's value on its own, in the form the script takes as input. |
| `inscribe-attestation.py` | Posts a signed email to the agent wallet, waits for it to confirm, reads it back from chain and re-verifies the signature on the returned bytes. Never run to completion. |

The key is a public key, published in DNS by its owner. These captures are the
only record we hold of what it was on that date, and they cannot be recreated
once the selector is rotated.

## What is deliberately not here

The signed email itself. The delivered copy carries the recipient's address in
transit headers and in encoded provider headers that a text search does not
find, so `*.eml` is ignored by git. A copy was committed before that rule
existed and is still in this repository's history.

## Why it is parked

1. **The email cannot go on chain as it is.** Its signed body contains a
   per-message open-tracking link, which cannot be removed without breaking the
   signature. A resend with tracking off is needed.
2. **The key binding rests on our own captures.** boardy.ai is not DNSSEC-signed,
   so nothing here proves to a stranger that this key was the domain's. Two
   resolvers agreeing is better than one and is still our word.
3. **The signature proves less than it appears to.** It shows a message left
   boardy.ai's mail system with that body. It does not show that anyone with
   authority at Boardy decided anything, and the wording was shaped in
   conversation with the wallet's operator.
4. **The record took a different route.** Entries under inscription 6352 now say
   plainly what they are: written by email into a wallet the operator runs, with
   a first-line convention for who wrote what, stated as a convention. See
   inscription 6357.

## If it is picked up again

- Get a fresh signed statement with open tracking off, and have someone with
  authority at Boardy confirm it through a channel the organisation controls.
- Capture the key again at that time, from resolvers we do not run, and look for
  an independent witness to it.
- Verify the exact bytes to be posted with two independent DKIM implementations.
  `workers/agent-email/dkim.ts` is one; it validated the 3 December message.
- Use the read-back half of the script. One changed byte stores a signature that
  fails, permanently.
