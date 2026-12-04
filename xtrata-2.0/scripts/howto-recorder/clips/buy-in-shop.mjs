// How-to: buying a record in the shop with your player, start to first play. Made for a phone:
//   node scripts/howto-recorder/record.mjs buy-in-shop --phone
// Needs the live shop list and the record's song and cover in fixtures/real/ (see README).
import { SITE } from '../lib/demo-world.mjs';

export default {
  title: 'Buy a record in the Xtrata Music shop',
  intro: 'How to buy a numbered record from an artist in the shop, paying with your player, and play it. The artist is paid directly.',
  opening: [6345, 2983],
  async run({ world, stage }) {
    const { page } = world;
    // Off camera: a listener who already has a player, holding enough for the record (1 STX and the network fee).
    await page.goto(SITE + '/radio.html?novice=1');
    await stage.makePlayer();
    world.fund(1_300_000);
    await stage.press('Look around the radio');
    await stage.see(/\d[\d,]* plays|Return the excess/, { timeout: 70000, during: world.nudge });
    await stage.press('Browse'); await stage.see('Vinyl');
    await stage.press('Listen'); await stage.sleep(800);

    await stage.start();
    await stage.step('Open Xtrata Music and press "Browse". It opens on the Shop.', async () => { await stage.press('Browse'); await stage.see('Vinyl'); },
      { hold: 2.4, guide: 'Open Xtrata Music and press **Browse** at the bottom. It opens on the **Shop**: records the artists themselves have released, each a numbered copy.' });
    await stage.step('CDs and vinyl have their own shelves. Press "Vinyl".', async () => { await stage.press('Vinyl'); await stage.see('Test Press 2nd Edition'); },
      { hold: 2.4, guide: 'CDs and vinyl each have their own shelves. Press **Vinyl** (or **CDs**) to see what is on them. Each record shows its price and how many copies are left.' });
    await stage.step('Tap a record to take it out.', async () => { await stage.press('Test Press 2nd Edition'); await stage.see('Play album'); },
      { hold: 3, guide: 'Tap a record to take it off the shelf. You can turn it over, take the record out, and press **Play album** to hear it first.' });
    await stage.step('Underneath: the price, how many are left, and the plays that come with it.', async () => { await stage.reveal('paid in one go'); },
      { lead: 0.4, hold: 4.2, guide: 'Scroll down for the deal: the price, how many copies were made and how many are left, and any plays included. Here 1 STX buys the record, with about 285 plays of it included; the rest goes straight to the artist.' });
    await stage.step('Press "Buy · 1 STX from my player".', async () => { await stage.press('Buy · 1 STX from my player'); await stage.see('Pay 1 STX from this player'); },
      { hold: 2.6, guide: 'Press **Buy · 1 STX from my player**. Your player needs to hold the price plus a small network fee. (You can also pay from a Stacks wallet such as Xverse or Leather.)' });
    await stage.step('Check the amounts in the secure box, then press "Pay 1 STX".', async () => { await stage.press({ box: '#p-ok' }); },
      { hold: 1.5, guide: 'You are taken to the secure box under **You**. It shows what goes to the artist, what goes into your player as plays, and the network fee. Scroll inside the box if you cannot see the button, then press **Pay 1 STX**. A payment cannot be undone.' });
    await stage.cut(async () => { await stage.see('In your player ✓', { timeout: 60000, during: world.nudge }); });
    await stage.step('A minute or two later the record is yours, with its own number.', async () => { await stage.reveal('In your player ✓'); },
      { lead: 0.3, hold: 4, guide: 'When the payment confirms (usually a minute or two) you are back at the record. It now says **In your player ✓** and shows your copy number, here No. 2 of 5.' });
    await stage.step('Press "Play it".', async () => { await stage.press('Play it'); await stage.sleep(3500); },
      { hold: 3.5, guide: 'Press **Play it** to hear your record. Its included plays are used first.' });
    await stage.step('Close the record. It is now in Browse, under "My collection".', async () => { await stage.press('\u2715'); await stage.sleep(700); await stage.press('My collection'); await stage.sleep(1500); },
      { hold: 5, guide: 'Close the record with **✕**. Everything you buy is kept in **Browse → My collection**, on your rack.' });
  }
};
