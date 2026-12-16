import './design-system/typography.css';
import './design-system/tokens.css';
import './style.css';
import './puzzle.css';
import './workspace.css';
import { renderPuzzle } from './puzzle';
import { changeScene } from './scene';
import { renderPage } from './page';
import { demos } from './content';
import { renderWorkspace } from './workspace';
import { openQrOverlay } from './qr-overlay';
import QRCode from 'qrcode';
import devinSymbol from './assets/brand/devin-symbol.svg';
import appIcon192 from './assets/icon-192.png';
import appIcon512 from './assets/icon-512.png';

const touchIcon = document.createElement('link');
touchIcon.rel = 'apple-touch-icon';
touchIcon.href = appIcon192;
document.head.append(touchIcon);

if (location.protocol === 'https:' || location.protocol === 'http:') {
  const manifest = {
    name: 'Devin — dal dire al fare',
    short_name: 'Devin demo',
    id: new URL('/', location.href).href,
    start_url: location.href.split('#')[0],
    scope: new URL('./', location.href).href,
    display: 'standalone',
    background_color: '#fcfcfc',
    theme_color: '#191919',
    icons: [
      { src: appIcon192, sizes: '192x192', type: 'image/png' },
      { src: appIcon512, sizes: '512x512', type: 'image/png' },
    ],
  };
  const link = document.createElement('link');
  link.rel = 'manifest';
  link.crossOrigin = 'use-credentials';
  link.href = `data:application/manifest+json,${encodeURIComponent(JSON.stringify(manifest))}`;
  document.head.append(link);
}

const icons: Record<string, string> = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  diagonal: '<path d="M6 18 18 6M6 6h12v12"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  spark: '<path d="m12 3 2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6z"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3m6 0h4"/>',
  bot: '<rect x="4" y="7" width="16" height="13" rx="4"/><path d="M12 3v4M1 12v4m22-4v4M8 12h.01M16 12h.01M9 16h6"/>',
  branch: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="6" r="2"/><path d="M6 7v10m0-4h5a7 7 0 0 0 7-5"/>',
  browser: '<rect x="2" y="3" width="20" height="18" rx="3"/><path d="M2 8h20M6 5.5h.01M9 5.5h.01m1 9 2 2 4-4"/>',
  bolt: '<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>',
  chat: '<path d="M21 11a9 9 0 0 1-9 9H4l-3 2 2-7a9 9 0 1 1 18-4Z"/><path d="M7 10h10M7 14h6"/>',
  layers: '<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
  monitor: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
  refresh: '<path d="M3 10a9 9 0 1 1 1 7M3 4v6h6"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 5 9 8 9-8"/>',
  link: '<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2"/>',
  shield: '<path d="m12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6z"/><path d="m8 12 3 3 5-6"/>',
  qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v2m-6 5h2m3-3h2m-3 0v3"/>',
  expand: '<path d="M15 3h6v6m0-6-7 7M9 21H3v-6m0 6 7-7M3 9V3h6M3 3l7 7m5 11h6v-6m0 6-7-7"/>',
};

const icon = (name: string, extra = '') =>
  `<svg class="icon ${extra}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] ?? icons.spark}</svg>`;

let explored = new Set<string>();
try {
  const saved = JSON.parse(localStorage.getItem('devin-explored') || '[]');
  if (Array.isArray(saved)) explored = new Set(saved.filter((id: unknown) => typeof id === 'string' && demos.some(demo => demo.id === id)));
} catch {
  explored = new Set();
}

let active: (typeof demos)[number] | null = null;
let stepIndex = 0;
let previousFocus: HTMLElement | null = null;

function render() {
  const puzzle = renderPuzzle(demos, explored, icon);
  document.querySelector<HTMLDivElement>('#app')!.innerHTML = renderPage({ puzzle, explored: explored.size, icon });
  bindPage();
  void renderContactQrs();
}

async function renderContactQrs() {
  const placeholders = [...document.querySelectorAll<HTMLElement>('[data-qr]')];
  await Promise.all(placeholders.map(async placeholder => {
    const url = placeholder.dataset.qr;
    if (!url) return;
    const svg = await QRCode.toString(url, {
      type: 'svg',
      margin: 1,
      errorCorrectionLevel: 'M',
      color: { dark: '#191919', light: '#ffffff' },
    });
    if (placeholder.isConnected && placeholder.dataset.qr === url) placeholder.innerHTML = svg;
  }));
}

function setMobileQrMenu(open: boolean, focusToggle = false) {
  const menu = document.querySelector<HTMLElement>('#mobile-qr-menu');
  const toggle = document.querySelector<HTMLButtonElement>('#mobile-qr-toggle');
  if (!menu || !toggle) return;
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
  if (focusToggle) toggle.focus({ preventScroll: true });
}

function bindPage() {
  document.querySelectorAll<HTMLButtonElement>('[data-demo]').forEach(button => {
    button.onclick = () => openDemo(button.dataset.demo!, button);
  });

  const mobileQrToggle = document.querySelector<HTMLButtonElement>('#mobile-qr-toggle');
  const mobileQrMenu = document.querySelector<HTMLElement>('#mobile-qr-menu');
  if (mobileQrToggle && mobileQrMenu) {
    mobileQrToggle.onclick = () => {
      const opening = mobileQrMenu.hidden;
      setMobileQrMenu(opening);
      if (opening) mobileQrMenu.querySelector<HTMLButtonElement>('button')?.focus({ preventScroll: true });
    };
  }

  document.querySelectorAll<HTMLButtonElement>('[data-qr-kind]').forEach(button => {
    button.onclick = () => {
      const kind = button.dataset.qrKind;
      if (kind !== 'license' && kind !== 'telegram' && kind !== 'luma') return;
      const fromMobileMenu = button.closest('#mobile-qr-menu') !== null;
      if (fromMobileMenu) setMobileQrMenu(false);
      openQrOverlay(kind, fromMobileMenu ? mobileQrToggle : button);
    };
  });

  const surpriseButton = document.querySelector<HTMLButtonElement>('#surprise')!;
  surpriseButton.onclick = () => {
    const available = demos.filter(demo => !explored.has(demo.id));
    const choices = available.length ? available : demos;
    openDemo(choices[Math.floor(Math.random() * choices.length)].id, surpriseButton);
  };

  document.querySelector<HTMLButtonElement>('#reset-progress')!.onclick = () => {
    if (!explored.size) return toast('Tutte le esperienze sono da scoprire.');
    explored.clear();
    saveProgress();
    const y = window.scrollY;
    render();
    window.scrollTo(0, y);
    toast('Progressi azzerati. Puoi ricominciare.');
  };
}

function saveProgress() {
  try {
    localStorage.setItem('devin-explored', JSON.stringify([...explored]));
  } catch {
    // Local storage is optional when the page is opened from a file.
  }
}

function toast(message: string) {
  const element = document.querySelector<HTMLElement>('#toast')!;
  element.textContent = message;
  element.classList.add('show');
  setTimeout(() => element.classList.remove('show'), 3500);
}

function markExplored() {
  if (!active || explored.has(active.id)) return;
  explored.add(active.id);
  saveProgress();
}

function drawWorkspace() {
  if (!active) return;
  const root = document.querySelector<HTMLDivElement>('#modal-root')!;
  root.innerHTML = renderWorkspace(active, stepIndex, icon, devinSymbol, demos.indexOf(active));
  bindWorkspace();
}

function openDemo(id: string, opener?: HTMLElement) {
  previousFocus = opener ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
  const source = previousFocus?.classList.contains('puzzle-piece')
    ? previousFocus
    : document.querySelector<HTMLElement>(`[data-demo="${id}"]`);
  changeScene(() => {
    active = demos.find(demo => demo.id === id) ?? demos[0];
    stepIndex = 0;
    document.body.classList.add('modal-open');
    drawWorkspace();
    document.querySelector<HTMLButtonElement>('#close-modal')?.focus({ preventScroll: true });
  }, source, () => document.querySelector<HTMLElement>('.workspace-modal'));
}

function closeDemo(returnToHome = false) {
  if (!active) return;
  const openerId = previousFocus?.dataset.demo;
  const specialId = previousFocus?.id;
  const opener = () => specialId
    ? document.getElementById(specialId)
    : document.querySelector<HTMLElement>(`[data-demo="${openerId}"]`);
  const destination = () => returnToHome
    ? document.querySelector<HTMLElement>('.brand') ?? document.querySelector<HTMLElement>('[data-demo]')
    : opener() ?? document.getElementById('surprise');
  const y = returnToHome ? 0 : window.scrollY;
  changeScene(() => {
    active = null;
    document.body.classList.remove('modal-open');
    render();
    window.scrollTo({ top: y, behavior: returnToHome ? 'instant' : 'auto' });
    destination()?.focus({ preventScroll: true });
  }, document.querySelector<HTMLElement>('.workspace-modal'), destination, true);
}

function setStep(nextIndex: number, focusAction?: string, focusStep?: number) {
  if (!active) return;
  const focused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const focusVisualStage = focused?.classList.contains('visual-stage') ?? false;
  const currentAction = focused?.dataset.action;
  const currentStep = focused?.dataset.step;
  const currentId = focused?.id;
  const lastStep = active.steps.length;
  const boundedIndex = Math.max(0, Math.min(lastStep, nextIndex));
  if (boundedIndex === stepIndex) return;
  stepIndex = boundedIndex;
  if (stepIndex === lastStep) markExplored();
  drawWorkspace();
  const action = focusAction ?? currentAction;
  const step = focusStep ?? (currentStep === undefined ? undefined : Number(currentStep));
  const actionButton = action ? document.querySelector<HTMLButtonElement>(`.workspace-modal [data-action="${action}"]`) : null;
  const stepButton = step === undefined ? null : document.querySelector<HTMLButtonElement>(`.workspace-modal [data-step="${step}"]`);
  const target = focusVisualStage
    ? document.querySelector<HTMLElement>('.workspace-modal .visual-stage')
    : actionButton && !actionButton.disabled
      ? actionButton
      : stepButton ?? (currentId ? document.getElementById(currentId) : null) ?? document.querySelector<HTMLElement>('#step-copy h3');
  target?.focus({ preventScroll: true });
}

function openNextDemo() {
  if (!active) return;
  const next = demos[(demos.indexOf(active) + 1) % demos.length];
  active = next;
  stepIndex = 0;
  drawWorkspace();
  document.querySelector<HTMLButtonElement>('#close-modal')?.focus({ preventScroll: true });
}

function bindWorkspace() {
  document.querySelector<HTMLButtonElement>('#close-modal')!.onclick = () => closeDemo();
  document.querySelector<HTMLButtonElement>('#workspace-home')!.onclick = () => closeDemo(true);
  document.querySelector<HTMLElement>('.modal-backdrop')!.onclick = event => {
    if (event.target === event.currentTarget) closeDemo();
  };

  document.querySelectorAll<HTMLButtonElement>('[data-action]').forEach(button => {
    button.onclick = event => {
      const action = button.dataset.action;
      if (action === 'close') {
        event.preventDefault();
        closeDemo();
      } else if (action === 'previous') {
        setStep(stepIndex - 1, 'previous');
      } else if (action === 'next') {
        setStep(stepIndex + 1, 'next');
      } else if (action === 'next-demo') {
        openNextDemo();
      }
    };
  });

  document.querySelectorAll<HTMLButtonElement>('[data-step]').forEach(button => {
    button.onclick = () => setStep(Number(button.dataset.step), undefined, Number(button.dataset.step));
  });
}

document.addEventListener('pointerdown', event => {
  const menu = document.querySelector<HTMLElement>('#mobile-qr-menu');
  const toggle = document.querySelector<HTMLButtonElement>('#mobile-qr-toggle');
  if (!menu || menu.hidden || !(event.target instanceof Node)) return;
  if (menu.contains(event.target) || toggle?.contains(event.target)) return;
  setMobileQrMenu(false);
});

document.addEventListener('keydown', event => {
  const mobileQrMenu = document.querySelector<HTMLElement>('#mobile-qr-menu');
  if (event.key === 'Escape' && mobileQrMenu && !mobileQrMenu.hidden) {
    event.preventDefault();
    setMobileQrMenu(false, true);
    return;
  }
  if (!active) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    closeDemo();
    return;
  }
  if ((event.key === 'ArrowUp' || event.key === 'ArrowDown') && event.target instanceof HTMLElement && event.target.matches('.visual-stage, .workspace-copy')) {
    const region = event.target;
    const maxScroll = region.scrollHeight - region.clientHeight;
    if (maxScroll > 0) {
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      const distance = Math.max(40, region.clientHeight * 0.12);
      region.scrollTop = Math.max(0, Math.min(maxScroll, region.scrollTop + direction * distance));
      event.preventDefault();
      return;
    }
  }
  if ((event.key === 'ArrowLeft' || event.key === 'ArrowRight') && !isEditableTarget(event.target)) {
    event.preventDefault();
    setStep(stepIndex + (event.key === 'ArrowRight' ? 1 : -1));
    return;
  }
  if (event.key === 'Tab') {
    const focusables = [...document.querySelectorAll<HTMLElement>('.workspace-modal button:not([disabled]), .workspace-modal a[href], .workspace-modal [tabindex="0"]')];
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && (document.activeElement === first || !document.querySelector('.workspace-modal')?.contains(document.activeElement))) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }
});

function isEditableTarget(target: EventTarget | null) {
  return target instanceof HTMLElement && (
    target.isContentEditable ||
    target.tagName === 'INPUT' ||
    target.tagName === 'TEXTAREA' ||
    target.tagName === 'SELECT'
  );
}

render();
