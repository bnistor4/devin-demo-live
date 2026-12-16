import QRCode from 'qrcode';
import { displayUrl, qrTargets, type QrKind } from './config/contact';

const escape = (value: string) => value.replace(/[&<>"']/g, char => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}[char]!));

export function openQrOverlay(kind: QrKind, returnFocus?: HTMLElement | null) {
  const target = qrTargets[kind];
  const opener = returnFocus === undefined
    ? document.activeElement instanceof HTMLElement ? document.activeElement : null
    : returnFocus;
  const overlay = document.createElement('div');
  overlay.className = 'qr-overlay-backdrop';
  overlay.innerHTML = `<section class="qr-overlay-dialog" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="qr-overlay-title">
    <button class="qr-overlay-close" type="button">Chiudi</button>
    <div class="qr-overlay-content">
      <h2 id="qr-overlay-title">${escape(target.title)}</h2>
      <div class="qr-overlay-code" aria-hidden="true"></div>
      <code class="qr-overlay-url">${escape(displayUrl(target.url))}</code>
    </div>
  </section>`;

  const closeButton = overlay.querySelector<HTMLButtonElement>('.qr-overlay-close')!;
  const qr = overlay.querySelector<HTMLElement>('.qr-overlay-code')!;
  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    overlay.remove();
    document.documentElement.classList.remove('qr-overlay-open');
    document.body.classList.remove('qr-overlay-open');
    opener?.focus({ preventScroll: true });
  };

  overlay.addEventListener('click', event => {
    if (!qr.contains(event.target as Node)) close();
  });
  overlay.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusables = [...overlay.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex="0"]')];
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (!first || !last) {
      event.preventDefault();
      overlay.querySelector<HTMLElement>('.qr-overlay-dialog')?.focus();
    } else if (event.shiftKey && (document.activeElement === first || !overlay.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !overlay.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  });
  closeButton.addEventListener('click', close);

  document.documentElement.classList.add('qr-overlay-open');
  document.body.classList.add('qr-overlay-open');
  document.body.append(overlay);
  closeButton.focus({ preventScroll: true });

  void QRCode.toString(target.url, {
    type: 'svg',
    margin: 2,
    errorCorrectionLevel: 'M',
    color: { dark: '#191919', light: '#ffffff' },
  }).then(svg => {
    if (qr.isConnected) qr.innerHTML = svg;
  });
}
