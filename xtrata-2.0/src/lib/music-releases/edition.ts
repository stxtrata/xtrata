/**
 * Editions (claude/editions-design.md): shared rules for the radio page, the wallet box and the server.
 *
 * An EDITION is a release made like a printed run. Its CONTENT is fixed when the artist signs it: title, songs in
 * order, cover, format, size and notes, plus what the server worked out (which edition of that title and format it
 * is, single / EP / album, and the artwork the songs draw on). Its SALE TERMS (price, on sale / paused / ended, in
 * the shop) can change, each change signed again. Both signatures are SIP-018 structured data under the release
 * domain: not transactions, and they can move nothing.
 *
 * The content hash is sha256 of the content's structured data. It is the edition's fingerprint (the shop shows it as
 * proof that nothing was changed) and the terms refer to it, so a signed price can only ever apply to that edition.
 */
import {
  boolCV, createStacksPrivateKey, encodeStructuredData, listCV, signMessageHashRsv, stringAsciiCV, stringUtf8CV, tupleCV, uintCV
} from '@stacks/transactions';
import { sha256 } from '@noble/hashes/sha256';
import { bytesToHex } from '@noble/hashes/utils';
import { isMainnetStandardAddress } from '../listening-wallet/link';
import { PLAYER_MAX_TRACKS, validText } from '../listening-wallet/gift-players';
import { RELEASE_DOMAIN, RELEASE_MAX_AGE_MS, validPrice, verifySignature } from './release';
import { KINDS, type Kind } from './kind';
import { costPerPlay, DEFAULT_PLAY_FEE } from '../listening-wallet/policy';

export const EDITION_PURPOSE = 'Create a fixed edition of my music on Xtrata Music; no spending permission';
export const TERMS_PURPOSE = 'Set the sale terms of my edition on Xtrata Music; no spending permission';
export const FORMATS = ['cd', 'vinyl'] as const;
export type Format = typeof FORMATS[number];
export const FORMAT_NAME: Record<Format, string> = { cd: 'CD', vinyl: 'Vinyl' };
export const SIZE_MAX = 10_000;
export const STATUSES = ['on-sale', 'paused', 'ended'] as const;
export type EditionStatus = typeof STATUSES[number];
export const NOTE_LIMITS = { description: 1000, credits: 1000, genre: 40 } as const;

export interface EditionNotes { description?: string; credits?: string; genre?: string; released?: string }
/** What the artist chooses. */
export interface EditionDraft {
  artist: string; title: string; format: Format; tracks: number[]; cover: number; explicit?: number[]; size: number; notes?: EditionNotes;
}
/** The fixed content: the draft plus what the server worked out, and when it was signed. */
export interface EditionContent extends EditionDraft {
  editionNo: number; kind: Kind; art: number[]; explicit: number[]; notes: EditionNotes; issued: number;
}
/**
 * Sale terms. `edition` is the content hash, so terms signed for one edition can never apply to another.
 * `plays` (claude/album-onboarding-sales-plan.md): microSTX of each copy's price that goes into the buyer's player as
 * plays of this album ("plays included"); "0" or absent: the album only, played with the buyer's own plays. Less than
 * the price: the rest is the artist's.
 */
export interface TermsRequest { artist: string; edition: string; price: string; status: EditionStatus; inShop: boolean; issued: number; plays?: string }
/** The smallest plays share: about 28 plays. */
export const PLAYS_MIN = 10_000n;
/** About how many plays a plays share buys at the usual play fee. */
export const playsFor = (micro: bigint) => Number(micro / costPerPlay(DEFAULT_PLAY_FEE));

const ORDINALS = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth', 'Tenth'];
/** "First Edition", "Second Edition" … "11th Edition". */
export const editionName = (n: number) => {
  if (n >= 1 && n <= ORDINALS.length) return `${ORDINALS[n - 1]} Edition`;
  const t = n % 100, s = t >= 11 && t <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[n % 10] ?? 'th';
  return `${n}${s} Edition`;
};
/** Two titles are the same title when they differ only in capitals and spacing. */
export const titleKey = (title: string) => title.normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim();

const ids = (list: unknown, what: string, max: number): number[] => {
  if (!Array.isArray(list) || list.length > max) throw new Error(`${what}: up to ${max}.`);
  const seen = new Set<number>();
  for (const id of list) {
    if (!Number.isSafeInteger(id) || id < 1) throw new Error(`${what} are inscription numbers.`);
    if (seen.has(id)) throw new Error(`${what}: #${id} appears twice.`);
    seen.add(id);
  }
  return [...list] as number[];
};

export function validateNotes(notes: unknown): EditionNotes {
  if (notes === undefined || notes === null) return {};
  if (typeof notes !== 'object') throw new Error('Notes are text.');
  const n = notes as Record<string, unknown>, out: EditionNotes = {};
  for (const key of ['description', 'credits', 'genre'] as const) {
    const v = n[key];
    if (v === undefined || v === '') continue;
    if (!validText(v, NOTE_LIMITS[key], false)) throw new Error(`${key[0].toUpperCase() + key.slice(1)}: up to ${NOTE_LIMITS[key]} plain characters.`);
    out[key] = (v as string).trim();
  }
  if (n.released !== undefined && n.released !== '') {
    if (typeof n.released !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(n.released) || Number.isNaN(Date.parse(n.released + 'T00:00:00Z'))) throw new Error('Release date: YYYY-MM-DD.');
    out.released = n.released;
  }
  for (const key of Object.keys(n)) if (!['description', 'credits', 'genre', 'released'].includes(key)) throw new Error(`Unknown note: ${key}.`);
  return out;
}

export function validateDraft(d: EditionDraft): EditionDraft {
  if (!d || typeof d !== 'object') throw new Error('An edition needs its details.');
  if (!isMainnetStandardAddress(d.artist)) throw new Error('An edition needs the artist’s address.');
  if (!validText(d.title, 60, true) || !d.title.trim()) throw new Error('Title: 1 to 60 plain characters.');
  if (!FORMATS.includes(d.format)) throw new Error('Format: CD or vinyl.');
  const tracks = ids(d.tracks, 'Songs', PLAYER_MAX_TRACKS);
  if (!tracks.length) throw new Error('An edition needs at least one song.');
  if (!Number.isSafeInteger(d.cover) || d.cover < 1) throw new Error('Choose a cover.');
  const explicit = ids(d.explicit ?? [], 'Explicit songs', PLAYER_MAX_TRACKS);
  for (const id of explicit) if (!tracks.includes(id)) throw new Error('An explicit song must be one of the edition’s songs.');
  if (!Number.isSafeInteger(d.size) || d.size < 1 || d.size > SIZE_MAX) throw new Error(`Size: 1 to ${SIZE_MAX.toLocaleString('en-GB')} copies.`);
  return { artist: d.artist, title: d.title.trim(), format: d.format, tracks, cover: d.cover, explicit: [...explicit].sort((a, b) => a - b), size: d.size, notes: validateNotes(d.notes) };
}

/** `fresh`: false for an edition signed before (its sale terms change later): its signing time is not checked. */
export function validateContent(c: EditionContent, now = Date.now(), fresh = true): EditionContent {
  const d = validateDraft(c);
  if (!Number.isSafeInteger(c.editionNo) || c.editionNo < 1 || c.editionNo > 999) throw new Error('Edition number missing.');
  if (!KINDS.includes(c.kind)) throw new Error('Kind missing.');
  const art = ids(c.art ?? [], 'Artwork', 200);
  if (!Number.isSafeInteger(c.issued) || (fresh && (c.issued > now + 60_000 || now - c.issued > RELEASE_MAX_AGE_MS))) throw new Error('Request expired. Sign again.');
  return { ...d, explicit: d.explicit ?? [], notes: d.notes ?? {}, editionNo: c.editionNo, kind: c.kind, art: [...art].sort((a, b) => a - b), issued: c.issued };
}

const domain = () => tupleCV({ name: stringAsciiCV(RELEASE_DOMAIN), version: stringAsciiCV('1'), 'chain-id': uintCV(1) });
const nums = (list: number[]) => listCV(list.map((n) => uintCV(n)));
export const contentData = (c: EditionContent) => ({
  domain: domain(),
  message: tupleCV({
    purpose: stringAsciiCV(EDITION_PURPOSE), artist: stringAsciiCV(c.artist), title: stringUtf8CV(c.title),
    'edition-no': uintCV(c.editionNo), format: stringAsciiCV(c.format), kind: stringAsciiCV(c.kind),
    tracks: nums(c.tracks), cover: uintCV(c.cover), art: nums(c.art), explicit: nums(c.explicit), size: uintCV(c.size),
    description: stringUtf8CV(c.notes.description ?? ''), credits: stringUtf8CV(c.notes.credits ?? ''),
    genre: stringUtf8CV(c.notes.genre ?? ''), released: stringAsciiCV(c.notes.released ?? ''), issued: uintCV(c.issued)
  })
});
/** The edition's fingerprint, and what the artist signs. */
export const contentHash = (c: EditionContent) => bytesToHex(sha256(encodeStructuredData(contentData(c))));
export const verifyContentSignature = (c: EditionContent, signature: unknown) => verifySignature(contentHash(c), signature, c.artist);

export function validateTerms(t: TermsRequest, now = Date.now()): TermsRequest {
  if (!t || !isMainnetStandardAddress(t.artist)) throw new Error('Terms need the artist’s address.');
  if (typeof t.edition !== 'string' || !/^[0-9a-f]{64}$/.test(t.edition)) throw new Error('That is not an edition.');
  if (typeof t.price !== 'string' || !/^(0|[1-9]\d{0,11})$/.test(t.price) || !validPrice(BigInt(t.price))) throw new Error('A price is free, or 0.1 to 1,000 STX.');
  if (!STATUSES.includes(t.status)) throw new Error('Status: on sale, paused or ended.');
  if (typeof t.inShop !== 'boolean') throw new Error('In the shop: yes or no.');
  const plays = t.plays === undefined ? '0' : t.plays;
  if (typeof plays !== 'string' || !/^(0|[1-9]\d{0,11})$/.test(plays)) throw new Error('Plays included: an amount in STX.');
  if (plays !== '0' && (BigInt(plays) < PLAYS_MIN || BigInt(plays) >= BigInt(t.price))) throw new Error('Plays included: at least 0.01 STX, and less than the price.');
  if (!Number.isSafeInteger(t.issued) || t.issued > now + 60_000 || now - t.issued > RELEASE_MAX_AGE_MS) throw new Error('Request expired. Sign again.');
  return { artist: t.artist, edition: t.edition, price: t.price, status: t.status, inShop: t.inShop, issued: t.issued, ...(plays !== '0' ? { plays } : {}) };
}
export const termsData = (t: TermsRequest) => ({
  domain: domain(),
  message: tupleCV({
    purpose: stringAsciiCV(TERMS_PURPOSE), artist: stringAsciiCV(t.artist), edition: stringAsciiCV(t.edition),
    price: uintCV(BigInt(t.price)), status: stringAsciiCV(t.status), 'in-shop': boolCV(t.inShop), issued: uintCV(t.issued),
    // Only terms with plays included carry the field, so terms signed before it existed still verify.
    ...(t.plays && t.plays !== '0' ? { plays: uintCV(BigInt(t.plays)) } : {})
  })
});
export const termsDigest = (t: TermsRequest) => bytesToHex(sha256(encodeStructuredData(termsData(t))));
export const verifyTermsSignature = (t: TermsRequest, signature: unknown) => verifySignature(termsDigest(t), signature, t.artist);

/** Used only inside the wallet origin, where the key lives. */
export const signDigest = (digest: string, privateKey: string): string =>
  signMessageHashRsv({ messageHash: digest, privateKey: createStacksPrivateKey(privateKey) }).data;

/** "Astro Blaster · First Edition · Vinyl": how an edition is named everywhere. */
export const editionLabel = (c: Pick<EditionContent, 'title' | 'editionNo' | 'format'>) => `${c.title} · ${editionName(c.editionNo)} · ${FORMAT_NAME[c.format]}`;
