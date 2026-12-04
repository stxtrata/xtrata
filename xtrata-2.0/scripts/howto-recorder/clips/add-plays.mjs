// How-to: adding plays to a player that has run out.
//   node scripts/howto-recorder/record.mjs add-plays --phone
import { SITE } from '../lib/demo-world.mjs';

export default {
  title: 'Add plays to your Xtrata Music player',
  intro: 'What to do when your player runs out of plays: choose a pack, send the amount to your player, and carry on listening. Every play pays the artist.',
  opening: [2188, 2186],
  /** Until the radio itself plays: "Continue Screen" by Xtrata Arcade. */
  soundtrack: 3646,
  async run({ world, stage }) {
    const { page } = world;
    await page.goto(SITE + '/radio.html?novice=1');
    await stage.makePlayer();
    await stage.press('Look around the radio');
    await stage.see('no plays left', { timeout: 30000 });
    await stage.sleep(1200);

    await stage.start();
    await stage.step('Out of plays? Songs become 30-second previews. Press "Add plays".', async () => { await stage.press('Add plays'); await stage.see('Copy address'); },
      { hold: 2.6, guide: 'When your player has no plays left, songs play as 30-second previews and nobody is paid. Press **Add plays**.' });
    await stage.step('Choose how many plays you want.', async () => { await stage.press('500'); },
      { hold: 3, guide: 'Choose a pack: 100, 250, 500 or 1,000 plays. The amount to send changes with it.' });
    await stage.step('Send that amount to your player. The copy buttons help.', async () => { await stage.press('Copy amount').catch(() => {}); await stage.sleep(900); await stage.press('Copy address').catch(() => {}); },
      { hold: 3.2, guide: 'Send the amount shown to your player’s address, from an exchange or any Stacks wallet. **Copy amount** and **Copy address** put them on your clipboard. A different amount is fine. You can close this screen while you wait.' });
    world.fund(175_000);
    await stage.cut(async () => { await stage.see(/has [\d,]+ plays left/, { timeout: 70000, during: world.nudge }); });
    await stage.step('A few minutes later the plays arrive by themselves.', null, { hold: 3.2, guide: 'The plays appear by themselves, usually within a few minutes.' });
    await stage.step('Close this and press play. Whole songs again, and every play pays the artist.', async () => { await stage.press('Close'); await stage.sleep(900); await stage.press('▶'); await stage.see('Up next'); await world.openStation(); },
      { hold: 7, guide: 'Press **Close**, then **play**. You hear whole songs again, your plays left are shown at the top, and each song you listen to for 30 seconds pays its owner.' });
  }
};
