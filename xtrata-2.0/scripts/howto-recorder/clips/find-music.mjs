// How-to: finding music: search, artists and stations.
//   node scripts/howto-recorder/record.mjs find-music --phone
import { SITE } from '../lib/demo-world.mjs';

export default {
  title: 'Find music on Xtrata Music',
  intro: 'How to find a song or an artist, and how the stations work.',
  opening: [6345, 2983],
  /** Until the radio itself plays: "Pocket Full of Quarters" by Xtrata Arcade. */
  soundtrack: 3645,
  async run({ world, stage }) {
    const { page } = world;
    await page.goto(SITE + '/radio.html?novice=1');
    await stage.makePlayer(); world.fund(175_000);
    await stage.press('Look around the radio');
    await stage.see(/\d[\d,]* plays/, { timeout: 70000, during: world.nudge });
    await world.openStation(); await stage.sleep(800);

    await stage.start();
    await stage.step('Press "Browse", then "Search".', async () => { await stage.press('Browse'); await stage.sleep(900); await stage.press('Search'); await stage.see('pick an artist'); },
      { hold: 2.6, guide: 'Press **Browse** at the bottom, then **Search** at the top.' });
    await stage.step('Pick an artist to see their songs.', async () => { await stage.press('Xtrata Arcade'); await stage.sleep(1200); },
      { hold: 3.4, guide: 'The artists are listed under the search box. Pick one to see their songs.' });
    await stage.step('Or type a song, an artist or a song number.', async () => { await stage.type('Search songs, artists or #', 'astro', { clear: true }); await stage.see('Astro Blaster in the Sky'); },
      { hold: 2.6, guide: 'Or type part of a song title, an artist’s name, or a song’s number.' });
    await stage.step('Tap a song to play it.', async () => { await stage.press('Astro Blaster in the Sky'); await stage.sleep(3500); },
      { hold: 3.2, guide: 'Tap a song and it starts playing.' });
    await stage.step('On "Listen", stations play everything for you: in order, shuffled, or just your likes.', async () => { await stage.press('Listen'); await stage.sleep(1000); await stage.reveal('Everything, shuffled'); },
      { hold: 5, guide: 'Back on **Listen**, the stations play the whole catalogue for you: **All music**, **Everything, in order**, **Everything, shuffled**, or **Your likes**.' });
  }
};
