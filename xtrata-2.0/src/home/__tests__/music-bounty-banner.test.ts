import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  MUSIC_BOUNTY_COPY,
  MUSIC_BOUNTY_HREF,
  formatMusicBountyCountdown,
  msUntilMusicBountyChange,
  musicBountyPhase,
  pickLeaders,
  validateMusicBounty
} from '../music-bounty-banner.js';

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');

describe('music bounty banner', () => {
  it('is live until counting closes, then closed, then hidden', () => {
    expect(musicBountyPhase(Date.parse('2026-12-20T02:40:00Z'))).toBe('live');
    expect(musicBountyPhase(Date.parse('2026-12-22T23:59:59Z'))).toBe('live');
    expect(musicBountyPhase(Date.parse('2026-12-23T00:00:00Z'))).toBe('closed');
    expect(musicBountyPhase(Date.parse('2027-01-06T00:00:00Z'))).toBe('hidden');
  });

  it('counts down and schedules the next change', () => {
    expect(formatMusicBountyCountdown(Date.parse('2026-12-20T02:40:00Z'))).toBe('Closes in 2 days 21 hours');
    expect(formatMusicBountyCountdown(Date.parse('2026-12-22T20:10:00Z'))).toBe('Closes in 3 hours 50 min');
    expect(msUntilMusicBountyChange(Date.parse('2026-12-22T23:59:55Z'))).toBe(5250);
    expect(msUntilMusicBountyChange(Date.parse('2027-02-01T00:00:00Z'))).toBeNull();
  });

  it('keeps only clean leaderboard rows', () => {
    const leaders = pickLeaders({
      songs: [
        { rank: 1, title: 'A', artist: 'x', likes: 7, plays: 8 },
        { rank: 2, title: '', likes: 9 },
        { rank: 3, title: 'B', artist: null, likes: 2 },
        { rank: 4, title: 'C', artist: 'y', likes: 1 },
        { rank: 5, title: 'D', artist: 'z', likes: 0 }
      ]
    });
    expect(leaders.map((s) => s.title)).toEqual(['A', 'B', 'C']);
    expect(leaders[1].artist).toBeNull();
    expect(pickLeaders(null)).toEqual([]);
  });

  it('links to the bounty page, has valid config and no em dashes', () => {
    expect(MUSIC_BOUNTY_HREF).toBe('/bounty/zeroauth');
    expect(validateMusicBounty()).toEqual([]);
    expect(JSON.stringify(MUSIC_BOUNTY_COPY)).not.toContain('\u2014');
  });

  it('is wired in above the Fair Play banner', () => {
    const html = read('../../../index.html');
    const home = read('../homepage.js');
    expect(html.indexOf('id="homeMusicBounty"')).toBeGreaterThan(-1);
    expect(html.indexOf('id="homeMusicBounty"')).toBeLessThan(html.indexOf('id="homeFairPlay"'));
    expect(home).toContain("'homeMusicBounty'");
    expect(home).toMatch(/renderMusicBounty\(\);\n\s*renderFairPlay\(\);/);
    expect(home).toContain('window.clearInterval(musicBountyTick);');
    expect(read('../styles/home.css')).toContain('.home-mb[hidden] { display: none; }');
  });
});
