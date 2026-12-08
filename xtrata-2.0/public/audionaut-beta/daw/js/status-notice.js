// The status line sits at the foot of the page, where the synth dock and long song lists
// often hide it. While it is off-screen, each new message also shows briefly in a notice
// under the header, so confirmations and errors are always seen. The notice copies the
// status line; screen readers hear the status line itself (its own live region).
const SHOW_MS = 4000;
const ERROR_MS = 8000;

export function initStatusNotice() {
  const bar = document.querySelector('#status-bar');
  const text = document.querySelector('#status-text');
  if (!bar || !text || document.querySelector('#status-notice')) return;
  const notice = document.createElement('div');
  notice.id = 'status-notice';
  notice.setAttribute('aria-hidden', 'true');
  notice.title = 'Dismiss';
  notice.hidden = true;
  document.body.append(notice);
  let barVisible = true;
  let timer = 0;
  const hide = () => {
    clearTimeout(timer);
    notice.classList.remove('show');
    timer = setTimeout(() => (notice.hidden = true), 200);
  };
  notice.addEventListener('click', hide);
  new IntersectionObserver(
    ([entry]) => {
      barVisible = entry.isIntersecting && entry.intersectionRatio > 0.9;
      if (barVisible) hide();
    },
    { threshold: [0, 0.9, 1] }
  ).observe(bar);
  function place() {
    const top = document.querySelector('#sticky-top');
    const rect = top?.getBoundingClientRect();
    const pinned = rect && rect.height && getComputedStyle(top).position === 'sticky';
    notice.style.setProperty('--status-notice-top', (pinned ? Math.max(0, rect.bottom) + 8 : 8) + 'px');
  }
  function show() {
    const message = text.textContent.trim();
    if (barVisible || !message) return;
    const error = text.classList.contains('error');
    place();
    notice.textContent = message;
    notice.classList.toggle('error', error);
    clearTimeout(timer);
    notice.hidden = false;
    requestAnimationFrame(() => notice.classList.add('show'));
    timer = setTimeout(hide, error ? ERROR_MS : SHOW_MS);
  }
  // Every writer sets #status-text directly, so watching it catches all of them.
  new MutationObserver(show).observe(text, {
    childList: true,
    characterData: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class']
  });
}
