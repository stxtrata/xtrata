// How-to: releasing music from the songs you hold, as a single, EP, album or compilation, and seeing it in the shop.
//   node scripts/howto-recorder/record.mjs release-music            (desktop)
//   node scripts/howto-recorder/record.mjs release-music --phone
// Needs the real songs, the shop list and the counts in fixtures/real/ (see README).
import { SITE } from '../lib/demo-world.mjs';

const TITLE = 'Hundred Little Reasons 1st EP';
export default {
  title: 'Release your music on Xtrata Music',
  intro: 'How to release songs you hold as a single, an EP, an album or a compilation: pick the songs, title and cover, the format and number of copies, the price, then sign. Nothing is paid to release.',
  opening: [6345, 2983],
  /** Runs under the whole clip: "Someday" by Hundred Little Reasons. */
  soundtrack: 1122,
  // The artist's player holds seven songs; a second wallet joined under it holds three more.
  artist: { own: [2186, 2187, 2188, 2189, 2190, 1122, 1731], other: [6344, 3645, 3646], images: [3648] },
  async run({ world, stage }) {
    const { page } = world;
    await page.goto(SITE + '/radio.html?novice=1');
    await stage.makePlayer();
    await stage.press('Look around the radio'); await stage.sleep(1500);
    await stage.press('You'); await stage.see('Release music'); await stage.sleep(2500);
    await stage.press('Listen'); await stage.sleep(800);

    await stage.start();
    await stage.step('Open "You" and press "Release music".', async () => { await stage.press('You'); await stage.sleep(1300); await stage.press('Release music'); await stage.see('1 · Songs'); },
      { hold: 2.6, guide: 'Open **You** and press **Release music**. The builder opens with six numbered steps. It lists every song you hold the master of: in this player, and in any wallet you have joined under it (**Your wallets**).' });
    await stage.step('Step 1: tap songs in the order they play. One to three songs is a single.', async () => { await stage.press('Big Pink Blanket'); },
      { hold: 2.8, guide: '**Step 1 · Songs.** Tap a song to add it; ▶ plays its opening first without adding it. They are numbered in the order you tap, and you can reorder with ↑ ↓ or take one out with ✕. **One to three songs is a single.**' });
    await stage.step('Four to six songs make an EP.', async () => { for (const t of ['Courageous and proud', 'Easy Now', 'A hundred little reasons']) { await stage.press(t, { pause: 0.25 }); await stage.sleep(450); } },
      { hold: 2.4, guide: '**Four to six songs make an EP.** You never choose single, EP or album yourself: it follows from the songs.' });
    await stage.step('Seven or more songs, or 30 minutes of music, is an album.', async () => { for (const t of ['Make good your escape', 'Someday', 'Smalltalk']) { await stage.press(t, { pause: 0.25 }); await stage.sleep(450); } },
      { hold: 2.4, guide: '**Seven or more songs is an album**, and so is any release that runs 30 minutes or longer.' });
    await stage.step('Add songs from another of your wallets and it is a compilation, paid per song.', async () => { await stage.press('\u00b7 3 songs'); await stage.sleep(900); await stage.press('Astro Blaster in the Sky'); await stage.see('split equally by song'); await stage.sleep(600); await stage.reveal('split equally by song'); },
      { hold: 4, guide: '**A compilation** mixes songs from more than one of your wallets. Each sale is then split equally by song and paid to the wallet that holds each one.' });
    await stage.step('This one will be an EP, so the extra songs come out again with the cross.', async () => { await stage.reveal('1 · Songs', { block: 'start' }); for (let i = 0; i < 3; i++) { await stage.press({ text: '✕', nth: -1 }, { pause: 0.3 }); await stage.sleep(500); } },
      { hold: 2.6, guide: 'For this example the release is a five-song EP, so the extra songs are taken out again with **✕** in the running order at the top.' });
    await stage.step('Step 2: give it a title and choose the cover.', async () => { await stage.type('Name of the release', TITLE); await stage.sleep(500); await stage.press('#2189'); },
      { hold: 2.6, guide: '**Step 2 · Title and artwork.** Type the title and choose a cover: the artwork of one of the songs, or an image you hold.' });
    await stage.step('Step 3: vinyl or CD, and how many numbered copies.', async () => { await stage.reveal('3 · Format and copies', { block: 'start' }); await stage.type('Copies', '50', { clear: true }); },
      { hold: 2.6, guide: '**Step 3 · Format and copies.** Choose **Vinyl** or **CD** (they are separate editions) and how many copies to make, from 1 to 10,000. Each copy is numbered, and the number of copies is fixed for good.' });
    await stage.step('Step 4: the price of each copy, or free.', async () => { await stage.type('Price each', '0.5', { clear: true }); },
      { hold: 2.8, guide: '**Step 4 · Price.** Set the price of each copy (0.1 to 1,000 STX), or tick **Free**. It is paid straight to you and you can change it later. **Include plays with each copy** gives part of the price back to the buyer as plays of the record.' });
    await stage.step('Step 5: notes, credits and words on the record. All optional.', async () => { await stage.reveal('This music is human made'); },
      { lead: 0.4, hold: 3.6, guide: '**Step 5 · About it.** Optional notes, credits and liner notes, printed into the edition for good. Tick **This music is human made** only if it is: that is signed and shown in the shop.' });
    await stage.step('Step 6: list it in the shop, on sale now or paused. Then "Review release".', async () => { await stage.reveal('Review release'); await stage.press('Review release'); await stage.see('Review your release'); },
      { hold: 1.2, guide: '**Step 6 · In the shop.** Leave **List it in the Xtrata record shop** ticked, and choose **On sale now** or **Paused**. Then press **Review release**.' });
    await stage.step('Check it. Once signed, the songs, cover and copies are fixed for good.', null,
      { hold: 5, guide: 'Read the review. It names the edition and what it is (here "First Edition · Vinyl · EP"). Once signed, the songs, cover, format, copies and notes are fixed; only the price, pausing and ending can change.' });
    await stage.step('Press "Sign in my player", then confirm in the secure box. Nothing is paid.', async () => { await stage.press('Sign in my player'); await stage.sleep(1500); await stage.press({ box: '#p-ok' }); await stage.see('Made ✓'); },
      { hold: 1, guide: 'Press **Sign in my player**, then confirm in the secure box under **You**. It is a signature, not a payment: nothing is spent.' });
    await stage.step('Made. It is under "My releases", where you can change the price or pause it.', async () => { await stage.reveal('Made ✓'); },
      { lead: 0.3, hold: 4.5, guide: 'The release is made and listed under **My releases**, where you can change its price, pause it, end it, or add a shop note.' });
    await stage.step('And it is on the shelves: Browse, Shop.', async () => { await stage.press('Browse'); await stage.sleep(900); await stage.press('Shop'); await stage.sleep(900); await stage.press('Vinyl'); await stage.see(TITLE); },
      { hold: 5, guide: 'It is now on the shelves in **Browse → Shop** for anyone to take out, play and buy.' });
  }
};
