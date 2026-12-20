// Homepage banner for the Xtrata Music x Zero Authority DAO music bounty.
// Live until counting closes, then a short "counting closed" state pointing at the final top 5,
// then it hides itself. All times are UTC. The leading songs come from the public leaderboard.

export const MUSIC_BOUNTY_HREF = '/bounty/zeroauth';
export const MUSIC_BOUNTY_INSCRIBE_HREF = '/inscribe?for=music';
export const MUSIC_BOUNTY_API = '/api/campaigns/zeroauth/top-plays?limit=3';
export const MUSIC_BOUNTY_CLOSES = '2026-12-23T00:00:00Z';
// How long the "counting closed" state stays up before the banner hides.
export const MUSIC_BOUNTY_HIDE_AT = '2027-01-06T00:00:00Z';

export const MUSIC_BOUNTY_COPY = Object.freeze({
  partner: 'Xtrata Music × Zero Authority DAO',
  prize: '300 STX',
  headline: 'Put out a new track. Listeners pick the winners.',
  line: 'Inscribe a song on Xtrata by 22 December. The five songs listeners like most share 300 STX.',
  cta: 'Enter the bounty',
  second: 'Inscribe your track',
  leadTitle: 'Leading now',
  closedBadge: 'Counting closed',
  closedHeadline: 'The listeners have voted.',
  closedLine: 'The music bounty has closed. The five most-liked songs share 300 STX.',
  closedCta: 'See the winners'
});

export const musicBountyPhase = (now, closes = MUSIC_BOUNTY_CLOSES, hideAt = MUSIC_BOUNTY_HIDE_AT) => {
  if (now < Date.parse(closes)) return 'live';
  if (now < Date.parse(hideAt)) return 'closed';
  return 'hidden';
};

// Milliseconds until the banner should next change phase, or null when it never will again.
export const msUntilMusicBountyChange = (now, closes = MUSIC_BOUNTY_CLOSES, hideAt = MUSIC_BOUNTY_HIDE_AT) => {
  const next = [Date.parse(closes), Date.parse(hideAt)].find((t) => t > now);
  return next === undefined ? null : Math.min(next - now + 250, 2147483000);
};

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

export const formatMusicBountyCountdown = (now, closes = MUSIC_BOUNTY_CLOSES) => {
  const ms = Date.parse(closes) - now;
  if (ms <= 0) return 'Closed';
  const mins = Math.floor(ms / 60000);
  const days = Math.floor(mins / 1440);
  const hours = Math.floor((mins % 1440) / 60);
  const rest = mins % 60;
  if (days > 0) return `Closes in ${plural(days, 'day')} ${plural(hours, 'hour')}`;
  if (hours > 0) return `Closes in ${plural(hours, 'hour')} ${rest} min`;
  return `Closes in ${Math.max(1, rest)} min`;
};

// Keeps only what the banner shows, and drops anything malformed.
export const pickLeaders = (payload, limit = 3) => {
  const songs = Array.isArray(payload?.songs) ? payload.songs : [];
  return songs
    .filter((s) => s && typeof s.title === 'string' && s.title.trim())
    .slice(0, limit)
    .map((s, i) => ({
      rank: Number.isFinite(s.rank) ? s.rank : i + 1,
      title: s.title.trim(),
      artist: typeof s.artist === 'string' && s.artist.trim() ? s.artist.trim() : null,
      likes: Number.isFinite(s.likes) ? s.likes : 0,
      plays: Number.isFinite(s.plays) ? s.plays : 0
    }));
};

export const validateMusicBounty = () => {
  const errors = [];
  if (Number.isNaN(Date.parse(MUSIC_BOUNTY_CLOSES)) || Number.isNaN(Date.parse(MUSIC_BOUNTY_HIDE_AT))) {
    errors.push('Music bounty dates must be valid.');
  }
  if (Date.parse(MUSIC_BOUNTY_HIDE_AT) <= Date.parse(MUSIC_BOUNTY_CLOSES)) {
    errors.push('Music bounty must hide after it closes.');
  }
  [MUSIC_BOUNTY_HREF, MUSIC_BOUNTY_INSCRIBE_HREF].forEach((href) => {
    if (!href.startsWith('/')) errors.push('Music bounty links must be on this site.');
  });
  return errors;
};

// Builds the banner. `element` and `actionLink` are the homepage helpers.
export const buildMusicBountyBanner = (element, actionLink, { phase, now }) => {
  const c = MUSIC_BOUNTY_COPY;
  const live = phase === 'live';
  const inner = element('div', 'home-mb__inner');

  const copy = element('div', 'home-mb__copy');
  const tags = element('div', 'home-mb__tags');
  const prize = element('span', 'home-mb__prize', live ? `Win a share of ${c.prize}` : c.closedBadge);
  const clock = element('span', 'home-mb__clock', live ? formatMusicBountyCountdown(now) : c.partner);
  clock.dataset.mbClock = '';
  tags.append(prize, clock);
  const head = element('h2', 'home-mb__head', live ? c.headline : c.closedHeadline);
  const line = element('p', 'home-mb__line', live ? c.line : c.closedLine);
  const actions = element('div', 'home-mb__actions');
  actions.append(actionLink(MUSIC_BOUNTY_HREF, `${live ? c.cta : c.closedCta} →`, 'home-mb__cta', 'music-bounty:enter'));
  if (live) {
    actions.append(actionLink(MUSIC_BOUNTY_INSCRIBE_HREF, c.second, 'home-mb__ghost', 'music-bounty:inscribe'));
  }
  copy.append(tags, head, line, actions);
  if (live) copy.append(element('span', 'home-mb__partner', c.partner));

  const board = element('a', 'home-mb__board');
  board.href = MUSIC_BOUNTY_HREF;
  board.target = '_self';
  board.dataset.homeAction = 'music-bounty:board';
  board.setAttribute('aria-label', 'See the full music bounty leaderboard');
  board.append(element('span', 'home-mb__board-title', live ? c.leadTitle : 'Final top 3'));
  const list = element('ol', 'home-mb__list');
  list.dataset.mbList = '';
  board.append(list);
  board.hidden = true;

  inner.append(copy, board);
  return inner;
};

export const fillLeaders = (element, root, leaders) => {
  const list = root.querySelector('[data-mb-list]');
  const board = root.querySelector('.home-mb__board');
  if (!list || !board) return;
  list.replaceChildren();
  if (!leaders.length) {
    board.hidden = true;
    return;
  }
  leaders.forEach((s) => {
    const item = element('li', 'home-mb__item');
    item.append(element('span', 'home-mb__rank', String(s.rank)));
    const text = element('span', 'home-mb__song');
    text.append(element('strong', 'home-mb__title', s.title));
    if (s.artist) text.append(element('span', 'home-mb__artist', s.artist));
    item.append(text, element('span', 'home-mb__likes', `♥ ${s.likes}`));
    list.append(item);
  });
  board.hidden = false;
};
