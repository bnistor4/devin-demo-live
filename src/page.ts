import devinWordmark from './assets/brand/devin-wordmark.svg';
import devinSymbol from './assets/brand/devin-symbol.svg';
import cognitionWordmark from './assets/brand/cognition-wordmark.svg';
import { contact, invitation } from './config/contact';

const escape = (value: string) => value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));

export { devinSymbol };

export function renderPage({ puzzle, explored, icon }: {
  puzzle: string; explored: number;
  icon: (name: string, extra?: string) => string;
}) {
  return `
    <a class="skip-link" href="#esplora">Vai alle esperienze</a>
    <header class="header">
      <div class="nav-wrap">
        <a class="brand" href="#" aria-label="Devin, torna all’inizio"><img class="devin-wordmark" src="${devinWordmark}" alt="Devin" width="119" height="28" /></a>
        <span class="brand-note">MUSE × Speck&Tech <span>17.12.2026 · Trento</span></span>
        <nav aria-label="Navigazione principale"><a href="#come-funziona">Come funziona</a></nav>
        <a class="nav-cta" href="#provalo">Parliamone ${icon('diagonal')}</a>
      </div>
    </header>
    <main>
      <section id="esplora" class="puzzle-hero" aria-labelledby="hero-title">
        <div class="puzzle-stage">
          <div class="puzzle-heading"><img src="${devinWordmark}" alt="Devin" width="119" height="28" /><h1 id="hero-title">Scopri cosa<br> può fare.</h1><p>Un pezzo alla volta.</p></div>
          ${puzzle}
        </div>
        <div class="puzzle-footer"><span class="puzzle-progress"><span class="puzzle-progress-dots" aria-hidden="true">${Array.from({length:8},(_,i)=>`<i class="${i < explored ? 'filled' : ''}"></i>`).join('')}</span>${explored}<span>/ 8 esplorati</span></span><button id="surprise">${icon('spark')} Scegli per me</button><a href="#come-funziona">C’è altro da scoprire ${icon('arrow')}</a></div>
      </section>
      <section class="how-section" id="come-funziona" aria-labelledby="how-title"><div class="wrap">
        <div class="how-intro"><span class="eyebrow">OLTRE IL PUZZLE</span><h2 id="how-title">Tu dai la direzione.<br>Devin si mette al lavoro.</h2><p>Non serve parlare in codice.<br>Serve sapere dove vuoi arrivare.</p></div>
        <div class="steps-grid"><article><span class="step-number">01</span><h3>Racconta l’obiettivo.</h3><p>Usa parole normali. Cosa vuoi ottenere? Per chi? Cosa conta davvero?</p></article><article><span class="step-number">02</span><h3>Segui il lavoro.</h3><p>Devin pianifica, usa i suoi strumenti e ti aggiorna. Puoi correggere la rotta.</p></article><article><span class="step-number">03</span><h3>Decidi tu, alla fine.</h3><p>Controlla il risultato, chiedi modifiche e approva. L’ultima parola resta tua.</p></article></div>
        <div class="honesty-note">${icon('shield')}<p>Un collega AI, non una bacchetta magica. I risultati vanno verificati. Il Devin reale richiede una connessione e gli accessi ai tuoi strumenti.</p></div>
      </div></section>
      <section id="provalo" class="contact-section wrap" aria-labelledby="contact-title"><div class="contact-panel">
        <div class="contact-copy"><img class="contact-wordmark" src="${devinWordmark}" alt="Devin" width="119" height="28" /><span class="eyebrow">LA PROSSIMA IDEA È LA TUA.</span><h2 id="contact-title">${invitation}</h2><div class="contact-actions">
          ${contact.email ? `<a class="button cream-button" href="mailto:${escape(contact.email)}">${icon('mail')} Scrivimi una mail ${icon('diagonal')}</a>` : ''}
          ${contact.linkedin ? `<a class="button cream-button" href="${escape(contact.linkedin)}" target="_blank" rel="noopener noreferrer">${icon('link')} Ci vediamo su LinkedIn ${icon('diagonal')}</a>` : ''}
          ${!contact.email && !contact.linkedin ? `<span class="contact-placeholder">${icon('chat')} ${escape(contact.placeholder)}</span>` : ''}
        </div></div>
        <div class="contact-side"><div class="contact-ticket">${contact.qrImageDataUrl.startsWith('data:image/') ? `<img class="qr-image" src="${escape(contact.qrImageDataUrl)}" alt="${escape(contact.qrLabel)}" /><span>${escape(contact.qrLabel)}</span>` : `${icon('chat')}<strong>${escape(contact.name)}</strong><span>Un’idea, una domanda,<br>un primo ciao.</span><span class="ticket-location">MUSE, Trento ${icon('diagonal')}</span>`}</div></div>
      </div></section>
    </main>
    <footer class="footer wrap"><div class="footer-brand"><span>Devin è un prodotto di</span><img src="${cognitionWordmark}" alt="Cognition" width="123" height="24" /></div><span>MUSE × Speck&Tech · Trento</span><button id="reset-progress" title="Azzera le demo esplorate">Ricomincia il percorso ${icon('refresh')}</button></footer>
    <div id="modal-root"></div><div class="toast" role="status" id="toast"></div>`;
}
