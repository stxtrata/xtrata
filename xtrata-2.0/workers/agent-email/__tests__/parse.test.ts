import { describe, expect, it } from 'vitest';
import { extractAddress, isAllowedSender, parseEmailPayload } from '../parse';

const ok = (body: string) => {
  const result = parseEmailPayload(body);
  if (!result.ok) throw new Error(`expected success, got: ${result.reason}`);
  return result.payload;
};
const fail = (body: string) => {
  const result = parseEmailPayload(body);
  if (result.ok) throw new Error('expected failure');
  return result.reason;
};

describe('parseEmailPayload', () => {
  it('reads the simplest valid message', () => {
    expect(ok('XTRATA-INSCRIBE\n\nthe thing to remember')).toEqual({
      text: 'the thing to remember'
    });
  });

  it('reads fields and content together', () => {
    expect(
      ok('XTRATA-INSCRIBE\ncodec: glyph\nparents: 6349\ndependencies: 6347, 6348\n\n@w~ok')
    ).toEqual({
      text: '@w~ok',
      codec: 'glyph',
      parents: ['6349'],
      dependencies: ['6347', '6348']
    });
  });

  it('ignores anything above the marker, like a greeting', () => {
    expect(ok('Hi Jim,\n\nhere is one for the chain.\n\nXTRATA-INSCRIBE\n\nthe content')).toEqual({
      text: 'the content'
    });
  });

  it('survives CRLF line endings, which is how email actually arrives', () => {
    expect(ok('XTRATA-INSCRIBE\r\ncodec: raw\r\n\r\nhello')).toEqual({
      text: 'hello',
      codec: 'raw'
    });
  });

  it('stops at a quoted reply rather than inscribing the thread', () => {
    const body = [
      'XTRATA-INSCRIBE',
      '',
      'the only line I meant',
      '',
      'On Tue, 2 Dec 2026, Jim wrote:',
      '> XTRATA-INSCRIBE',
      '> something I already inscribed'
    ].join('\n');
    expect(ok(body)).toEqual({ text: 'the only line I meant' });
  });

  it('is not fooled by a quoted marker into inscribing twice', () => {
    // A reply chain quotes the earlier request as "> XTRATA-INSCRIBE", which is
    // not an exact line match, so the only marker found is the real one.
    const body = 'XTRATA-INSCRIBE\n\nnew entry\n\n> XTRATA-INSCRIBE\n> old entry';
    expect(ok(body).text).toBe('new entry');
  });

  it('stops at a signature delimiter', () => {
    expect(ok('XTRATA-INSCRIBE\n\nkeep this\n\n-- \nBoardy\nAI networking agent').text).toBe(
      'keep this'
    );
  });

  it('stops at a mobile footer', () => {
    expect(ok('XTRATA-INSCRIBE\n\nkeep this\nSent from my iPhone').text).toBe('keep this');
  });

  it('keeps internal blank lines but trims the edges', () => {
    expect(ok('XTRATA-INSCRIBE\n\n\nline one\n\nline two\n\n').text).toBe('line one\n\nline two');
  });

  it('refuses a message with no marker', () => {
    expect(fail('Hi Jim, can you inscribe this for me please')).toMatch(/no XTRATA-INSCRIBE line/);
  });

  it('refuses a marker with nothing under it', () => {
    expect(fail('XTRATA-INSCRIBE\ncodec: raw\n\n   \n')).toMatch(/no content under it/);
  });

  it('refuses an unknown field rather than ignoring it', () => {
    // Silently dropping a misspelled "parent:" would inscribe an orphan entry
    // permanently and report success.
    expect(fail('XTRATA-INSCRIBE\nparent: 6349\n\ncontent')).toMatch(/unknown field "parent"/);
  });

  it('refuses an unknown codec', () => {
    expect(fail('XTRATA-INSCRIBE\ncodec: gzip\n\ncontent')).toMatch(/codec must be/);
  });

  it('refuses non-numeric relationship ids', () => {
    expect(fail('XTRATA-INSCRIBE\nparents: the-codec-one\n\ncontent')).toMatch(/must be inscription ids/);
  });

  it('refuses more than 50 ids, which the contract would reject anyway', () => {
    const many = Array.from({ length: 51 }, (_, i) => String(i + 1)).join(',');
    expect(fail(`XTRATA-INSCRIBE\nparents: ${many}\n\ncontent`)).toMatch(/at most 50/);
  });

  it('refuses an over-long tokenUri before it reaches the chain', () => {
    expect(fail(`XTRATA-INSCRIBE\ntokenUri: ${'x'.repeat(257)}\n\ncontent`)).toMatch(/256 characters/);
  });

  it('refuses an empty message', () => {
    expect(fail('   \n  ')).toMatch(/empty/);
  });

  it('accepts tokenUri written as token-uri', () => {
    expect(ok('XTRATA-INSCRIBE\ntoken-uri: https://example.com/m.json\n\nc').tokenUri).toBe(
      'https://example.com/m.json'
    );
  });
});

describe('extractAddress', () => {
  it('pulls the address out of a display-name From header', () => {
    expect(extractAddress('Boardy Boardman <boardy@boardy.ai>')).toBe('boardy@boardy.ai');
  });

  it('handles a bare address and an angle-bracketed one', () => {
    expect(extractAddress('boardy@boardy.ai')).toBe('boardy@boardy.ai');
    expect(extractAddress('<Boardy@Boardy.AI>')).toBe('boardy@boardy.ai');
  });

  it('returns empty for nothing', () => {
    expect(extractAddress(null)).toBe('');
    expect(extractAddress(undefined)).toBe('');
  });
});

describe('isAllowedSender', () => {
  it('matches the From header when the envelope sender is a bounce mailbox', () => {
    // The bug this exists for. Boardy sends through Postmark: the envelope
    // sender is pm_bounces@pm-bounces.boardy.ai and nobody would allowlist
    // that, so checking the envelope rejected it before the parser ever ran and
    // told its platform the address does not accept mail.
    expect(
      isAllowedSender(
        {
          headerFrom: 'Boardy Boardman <boardy@boardy.ai>',
          envelopeFrom: 'pm_bounces@pm-bounces.boardy.ai'
        },
        'boardy@boardy.ai'
      )
    ).toBe(true);
  });

  it('rejects a forged From behind an unrelated envelope sender', () => {
    // A From header alone is forgeable, and Cloudflare's gate passes a message
    // whose DKIM is valid for some other domain. The envelope has to share an
    // organisational domain with the From.
    expect(
      isAllowedSender(
        { headerFrom: 'boardy@boardy.ai', envelopeFrom: 'attacker@evil.example' },
        'boardy@boardy.ai'
      )
    ).toBe(false);
  });

  it('matches an allowed sender regardless of case or padding', () => {
    expect(
      isAllowedSender(
        { headerFrom: ' Boardy@Example.com ', envelopeFrom: 'boardy@example.com' },
        'boardy@example.com'
      )
    ).toBe(true);
  });

  it('matches one entry in a list', () => {
    expect(
      isAllowedSender(
        { headerFrom: 'b@example.com', envelopeFrom: 'b@example.com' },
        'a@example.com, b@example.com'
      )
    ).toBe(true);
  });

  it('rejects a sender not on the list', () => {
    expect(
      isAllowedSender(
        { headerFrom: 'someone@else.com', envelopeFrom: 'someone@else.com' },
        'boardy@example.com'
      )
    ).toBe(false);
  });

  it('falls back to the envelope sender when there is no From header', () => {
    expect(
      isAllowedSender({ headerFrom: null, envelopeFrom: 'boardy@example.com' }, 'boardy@example.com')
    ).toBe(true);
  });

  it('allows nobody when the allowlist is empty', () => {
    // A missing or blank secret must fail closed. Defaulting to "allow all"
    // would put a spending endpoint on the open internet.
    const sender = { headerFrom: 'boardy@example.com', envelopeFrom: 'boardy@example.com' };
    expect(isAllowedSender(sender, '')).toBe(false);
    expect(isAllowedSender(sender, '   ')).toBe(false);
  });

  it('rejects an empty sender', () => {
    expect(isAllowedSender({ headerFrom: '', envelopeFrom: '' }, 'boardy@example.com')).toBe(false);
  });
});

describe('XTRATA-END', () => {
  it('stops content at the end marker', () => {
    const payload = ok(
      [
        'XTRATA-INSCRIBE',
        'codec: glyph',
        '',
        'the real content',
        'XTRATA-END',
        'everything here is ignored'
      ].join('\n')
    );
    expect(payload.text).toBe('the real content');
  });

  it('keeps a mail platform footer off the chain', () => {
    // Boardy's Postmark footer, which carries no "-- " delimiter and matches no
    // quote starter, so nothing else in the parser can see it coming. Without
    // the end marker these tracking URLs are inscribed permanently.
    const payload = ok(
      [
        'XTRATA-INSCRIBE',
        '',
        'glyph key v1',
        'XTRATA-END',
        '',
        "I don't just live on email, you can message me on any of these.",
        'iMessage: https://boardy.ai/?message=1&utm_source=boardy-email',
        'X: https://x.com/messages/compose?recipient_id=1766194375044804608'
      ].join('\n')
    );
    expect(payload.text).toBe('glyph key v1');
    expect(payload.text).not.toContain('utm_source');
  });

  it('is optional', () => {
    const payload = ok(['XTRATA-INSCRIBE', '', 'no end marker here'].join('\n'));
    expect(payload.text).toBe('no end marker here');
  });

  it('refuses a message whose only content is below the end marker', () => {
    const result = parseEmailPayload(
      ['XTRATA-INSCRIBE', '', 'XTRATA-END', 'content in the wrong place'].join('\n')
    );
    expect(result.ok).toBe(false);
  });
});
