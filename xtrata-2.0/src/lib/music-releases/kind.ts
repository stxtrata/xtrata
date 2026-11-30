/**
 * Single, EP or album: one rule for the record shop's automatic listing and for artists' editions
 * (claude/editions-design.md, section 2). The usual industry rule, with a single as an A-side plus B-sides:
 *   single  1 to 3 songs, under 30 minutes (the first is the A-side, the rest B-sides)
 *   ep      4 to 6 songs, under 30 minutes
 *   album   7 or more songs, or 30 minutes or more with any number of songs
 * A song whose length is not known counts as UNKNOWN_SECONDS (the shop's ~3:00).
 */
export const KINDS = ['single', 'ep', 'album'] as const;
export type Kind = typeof KINDS[number];
export const UNKNOWN_SECONDS = 180;
export const LONG_PLAY_SECONDS = 30 * 60;

/** `seconds`: each song's length in order; null, 0 or anything not a positive number counts as unknown. */
export function kindOf(seconds: (number | null | undefined)[]): Kind {
  const total = seconds.reduce<number>((sum, s) => sum + (typeof s === 'number' && Number.isFinite(s) && s > 0 ? s : UNKNOWN_SECONDS), 0);
  if (total >= LONG_PLAY_SECONDS || seconds.length >= 7) return 'album';
  return seconds.length <= 3 ? 'single' : 'ep';
}
