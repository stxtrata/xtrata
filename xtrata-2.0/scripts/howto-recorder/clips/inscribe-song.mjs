// How-to module: inscribing a song with the wizard (xtrata.xyz/music/), from choosing the file to the cost, up to the
// point where the wallet is needed. Connecting the wallet, approving and the finished inscription are filmed on a
// real device and cut in afterwards.
//   node scripts/howto-recorder/record.mjs inscribe-song [--phone]
// Needs wizkit/ (the wizard as built from the repo, and its audio converter) and a sample master and cover in sample/.
import { fileURLToPath } from 'node:url';
import { SITE } from '../lib/demo-world.mjs';

const sample = (f) => fileURLToPath(new URL('../../../sample/' + f, import.meta.url));
export default {
  title: 'Inscribe your first song on Xtrata Music',
  intro: 'How to turn a recording into a permanent on-chain music player with the inscription wizard: choose the file, add the cover and credits, listen to the finished player, and check the cost before you pay.',
  async run({ world, stage }) {
    const { page } = world;
    await page.goto(SITE + '/music/');
    await stage.see('Drop a song here'); await stage.sleep(2500);

    await stage.start();
    await stage.step('Open xtrata.xyz/music. This is the inscription wizard.', null,
      { hold: 4, guide: 'Open **xtrata.xyz/music** in your browser. This is the inscription wizard: it builds a music player from your recording and inscribes it on-chain.' });
    await stage.step('Drop your song in, or press "browse". Any audio format works; a studio master is best.', async () => { await stage.choose('browse', sample('Someday (master).wav')); await stage.see('Quote received', { timeout: 150000 }); },
      { hold: 2.5, guide: 'Drop your song onto the page, or press **browse** and choose it. Any audio format is accepted; a studio master is best. Files are prepared on your own device and nothing is sent until you approve.' });
    await stage.step('It is converted to Opus at 96 kbps: smaller, and better sounding than an MP3 of the same size.', async () => { await stage.reveal('Inscription output'); },
      { lead: 0.4, hold: 5, guide: 'The wizard converts your audio to Opus automatically, at 96 kbps by default. That gives a smaller file that sounds better than an MP3 of the same size, and a smaller file costs less to inscribe. Here a 21.7 MB master became a 2 MB player.' });
    await stage.step('Open "Song details, artwork and lyrics" and check the title and artist.', async () => { await stage.press('Song details, artwork and lyrics'); await stage.sleep(900); await stage.reveal('SONG TITLE'); },
      { hold: 3, guide: 'Open **Song details, artwork and lyrics**. The title and artist are read from your file: check them and correct anything that is wrong.' });
    await stage.step('Add your cover art with "Change artwork". The wizard shrinks it to keep the cost down.', async () => { await stage.choose('Change artwork', sample('someday-cover.jpg')); await stage.see('Prepare player artwork'); await stage.sleep(3500); await stage.press('Use prepared artwork'); await stage.sleep(2500); },
      { hold: 3, guide: 'Press **Change artwork…** and choose your cover. The wizard offers a smaller copy (512 × 512 pixels, under 100 KB): press **Use prepared artwork**. Smaller artwork makes a cheaper inscription.' });
    await stage.step('Open "More metadata" and add the credits: who wrote, performed and produced it.', async () => {
      await stage.press('More metadata'); await stage.sleep(700);
      await stage.type({ css: '#music-songwriters' }, 'Hundred Little Reasons'); await stage.sleep(300);
      await stage.type({ css: '#music-performers' }, 'Hundred Little Reasons'); await stage.sleep(300);
      await stage.type({ css: '#music-producer' }, 'Hundred Little Reasons');
    }, { hold: 2.5, guide: 'Open **More metadata** and fill in the credits: songwriters, performers, producer, and anything else that applies.' });
    await stage.step('Press "Apply changes". Credits stay with the song permanently.', async () => { await stage.press('Apply changes'); await stage.see('Quote received', { timeout: 150000 }); await stage.sleep(1500); },
      { hold: 2.5, guide: 'Press **Apply changes → rebuild preview**. The credits are stored with the song permanently: once it is inscribed, the audio, artwork and credits cannot be changed, so check the spelling now.' });
    await stage.step('Play the finished player before you inscribe. This is exactly what goes on-chain.', async () => { await stage.reveal('Preview size'); await stage.press({ anyFrame: 'button' }); stage.playing(1122); await stage.sleep(7000); },
      { hold: 2, guide: 'Scroll to the preview and press **play**. This is the finished player, exactly as it will be inscribed. Try the **Phone** and **Small viewer** sizes too.' });
    await stage.step('Settings such as audio quality can be changed and the player rebuilt, free, as often as you like.', async () => { await stage.press('Sound and size'); await stage.sleep(900); await stage.reveal('Audio quality'); },
      { hold: 5, guide: 'Under **Sound and size** you can change the audio quality and what is included, and the player is rebuilt each time at no cost. (A separate video covers these settings.)' });
    await stage.step('The cost is shown before you pay. It is a one-off payment.', async () => { await stage.reveal('Pay once'); await stage.sleep(800); await stage.press('Cost breakdown'); },
      { hold: 6.5, guide: 'The cost is shown before you confirm anything, under **Pay once**, with a **Cost breakdown**. It is a one-off cost. The wizard collects a reserve for network fees and returns what is not used to the wallet that paid.' });
    await stage.step('Next: connect your wallet and inscribe.', async () => { await stage.reveal('Connect your wallet to inscribe'); },
      { lead: 0.4, hold: 4, guide: 'When you are happy with the player and the cost, press **Connect your wallet to inscribe**.' });
  }
};
