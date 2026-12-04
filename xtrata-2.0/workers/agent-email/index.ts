/**
 * agent-email: turns an email into an inscription.
 *
 * WHY THIS EXISTS
 * ---------------
 * The /agent/* endpoint needs a POST with a bearer header. The agent it was
 * built for can read pages and search, and cannot send one. It said so plainly
 * when asked, which is the only reason this exists: "the key was never the wall,
 * the door is". Email is a door it can already walk through.
 *
 * WHAT IT DOES NOT DO
 * -------------------
 * It holds no wallet key and signs nothing. It parses an email and makes the
 * POST the sender cannot make, against the same /agent/inscribe endpoint as
 * everything else. Every spend cap, the ledger, the codecs and the signing stay
 * in that one already-tested path. This Worker is a thin adapter, and keeping it
 * thin is the point: a second place that can spend is a second place to get the
 * caps wrong.
 *
 * HOW A MESSAGE IS JUDGED
 * -----------------------
 * 1. Kill switch. 2. Sender allowlist, failing closed on a blank list.
 * 3. Size. 4. A DKIM signature from the From domain itself, verified here.
 * 5. Plain text extracted, refusing shapes it cannot read.
 * 6. The XTRATA-INSCRIBE block parsed, refusing unknown fields.
 * Only then does anything cost money.
 *
 * Step 4 is the one that authenticates. Cloudflare rejects only mail failing
 * BOTH SPF and DKIM, and its DKIM pass can be for any domain, so the allowlist
 * on its own compared two strings the sender chose. See dkim.ts for what the
 * check requires and, as importantly, what it still does not prove: a genuine
 * signature says the mail left that domain, not that the sender meant it.
 *
 * Setup, secrets and testing: workers/agent-email/README.md
 */
import { EmailMessage } from 'cloudflare:email';
import { verifyDkim } from './dkim';
import { extractPlainText } from './mime';
import { extractAddress, isAllowedSender, parseEmailPayload } from './parse';
import {
  alreadyInscribedBody,
  buildReplyRaw,
  refusalBody,
  replySubject,
  successBody
} from './reply';

/**
 * Minimal local types for the bits of the Email Workers runtime used here.
 * workers/ is outside the repo's tsconfig and @cloudflare/workers-types is not
 * a dependency, so declaring what we touch beats adding either.
 */
type ForwardableEmailMessage = {
  readonly from: string;
  readonly to: string;
  readonly headers: Headers;
  readonly raw: ReadableStream;
  readonly rawSize: number;
  setReject(reason: string): void;
  forward(rcptTo: string, headers?: Headers): Promise<void>;
  reply(message: EmailMessage): Promise<void>;
};

type Env = {
  /** Comma or space separated. Blank allows nobody. */
  AGENT_EMAIL_ALLOWED_SENDERS?: string;
  /** Bearer token for /agent/inscribe. Give the email path its own agent id. */
  AGENT_EMAIL_TOKEN?: string;
  AGENT_INSCRIBE_URL?: string;
  /** "1" stops every inscription without a code push. */
  AGENT_EMAIL_DISABLED?: string;
  /** Verified destination for anything this Worker will not act on. */
  AGENT_EMAIL_FORWARD_TO?: string;
};

/**
 * Email Routing accepts up to 25 MiB. Nothing worth inscribing arrives anywhere
 * near that, and reading a huge body wastes the Worker's CPU budget before the
 * allowlist has even been applied.
 */
const MAX_RAW_BYTES = 256 * 1024;

const inscribeUrl = (env: Env) =>
  String(env.AGENT_INSCRIBE_URL ?? 'https://xtrata.xyz/agent/inscribe');

/** Hand the message to a human when this Worker declines to act on it. */
const handOver = async (message: ForwardableEmailMessage, env: Env) => {
  const forwardTo = String(env.AGENT_EMAIL_FORWARD_TO ?? '').trim();
  if (!forwardTo) return;
  try {
    await message.forward(forwardTo);
  } catch (error) {
    // Usually means forwardTo is not a VERIFIED destination address. Failing it
    // must not mask the original outcome, but it must not be invisible either:
    // this is the last fallback, so when it fails nobody hears anything at all.
    console.error('agent-email: forward failed', {
      error: error instanceof Error ? error.message : String(error),
      forwardTo
    });
  }
};

export default {
  async email(message: ForwardableEmailMessage, env: Env): Promise<void> {
    // An email can be replied to only once per event, and a failed attempt
    // counts, so every path below sends at most one and never retries.
    let replied = false;
    const replyOnce = async (body: string) => {
      if (replied) return false;
      replied = true;
      try {
        const raw = buildReplyRaw({
          from: message.to,
          to: message.from,
          subject: replySubject(message.headers.get('subject')),
          body
        });
        await message.reply(new EmailMessage(message.to, message.from, raw));
        return true;
      } catch (error) {
        // Thrown when the incoming message has no valid DMARC result, when the
        // domains do not line up, or when the reply itself is missing a required
        // header. Logged rather than swallowed: a reply that fails silently, with
        // the forward fallback also failing, is indistinguishable from the email
        // never arriving, and that cost a debugging round trip once already.
        console.error('agent-email: reply failed', {
          error: error instanceof Error ? error.message : String(error),
          to: message.from
        });
        return false;
      }
    };

    if (String(env.AGENT_EMAIL_DISABLED ?? '').trim() === '1') {
      await handOver(message, env);
      return;
    }

    // The From header, not message.from. message.from is the envelope sender,
    // which for any platform-sent mail is a bounce mailbox nobody would think to
    // allowlist. See isAllowedSender for why the envelope is still checked.
    const senderIdentity = {
      headerFrom: message.headers.get('from'),
      envelopeFrom: message.from
    };

    if (!isAllowedSender(senderIdentity, String(env.AGENT_EMAIL_ALLOWED_SENDERS ?? ''))) {
      // Rejected rather than dropped: an allowlisted sender who later changes
      // address gets a bounce telling them so, instead of silence.
      message.setReject('Not an allowed sender for this address.');
      return;
    }

    if (message.rawSize > MAX_RAW_BYTES) {
      if (!(await replyOnce(refusalBody(`the message was ${message.rawSize} bytes, over the ${MAX_RAW_BYTES} byte limit`)))) {
        await handOver(message, env);
      }
      return;
    }

    let rawBytes: Uint8Array;
    let rawText: string;
    try {
      // raw is a single-use stream: read it exactly once. Bytes first, because
      // DKIM hashes octets and a text decode is not guaranteed to round-trip.
      rawBytes = new Uint8Array(await new Response(message.raw).arrayBuffer());
      rawText = new TextDecoder().decode(rawBytes);
    } catch {
      await handOver(message, env);
      return;
    }

    // The allowlist above matched an address the sender wrote. This is the part
    // they cannot write: a signature that verifies against the key published
    // under that address's own domain. Rejected rather than replied to, since a
    // reply to a forged sender is mail to someone who never wrote to us.
    const fromDomain = extractAddress(senderIdentity.headerFrom).split('@').slice(1).pop() ?? '';
    const dkim = await verifyDkim(rawBytes, { domain: fromDomain });
    if (!dkim.ok) {
      console.warn('agent-email: DKIM check refused a message', {
        reason: dkim.reason,
        fromDomain
      });
      message.setReject(`Sender could not be verified: ${dkim.reason}.`);
      return;
    }

    const extracted = extractPlainText(rawText);
    if (!extracted.ok) {
      if (!(await replyOnce(refusalBody(extracted.reason)))) await handOver(message, env);
      return;
    }

    const parsed = parseEmailPayload(extracted.text);
    if (!parsed.ok) {
      // A message with no marker at all is probably a person writing to this
      // address by mistake, so it goes to a human rather than getting a lecture
      // about a format they never meant to use.
      if (/no XTRATA-INSCRIBE line/.test(parsed.reason)) {
        await handOver(message, env);
        return;
      }
      if (!(await replyOnce(refusalBody(parsed.reason)))) await handOver(message, env);
      return;
    }

    const token = String(env.AGENT_EMAIL_TOKEN ?? '').trim();
    if (!token) {
      await handOver(message, env);
      return;
    }

    let response: Response;
    let body: Record<string, unknown>;
    try {
      response = await fetch(inscribeUrl(env), {
        method: 'POST',
        headers: {
          authorization: `Bearer ${token}`,
          'content-type': 'application/json'
        },
        body: JSON.stringify(parsed.payload)
      });
      body = (await response.json()) as Record<string, unknown>;
    } catch (error) {
      const detail = error instanceof Error ? error.message : 'the inscribe endpoint could not be reached';
      if (!(await replyOnce(refusalBody(detail)))) await handOver(message, env);
      return;
    }

    if (!response.ok || body.ok !== true) {
      const detail = String(body.message ?? body.error ?? `the endpoint answered ${response.status}`);
      // The endpoint's refusals are already written for an agent to read, and
      // they are the honest reason, including a cap being reached.
      if (!(await replyOnce(refusalBody(detail)))) await handOver(message, env);
      return;
    }

    // A duplicate answers ok:true with no txid, because nothing was signed. Sending
    // the success body here would report "txid: undefined" as though it worked.
    if (body.alreadyInscribed === true) {
      const sent = await replyOnce(
        alreadyInscribedBody({ tokenId: String(body.tokenId ?? '') })
      );
      if (!sent) await handOver(message, env);
      return;
    }

    const sent = await replyOnce(
      successBody({
        txid: String(body.txid ?? ''),
        codec: String(body.codec ?? ''),
        inputBytes: Number(body.inputBytes ?? 0),
        storedBytes: Number(body.storedBytes ?? 0),
        costMicroStx: String(body.costMicroStx ?? ''),
        explorer: String(body.explorer ?? '')
      })
    );
    if (!sent) {
      // The inscription happened but the sender could not be told. A human needs
      // to know, or the txid is lost to them.
      await handOver(message, env);
    }
  }
};
