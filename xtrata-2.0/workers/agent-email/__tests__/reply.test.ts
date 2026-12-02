import { describe, expect, it } from 'vitest';
import { buildReplyRaw, refusalBody, replySubject, successBody } from '../reply';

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
    // LINE of its own, and that the header block still has exactly six lines.
    const headerLines = injected.split('\r\n\r\n')[0].split('\r\n');
    expect(headerLines).toHaveLength(6);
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
    expect(body).toContain('/i/<tokenId>');
    expect(body).toContain('16000');
  });

  it('a refusal body says nothing was spent and shows the format', () => {
    const body = refusalBody('no XTRATA-INSCRIBE line found');
    expect(body).toContain('Nothing was spent');
    expect(body).toContain('XTRATA-INSCRIBE');
    expect(body).toContain('no XTRATA-INSCRIBE line found');
  });
});
