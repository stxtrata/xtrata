import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');
const main = read('../main.js');
const html = read('../../../index.html');
const css = read('../styles/home.css');

describe('send review and result dialog', () => {
  it('shows the review in a modal dialog, not in the pinned panel', () => {
    expect(html).toMatch(/<dialog class="transfer-dialog" id="transferConfirm"/);
    expect(html).not.toMatch(/class="transfer-confirm" id="transferConfirm"/);
    expect(main).toContain('host.showModal()');
    expect(main).toContain("title.textContent = review ? 'Confirm send' : 'Send result'");
  });

  it('never lets Enter confirm by accident: focus goes to the dialog, not a button', () => {
    expect(main).toMatch(/host\.showModal\(\);[\s\S]{0,200}host\.focus\(\{ preventScroll: true \}\)/);
  });

  it('still opens the wallet only from Confirm send, for exactly what was reviewed', () => {
    expect(main).toContain("confirm.addEventListener('click', () => transferSelectedToken())");
    expect(main).toContain('// The wallet opens only for exactly what the person reviewed.');
    expect(main).toContain('review.recipient !== validation.recipient');
  });

  it('shows the outcome in the dialog too: submitted, cancelled and failed', () => {
    expect(main).toContain("state.transferNotice = { tone: 'ok'");
    expect(main).toContain('Nothing was sent.');
    expect(main).toContain('text: `Transfer failed: ${message}`');
    expect(main).toContain("state.transferNotice = null;");
  });

  it('closes with Esc and Cancel, except while the wallet is waiting', () => {
    expect(main).toMatch(/dom\.transferConfirm\?\.addEventListener\('cancel'[\s\S]{0,200}if \(state\.transferPending\) return;/);
    expect(main).toContain("cancel.disabled = state.transferPending;");
  });

  it('puts the status line above the dialog markup and styles it centred with a backdrop', () => {
    expect(html.indexOf('id="transferStatus"')).toBeLessThan(html.indexOf('id="transferConfirm"'));
    expect(css).toContain('.transfer-dialog::backdrop');
    expect(css).toContain('.transfer-dialog:not([open]) { display: none; }');
  });
});
