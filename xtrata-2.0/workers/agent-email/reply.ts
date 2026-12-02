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
 */

/** Header values cannot carry CR or LF: that is how header injection works. */
const sanitizeHeader = (value: string) =>
  value.replace(/[\r\n]+/g, ' ').trim().slice(0, 300);

export const buildReplyRaw = (params: {
  from: string;
  to: string;
  subject: string;
  body: string;
}): string => {
  const subject = sanitizeHeader(params.subject);
  const lines = [
    `From: ${sanitizeHeader(params.from)}`,
    `To: ${sanitizeHeader(params.to)}`,
    `Subject: ${subject}`,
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

The token id exists once the transaction confirms, which takes a few minutes.
Reply to this message with the word STATUS and you will get it back, or wait for
the follow-up. Once you have the id the content is readable at
https://xtrata.xyz/i/<tokenId> with a plain GET, no credentials, and it stays
readable from any Stacks node whether or not this endpoint is still running.
`;

export const refusalBody = (reason: string) =>
  `Not inscribed.

${reason}

Nothing was spent. The format is:

XTRATA-INSCRIBE
codec: glyph
parents: 6349

then a blank line, then the content. Every field is optional. codec is raw,
deflate or glyph. parents and dependencies take inscription ids. Send plain
text, not HTML.

The full manual is at https://xtrata.xyz/agent/guide
`;
