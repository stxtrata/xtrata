// How-to: liking songs and playing your likes, and what a paid play is.
//   node scripts/howto-recorder/record.mjs like-songs --phone
import { SITE } from '../lib/demo-world.mjs';

export default {
  title: 'Like songs and build your playlist',
  intro: 'How to like a song, find your likes, and play them as your own station. A like is saved under your player for good.',
  opening: [6344, 3646],
  async run({ world, stage }) {
    const { page } = world;
    await page.goto(SITE + '/radio.html?novice=1');
    await stage.makePlayer(); world.fund(175_000);
    await stage.press('Look around the radio');
    await stage.see(/\d[\d,]* plays/, { timeout: 70000, during: world.nudge });
    await stage.sleep(800);

    await stage.start();
    await stage.step('Press play.', async () => { await stage.press('▶'); await stage.see('Up next'); await world.openStation(); },
      { hold: 3, guide: 'Press **play** on a station.' });
    await stage.step('Like what you hear? Tap the heart.', async () => { await stage.press('♥'); },
      { hold: 4, guide: 'Tap the **heart** next to the song. A like is saved under your player on the public record, so it follows you and counts for the artist.' });
    await stage.cut(async () => { for (let i = 0; i < 14; i++) { await world.nudge(); await stage.sleep(2500); if (world.chain.plays.length) break; } });
    await stage.step('After 30 seconds the play counts: one play off your player, paid to the artist.', null,
      { hold: 4, guide: 'Once you have listened for 30 seconds the play counts. One play comes off your player and is paid to whoever owns the song.' });
    await stage.step('Your likes are under "Liked".', async () => { await stage.press('Liked'); await stage.sleep(2500); },
      { hold: 4, guide: 'Press **Liked** at the bottom to see every song you have liked. Drag them into the order you want.' });
    await stage.step('Press "Play" to hear your likes as your own station.', async () => { await stage.press('Play'); await stage.sleep(3000); },
      { hold: 4, guide: 'Press **Play** to hear your likes as a station of your own. It is also on Listen as **Your likes**.' });
    console.log('EVENTS', JSON.stringify(world.events.filter((e) => e.kind === 'broadcast')), 'plays', world.chain.plays, 'likes', [...world.chain.likes]);
    console.log((await page.evaluate(() => document.body.innerText)).replace(/\n+/g, ' / ').slice(0, 500));
  }
};
