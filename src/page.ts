import devinWordmark from './assets/brand/devin-wordmark.svg';
import cognitionWordmark from './assets/brand/cognition-wordmark.svg';
import { contact, invitation } from './config/contact';

const escape = (value: string) => value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const displayUrl = (url: string) => url.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/+$/, '');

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
        <a class="nav-cta" href="#provalo">Chiedimi una licenza ${icon('diagonal')}</a>
      </div>
    </header>
    <main>
      <section id="esplora" class="puzzle-hero" aria-labelledby="hero-title">
        <div class="puzzle-stage">
          <div class="puzzle-heading"><img src="${devinWordmark}" alt="Devin" width="119" height="28" /><h1 id="hero-title">Scopri Devin.<br>Un pezzo alla volta.</h1><p>L’ingegnere software autonomo, spiegato in 8 pezzi.</p></div>
          ${puzzle}
        </div>
        <div class="puzzle-footer"><span class="puzzle-progress"><span class="puzzle-progress-dots" aria-hidden="true">${Array.from({length:8},(_,i)=>`<i class="${i < explored ? 'filled' : ''}"></i>`).join('')}</span>${explored}<span>/ 8 esplorati</span></span><button id="surprise">${icon('spark')} Scegli per me</button><a href="#come-funziona">C’è altro da scoprire ${icon('arrow')}</a></div>
      </section>
      <section class="how-section" id="come-funziona" aria-labelledby="how-title"><div class="wrap">
        <div class="how-intro"><span class="eyebrow">COME FUNZIONA</span><h2 id="how-title">Tu descrivi il risultato.<br>Devin lo consegna, provato.</h2></div>
        <div class="steps-grid"><article><span class="step-number">01</span><h3>Chiedi dove lavori già</h3><p>Sito di Devin, Slack, Teams, Linear, Jira o un commento su GitHub.</p></article><article><span class="step-number">02</span><h3>Devin lavora sul suo computer</h3><p>Una macchina virtuale nel cloud: scrive il codice, lo esegue e prova l’app nel browser.</p></article><article><span class="step-number">03</span><h3>Tu rivedi e decidi</h3><p>Ricevi una pull request con la spiegazione, il video del test e la revisione di Devin Review.</p></article></div>
        <div class="honesty-note">${icon('shield')}<p>Questa pagina mostra fotogrammi reali dal video ufficiale e schermate ricostruite. Devin vero lavora sui tuoi repository, con gli accessi che gli dai, e le persone restano responsabili delle decisioni.</p></div>
      </div></section>
      <section id="provalo" class="contact-section wrap" aria-labelledby="contact-title">
        <div class="contact-panel">
          <div class="contact-copy">
            <span class="eyebrow">PROVALO NEL TUO LAVORO</span>
            <h2 id="contact-title">${escape(invitation)}</h2>
            <p>Apri il link o inquadra il QR: mi scrivi e troviamo insieme il modo per farti provare Devin.</p>
            <a class="button license-button" href="${escape(contact.licenseUrl)}" target="_blank" rel="noopener noreferrer">Chiedimi una licenza ${icon('diagonal')}</a>
          </div>
          <div class="contact-license-card">
            <div class="contact-qr contact-qr-large" data-qr="${escape(contact.licenseUrl)}" role="img" aria-label="QR per chiedere una licenza"></div>
            <span>Inquadra per chiedere una licenza</span>
            <code>${escape(displayUrl(contact.licenseUrl))}</code>
          </div>
        </div>
        <div class="contact-social" aria-labelledby="contact-social-title">
          <h3 id="contact-social-title">Resta in contatto</h3>
          <div class="contact-social-grid">
            <article class="contact-social-card">
              <div class="contact-social-copy">
                <h4>Canale Telegram</h4>
                <p>Segui il canale Devin su Telegram.</p>
                <code>${escape(displayUrl(contact.telegramUrl))}</code>
                <a href="${escape(contact.telegramUrl)}" target="_blank" rel="noopener noreferrer">Apri Telegram ↗</a>
              </div>
              <div class="contact-qr contact-qr-small" data-qr="${escape(contact.telegramUrl)}" role="img" aria-label="QR per il canale Telegram"></div>
            </article>
            <article class="contact-social-card">
              <div class="contact-social-copy">
                <h4>Devin AI Trento su Luma</h4>
                <p>Trova gli eventi e iscriviti su Luma.</p>
                <code>${escape(displayUrl(contact.lumaUrl))}</code>
                <a href="${escape(contact.lumaUrl)}" target="_blank" rel="noopener noreferrer">Apri Luma ↗</a>
              </div>
              <div class="contact-qr contact-qr-small" data-qr="${escape(contact.lumaUrl)}" role="img" aria-label="QR per gli eventi su Luma"></div>
            </article>
          </div>
        </div>
      </section>
    </main>
    <footer class="footer wrap"><div class="footer-brand"><span>Devin è un prodotto di</span><img src="${cognitionWordmark}" alt="Cognition" width="123" height="24" /></div><span>MUSE × Speck&Tech · Trento</span><a href="${escape(contact.telegramUrl)}" target="_blank" rel="noopener noreferrer">Telegram</a><a href="${escape(contact.lumaUrl)}" target="_blank" rel="noopener noreferrer">Luma</a><button id="reset-progress" title="Azzera le demo esplorate">Ricomincia il percorso ${icon('refresh')}</button></footer>
    <div id="modal-root"></div><div class="toast" role="status" id="toast"></div>`;
}
