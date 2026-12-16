import type { Demo } from './content';
import { contact } from './config/contact';

type Icon = (name: string, extra?: string) => string;

const escape = (value: string) => value.replace(/[&<>"']/g, char => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}[char]!));

const sourceCaptions = {
  video: 'Fotogramma dal video ufficiale di Devin',
  site: 'Immagine ufficiale da devin.ai',
  docs: 'Schermata dalla documentazione ufficiale di Devin',
};

function renderPractical(demo: Demo) {
  const list = (items: string[]) => `<ul>${items.map(item => `<li>${escape(item)}</li>`).join('')}</ul>`;
  return `<div class="practical-panel">
    <section><h4>Come si usa</h4>${list(demo.howTo)}</section>
    <section><h4>Perché conta</h4>${list(demo.why)}</section>
  </div>`;
}

function renderVisual(demo: Demo, stepIndex: number) {
  if (stepIndex === demo.steps.length) return renderPractical(demo);
  const step = demo.steps[stepIndex];
  if (step.image) {
    const caption = step.source ? sourceCaptions[step.source] : '';
    return `<figure class="step-image-frame"><img src="${step.image}" alt="${escape(step.alt ?? '')}" /><figcaption>${caption}</figcaption></figure>`;
  }
  return `<div class="step-mock">${step.mock?.() ?? ''}</div>`;
}

export function renderWorkspace(demo: Demo, stepIndex: number, icon: Icon, devinSymbol: string, demoIndex: number) {
  const total = demo.steps.length + 1;
  const isPractical = stepIndex === demo.steps.length;
  const step = isPractical ? { title: 'In pratica', text: '' } : demo.steps[stepIndex];
  const nextLabel = stepIndex === demo.steps.length - 1 ? 'Ricapitola' : 'Avanti';
  const dots = [...demo.steps.map(item => item.title), 'In pratica'].map((title, index) => `
    <button class="step-dot ${index === stepIndex ? 'is-current' : ''}" type="button" data-step="${index}" aria-label="Passo ${index + 1}: ${escape(title)}" ${index === stepIndex ? 'aria-current="step"' : ''}></button>`).join('');

  return `<div class="modal-backdrop">
    <section class="workspace-modal" role="dialog" aria-modal="true" aria-labelledby="demo-title">
      <header class="workspace-header">
        <div class="workspace-breadcrumb">
          <button class="workspace-home" id="workspace-home" type="button" aria-label="Torna alla home">
            <img src="${devinSymbol}" width="18" height="21" alt="" />
            <span>Esperienza ${String(demoIndex + 1).padStart(2, '0')} / 08</span>
          </button>
          <span class="breadcrumb-divider">/</span><strong>${escape(demo.tag)}</strong>
        </div>
        <button class="workspace-close" id="close-modal" type="button" aria-label="Torna al puzzle">${icon('arrow')}<span>Torna al puzzle</span></button>
      </header>
      <div class="workspace-layout">
        <div class="workspace-copy" tabindex="0" aria-label="Contenuto del passo">
          <div class="workspace-intro">
            <span class="workspace-tag">${escape(demo.tag)}</span>
            <h2 id="demo-title">${escape(demo.title)}</h2>
            <p>${escape(demo.subtitle)}</p>
          </div>
          <section class="step-copy" id="step-copy" aria-live="polite" aria-atomic="true">
            <p class="step-count">Passo ${stepIndex + 1} di ${total}</p>
            <h3 tabindex="-1">${escape(step.title)}</h3>
            ${step.text ? `<p class="step-text">${escape(step.text)}</p>` : ''}
          </section>
            <div class="step-controls">
              <nav class="step-navigation ${isPractical ? 'is-practical' : ''}" aria-label="Navigazione dei passi">
                <button type="button" data-action="previous" ${stepIndex === 0 ? 'disabled' : ''}>${icon('arrow')}<span>Indietro</span></button>
              ${isPractical
                ? `<div class="practical-next"><button class="is-primary" type="button" data-action="next-demo"><span>Prossimo pezzo →</span></button><a class="license-secondary" href="${escape(contact.licenseUrl)}" target="_blank" rel="noopener noreferrer">Chiedimi una licenza ↗</a></div>`
                : `<button type="button" data-action="next"><span>${nextLabel}</span>${icon('arrow')}</button>`}
            </nav>
            <div class="step-dots" aria-label="Seleziona un passo">${dots}</div>
          </div>
        </div>
        <div class="workspace-visual-column">
          <div class="visual-stage" tabindex="0" aria-label="Visual del passo: ${escape(step.title)}">${renderVisual(demo, stepIndex)}</div>
        </div>
      </div>
    </section>
  </div>`;
}
