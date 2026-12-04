/**
 * DKIM verification for inbound mail, done here rather than trusted upstream.
 *
 * WHY THIS EXISTS
 * ---------------
 * Email Routing only rejects a message that fails BOTH SPF and DKIM, and its
 * DKIM check passes for a signature from ANY domain. So a message with a forged
 * From, an envelope sender on a look-alike of the same organisational domain,
 * and a valid signature for the attacker's own domain got through the gate, and
 * the allowlist that followed compared two strings the attacker chose.
 *
 * The only thing a stranger cannot produce is a signature that verifies against
 * the key published under the From domain itself. So that is what is required:
 * a DKIM-Signature whose d= is exactly the From address's domain, covering the
 * From header and the whole body, verifying against that domain's own DNS.
 *
 * WHAT IT DELIBERATELY REFUSES
 * ----------------------------
 * - d= that is not exactly the From domain. No organisational-domain matching:
 *   that needs a public-suffix list, and guessing at one is how "ai" or
 *   "co.uk" ends up accepted as a parent.
 * - An l= tag. It signs only a prefix of the body, so anything can be appended
 *   after it, and the appended part is what would be inscribed.
 * - A signature that does not cover From, or a message with two From headers.
 * - Anything but rsa-sha256, and keys under 1024 bits.
 * - A signature past its own x= expiry.
 * Every failure is a refusal. There is no switch to turn this off: a bypass on
 * a spending path is the bug this file was written to remove.
 *
 * WHAT IT DOES NOT PROVE
 * ----------------------
 * That the sender MEANT it. A valid signature says the message left that
 * domain's mail system with this body. If the sender is an agent that will
 * email whatever a third party talks it into, the signature is genuine and the
 * content is still someone else's. The spend caps bound the cost of that; they
 * do not bound what gets written.
 */

export type DkimResult =
  | { ok: true; domain: string; selector: string }
  | { ok: false; reason: string };

/** Returns each TXT record at `name` as one string, quoted chunks already joined. */
export type TxtResolver = (name: string) => Promise<string[]>;

const CRLF = '\r\n';
/** Bounds the work a message stuffed with signatures can cause. */
const MAX_SIGNATURES = 8;
const MIN_RSA_BITS = 1024;

/* ------------------------------------------------------------------ *
 * Bytes. DKIM hashes octets, so the message is carried as a binary
 * string (one char per byte) and never decoded as text.
 * ------------------------------------------------------------------ */

export const bytesToBinary = (bytes: Uint8Array) => {
  let out = '';
  const step = 0x8000;
  for (let i = 0; i < bytes.length; i += step) {
    out += String.fromCharCode(...bytes.subarray(i, i + step));
  }
  return out;
};

const binaryToBytes = (text: string) => {
  const out = new Uint8Array(text.length);
  for (let i = 0; i < text.length; i += 1) out[i] = text.charCodeAt(i) & 0xff;
  return out;
};

const base64ToBytes = (value: string): Uint8Array | null => {
  const clean = value.replace(/\s+/g, '');
  if (!clean || !/^[A-Za-z0-9+/]+={0,2}$/.test(clean)) return null;
  try {
    return binaryToBytes(atob(clean));
  } catch {
    return null;
  }
};

const bytesToBase64 = (bytes: Uint8Array) => btoa(bytesToBinary(bytes));

/* ------------------------------------------------------------------ *
 * Message structure
 * ------------------------------------------------------------------ */

type HeaderField = { name: string; raw: string };

export const splitMessage = (binary: string) => {
  // Mail in transit is CRLF. A bare LF is normalised so a message that lost
  // its CRs in handling fails on the hash, not on the parse.
  const normal = binary.replace(/\r?\n/g, CRLF);
  const boundary = normal.indexOf(CRLF + CRLF);
  const headerBlock = boundary === -1 ? normal : normal.slice(0, boundary);
  const body = boundary === -1 ? '' : normal.slice(boundary + 4);

  const fields: HeaderField[] = [];
  for (const line of headerBlock.split(CRLF)) {
    if (/^[ \t]/.test(line) && fields.length > 0) {
      fields[fields.length - 1].raw += CRLF + line;
      continue;
    }
    const colon = line.indexOf(':');
    if (colon <= 0) continue;
    fields.push({ name: line.slice(0, colon).trim().toLowerCase(), raw: line });
  }
  return { fields, body };
};

const canonHeader = (field: HeaderField, mode: 'simple' | 'relaxed') => {
  if (mode === 'simple') return field.raw;
  const colon = field.raw.indexOf(':');
  const value = field.raw
    .slice(colon + 1)
    .replace(/\r\n/g, '')
    .replace(/[ \t]+/g, ' ')
    .trim();
  return `${field.name}:${value}`;
};

const canonBody = (body: string, mode: 'simple' | 'relaxed') => {
  let lines = body.split(CRLF);
  if (mode === 'relaxed') {
    lines = lines.map((line) => line.replace(/[ \t]+$/, '').replace(/[ \t]+/g, ' '));
  }
  while (lines.length > 0 && lines[lines.length - 1] === '') lines.pop();
  // An empty body is CRLF under simple and nothing at all under relaxed.
  if (lines.length === 0) return mode === 'simple' ? CRLF : '';
  return lines.join(CRLF) + CRLF;
};

const parseTags = (value: string) => {
  const tags = new Map<string, string>();
  for (const part of value.replace(/\r\n/g, '').split(';')) {
    const eq = part.indexOf('=');
    if (eq === -1) continue;
    const key = part.slice(0, eq).trim().toLowerCase();
    if (key && !tags.has(key)) tags.set(key, part.slice(eq + 1).trim());
  }
  return tags;
};

/**
 * The signature header as it was when signed: identical, with the value of b=
 * removed. Done tag by tag rather than by pattern, because "b=" can also be the
 * tail of a folded base64 value in bh= and a pattern would cut that instead.
 */
const withEmptySignature = (raw: string) => {
  const colon = raw.indexOf(':');
  const parts = raw.slice(colon + 1).split(';');
  const emptied = parts.map((part) => {
    const match = /^(\s*b\s*=)/i.exec(part);
    return match ? match[1] : part;
  });
  return raw.slice(0, colon + 1) + emptied.join(';');
};

/* ------------------------------------------------------------------ *
 * Key lookup
 * ------------------------------------------------------------------ */

const unquoteTxt = (data: string) => {
  const chunks = [...data.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);
  return chunks.length > 0 ? chunks.join('') : data;
};

/** DNS over HTTPS, because a Worker has no resolver of its own to ask. */
export const dohResolveTxt: TxtResolver = async (name) => {
  const response = await fetch(
    `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=TXT`,
    { headers: { accept: 'application/dns-json' } }
  );
  if (!response.ok) throw new Error(`DNS lookup answered ${response.status}`);
  const json = (await response.json()) as {
    Answer?: Array<{ type?: number; data?: string }>;
  };
  return (json.Answer ?? [])
    .filter((answer) => answer.type === 16 && typeof answer.data === 'string')
    .map((answer) => unquoteTxt(String(answer.data)));
};

const importKey = async (record: string) => {
  const tags = parseTags(record);
  const version = tags.get('v');
  if (version && version !== 'DKIM1') return null;
  const type = tags.get('k');
  if (type && type.toLowerCase() !== 'rsa') return null;
  const der = base64ToBytes(tags.get('p') ?? '');
  if (!der) return null; // an empty p= is a revoked key
  try {
    const key = await crypto.subtle.importKey(
      'spki',
      der,
      { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
      false,
      ['verify']
    );
    const bits = (key.algorithm as { modulusLength?: number }).modulusLength ?? 0;
    return bits >= MIN_RSA_BITS ? key : null;
  } catch {
    return null;
  }
};

/* ------------------------------------------------------------------ *
 * Verification
 * ------------------------------------------------------------------ */

export const verifyDkim = async (
  rawBytes: Uint8Array,
  options: { domain: string; resolveTxt?: TxtResolver; now?: number }
): Promise<DkimResult> => {
  const domain = options.domain.trim().toLowerCase();
  if (!domain) return { ok: false, reason: 'no From domain to check against' };
  const resolveTxt = options.resolveTxt ?? dohResolveTxt;
  const nowSeconds = Math.floor((options.now ?? Date.now()) / 1000);

  const { fields, body } = splitMessage(bytesToBinary(rawBytes));

  if (fields.filter((field) => field.name === 'from').length !== 1) {
    return { ok: false, reason: 'the message must carry exactly one From header' };
  }

  const signatures = fields.filter((field) => field.name === 'dkim-signature');
  if (signatures.length === 0) {
    return { ok: false, reason: 'the message carries no DKIM signature' };
  }

  // The reason reported is the one from the signature that got furthest, so a
  // near miss on the right domain is not hidden behind "wrong domain" from an
  // unrelated forwarder's signature.
  let reason = `no DKIM signature for ${domain}`;

  for (const signature of signatures.slice(0, MAX_SIGNATURES)) {
    const tags = parseTags(signature.raw.slice(signature.raw.indexOf(':') + 1));
    if ((tags.get('d') ?? '').toLowerCase() !== domain) continue;

    if (tags.get('v') !== '1') {
      reason = 'unsupported DKIM version';
      continue;
    }
    if ((tags.get('a') ?? '').toLowerCase() !== 'rsa-sha256') {
      reason = 'only rsa-sha256 signatures are accepted';
      continue;
    }
    if (tags.has('l')) {
      reason = 'the signature covers only part of the body (l= tag)';
      continue;
    }
    const signed = (tags.get('h') ?? '')
      .split(':')
      .map((name) => name.trim().toLowerCase())
      .filter(Boolean);
    if (!signed.includes('from')) {
      reason = 'the signature does not cover the From header';
      continue;
    }
    const expiry = tags.get('x');
    if (expiry && /^\d+$/.test(expiry) && nowSeconds > Number(expiry)) {
      reason = 'the signature has expired';
      continue;
    }
    const selector = tags.get('s') ?? '';
    if (!/^[a-z0-9]([a-z0-9._-]*[a-z0-9])?$/i.test(selector)) {
      reason = 'the signature has no usable selector';
      continue;
    }
    const bodyHash = base64ToBytes(tags.get('bh') ?? '');
    const signatureBytes = base64ToBytes(tags.get('b') ?? '');
    if (!bodyHash || !signatureBytes) {
      reason = 'the signature is malformed';
      continue;
    }

    const [headerModeRaw, bodyModeRaw] = (tags.get('c') ?? 'simple/simple')
      .toLowerCase()
      .split('/');
    const headerMode = headerModeRaw === 'relaxed' ? 'relaxed' : 'simple';
    const bodyMode = bodyModeRaw === 'relaxed' ? 'relaxed' : 'simple';

    const digest = new Uint8Array(
      await crypto.subtle.digest('SHA-256', binaryToBytes(canonBody(body, bodyMode)))
    );
    if (bytesToBase64(digest) !== bytesToBase64(bodyHash)) {
      reason = 'the body does not match the signature (it was changed after signing)';
      continue;
    }

    // RFC 6376 5.4.2: each name in h= takes the next unused instance of that
    // header counting up from the bottom; a name with none left adds nothing.
    const used = new Map<string, number>();
    let signingInput = '';
    for (const name of signed) {
      const instances = fields.filter((field) => field.name === name && field !== signature);
      const taken = used.get(name) ?? 0;
      used.set(name, taken + 1);
      const field = instances[instances.length - 1 - taken];
      if (field) signingInput += canonHeader(field, headerMode) + CRLF;
    }
    signingInput += canonHeader(
      { name: signature.name, raw: withEmptySignature(signature.raw) },
      headerMode
    );

    let records: string[];
    try {
      records = await resolveTxt(`${selector}._domainkey.${domain}`);
    } catch (error) {
      reason = `could not fetch the signing key: ${error instanceof Error ? error.message : 'lookup failed'}`;
      continue;
    }
    if (records.length === 0) {
      reason = 'the signing key is not published';
      continue;
    }

    reason = 'the signature does not verify against the published key';
    for (const record of records) {
      const key = await importKey(record);
      if (!key) continue;
      const valid = await crypto.subtle.verify(
        'RSASSA-PKCS1-v1_5',
        key,
        signatureBytes,
        binaryToBytes(signingInput)
      );
      if (valid) return { ok: true, domain, selector };
    }
  }

  return { ok: false, reason };
};
