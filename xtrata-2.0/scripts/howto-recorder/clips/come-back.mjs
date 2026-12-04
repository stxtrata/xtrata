// How-to: coming back to your player on a later visit.
//   node scripts/howto-recorder/record.mjs come-back --phone
import { SITE } from '../lib/demo-world.mjs';

export default {
  title: 'Come back to your Xtrata Music player',
  intro: 'Your player lives on your device, kept by your passkey. On a later visit it is locked: one press and your passkey opens it again.',
  opening: [2188, 2186],
  /** Until the radio itself plays: "Big Pink Blanket" by Hundred Little Reasons. */
  soundtrack: 2186,
  async run({ world, stage }) {
    const { page } = world;
    await page.goto(SITE + '/radio.html?novice=1');
    await stage.makePlayer(); world.fund(175_000);
    await stage.press('Look around the radio');
    await stage.see(/\d[\d,]* plays/, { timeout: 70000, during: world.nudge });
    await world.openStation();
    // Another day: the page is opened again.
    await page.reload(); await stage.see('Unlock'); await stage.sleep(2500);

    await stage.start();
    await stage.step('Back another day? Your player is still on this device, locked.', null,
      { hold: 3.6, guide: 'Open Xtrata Music again on the same phone or computer. Your player is still there, but locked: until you open it, songs play as 30-second previews.' });
    await stage.step('Press "Unlock" and use Face ID, your fingerprint or your passcode.', async () => {
      await stage.press('Unlock');
      for (let i = 0; i < 6; i++) { await stage.sleep(1800); if (/\d[\d,]* plays/.test(await page.evaluate(() => document.body.innerText))) break; if (await stage.shows({ box: '#p-ok' })) await stage.press({ box: '#p-ok' }); }
      await stage.see(/\d[\d,]* plays/, { timeout: 30000, during: world.nudge });
    }, { hold: 3, guide: 'Press **Unlock**. Confirm in the secure box if it asks, then use Face ID, your fingerprint or your passcode. There is no password.' });
    await stage.step('Your plays, likes and records are all back. Press play.', async () => { await stage.press('Listen'); await stage.sleep(1200); await stage.press('▶'); await stage.sleep(4000); },
      { hold: 5, guide: 'Your plays, your likes and your records are all as you left them. Press **play**.' });
  }
};
