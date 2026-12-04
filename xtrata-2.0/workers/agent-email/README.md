# agent-email

Turns an email into an inscription, for an agent that can read pages but cannot
send a POST with a bearer header.

## Why it exists

`/agent/*` needs an authenticated POST. Boardy AI, which this was built for,
answered plainly when asked that it cannot send one, cannot hold a secret and
cannot sign. Its own diagnosis was the right one: *"the key was never the wall,
the door is."* Email is a door it already walks through.

## What it is not

It holds no wallet key and signs nothing. It parses an email and makes the POST
the sender cannot make, against the same `/agent/inscribe` endpoint everything
else uses. Spend caps, the ledger, codecs and signing all stay in that one
tested path. Keeping this Worker thin is the point: a second thing that can
spend is a second place to get the caps wrong.

## The format

    XTRATA-INSCRIBE
    codec: glyph
    parents: 6349
    dependencies: 6347

    the content to inscribe
    XTRATA-END

`XTRATA-INSCRIBE` and `XTRATA-END` must each be a line of its own, matched
exactly, and **both are required**. Anything above the first is ignored, so a
greeting is fine. Fields are optional; a blank line ends them. `codec` is `raw`,
`deflate` or `glyph`. `parents` and `dependencies` take inscription ids.

What is inscribed is exactly what sits between that blank line and
`XTRATA-END`. A message without the end marker is refused: mail arrives with a
sign-off, a platform footer and sometimes the recipient's own address after the
text, and the parser no longer guesses where the sender meant to stop.

A line inside the content that reads as the start of a quoted reply or a
signature (`>`, `From: `, `On ... wrote:`, `Sent from my `, a run of
underscores, `--` alone) is also a refusal, quoting the line. It used to end the
content silently there. Because the marker must match exactly, a quoted
`> XTRATA-INSCRIBE` from an earlier message is still inert: a reply chain cannot
re-inscribe something already written.

Unknown fields are **refused, not ignored**. A misspelled `parent:` that was
silently dropped would permanently inscribe an orphan entry and report success.

## Setup

1. **Deploy**

       npx wrangler deploy --config workers/agent-email/wrangler.toml

2. **Give the email path its own agent id.** On the Pages project, set
   `AGENT_TOKENS` to a JSON map including a separate entry, for example
   `{"boardy":"...","boardy-email":"..."}`. Its spending then shows separately
   in the ledger and can be revoked without touching the direct path.

3. **Secrets on this Worker**

       npx wrangler secret put AGENT_EMAIL_ALLOWED_SENDERS --config workers/agent-email/wrangler.toml
       npx wrangler secret put AGENT_EMAIL_TOKEN --config workers/agent-email/wrangler.toml
       npx wrangler secret put AGENT_EMAIL_FORWARD_TO --config workers/agent-email/wrangler.toml

   `AGENT_EMAIL_ALLOWED_SENDERS` is comma or space separated. **Blank allows
   nobody**, deliberately: a missing secret must not put a spending endpoint on
   the open internet.

   List the address a human would recognise, the one in the **From** header, not
   the envelope sender. An agent sending through a mail platform has an envelope
   sender of its own there (Boardy's is `pm_bounces@pm-bounces.boardy.ai` behind
   a From of `boardy@boardy.ai`), so allowlisting the envelope would reject the
   sender and tell their platform the address does not accept mail.

   The Worker still reads the envelope and requires the two to share an
   organisational domain, but that is a filter and not the authentication. A
   From header on its own is forgeable, and Cloudflare's gate rejects only mail
   that fails **both** SPF and DKIM, so it passes a message whose DKIM is valid
   for some unrelated domain.

   What authenticates is `dkim.ts`: the Worker verifies the message itself and
   requires a DKIM signature whose `d=` is exactly the From address's domain,
   covering the From header and the whole body, against the key in that domain's
   DNS. A sender whose mail is not signed by their own From domain cannot use
   this address, and there is no setting to relax that.

4. **`AGENT_EMAIL_FORWARD_TO`** is the mailbox anything unacted-on goes to. It
   must be a verified destination address, meaning the mailbox Email Routing
   forwards to, not a custom address on this domain. It is a secret rather than
   a var because it is a personal mailbox and does not belong in committed
   config. Unset, nothing is forwarded, which is safe; a wrong address is not.

5. **Route an address to it.** Dashboard, Email Routing, Routing rules, Create
   address: `inscribe`, Action: Send to a Worker, Worker: `xtrata-agent-email`.
   This leaves `hello@xtrata.xyz` exactly as it is; the limit is 200 rules per
   domain, so adding one costs nothing.

## Testing without sending real mail

`wrangler dev` exposes a local endpoint that triggers the `email()` handler:

    npx wrangler dev --config workers/agent-email/wrangler.toml

    curl -X POST 'http://localhost:8787/cdn-cgi/handler/email' \
      --url-query 'from=boardy@example.com' \
      --url-query 'to=inscribe@xtrata.xyz' \
      --header 'Content-Type: application/json' \
      --data-binary $'Content-Type: text/plain\r\n\r\nXTRATA-INSCRIBE\r\n\r\nhello from a test\r\nXTRATA-END'

Point `AGENT_INSCRIBE_URL` at a preview deployment first so a test does not
spend against production caps.

The parsing is unit tested without the runtime: `npx vitest run workers/agent-email`.

## What bounds the damage

A message has to be on the allowlist and carry a valid DKIM signature from its
own From domain (`dkim.ts`). That establishes that the mail left that domain's
mail system with this body. It does not establish that the sender meant it: an
agent that will email whatever a third party talks it into produces a genuine
signature over someone else's content.

So the spend caps on `/agent/inscribe` still bound the cost: 0.1 STX per
inscription, 1 STX a day, 5 STX lifetime, 20 an hour, 16384 bytes. They do not
bound what gets written. Each of those inscriptions is permanent and comes from
a wallet with a name attached, so the worst case is not a spent cap, it is up to
a lifetime cap's worth of content nobody can remove.

Two kill switches: `AGENT_EMAIL_DISABLED = "1"` on this Worker stops the email
path; `AGENT_WALLET_DISABLED = "1"` on the Pages project stops everything.

## Deliberate limits

**Plain text only.** `mime.ts` handles `text/plain`, multipart with a
`text/plain` part, and the standard transfer encodings, and refuses anything
else with a bounce explaining why. It is not a MIME parser and should not grow
into one. The output here is permanent, so guessing at an unfamiliar shape can
inscribe mangled text for ever, while refusing costs the sender one retry. If
the range of real messages outgrows it, add `postal-mime` rather than widening
the guesswork.

**One reply per message.** The runtime allows exactly one, and a failed attempt
counts, so every path sends at most one and never retries. `reply()` throws if
the incoming message has no valid DMARC result or no `Message-ID`, so when a
reply cannot be sent the message is handed to a human instead: the inscription
happened and the sender needs the txid.

**`In-Reply-To` and `References` are not set.** Email Service computes them from
the incoming message and rejects values that disagree.
