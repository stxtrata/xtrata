/**
 * Parsing an inscribe request out of an email body.
 *
 * Email is a hostile input format for this. A message from an agent arrives with
 * a greeting, a quoted copy of the previous message, a signature, and sometimes
 * the whole thing again as HTML. None of that should reach the chain, and the
 * chain is permanent, so a parser that is merely usually right is not good
 * enough: an extra line of someone's signature is inscribed for ever.
 *
 * The shape is deliberately header-like, because headers are the one convention
 * every mail client leaves alone:
 *
 *     XTRATA-INSCRIBE
 *     codec: glyph
 *     parents: 6349
 *
 *     the content to inscribe
 *     XTRATA-END
 *
 * The marker must be a line of its own, matched exactly. That is what makes a
 * quoted copy harmless: a client quoting an earlier request renders it as
 * "> XTRATA-INSCRIBE", which is not a match, so a reply chain cannot cause a
 * second inscription of something already written.
 *
 * The end marker is REQUIRED, and nothing between the two markers may look like
 * the start of a signature or a quoted message. Both rules exist for the same
 * reason: this parser used to guess where the content ended, and a wrong guess
 * is stored for ever and reported as success. Now it either reads exactly what
 * sits between the markers or it refuses and says why.
 */

export type EmailPayload = {
  text: string;
  codec?: string;
  parents?: string[];
  dependencies?: string[];
  tokenUri?: string;
};

export type ParseResult =
  | { ok: true; payload: EmailPayload }
  | { ok: false; reason: string };

export const MARKER = 'XTRATA-INSCRIBE';

/**
 * Required terminator. Content is what sits between the two markers.
 *
 * It began as optional, for senders whose mail platform appends a footer with
 * no RFC 3676 "-- " delimiter. Then two test mails showed how much arrives that
 * the sender never typed or never thinks of as content: a sign-off, four lines
 * of tracking URLs, and, when the mail has a single recipient, that recipient's
 * own address inside those URLs. Run through this parser without the marker,
 * every one of those was content. An optional guard protects only the sender
 * who remembers it, so it is no longer optional.
 */
export const END_MARKER = 'XTRATA-END';

/** Fields the sender may set. Anything else is refused rather than ignored. */
const KNOWN_FIELDS = new Set(['codec', 'parents', 'dependencies', 'tokenuri']);

const CODECS = new Set(['raw', 'deflate', 'glyph']);

/**
 * Lines that mean "everything below is the previous message".
 *
 * Content used to stop quietly at the first of these. That made an entry
 * containing an innocent "From: the field team" lose everything after it, with
 * a success reply. One of these inside the markers is now a refusal that quotes
 * the line, so the sender rewords it and nothing is cut without their knowing.
 */
const QUOTE_STARTERS: RegExp[] = [
  /^>/,
  /^On .*wrote:\s*$/i,
  /^-{2,}\s*Original Message\s*-{2,}/i,
  /^_{10,}\s*$/,
  /^From:\s/i,
  /^Sent from my /i
];

/** RFC 3676 signature delimiter: a line of exactly "-- ". */
const isSignatureDelimiter = (line: string) =>
  line === '-- ' || line.trimEnd() === '--';

const splitIds = (value: string, label: string): string[] => {
  const parts = value.split(/[\s,]+/).map((p) => p.trim()).filter(Boolean);
  for (const part of parts) {
    if (!/^\d+$/.test(part)) {
      throw new Error(`${label} must be inscription ids (numbers), got "${part}"`);
    }
  }
  if (parts.length > 50) throw new Error(`${label} takes at most 50 ids`);
  return parts;
};

export const parseEmailPayload = (body: string): ParseResult => {
  if (!body || !body.trim()) return { ok: false, reason: 'the message was empty' };

  // Normalise line endings first: email arrives CRLF, and a stray \r turns an
  // exact marker match into a near miss.
  const lines = body.replace(/\r\n?/g, '\n').split('\n');

  const markerIndex = lines.findIndex((line) => line.trim() === MARKER);
  if (markerIndex === -1) {
    return {
      ok: false,
      reason: `no ${MARKER} line found. Put ${MARKER} on a line of its own, then any fields, then a blank line, then the content.`
    };
  }

  const fields: Record<string, string> = {};
  let cursor = markerIndex + 1;
  for (; cursor < lines.length; cursor += 1) {
    const line = lines[cursor];
    if (!line.trim()) {
      cursor += 1;
      break;
    }
    const match = /^\s*([A-Za-z-]+)\s*:\s*(.*)$/.exec(line);
    if (!match) {
      return {
        ok: false,
        reason: `could not read "${line.trim()}" as a field. Fields look like "codec: glyph", and a blank line ends them.`
      };
    }
    const key = match[1].toLowerCase().replace(/-/g, '');
    if (!KNOWN_FIELDS.has(key)) {
      // Refused rather than ignored: a misspelled "parent:" that is silently
      // dropped inscribes an orphan entry, permanently, and the sender is told
      // it succeeded.
      return {
        ok: false,
        reason: `unknown field "${match[1]}". Supported: codec, parents, dependencies, tokenUri.`
      };
    }
    fields[key] = match[2].trim();
  }

  // Content is exactly what sits between here and the end marker. No end
  // marker, no inscription: guessing where the sender meant to stop is how a
  // sign-off, a footer or a recipient's address ends up on chain.
  let endIndex = -1;
  for (let i = cursor; i < lines.length; i += 1) {
    if (lines[i].trim() === END_MARKER) {
      endIndex = i;
      break;
    }
  }
  if (endIndex === -1) {
    return {
      ok: false,
      reason: `no ${END_MARKER} line found. End the content with ${END_MARKER} on a line of its own. It is required: mail arrives with sign-offs and footers after the text, and without the marker those would be inscribed with it.`
    };
  }

  const content = lines.slice(cursor, endIndex);
  const cut = content.find(
    (line) => isSignatureDelimiter(line) || QUOTE_STARTERS.some((pattern) => pattern.test(line))
  );
  if (cut !== undefined) {
    return {
      ok: false,
      reason: `the content has a line that reads as the start of a signature or a quoted message: "${cut.trim().slice(0, 60)}". Nothing was inscribed, because stopping there would store less than you wrote. Reword that line. Lines to avoid at the start: ">", "From: ", "On ... wrote:", "Sent from my ", a run of underscores, or "--" on its own.`
    };
  }

  const text = content.join('\n').trim();
  if (!text) {
    return {
      ok: false,
      reason: `found ${MARKER} but no content under it. Leave a blank line after the fields, then write what you want inscribed.`
    };
  }

  const payload: EmailPayload = { text };

  if (fields.codec) {
    const codec = fields.codec.toLowerCase();
    if (!CODECS.has(codec)) {
      return { ok: false, reason: `codec must be raw, deflate or glyph, not "${fields.codec}"` };
    }
    payload.codec = codec;
  }

  try {
    if (fields.parents) payload.parents = splitIds(fields.parents, 'parents');
    if (fields.dependencies) payload.dependencies = splitIds(fields.dependencies, 'dependencies');
  } catch (error) {
    return { ok: false, reason: error instanceof Error ? error.message : 'bad relationship ids' };
  }

  if (fields.tokenuri) {
    if (fields.tokenuri.length > 256) {
      return { ok: false, reason: 'tokenUri must be 256 characters or fewer' };
    }
    payload.tokenUri = fields.tokenuri;
  }

  return { ok: true, payload };
};

/** The bare address out of a From header: "Name <a@b>", "<a@b>" or "a@b". */
export const extractAddress = (value?: string | null): string => {
  if (!value) return '';
  const angled = /<([^<>]+)>/.exec(value);
  const raw = angled ? angled[1] : value;
  return raw.trim().replace(/^["']|["']$/g, '').toLowerCase();
};

const domainOf = (address: string): string => address.slice(address.lastIndexOf('@') + 1);

/**
 * Relaxed DMARC-style alignment: the same organisational domain, in either
 * direction. Postmark sends Boardy's mail with an envelope sender of
 * pm_bounces@pm-bounces.boardy.ai behind a From of boardy@boardy.ai.
 */
const domainsAlign = (a: string, b: string): boolean => {
  const left = domainOf(a);
  const right = domainOf(b);
  if (!left || !right) return false;
  return left === right || left.endsWith(`.${right}`) || right.endsWith(`.${left}`);
};

export type SenderIdentity = {
  /** The From header, as written. */
  headerFrom?: string | null;
  /** The envelope sender, which is Cloudflare's message.from. */
  envelopeFrom?: string | null;
};

/**
 * Senders allowed to spend, matched on the From header and not on the envelope
 * sender.
 *
 * The envelope sender looked like the obvious thing to check and was wrong. Any
 * agent sending through a mail platform has a bounce mailbox there
 * (pm_bounces@pm-bounces.boardy.ai), never the address a human would think to
 * allowlist. Checking it rejected Boardy before it reached the parser, and told
 * its platform that this address does not accept mail, which is indistinguishable
 * from the intake being down.
 *
 * The From header is the identity DMARC aligns against, and Cloudflare rejects
 * anything failing both SPF and DKIM before this Worker runs. That is not full
 * DMARC: Cloudflare's gate passes a message whose DKIM is valid for some other
 * domain, so the alignment check below is ours to make. The spend caps, not this
 * function, are what bounds the damage if it is ever beaten.
 */
export const isAllowedSender = (sender: SenderIdentity, allowList: string): boolean => {
  const headerAddress = extractAddress(sender.headerFrom);
  const envelopeAddress = extractAddress(sender.envelopeFrom);
  const identity = headerAddress || envelopeAddress;
  if (!identity) return false;

  const allowed = allowList
    .split(/[\s,]+/)
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean);
  // An empty allowlist allows nobody. A misconfigured secret must not open the
  // wallet to the internet.
  if (allowed.length === 0 || !allowed.includes(identity)) return false;

  // A From header on its own is forgeable. Requiring the envelope sender to
  // share an organisational domain with it means a forged From has to arrive
  // from the real domain's own mail infrastructure.
  if (headerAddress && envelopeAddress && headerAddress !== envelopeAddress) {
    return domainsAlign(headerAddress, envelopeAddress);
  }
  return true;
};
