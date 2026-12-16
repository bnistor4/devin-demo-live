import devinWordmark from './assets/brand/devin-wordmark.svg';
import devinSymbol from './assets/brand/devin-symbol.svg';
import cognitionWordmark from './assets/brand/cognition-wordmark.svg';
import { contact, invitation } from './config/contact';

const escape = (value: string) => value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));

export { devinSymbol };

export function renderPage({ cards, filters, explored, icon }: {
  cards: string; filters: string; explored: number;
  icon: (name: string, extra?: string) => string;
}) {
  return `
    <a class="skip-link" href="#esplora">Vai alle esperienze</a>
    <header class="header">
      <div class="nav-wrap">
        <a class="brand" href="#" aria-label="Devin, torna all’inizio"><img class="devin-wordmark" src="${devinWordmark}" alt="Devin" width="119" height="28" /></a>
        <span class="brand-note">Da scoprire. Da provare.</span>
        <nav aria-label="Navigazione principale"><a href="#esplora">Esplora</a><a href="#come-funziona">Come funziona</a></nav>
        <a class="nav-cta" href="#provalo">Parliamone ${icon('diagonal')}</a>
      </div>
    </header>
    <main>
      <section class="hero wrap" aria-labelledby="hero-title">
        <div class="event-pill"><span class="live-dot"></span>MUSE × Speck&Tech<span class="pill-divider"></span>Trento, 17 dicembre 2026</div>
        <h1 id="hero-title">Le tue idee.<br>Il lavoro di <span>Devin.</span></h1>
        <p class="hero-lead">Conosci il collega AI che trasforma un obiettivo in software.<br class="desktop-break"> Otto esperienze da provare. Nessuna competenza tecnica richiesta.</p>
        <div class="hero-actions"><a class="button primary" href="#esplora">Esplora le possibilità ${icon('arrow')}</a><button class="button secondary" id="surprise">${icon('spark')} Scegli per me</button></div>
        <p class="hero-footnote">Simulazioni guidate, senza account. Funzionano anche offline.</p>
        <div class="product-preview" aria-label="Anteprima illustrativa di una sessione Devin">
          <div class="preview-titlebar"><span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>Devin / Il sito per il meetup</span><span class="preview-demo-label">Anteprima simulata</span></div>
          <div class="preview-layout">
            <aside class="preview-sidebar" aria-label="Un esempio dello spazio di lavoro">
              <img class="preview-symbol" src="${devinSymbol}" alt="" width="24" height="27" />
              <span class="preview-nav-item">${icon('bot')} Bot</span><span class="preview-nav-item selected">${icon('terminal')} Sessioni</span><span class="preview-nav-item">${icon('branch')} Proposte di modifica</span>
              <span class="sidebar-section">IL TUO PROGETTO</span><span class="sidebar-task"><span class="live-dot"></span>Il sito per il meetup</span><span class="sidebar-muted">Un’idea da cui partire</span>
              <div class="sidebar-bottom">${icon('shield')} Tu mantieni il controllo.</div>
            </aside>
            <div class="preview-conversation">
              <div class="preview-conversation-title"><span>Il sito per il meetup</span><span class="status-chip">Pronto da verificare</span></div>
              <div class="preview-user">Crea una pagina per il nostro prossimo meetup a Trento.</div>
              <div class="preview-assistant"><img src="${devinSymbol}" width="21" height="24" alt="Devin" /><div><strong>Devin <span>La tua idea, un passo alla volta.</span></strong><p>Preparo una pagina con il programma, il luogo e un modulo per partecipare.</p></div></div>
              <div class="preview-timeline"><span>${icon('check')} Obiettivo e contesto</span><span>${icon('check')} Prima versione della pagina</span><span>${icon('check')} Verifica nel browser</span></div>
              <button class="preview-open" id="start-session">Prova questa sessione ${icon('arrow')}</button>
              <div class="preview-input" aria-hidden="true">Chiedi, chiarisci, cambia direzione…<span>${icon('arrow')}</span></div>
            </div>
            <div class="preview-result"><div class="preview-result-bar">${icon('browser')} Anteprima del risultato</div><div class="preview-site"><span class="preview-site-tag">MUSE · TRENTO</span><h2>Le idee migliori<br>si incontrano.</h2><p>Una serata per conoscere l’AI.<br>E immaginare cosa farci, insieme.</p><span class="preview-site-date">17 dicembre, 2026 ${icon('diagonal')}</span><span class="preview-site-button">Ci vediamo lì ${icon('arrow')}</span><div class="preview-site-art" aria-hidden="true"><img src="${devinSymbol}" alt="" /></div></div></div>
          </div>
        </div>
        <div class="hero-caption"><span>${icon('terminal')} Un obiettivo. Uno spazio di lavoro. Un risultato.</span><span>Tu scegli la direzione.</span></div>
      </section>
      <section id="esplora" class="explore wrap" aria-labelledby="explore-title">
        <div class="section-heading"><div><span class="eyebrow">SCOPRI DEVIN</span><h2 id="explore-title">Cosa vuoi fare, oggi?</h2><p>Scegli un’esperienza e guarda cosa succede.</p></div><div class="progress-badge"><span class="progress-ring" style="--progress:${explored / 8 * 100}%"><b>${explored}</b></span><span><strong>di 8 esperienze</strong><br>esplorate da te</span></div></div>
        <div class="filter-bar"><div class="filters" role="group" aria-label="Filtra le demo">${filters}</div><span class="filter-hint">${icon('play')} Parti da quello che ti incuriosisce.</span></div>
        <div class="cards-grid" id="cards">${cards}</div>
        <div class="demo-disclaimer">${icon('shield')} Qui provi simulazioni, non sessioni reali. Nessun account e nessun dato inviato.</div>
      </section>
      <section class="how-section" id="come-funziona" aria-labelledby="how-title"><div class="wrap">
        <div class="how-intro"><span class="eyebrow">COME SI LAVORA INSIEME</span><h2 id="how-title">Tu dai la direzione.<br>Devin si mette al lavoro.</h2><p>Non serve parlare in codice.<br>Serve sapere dove vuoi arrivare.</p></div>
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
