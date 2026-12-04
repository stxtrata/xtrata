// How-to: looking after a release once it is out: change its price, pause it, put it back on sale.
//   node scripts/howto-recorder/record.mjs manage-release [--phone]
import { SITE } from '../lib/demo-world.mjs';

export default {
  title: 'Manage a release on Xtrata Music',
  intro: 'How to change the price of a release, pause it and put it back on sale. Each change is signed in your player; nothing is paid.',
  opening: [6345, 2983],
  /** Runs under the whole clip: "COOP WORLD" by Coop D'Ville. */
  soundtrack: 6345,
  // The artist already has an EP out, with three copies sold.
  artist: { own: [2186, 2187, 2188, 2189, 2190, 1122, 1731], other: [], images: [], released: [{ title: 'Hundred Little Reasons 1st EP', tracks: [2186, 2187, 2188, 2189, 2190], cover: 2189, size: 50, price: '500000', sold: 3 }] },
  async run({ world, stage }) {
    const { page } = world;
    await page.goto(SITE + '/radio.html?novice=1');
    await stage.makePlayer();
    await stage.press('Look around the radio'); await stage.sleep(1500);
    await stage.press('You'); await stage.see('My releases'); await stage.sleep(2500);
    await stage.press('Listen'); await stage.sleep(800);

    await stage.start();
    await stage.step('Open "You" and press "My releases".', async () => { await stage.press('You'); await stage.sleep(1300); await stage.press('My releases'); await stage.see('Change price'); },
      { hold: 2.4, guide: 'Open **You** and press **My releases**. What you have released comes first, then the songs you hold the masters of.' });
    await stage.step('Each release shows its price, copies sold, and whether it is on sale.', null,
      { hold: 4, guide: 'Each release shows its price, how many copies have sold, and whether it is on sale and in the shop. The buttons under it are everything you can still change.' });
    await stage.step('To change the price, press "Change price" and type the new one.', async () => { await stage.press('Change price'); await stage.sleep(800); await stage.type('0 = free', '0.3', { clear: true }); },
      { hold: 2.2, guide: 'Press **Change price** and type the new price (0 makes it free). The second box sets how much of the price goes back to the buyer as plays.' });
    await stage.step('Press "Sign new price" and confirm in the secure box. Nothing is paid.', async () => { await stage.press('Sign new price'); await stage.sleep(1500); await stage.press({ box: '#p-ok' }); await stage.see('Saved ✓'); },
      { hold: 3.6, guide: 'Press **Sign new price**, then confirm in the secure box. It is a signature, not a payment. Copies already sold keep the price they were bought at.' });
    await stage.step('"Pause" stops sales without ending the release.', async () => { await stage.press('Pause'); await stage.sleep(1500); await stage.press({ box: '#p-ok' }); await stage.see('paused'); },
      { hold: 3.6, guide: '**Pause** stops sales for now. The release stays on the shelf, marked as paused, and every copy already sold still plays.' });
    await stage.step('"Put on sale" brings it back.', async () => { await stage.press('Put on sale'); await stage.sleep(1500); await stage.press({ box: '#p-ok' }); await stage.see('on sale, in the shop'); },
      { hold: 3.6, guide: '**Put on sale** brings it back, signed the same way.' });
    await stage.step('You can also take it out of the shop, add a shop note, or end it for good.', null,
      { hold: 5, guide: '**Take out of shop** hides it from the shelves while keeping it for sale by link. **Add shop note** puts your own words beside it. **End…** stops sales for good and cannot be undone.' });
  }
};
