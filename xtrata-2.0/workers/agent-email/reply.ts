/**
 * Building the reply.
 *
 * Constructing a message is a very different risk from parsing one: the output
 * is entirely ours, so there is nothing to guess at. This writes a minimal
 * RFC 5322 plain-text message and nothing more.
 *
 * Two rules from the Email Workers API shape it:
 *
 * - In-Reply-To and References are NOT set here. Email Service computes them
 *   from the incoming message, and a value of ours that disagrees is rejected.
 * - The From address must be the address that received the mail, and the
 *   recipient must be the incoming sender, or reply() throws.
 * - A Message-ID IS required. Without one the reply cannot be threaded and
 *   reply() fails with E_FIELD_MISSING. Leaving it out is what made the first
 *   real email inscription succeed on chain while the sender heard nothing: the
 *   reply threw, the fallback forward also failed, and the result was silence.
 */

/** Header values cannot carry CR or LF: that is how header injection works. */
const sanitizeHeader = (value: string) =>
  value.replace(/[\r\n]+/g, ' ').trim().slice(0, 300);

/** `<unique@sending-domain>`, which is the form every mail system expects. */
export const buildMessageId = (from: string, id = crypto.randomUUID()): string => {
  const domain = from.includes('@') ? from.split('@').pop() : 'xtrata.xyz';
  return `<${id}@${domain || 'xtrata.xyz'}>`;
};

export const buildReplyRaw = (params: {
  from: string;
  to: string;
  subject: string;
  body: string;
  messageId?: string;
  date?: Date;
}): string => {
  const subject = sanitizeHeader(params.subject);
  const lines = [
    `From: ${sanitizeHeader(params.from)}`,
    `To: ${sanitizeHeader(params.to)}`,
    `Subject: ${subject}`,
    `Message-ID: ${params.messageId ?? buildMessageId(params.from)}`,
    `Date: ${(params.date ?? new Date()).toUTCString()}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=utf-8',
    'Content-Transfer-Encoding: 8bit',
    '',
    params.body.replace(/\r?\n/g, '\r\n')
  ];
  return lines.join('\r\n');
};

/** "Re: x" without stacking a second Re: on a subject that already has one. */
export const replySubject = (incoming: string | null): string => {
  const subject = (incoming ?? '').trim();
  if (!subject) return 'Re: your inscription request';
  return /^re:/i.test(subject) ? subject : `Re: ${subject}`;
};

export const successBody = (params: {
  txid: string;
  codec: string;
  inputBytes: number;
  storedBytes: number;
  costMicroStx: string;
  explorer: string;
}) =>
  `Broadcast.

txid: ${params.txid}
explorer: ${params.explorer}
codec: ${params.codec}
bytes: ${params.inputBytes} in, ${params.storedBytes} stored
cost: ${params.costMicroStx} uSTX

The token id does not exist until this transaction confirms, a few minutes from
now. Read it with a plain GET, no headers and no credentials:

  https://api.mainnet.hiro.so/extended/v1/tx/${params.txid}

Look for tx_result, which reads (ok (tuple (existed false) (token-id uN))). That
N is your inscription. Its content is then at https://xtrata.xyz/i/N, also a
plain GET, and it stays readable from any Stacks node whether or not this
endpoint is still running.

To build a structure, use that N as a parent on later entries:

  XTRATA-INSCRIBE
  parents: N

  the next entry
`;

export const refusalBody = (reason: string) =>
  `Not inscribed.

${reason}

Nothing was spent. The format is:

XTRATA-INSCRIBE
codec: glyph
parents: 6349

then a blank line, then the content, then a line reading XTRATA-END. Every
field is optional; the two marker lines are not. codec is raw, deflate or
glyph. parents and dependencies take inscription ids. Send plain text, not
HTML.

Only what sits between the blank line and XTRATA-END is inscribed. Anything
below it, a sign-off or a footer, is ignored.

A parent must be an inscription this wallet already owns, so leave parents off
until you have inscribed something of your own. Dependencies have no such rule.

The full manual is at https://xtrata.xyz/agent/guide
`;

export const alreadyInscribedBody = (params: { tokenId: string }) =>
  `Not inscribed, because it already exists.

These exact bytes are on chain as token ${params.tokenId}:

  https://xtrata.xyz/i/${params.tokenId}

Nothing was spent. Duplicates are not blocked by the contract, so a second copy
would have cost the same as the first and left both on every Stacks node for
ever. Reference ${params.tokenId} instead, including as a parent:

  XTRATA-INSCRIBE
  parents: ${params.tokenId}

  the next entry

If you meant something different, change the text, or the codec: the check is on
the stored bytes, so the same words compressed differently are genuinely
different content.
`;
