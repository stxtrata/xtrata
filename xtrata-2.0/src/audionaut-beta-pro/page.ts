import { createStacksWalletAdapter } from '../lib/wallet/adapter';
import { creatorProofData } from '../../functions/lib/creator-proof';
import { requestStructuredSignature } from '../lib/wallet/structured-sign';
import { fetchEdition, lowestHeldAudionaut } from '../audionaut/edition';
import { fetchHelmet, helmetStyle } from '../audionaut/helmet';
import { createAccessScreen, wait, type ScanOutcome } from '../audionaut/access-screen';

// Where the sequencer lives. Empty = the unlocked state shows a "coming soon" card.
// Set to the sequencer inscription / hosted file (e.g. '/audionaut/daw.html').
const DAW_SRC = (document.body.dataset.dawSrc || '').trim();
const RECHECK_MS = 60 * 1000;
const REVEAL_PAUSE_MS = 1300; // let the "unlocked" chord finish before the screen steps aside

const wallet = createStacksWalletAdapter({ appName: 'Audionaut Sequencer', appIcon: location.origin + '/favicon.ico' });
const screen = createAccessScreen();
const $ = (id: string) => document.getElementById(id)!;

let busy = false;
let recheck: ReturnType<typeof setInterval> | undefined;
let sequencerLive = false;

const short = (a: string) => a.slice(0, 6) + '…' + a.slice(-5);

// Top bar: a small still of the Audionaut's helmet, then its number (1 to 111) and Xtrata
// token id. Only one Audionaut is shown, the lowest-numbered one the wallet holds. The helmet
// is a plain image: no player, no audio, and nothing in it can be clicked.
function whoLabel(address: string, tokenId: number | undefined, edition?: number | null) {
  if (tokenId === undefined) return short(address);
  const xtrata = `Xtrata ID #${tokenId}`;
  return `${short(address)} · ${edition ? `Audionaut #${edition} · ${xtrata}` : xtrata}`;
}

let shownFor: string | undefined;
let identityRun = 0;

function clearIdentity() {
  identityRun++;
  shownFor = undefined;
  const thumb = $('granted-thumb');
  thumb.replaceChildren();
  thumb.hidden = true;
  $('granted-name').textContent = '';
}

async function resolveIdentity(address: string, gateTokenId: number | undefined) {
  const run = ++identityRun;
  shownFor = address;
  const who = $('granted-who');
  const thumb = $('granted-thumb');
  const current = () => run === identityRun && sequencerLive;
  const callsign = $('granted-name');
  who.textContent = short(address);
  callsign.textContent = '';
  thumb.replaceChildren();
  thumb.hidden = true;

  let pick = await lowestHeldAudionaut(address);
  if (!pick && gateTokenId !== undefined) pick = { tokenId: gateTokenId, edition: await fetchEdition(gateTokenId) };
  if (!current() || !pick) return;
  who.textContent = whoLabel(address, pick.tokenId, pick.edition);
  if (!pick.edition) return;
  callsign.textContent = helmetStyle(pick.edition)?.name ?? ''; // e.g. "Callisto"

  thumb.hidden = false; // hold the space while the picture loads
  const look = await fetchHelmet(pick.edition);
  if (!current()) return;
  if (!look) {
    thumb.hidden = true;
    return;
  }
  const img = document.createElement('img');
  img.src = look.src;
  img.alt = '';
  img.draggable = false;
  img.style.filter = look.filter;
  if (look.clipPath) img.style.clipPath = look.clipPath;
  if (look.pixel) img.style.imageRendering = 'pixelated';
  thumb.replaceChildren(img);
}

// The sequencer is mounted (and starts loading) the moment access is granted, under the access
// screen, so it is ready when the screen steps aside. It is never mounted before verification.
function prepareSequencer(address: string, tokenId: number | undefined) {
  document.getElementById('pro-export-current')?.remove();
  sequencerLive = true;
  if (shownFor !== address) void resolveIdentity(address, tokenId);
  const frame = $('daw') as HTMLIFrameElement;
  const soon = $('daw-soon');
  $('state-granted').hidden = false;
  if (DAW_SRC) {
    if (frame.getAttribute('src') !== DAW_SRC) frame.setAttribute('src', DAW_SRC);
    frame.hidden = false;
    soon.hidden = true;
  } else {
    frame.hidden = true;
    soon.hidden = false;
  }
}
function stopSequencer() {
  sequencerLive = false;
  const frame = $('daw') as HTMLIFrameElement;
  frame.removeAttribute('src'); // stop the sequencer and drop its audio
  frame.hidden = true;
  $('state-granted').hidden = true;
  clearIdentity();
}

/** The real check. Never rejects: failures come back as a fault outcome for the screen. */
async function sessionRequest(body?: unknown) {
  const response=await fetch('/api/audionaut-beta-pro/session',{method:body?'POST':'GET',credentials:'same-origin',cache:'no-store',headers:body?{'content-type':'application/json'}:{},...(body?{body:JSON.stringify(body)}:{})});
  const value=await response.json();if(!response.ok)throw new Error(value.error||'Xtrata sign-in is unavailable.');return value;
}
// Connecting a wallet only tells the page an address; the server needs proof that the visitor
// controls it, which is a signed message (free, no transaction). The proof lasts 7 days. Three
// separate questions, kept separate on screen: is a wallet connected, has it signed in, does it
// hold an Audionaut.
const SIGN_IN_HELP='Press SIGN IN, then approve the message your wallet shows (it may be called “Collection studio sign-in”). It is free: no transaction, nothing is spent. You stay signed in for 7 days.';
/** true / false, or null when the server could not be asked. */
async function hasSession(address:string):Promise<boolean|null>{
  try{const result=await sessionRequest();return !!result.signedIn&&result.address===address;}
  catch{return null;}
}
async function verifyAddress(address:string):Promise<ScanOutcome>{
  try{
    const result=await sessionRequest();
    if(!result.signedIn||result.address!==address)return {kind:'fault',message:'Sign-in needed. Press TRY AGAIN, then approve the message in your wallet. It is free: no transaction, nothing is spent.'};
    return result.allowed?{kind:'found',idText:'XTRATA #'+result.tokenId,tokenId:result.tokenId}:{kind:'denied',reason:result.error||'No Audionaut in wallet'};
  }catch(error){return {kind:'fault',message:(error as Error).message||'Could not verify access.'};}
}

let signInFor = ''; // a connected wallet that only needs to sign in
function askToSign(address: string, before = '') {
  signInFor = address;
  $('denied-who').textContent = short(address);
  screen.needsSignIn(`${before ? before + ' ' : ''}Wallet ${short(address)} is connected. ${SIGN_IN_HELP}`);
}

/** The wallet signs the Xtrata message, then the usual check runs. */
async function signInAndScan(address: string) {
  signInFor = '';
  screen.waitingForWallet('Your wallet is asking you to sign a message. Approve it to enter: it is free, nothing is spent.', 'SIGN THE MESSAGE IN YOUR WALLET');
  let signature: string, challenge: { id: string };
  try {
    ({ challenge } = await sessionRequest({ action: 'challenge', address }));
    signature = await requestStructuredSignature({ ...creatorProofData(challenge as never), network: 'mainnet', stxAddress: address,
      appDetails: { name: 'Xtrata sign-in for AudioNaut Pro', icon: location.origin + '/favicon.ico' } });
  } catch (error) {
    // Cancelled or refused in the wallet: nothing happened, so just offer the button again.
    askToSign(address, `Nothing was signed (${(error as Error).message || 'the wallet closed'}).`);
    return;
  }
  try {
    await sessionRequest({ action: 'verify', id: challenge.id, signature });
  } catch (error) {
    const message = (error as Error).message || 'Sign-in failed.';
    if (/does not (currently )?hold an Audionaut/i.test(message)) screen.showDenied('No Audionaut in this wallet');
    else screen.showFault(message);
    return;
  }
  await runScan(address);
}

function watch() {
  if (!recheck) recheck = setInterval(() => void verifySilently(), RECHECK_MS);
}
function unwatch() {
  clearInterval(recheck);
  recheck = undefined;
}

/** Runs the access screen for a connected address and, on success, steps aside for the sequencer. */
async function runScan(address: string) {
  $('denied-who').textContent = short(address);
  const result = await screen.scan(verifyAddress(address), {
    onGranted: (outcome) => prepareSequencer(address, outcome.tokenId)
  });
  if (result !== 'unlocked') {
    if (!sequencerLive) stopSequencer();
    return;
  }
  screen.setBusy(true); // hold the button while the screen steps aside
  await wait(REVEAL_PAUSE_MS);
  document.body.dataset.view = 'seq';
  watch();
}

async function verifySilently() {
  const session = wallet.getSession();
  if (!session.isConnected || !session.address || busy || document.body.dataset.view !== 'seq') return;
  const outcome = await verifyAddress(session.address);
  if (outcome.kind === 'found') return;
  ($('daw') as HTMLIFrameElement).contentWindow?.postMessage({type:'audionaut-pro-access-expired'},location.origin);
  unwatch();
  document.body.dataset.view = 'gate';
  $('denied-who').textContent = short(session.address);
  if (outcome.kind === 'fault' && (await hasSession(session.address)) === false)
    askToSign(session.address, 'Your sign-in has run out (it lasts 7 days). Your project is still open.');
  else screen.showFault(outcome.kind==='fault'?outcome.message:'Audionaut access needs renewal. Your loaded project has been kept in memory.');
  if(!document.getElementById('pro-export-current')){
    const rescue=document.createElement('button');rescue.id='pro-export-current';rescue.className='action';rescue.textContent='Download open project';
    rescue.addEventListener('click',()=>($('daw') as HTMLIFrameElement).contentWindow?.postMessage({type:'audionaut-pro-export-project'},location.origin));
    document.querySelector('.controls')?.append(rescue);
  }
}

async function enter() {
  if (busy) return;
  busy = true;
  signInFor = '';
  try {
    screen.waitingForWallet();
    const session = await wallet.connect();
    if (!session.isConnected || !session.address) {
      screen.sealed();
      return;
    }
    if (session.network && session.network !== 'mainnet') {
      screen.showFault('Switch your wallet to Stacks mainnet and try again.');
      return;
    }
    if ((await hasSession(session.address)) === false) await signInAndScan(session.address);
    else await runScan(session.address);
  } catch (error) {
    screen.showFault((error as Error).message || 'Could not connect the wallet.');
  } finally {
    busy = false;
  }
}

async function recheckNow() {
  const session = wallet.getSession();
  if (!session.isConnected || !session.address) return enter();
  if (busy) return;
  busy = true;
  try {
    if ((await hasSession(session.address)) === false) await signInAndScan(session.address);
    else await runScan(session.address);
  } finally {
    busy = false;
  }
}

async function leave() {
  if (busy) return;
  busy = true;
  try {
    try {
      await fetch('/api/audionaut-beta-pro/session',{method:'DELETE',credentials:'same-origin'});
      await wallet.disconnect();
    } catch {
      /* best effort */
    }
    unwatch();
    document.body.dataset.view = 'gate';
    $('denied-who').textContent = '';
    await wait(500); // the access screen fades back in over the sequencer
    stopSequencer();
    await screen.relock();
  } finally {
    busy = false;
  }
}

$('action').addEventListener('click', () => {
  const session = wallet.getSession();
  const connected = session.isConnected && !!session.address;
  // SIGN IN, and TRY AGAIN with a wallet already connected, never reconnect the wallet: only
  // SWITCH WALLET does that. The signature is the only thing missing.
  if (screen.state === 'sealed') void (signInFor && connected && session.address === signInFor ? recheckNow() : enter());
  else if (screen.state === 'denied') void (connected ? recheckNow() : enter());
});
$('switch').addEventListener('click', () => void enter());
for (const id of ['leave', 'leave-denied']) $(id).addEventListener('click', () => void leave());

// Returning visitor with a saved session: run the check again without a wallet popup.
{
  const session = wallet.getSession();
  if (session.isConnected && session.address && (!session.network || session.network === 'mainnet')) {
    busy = true;
    void (async () => {
      // Connected but not signed in (first visit here, or the 7-day sign-in ran out): say so and
      // offer one button, rather than playing a failed check.
      if ((await hasSession(session.address!)) === false) askToSign(session.address!);
      else await runScan(session.address!);
    })().finally(() => {
      busy = false;
    });
  }
}
