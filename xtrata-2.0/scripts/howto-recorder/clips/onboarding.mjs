// How-to 1: a new listener makes their player, adds plays and hears their first song.
// Each step: the caption shown while it happens, then what a person does. Things are found by the words on them.
import { SITE } from '../lib/demo-world.mjs';

export default {
  /** The songs the clip opens on, when the real songs are in place (fetch-songs.mjs): COOP WORLD by Coop D'Ville, then LIQUIDEZ by Xtinct. */
  opening: [6345, 2983],
  title: 'Getting started with Xtrata Music',
  intro: 'How a new listener makes their player, adds plays and hears a first song. It takes about a minute.',
  async run({ world, stage, device }) {
    const { page } = world;
    await page.goto(SITE + '/radio.html?novice=1');
    await stage.see('Make my player');
    await stage.start();
    await stage.step('Open Xtrata Music. A first visit starts here.', null, { hold: 2.6, guide: 'Open Xtrata Music. On a first visit you see the welcome screen.' });
    await stage.step('Press "Make my player".', async () => { await stage.press('Make my player'); await stage.see('Make your player'); },
      { guide: 'Press **Make my player**. A small secure box opens at the bottom of the page.' });
    if (device === 'iphone') {
      // On a phone the passkey is made on the player's own page, then you come back to finish.
      await stage.step('Press "Create my player".', async () => { await stage.press({ box: '#p-ok' }); await stage.see('Create your player'); },
        { guide: 'Press **Create my player**. You are taken to the page where your player is kept.' });
      await stage.step('Press "Create my player" again, then use Face ID or your passcode.', async () => { await stage.press('Create my player'); await stage.see('Make my player'); },
        { hold: 1.8, guide: 'Press **Create my player** once more. Your phone asks for Face ID, Touch ID or your passcode and saves a passkey: there is no password, app or account. You are taken back to Xtrata Music.' });
      await stage.step('Back on Xtrata Music, press "Make my player" once more.', async () => { await stage.press('Make my player'); await stage.see('One more tap'); },
        { guide: 'Back on Xtrata Music, press **Make my player** once more.' });
      await stage.step('Press "Finish".', async () => { await stage.press({ box: '#p-ok' }); await stage.see('One more check'); },
        { guide: 'Press **Finish**.' });
      await stage.step('Confirm once more with the same passkey.', async () => { await stage.press({ box: '#p-ok' }); await stage.see('Your player is ready'); },
        { guide: 'Press **Use passkey** and confirm once more. This checks the passkey opens the same player every time.' });
    } else {
      await stage.step('Press "Create and start listening", then use Face ID or your fingerprint.', async () => { await stage.press({ box: '#p-ok' }); await stage.see('One more check'); },
        { guide: 'Press **Create and start listening**. Your phone or computer asks for Face ID, your fingerprint or its screen lock. That makes a passkey: there is no password, app or account.' });
      await stage.step('Confirm once more with the same passkey.', async () => { await stage.press({ box: '#p-ok' }); await stage.see('Your player is ready'); },
        { guide: 'Press **Use passkey** and confirm once more. This checks the passkey opens the same player every time.' });
    }
    await stage.step('Your player is ready. It needs plays before it can pay artists.', null, { hold: 2.4, guide: 'Your player is ready. It has no plays yet.' });
    await stage.step('Press "Add plays".', async () => { await stage.press('Add plays'); await stage.see('Copy address'); }, { hold: 3, guide: 'Press **Add plays** and pick how many you want.' });
    await stage.step('Send the amount shown to your player. Any exchange or Stacks wallet can do it.', null,
      { hold: 3.2, guide: 'Send the amount shown to your player\u2019s address, from an exchange or any Stacks wallet. **Copy address** and **Copy amount** put them on your clipboard. You can close this screen while you wait.' });
    world.fund(87_500);
    await stage.cut(async () => { await stage.see(/[\d,]+ plays left/, { timeout: 60000, during: world.nudge }); });
    await stage.step('A few minutes later the plays arrive by themselves.', null, { hold: 2.6, guide: 'The plays appear by themselves, usually within a few minutes.' });
    await stage.step('Close this, and you are on the radio.', async () => { await stage.press('Close'); }, { hold: 1.8, guide: 'Press **Close**. You are on the radio, with your plays shown at the top.' });
    await stage.step('Press play.', async () => { await stage.press('\u25B6'); await stage.see('Up next'); await world.openStation(); }, { hold: 3, guide: 'Press **play**. Music starts on the station you are on.' });
    await stage.step('That is it. Your plays are at the top, and each full play pays the artist.', null,
      { hold: 4, guide: 'That is it. Your plays left are shown at the top. Once you have listened to a song for 30 seconds the play counts and its owner is paid from your plays.' });
  }
};
