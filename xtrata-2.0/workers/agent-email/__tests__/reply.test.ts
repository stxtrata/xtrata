import { describe, expect, it } from 'vitest';
import {
  alreadyInscribedBody,
  buildMessageId,
  buildReplyRaw,
  refusalBody,
  replySubject,
  successBody
} from '../reply';

describe('buildReplyRaw', () => {
  const raw = buildReplyRaw({
    from: 'inscribe@xtrata.xyz',
    to: 'boardy@example.com',
    subject: 'Re: memory',
    body: 'line one\nline two'
  });

  it('separates headers from body with a blank CRLF line', () => {
    expect(raw).toContain('\r\n\r\n');
    expect(raw.split('\r\n\r\n')[1]).toBe('line one\r\nline two');
  });

  it('declares utf-8 plain text', () => {
    expect(raw).toContain('Content-Type: text/plain; charset=utf-8');
    expect(raw).toContain('MIME-Version: 1.0');
  });

  it('does not set In-Reply-To or References', () => {
    // Email Service computes these from the incoming message and rejects a
    // value of ours that disagrees with its own.
    expect(raw).not.toMatch(/In-Reply-To/i);
    expect(raw).not.toMatch(/References/i);
  });

  it('strips CR and LF out of header values', () => {
    // A newline in a subject would otherwise let a sender inject headers.
    const injected = buildReplyRaw({
      from: 'a@b.com',
      to: 'c@d.com',
      subject: 'hello\r\nBcc: someone@else.com',
      body: 'x'
    });
    // The newline is flattened to a space, so "Bcc: ..." survives as harmless
    // text inside the Subject value. What matters is that it is not a header
    // LINE of its own, and that the header block still has its eight lines.
    const headerLines = injected.split('\r\n\r\n')[0].split('\r\n');
    expect(headerLines).toHaveLength(8);
    expect(headerLines.some((line) => /^Bcc:/i.test(line))).toBe(false);
    expect(headerLines[2]).toBe('Subject: hello Bcc: someone@else.com');
  });
});

describe('replySubject', () => {
  it('prefixes Re:', () => expect(replySubject('memory')).toBe('Re: memory'));
  it('does not stack a second Re:', () =>
    expect(replySubject('Re: memory')).toBe('Re: memory'));
  it('is case insensitive about an existing Re:', () =>
    expect(replySubject('RE: memory')).toBe('RE: memory'));
  it('falls back when there is no subject', () =>
    expect(replySubject(null)).toMatch(/inscription request/));
});

describe('bodies', () => {
  it('a success body carries the txid and how to read it back', () => {
    const body = successBody({
      txid: 'abc',
      codec: 'glyph',
      inputBytes: 100,
      storedBytes: 60,
      costMicroStx: '16000',
      explorer: 'https://explorer.hiro.so/txid/abc?chain=mainnet'
    });
    expect(body).toContain('abc');
    expect(body).toContain('16000');
    // The token id is reachable with a plain GET and no headers, which is the
    // only kind of request the agent this was built for can make.
    expect(body).toContain('https://api.mainnet.hiro.so/extended/v1/tx/abc');
    expect(body).toContain('https://xtrata.xyz/i/N');
    // And it shows how to use that id as a parent, which is how a structure
    // gets built by email at all.
    expect(body).toContain('parents: N');
  });

  it('promises nothing that is not implemented', () => {
    // An earlier version told the sender to "reply with the word STATUS", which
    // was never built. A reply that instructs the reader to use a command that
    // does not exist is worse than one that says nothing.
    const body = successBody({
      txid: 'abc',
      codec: 'raw',
      inputBytes: 1,
      storedBytes: 1,
      costMicroStx: '1',
      explorer: 'x'
    });
    expect(body).not.toMatch(/STATUS/);
  });

  it('a refusal body says nothing was spent and shows the format', () => {
    const body = refusalBody('no XTRATA-INSCRIBE line found');
    expect(body).toContain('Nothing was spent');
    expect(body).toContain('XTRATA-INSCRIBE');
    expect(body).toContain('no XTRATA-INSCRIBE line found');
  });
});

describe('Message-ID and Date', () => {
  it('always sets a Message-ID, without which reply() fails E_FIELD_MISSING', () => {
    const raw = buildReplyRaw({
      from: 'inscribe@xtrata.xyz',
      to: 'a@b.com',
      subject: 's',
      body: 'b'
    });
    expect(raw).toMatch(/^Message-ID: <[^>]+@xtrata\.xyz>$/m);
  });

  it('builds the id against the sending domain', () => {
    expect(buildMessageId('inscribe@xtrata.xyz', 'abc')).toBe('<abc@xtrata.xyz>');
  });

  it('falls back to a usable domain if the from address is malformed', () => {
    expect(buildMessageId('not-an-address', 'abc')).toBe('<abc@xtrata.xyz>');
  });

  it('sets a Date header', () => {
    const raw = buildReplyRaw({
      from: 'inscribe@xtrata.xyz',
      to: 'a@b.com',
      subject: 's',
      body: 'b',
      date: new Date(Date.UTC(2026, 11, 2, 17, 14, 0))
    });
    expect(raw).toContain('Date: Wed, 02 Dec 2026 17:14:00 GMT');
  });

  it('still has exactly one blank line between headers and body', () => {
    const raw = buildReplyRaw({ from: 'i@x.xyz', to: 'a@b.com', subject: 's', body: 'b' });
    expect(raw.split('\r\n\r\n')).toHaveLength(2);
  });
});

describe('alreadyInscribedBody', () => {
  const body = alreadyInscribedBody({ tokenId: '6347' });

  it('names the existing token and where to read it', () => {
    expect(body).toContain('6347');
    expect(body).toContain('https://xtrata.xyz/i/6347');
  });

  it('says plainly that nothing was spent', () => {
    expect(body).toContain('Nothing was spent');
  });

  it('shows how to reference it as a parent instead', () => {
    expect(body).toContain('parents: 6347');
  });

  it('explains that a different codec is different content', () => {
    // The check is on stored bytes, so the same words compressed differently
    // genuinely are a different inscription. Without this the sender reads a
    // duplicate refusal as a bug.
    expect(body).toMatch(/stored bytes/);
  });

  it('carries no txid, because nothing was signed', () => {
    expect(body).not.toMatch(/txid/i);
  });
});
