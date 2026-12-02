import { describe, expect, it } from 'vitest';
import { extractPlainText } from '../mime';

const ok = (raw: string) => {
  const r = extractPlainText(raw);
  if (!r.ok) throw new Error(`expected success, got: ${r.reason}`);
  return r.text;
};
const fail = (raw: string) => {
  const r = extractPlainText(raw);
  if (r.ok) throw new Error('expected failure');
  return r.reason;
};

const crlf = (s: string) => s.replace(/\n/g, '\r\n');

describe('extractPlainText', () => {
  it('reads a simple plain-text message', () => {
    expect(ok(crlf('From: a@b.com\nContent-Type: text/plain\n\nhello world'))).toBe('hello world');
  });

  it('defaults to plain text when no content type is given', () => {
    expect(ok(crlf('From: a@b.com\n\nhello'))).toBe('hello');
  });

  it('unfolds folded headers so a wrapped content-type still parses', () => {
    expect(
      ok(crlf('Content-Type: text/plain;\n charset="utf-8"\n\nfolded header body'))
    ).toBe('folded header body');
  });

  it('decodes quoted-printable including soft line breaks', () => {
    const raw = crlf(
      'Content-Type: text/plain\nContent-Transfer-Encoding: quoted-printable\n\nthis line is=\n joined and =C2=A3 is a pound sign'
    );
    expect(ok(raw)).toBe('this line is joined and £ is a pound sign');
  });

  it('decodes base64 bodies as UTF-8', () => {
    const body = Buffer.from('remembered: café', 'utf8').toString('base64');
    const raw = crlf(`Content-Type: text/plain\nContent-Transfer-Encoding: base64\n\n${body}`);
    expect(ok(raw)).toBe('remembered: café');
  });

  it('picks the text/plain part out of multipart/alternative', () => {
    const raw = crlf(
      [
        'Content-Type: multipart/alternative; boundary="BOUND"',
        '',
        '--BOUND',
        'Content-Type: text/plain',
        '',
        'the plain version',
        '--BOUND',
        'Content-Type: text/html',
        '',
        '<p>the html version</p>',
        '--BOUND--'
      ].join('\n')
    );
    expect(ok(raw).trim()).toBe('the plain version');
  });

  it('refuses an HTML-only message rather than stripping tags', () => {
    // Stripping tags is guesswork, and this output is permanent. A bounce costs
    // the sender one retry.
    const raw = crlf('Content-Type: text/html\n\n<p>hello</p>');
    expect(fail(raw)).toMatch(/not handled|text\/plain/);
  });

  it('refuses a multipart with no text/plain part', () => {
    const raw = crlf(
      ['Content-Type: multipart/alternative; boundary="B"', '', '--B', 'Content-Type: text/html', '', '<p>x</p>', '--B--'].join('\n')
    );
    expect(fail(raw)).toMatch(/no text\/plain part/);
  });

  it('refuses a multipart with no boundary', () => {
    expect(fail(crlf('Content-Type: multipart/alternative\n\nbody'))).toMatch(/no boundary/);
  });

  it('refuses a transfer encoding it does not handle', () => {
    expect(
      fail(crlf('Content-Type: text/plain\nContent-Transfer-Encoding: uuencode\n\nbody'))
    ).toMatch(/transfer encoding/);
  });

  it('refuses a character set it cannot decode, rather than mangling it', () => {
    expect(fail(crlf('Content-Type: text/plain; charset="iso-8859-1"\n\nbody'))).toMatch(
      /character set/
    );
  });

  it('accepts an explicit utf-8 charset', () => {
    expect(ok(crlf('Content-Type: text/plain; charset=utf-8\n\nbody'))).toBe('body');
  });

  it('refuses an empty message', () => {
    expect(fail('  ')).toMatch(/empty/);
  });

  it('keeps the body intact when it contains blank lines', () => {
    // Line endings are left exactly as the message carried them. Normalising is
    // parse.ts's job, which it does before matching the marker; doing it twice
    // would hide a CRLF bug rather than fix it.
    expect(ok(crlf('Content-Type: text/plain\n\nline one\n\nline two')).trim()).toBe(
      'line one\r\n\r\nline two'
    );
  });

  it('leaves CRLF for parse.ts to normalise, which it is tested to do', () => {
    expect(ok(crlf('Content-Type: text/plain\n\na\nb'))).toContain('\r\n');
  });
});
