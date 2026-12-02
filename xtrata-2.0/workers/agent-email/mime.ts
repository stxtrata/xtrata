/**
 * Getting the plain-text body out of a raw email.
 *
 * This is NOT a MIME parser and does not try to be one. It handles exactly what
 * an agent sending a structured request should be sending, and REFUSES anything
 * else with a reason the sender can act on.
 *
 * That choice is deliberate. The output of this file goes on a public chain for
 * ever, so a parser that guesses at an unfamiliar shape can permanently inscribe
 * mangled text. Refusing instead costs the sender one bounce and a retry. If the
 * range of shapes ever outgrows this, swap in postal-mime rather than widening
 * the guesswork here.
 *
 * Handled: text/plain, and multipart/* where a text/plain part exists, with
 * 7bit, 8bit, binary, quoted-printable and base64 transfer encodings, in UTF-8
 * or US-ASCII. Everything else is refused.
 */

export type ExtractResult =
  | { ok: true; text: string }
  | { ok: false; reason: string };

const HEADER_BODY_SPLIT = /\r?\n\r?\n/;

/** Unfold RFC 5322 folded headers and index them lowercased. */
const readHeaders = (block: string): Record<string, string> => {
  const unfolded = block.replace(/\r?\n[ \t]+/g, ' ');
  const headers: Record<string, string> = {};
  for (const line of unfolded.split(/\r?\n/)) {
    const match = /^([A-Za-z0-9-]+)\s*:\s*(.*)$/.exec(line);
    if (match) headers[match[1].toLowerCase()] = match[2].trim();
  }
  return headers;
};

const parameterOf = (headerValue: string, name: string): string | null => {
  // boundary="abc" or boundary=abc
  const quoted = new RegExp(`${name}\\s*=\\s*"([^"]*)"`, 'i').exec(headerValue);
  if (quoted) return quoted[1];
  const bare = new RegExp(`${name}\\s*=\\s*([^;\\s]+)`, 'i').exec(headerValue);
  return bare ? bare[1] : null;
};

const decodeQuotedPrintable = (input: string): string => {
  // Soft line breaks first, then the =XX escapes, decoded as bytes so that a
  // multi-byte UTF-8 character split across escapes survives.
  const unfolded = input.replace(/=\r?\n/g, '');
  const bytes: number[] = [];
  for (let i = 0; i < unfolded.length; i += 1) {
    const char = unfolded[i];
    if (char === '=' && /^[0-9A-Fa-f]{2}$/.test(unfolded.slice(i + 1, i + 3))) {
      bytes.push(parseInt(unfolded.slice(i + 1, i + 3), 16));
      i += 2;
    } else {
      // Non-escaped characters in QP are 7-bit by definition.
      bytes.push(char.charCodeAt(0) & 0xff);
    }
  }
  return new TextDecoder('utf-8').decode(new Uint8Array(bytes));
};

const decodeBase64 = (input: string): string => {
  const cleaned = input.replace(/\s+/g, '');
  const binary = atob(cleaned);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return new TextDecoder('utf-8').decode(bytes);
};

const decodeBody = (body: string, encoding: string): ExtractResult => {
  const enc = encoding.toLowerCase().trim();
  if (!enc || enc === '7bit' || enc === '8bit' || enc === 'binary') {
    return { ok: true, text: body };
  }
  if (enc === 'quoted-printable') {
    try {
      return { ok: true, text: decodeQuotedPrintable(body) };
    } catch {
      return { ok: false, reason: 'the quoted-printable body could not be decoded' };
    }
  }
  if (enc === 'base64') {
    try {
      return { ok: true, text: decodeBase64(body) };
    } catch {
      return { ok: false, reason: 'the base64 body could not be decoded' };
    }
  }
  return {
    ok: false,
    reason: `transfer encoding "${encoding}" is not handled. Send plain text.`
  };
};

const charsetIsUsable = (contentType: string): boolean => {
  const charset = parameterOf(contentType, 'charset');
  if (!charset) return true;
  const value = charset.toLowerCase();
  return value === 'utf-8' || value === 'utf8' || value === 'us-ascii' || value === 'ascii';
};

const MAX_DEPTH = 3;

const extractFromPart = (part: string, depth: number): ExtractResult => {
  if (depth > MAX_DEPTH) {
    return { ok: false, reason: 'the message nests parts more deeply than this handles' };
  }
  const split = part.search(HEADER_BODY_SPLIT);
  if (split === -1) {
    // A part with no header block at all: treat the whole thing as plain text.
    return { ok: true, text: part };
  }
  const headers = readHeaders(part.slice(0, split));
  const body = part.slice(split).replace(HEADER_BODY_SPLIT, '');
  const contentType = headers['content-type'] ?? 'text/plain';
  const encoding = headers['content-transfer-encoding'] ?? '';

  if (/^multipart\//i.test(contentType)) {
    const boundary = parameterOf(contentType, 'boundary');
    if (!boundary) return { ok: false, reason: 'a multipart message arrived with no boundary' };
    const segments = body.split(new RegExp(`--${boundary.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(--)?\\r?\\n?`));
    // Prefer a text/plain part. An HTML-only message is refused rather than
    // stripped of tags: stripping is guesswork and this output is permanent.
    for (const segment of segments) {
      if (!segment || !segment.trim()) continue;
      if (/content-type:\s*text\/plain/i.test(segment)) {
        return extractFromPart(segment, depth + 1);
      }
    }
    for (const segment of segments) {
      if (segment && /^multipart\//i.test(parameterOf(segment, 'content-type') ?? '')) {
        return extractFromPart(segment, depth + 1);
      }
    }
    return {
      ok: false,
      reason: 'no text/plain part found. Send the request as plain text, not HTML only.'
    };
  }

  if (!/^text\/plain/i.test(contentType)) {
    return {
      ok: false,
      reason: `content type "${contentType}" is not handled. Send plain text.`
    };
  }
  if (!charsetIsUsable(contentType)) {
    return {
      ok: false,
      reason: `character set in "${contentType}" is not handled. Send UTF-8.`
    };
  }
  return decodeBody(body, encoding);
};

export const extractPlainText = (raw: string): ExtractResult => {
  if (!raw || !raw.trim()) return { ok: false, reason: 'the message was empty' };
  return extractFromPart(raw, 0);
};
