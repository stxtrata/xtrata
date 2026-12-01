import { describe, expect, it } from 'vitest';
import { getAddressFromPrivateKey, makeRandomPrivKey, privateKeyToString, TransactionVersion } from '@stacks/transactions';
import {
  contentData, contentHash, HUMAN_DEFINITIONS, humanDigest, longText, shopNoteDigest, signDigest, validateContent, validateDraft, validateHuman, validateShopNote,
  verifyContentSignature, verifyHumanSignature, verifyShopNoteSignature, type EditionContent
} from '../edition';

/**
 * Words on the record and "human made" (claude/radio-shop-tab-plan.md, stage 2): printed into the content only when
 * used (so editions signed before still verify), and two statements signed later (human made, once; the shop note).
 */
const key = () => privateKeyToString(makeRandomPrivKey()).slice(0, 64) + '01';
const addr = (k: string) => getAddressFromPrivateKey(k, TransactionVersion.Mainnet);
const T = 1_800_000_000_000;
const k = key(), artist = addr(k);
const base: EditionContent = {
  artist, title: 'Astro Blaster', format: 'vinyl', tracks: [6344, 6345], cover: 3648, explicit: [], size: 3, notes: { genre: 'Chiptune' },
  editionNo: 1, kind: 'single', art: [], issued: T
};
const keys = (c: EditionContent) => Object.keys((contentData(c).message as any).data).sort();

describe('words printed into an edition', () => {
  it('an edition without words or the declaration is signed exactly as before', () => {
    expect(keys(base)).not.toContain('liner');
    expect(keys(base)).not.toContain('song-notes');
    expect(keys(base)).not.toContain('human-made');
    // validating it again adds nothing either
    expect(contentHash(validateContent(base, T))).toBe(contentHash(base));
  });

  it('liner notes keep their paragraphs, song notes follow the song order, and both are in what is signed', () => {
    const c = validateContent({ ...base, notes: { ...base.notes, liner: 'First paragraph.\r\n\r\n\r\nSecond, with a line\nbreak.' }, songNotes: [{ id: 6345, note: 'B side.' }, { id: 6344, note: 'Written in a night.' }] }, T);
    expect(c.notes.liner).toBe('First paragraph.\n\nSecond, with a line\nbreak.');
    expect(c.songNotes).toEqual([{ id: 6344, note: 'Written in a night.' }, { id: 6345, note: 'B side.' }]);
    expect(keys(c)).toEqual(expect.arrayContaining(['liner', 'song-notes']));
    const sig = signDigest(contentHash(c), k);
    expect(verifyContentSignature(c, sig)).toBe(true);
    expect(verifyContentSignature({ ...c, songNotes: [{ id: 6344, note: 'Changed.' }] }, sig)).toBe(false);
    expect(verifyContentSignature({ ...c, notes: { ...c.notes, liner: 'Changed.' } }, sig)).toBe(false);
  });

  it('refuses a song note for a song not in it, two for one song, markup, or too much text', () => {
    expect(() => validateDraft({ ...base, songNotes: [{ id: 999, note: 'x' }] })).toThrow(/one of the edition’s songs/);
    expect(() => validateDraft({ ...base, songNotes: [{ id: 6344, note: 'a' }, { id: 6344, note: 'b' }] })).toThrow(/One note per song/);
    expect(() => validateDraft({ ...base, songNotes: [{ id: 6344, note: '<b>x</b>' }] })).toThrow(/plain characters/);
    expect(() => validateDraft({ ...base, songNotes: [{ id: 6344, note: 'x'.repeat(501) }] })).toThrow(/500/);
    expect(() => validateDraft({ ...base, notes: { liner: 'x'.repeat(4001) } })).toThrow(/4,000/);
    // an empty song note is simply left out
    expect(validateDraft({ ...base, songNotes: [{ id: 6344, note: '   ' }] }).songNotes).toBeUndefined();
    expect(() => longText('  a\u0000b ', 10, 'X')).toThrow(/plain characters/);
  });

  it('"human made" is the definition the artist read, signed into the edition; anything but a known version is refused', () => {
    const c = validateContent({ ...base, humanMade: 'v1' }, T);
    expect((contentData(c).message as any).data['human-made'].data).toBe(HUMAN_DEFINITIONS.v1);
    expect(contentHash(c)).not.toBe(contentHash(base));
    expect(() => validateDraft({ ...base, humanMade: 'yes' as never })).toThrow(/Human made/);
    expect(validateDraft({ ...base, humanMade: undefined }).humanMade).toBeUndefined();
  });
});

describe('statements signed later', () => {
  const edition = contentHash(base);
  it('a human-made declaration: only the artist’s key, for this edition, with this definition', () => {
    const h = validateHuman({ artist, edition, version: 'v1', issued: T }, T);
    const sig = signDigest(humanDigest(h), k);
    expect(verifyHumanSignature(h, sig)).toBe(true);
    expect(verifyHumanSignature(h, signDigest(humanDigest(h), key()))).toBe(false);
    expect(verifyHumanSignature({ ...h, edition: 'a'.repeat(64) }, sig)).toBe(false);
    expect(() => validateHuman({ ...h, version: 'v9' as never }, T)).toThrow(/Unknown definition/);
    expect(() => validateHuman({ ...h, edition: 'nope' }, T)).toThrow(/not an edition/);
    expect(() => validateHuman(h, T + 16 * 60_000)).toThrow(/expired/);
  });
  it('a shop note: plain text up to 1,000 characters, empty takes it away, signed by the artist', () => {
    const n = validateShopNote({ artist, edition, note: '  Back in stock soon.\n\nThank you!  ', issued: T }, T);
    expect(n.note).toBe('Back in stock soon.\n\nThank you!');
    expect(verifyShopNoteSignature(n, signDigest(shopNoteDigest(n), k))).toBe(true);
    expect(verifyShopNoteSignature({ ...n, note: 'Other' }, signDigest(shopNoteDigest(n), k))).toBe(false);
    expect(validateShopNote({ artist, edition, note: '', issued: T }, T).note).toBe('');
    expect(() => validateShopNote({ artist, edition, note: 'x'.repeat(1001), issued: T }, T)).toThrow(/1,000/);
    // a shop note can never pass as a declaration, or the other way round
    expect(shopNoteDigest(n)).not.toBe(humanDigest({ artist, edition, version: 'v1', issued: T }));
  });
});
