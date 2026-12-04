// How-to: claiming a free player from the wall (xtrata.xyz/players), start to first song. Made for a phone:
//   node scripts/howto-recorder/record.mjs claim-free-player --phone
import { SITE } from '../lib/demo-world.mjs';

export default {
  /** The songs the clip opens on, when the real songs are in place (fetch-songs.mjs). */
  opening: [6345, 2983],
  title: 'Claim your free Xtrata Music player',
  intro: 'How to claim one of the 1,000 free players and start listening. It takes about a minute, with nothing to install and nothing to buy.',
  async run({ world, stage, device }) {
    const phone = device === 'iphone';
    const { page } = world;
    await page.goto(SITE + '/players');
    await stage.see('still free');
    await stage.start();
    await stage.step(phone ? 'Open xtrata.xyz/players on your phone.' : 'Open xtrata.xyz/players.', null, { hold: 3, guide: 'Open **xtrata.xyz/players**. There are 1,000 free players, each with plays already paid for.' });
    await stage.step('This is the wall. Coloured discs are claimed. The rest are free.', async () => { await stage.scroll(560, { seconds: 1.6 }); },
      { lead: 0.2, hold: 3.2, guide: 'Scroll down to the wall. Coloured discs have been claimed and show what was inside; the rest are free. Nobody knows what a free disc holds until it is claimed.' });
    await stage.step('Tap any free disc, or press "Surprise me" to get one at random.', async () => { await stage.press('Surprise me'); await stage.see(/Disc \d+ is yours/); },
      { hold: 2.6, guide: 'Tap any free disc and claim it, or press **Surprise me** (or **Get my free player**) to be given one at random. The disc is held for you for three minutes.' });
    if (!phone) {
      await stage.step('The disc is yours. Press "Play".', async () => { await stage.press('Play'); await stage.see('Make your player'); },
        { hold: 2.4, guide: 'Your disc number is shown. Press **Play**. A small secure box opens at the bottom of the page.' });
      await stage.step('Press "Create and start listening", then use Touch ID, your fingerprint or screen lock.', async () => { await stage.press({ box: '#p-ok' }); await stage.see('One more check'); },
        { hold: 1.8, guide: 'Press **Create and start listening**. Your computer asks for Touch ID, your fingerprint or its screen lock and saves a passkey. That is the key to your player: there is no password, app or account.' });
      await stage.step('Confirm once more with the same passkey.', async () => { await stage.press({ box: '#p-ok' }); },
        { hold: 1.2, guide: 'Press **Use passkey** and confirm once more. This checks the passkey opens the same player every time.' });
    } else {
      await stage.step('The disc is yours. Press "Create my player".', async () => { await stage.press({ box: '#p-ok' }); await stage.see('Create your player'); },
        { hold: 2.4, guide: 'Your disc number is shown. Press **Create my player** in the box at the bottom.' });
      await stage.step('Press "Create my player" again, then use Face ID or your passcode.', async () => { await stage.press('Create my player'); await stage.see('One more tap'); },
        { hold: 1.8, guide: 'Press **Create my player** once more. Your phone asks for Face ID, Touch ID or your passcode and saves a passkey. That is the key to your player: there is no password, app or account.' });
      await stage.step('Press "Finish".', async () => { await stage.press({ box: '#p-ok' }); await stage.see('Your player is made'); },
        { hold: 2.6, guide: 'You are taken back to your disc. Press **Finish**.' });
    }
    await stage.cut(async () => { await stage.see('You’re in', { timeout: 60000, during: world.nudge }); });
    await stage.step('About a minute later your plays arrive, and you see what was inside.', null,
      { hold: 3.4, guide: 'Your plays are on their way. This usually takes about a minute: keep the page open and it carries on by itself. Then you see how many plays your disc held.' });
    await stage.step(phone ? 'Press "Start listening".' : 'Press "Keep listening".', async () => { await stage.press(phone ? 'Start listening' : 'Keep listening'); await stage.see('Up next'); },
      { hold: 3, guide: 'Press **' + (phone ? 'Start listening' : 'Keep listening') + '**. You are on the radio, with your plays shown at the top.' });
    await stage.step('That is it. Every song you play pays its artist from your plays.', null,
      { hold: 4, guide: 'That is it. Each song you listen to for 30 seconds counts as a play and pays its owner from your plays. Liking a song adds it to your own playlist.' });
  }
};
