import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-500.css';
import '@fontsource/dm-sans/latin-600.css';
import '@fontsource/dm-sans/latin-700.css';
import '@fontsource/space-grotesk/latin-500.css';
import '@fontsource/space-grotesk/latin-600.css';
import '@fontsource/space-grotesk/latin-700.css';
import './style.css';
import './readability.css';
import { contact, invitation } from './config/contact';
import appIcon192 from './assets/icon-192.png';
import appIcon512 from './assets/icon-512.png';

// Install metadata is local too. No service worker: the standalone HTML is the offline version.
const touchIcon = document.createElement('link');
touchIcon.rel = 'apple-touch-icon'; touchIcon.href = appIcon192; document.head.append(touchIcon);
if (location.protocol === 'https:' || location.protocol === 'http:') {
  const manifest = { name: 'Devin — dal dire al fare', short_name: 'Devin demo',
    id: new URL('/', location.href).href, start_url: location.href.split('#')[0],
    scope: new URL('./', location.href).href, display: 'standalone',
    background_color: '#fafbf7', theme_color: '#176b55',
    icons: [{ src: appIcon192, sizes: '192x192', type: 'image/png' }, { src: appIcon512, sizes: '512x512', type: 'image/png' }],
  };
  const link = document.createElement('link'); link.rel = 'manifest'; link.crossOrigin = 'use-credentials';
  link.href = `data:application/manifest+json,${encodeURIComponent(JSON.stringify(manifest))}`; document.head.append(link);
}

const icons: Record<string, string> = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  diagonal: '<path d="M6 18 18 6M6 6h12v12"/>',
  play: '<path d="m9 5 11 7-11 7z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  spark: '<path d="m12 3 2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6z"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3m6 0h4"/>',
  bot: '<rect x="4" y="7" width="16" height="13" rx="4"/><path d="M12 3v4M1 12v4m22-4v4M8 12h.01M16 12h.01M9 16h6"/>',
  branch: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="6" r="2"/><path d="M6 7v10m0-4h5a7 7 0 0 0 7-5"/>',
  browser: '<rect x="2" y="3" width="20" height="18" rx="3"/><path d="M2 8h20M6 5.5h.01M9 5.5h.01m1 9 2 2 4-4"/>',
  bolt: '<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>',
  chat: '<path d="M21 11a9 9 0 0 1-9 9H4l-3 2 2-7a9 9 0 1 1 18-4Z"/><path d="M7 10h10M7 14h6"/>',
  search: '<circle cx="10" cy="10" r="7"/><path d="m16 16 5 5M7 10h6m-3-3v6"/>',
  layers: '<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  refresh: '<path d="M3 10a9 9 0 1 1 1 7M3 4v6h6"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 5 9 8 9-8"/>',
  link: '<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  send: '<path d="m22 2-7 20-4-9-9-4zM22 2 11 13"/>',
  shield: '<path d="m12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6z"/><path d="m8 12 3 3 5-6"/>',
};
const icon = (name: string, cls = '') => `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.spark}</svg>`;
const escape = (s: string) => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const mark = `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M7 6h8c14 0 14 20 0 20H7V6Z" stroke="currentColor" stroke-width="5"/><path d="m7 16 7-5v10l-7-5Z" fill="currentColor"/></svg>`;

type Demo = { id: string; title: string; tag: string; category: string; icon: string; color: string; desc: string; line: string; benefit: string; example: string; };
const demos: Demo[] = [
  {id:'sessioni',title:'Dalle parole al software.',tag:'Sessioni',category:'costruire',icon:'terminal',color:'mint',desc:'Descrivi un’idea. Devin prepara un piano, scrive il codice e verifica il risultato.',line:'Un’idea → una prima versione',benefit:'Un obiettivo chiaro, un lavoro concreto.',example:'Prova a chiedergli una piccola pagina web.'},
  {id:'bot',title:'Un collega che ti conosce.',tag:'Bot',category:'collaborare',icon:'bot',color:'lilac',desc:'Un assistente con un ruolo, le tue istruzioni e il contesto del tuo lavoro.',line:'Il tuo contesto, sempre con sé',benefit:'Non devi rispiegare tutto da zero.',example:'Scegli un ruolo e affida al tuo Bot una missione.'},
  {id:'review',title:'Un secondo paio di occhi.',tag:'PR e code review',category:'costruire',icon:'branch',color:'peach',desc:'Devin propone modifiche e controlla il codice. Il tuo team decide cosa approvare.',line:'Più chiarezza, prima di pubblicare',benefit:'Una proposta da controllare, non una scatola nera.',example:'Una PR è una proposta di modifica: vediamone una.'},
  {id:'test',title:'Non solo fatto. Provato.',tag:'Test UI',category:'costruire',icon:'browser',color:'blue',desc:'Apre il sito, usa i pulsanti e verifica i percorsi, proprio come farebbe una persona.',line:'Clicca. Controlla. Ti mostra.',benefit:'Vedi cosa funziona e dove serve intervenire.',example:'Metti alla prova un modulo di iscrizione.'},
  {id:'automazioni',title:'Le routine, in automatico.',tag:'Automazioni',category:'automatizzare',icon:'bolt',color:'yellow',desc:'Un orario o un evento dà il via al lavoro. Tu ricevi il risultato.',line:'Un segnale → il lavoro parte',benefit:'Meno attività ripetitive nella tua agenda.',example:'Scegli quando far partire un riepilogo.'},
  {id:'chat',title:'Dove sei, c’è Devin.',tag:'Slack e iMessage',category:'collaborare',icon:'chat',color:'pink',desc:'Affida un compito dalla chat e segui gli aggiornamenti senza cambiare abitudini.',line:'Un messaggio può bastare',benefit:'La conversazione diventa il punto di partenza.',example:'Manda un messaggio nella chat dimostrativa.'},
  {id:'ricerca',title:'Dalle informazioni alle scelte.',tag:'Ricerca e contesto',category:'collaborare',icon:'search',color:'sand',desc:'Raccoglie informazioni, legge documenti e prepara un confronto utile per decidere.',line:'Meno schede aperte, più sintesi',benefit:'Le fonti contano: controlla sempre il risultato.',example:'Confronta tre proposte per un evento immaginario.'},
  {id:'parallelo',title:'Più task. Insieme.',tag:'Lavoro in parallelo',category:'automatizzare',icon:'layers',color:'aqua',desc:'Sessioni diverse lavorano su compiti distinti, con obiettivi e risultati separati.',line:'Un obiettivo, più fronti aperti',benefit:'Dividi bene il lavoro, segui ogni risultato.',example:'Scegli due o più attività da avviare insieme.'},
];
let explored = new Set<string>();
try { explored = new Set(JSON.parse(localStorage.getItem('devin-explored') || '[]').filter((x: string) => demos.some(d=>d.id===x))); } catch { /* Storage is optional in file mode. */ }
let filter = 'tutte';
let active: Demo | null = null;
let phase = 0;
let selected = 'Marketing';
let channel = 'Slack';
let autoCount = 0;
let prompt = 'Crea una pagina per il nostro prossimo meetup';
let chatText = 'Prepara una pagina per il prossimo meetup';
let selectedTasks = new Set([0,1,2]);
let previousFocus: HTMLElement | null = null;

function card(d: Demo, i: number) {
  return `<button class="demo-card ${d.color}" data-demo="${d.id}"><div class="card-top"><span class="card-icon">${icon(d.icon)}</span><span class="card-count">${String(i+1).padStart(2,'0')} ${explored.has(d.id)?icon('check','seen-icon'):''}</span></div><div class="card-tag">${d.tag}</div><h3>${d.title}</h3><p>${d.desc}</p><div class="card-bottom"><span>${d.line}</span><span class="round-arrow">${icon('arrow')}</span></div></button>`;
}
function render() {
  document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
    <header class="header"><div class="nav-wrap"><a class="brand" href="#" aria-label="Devin, torna all’inizio"><span class="brand-mark">${mark}</span>devin<span class="brand-note">dal dire al fare</span></a><nav aria-label="Navigazione principale"><a href="#esplora">Esplora</a><a href="#come-funziona">Come funziona</a></nav><a class="nav-cta" href="#provalo">Parliamone ${icon('diagonal')}</a></div></header>
    <main>
      <section class="hero wrap"><div class="hero-copy"><div class="event-pill"><span class="live-dot"></span>MUSE, TRENTO <span class="pill-divider"></span> 17 DICEMBRE <span class="event-year">2026</span></div><h1>Meno «e se».<br>Più <span>«è fatto».</span><svg class="underline" viewBox="0 0 290 18" aria-hidden="true"><path d="M5 12Q140 0 283 8M24 16Q151 6 266 12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></h1><p class="hero-lead">Conosci <strong>Devin, il collega AI</strong> che passa dalle parole al software. Un’idea tua, un mondo di possibilità.</p><div class="hero-actions"><a class="button primary" href="#esplora">Scopri cosa puoi fare ${icon('arrow')}</a><button class="button text-button" id="surprise">${icon('spark')} Sorprendimi</button></div><p class="hero-footnote">${icon('check')} Curiosità richiesta. Competenze tecniche no.</p></div>
      <div class="hero-art" aria-label="Esempio illustrato: da un’idea a una pagina web"><div class="art-grid"></div><div class="art-label"><span class="live-dot"></span> PICCOLE IDEE, COSE CONCRETE</div><div class="floating-star star-one">✳</div><div class="request-card"><span class="avatar you">TU</span><div><small>PARTIAMO DA QUI</small><p>“Facciamo un sito per il meetup?”</p></div>${icon('spark')}</div><div class="connector"></div><div class="browser-card"><div class="window-bar"><div class="window-dots"><i></i><i></i><i></i></div><span>${icon('globe')} la-tua-idea / anteprima</span>${icon('diagonal')}</div><div class="mini-website"><div class="mini-nav"><b>MEET<span>UP.</span></b><span>Idee che si incontrano ${icon('spark')}</span></div><div class="mini-web-content"><div><span class="mini-eyebrow">CI VEDIAMO A TRENTO</span><h2>Le grandi idee<br>iniziano con<br>un <em>ciao.</em></h2><span class="mini-button">Ci sono! ${icon('arrow')}</span></div><div class="orbit-art"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="orbit-center">✳</div><span class="orbit-dot"></span></div></div><div class="mini-web-footer"><span>17 DICEMBRE</span><span>MUSE · TRENTO ${icon('diagonal')}</span></div></div></div><div class="complete-badge"><span class="complete-icon">${icon('check')}</span><div><strong>Dall’idea alla prima versione.</strong><small>Tu dai la direzione. Devin si mette al lavoro.</small></div></div><div class="cursor-label"><svg viewBox="0 0 24 30" aria-hidden="true"><path d="M2 2 21 16l-10 1-5 10Z" fill="#176b55" stroke="#fff" stroke-width="2"/></svg><span>Devin</span></div><div class="art-caption">UNA SIMULAZIONE. LE POSSIBILITÀ SONO REALI.</div></div></section>
      <div class="partner-strip wrap"><span>UNA SERATA PER ESPLORARE, INSIEME.</span><div class="partners"><strong class="muse-logo">MUSE<span>Museo delle Scienze</span></strong><span class="partner-cross">×</span><strong class="speck-logo">Speck<span>&</span>Tech<span class="speck-dot">.</span></strong></div><div class="offline-note">${icon('globe')} Demo pronta anche offline</div></div>
      <section id="esplora" class="explore wrap"><div class="section-heading"><div><span class="eyebrow">NON UNA PRESENTAZIONE. UN PARCO GIOCHI.</span><h2>Ok, ma cosa può fare <span>per te?</span></h2><p>Scegli una possibilità. Provala in prima persona.</p></div><div class="progress-badge"><span class="progress-ring" style="--progress:${explored.size/8*100}%"><b>${explored.size}</b></span><span>di 8 possibilità<br><strong>esplorate</strong></span></div></div><div class="filter-bar"><div class="filters" role="group" aria-label="Filtra le demo">${[['tutte','Tutte le possibilità'],['costruire','Costruire'],['collaborare','Collaborare'],['automatizzare','Automatizzare']].map(([id,label])=>`<button class="filter ${id===filter?'active':''}" data-filter="${id}" aria-pressed="${id===filter}">${label}${id==='tutte'?'<span>8</span>':''}</button>`).join('')}</div><span class="filter-hint">${icon('play')} Scegli, clicca, sperimenta.</span></div><div class="cards-grid" id="cards">${demos.map((d,i)=>filter==='tutte'||d.category===filter?card(d,i):'').join('')}</div><div class="demo-disclaimer">${icon('shield')} Qui stai giocando con simulazioni guidate, non con sessioni reali. Nessun account, nessun dato inviato.</div></section>
      <section class="how-section" id="come-funziona"><div class="wrap"><div class="how-intro"><span class="eyebrow">L’AI NON È MAGIA. È COLLABORAZIONE.</span><h2>Tu scegli il traguardo.<br>Devin lavora per arrivarci.</h2></div><div class="steps-grid"><article><span class="step-number">01 <i></i></span><h3>Racconta l’obiettivo.</h3><p>Usa parole normali. Cosa vuoi ottenere? Per chi? Cosa conta davvero?</p></article><article><span class="step-number">02 <i></i></span><h3>Segui il lavoro.</h3><p>Devin pianifica, usa i suoi strumenti e ti aggiorna. Puoi correggere la rotta.</p></article><article><span class="step-number">03 ${icon('check')}</span><h3>Decidi tu, alla fine.</h3><p>Controlla il risultato, chiedi modifiche e approva. L’ultima parola resta tua.</p></article></div><div class="honesty-note"><span>${icon('spark')} Un collega AI, non una bacchetta magica.</span><p>Gli obiettivi chiari aiutano. I risultati vanno verificati. Il Devin reale richiede una connessione e gli accessi ai tuoi strumenti.</p></div></div></section>
      <section id="provalo" class="contact-section wrap"><div class="contact-panel"><div class="contact-copy"><span class="eyebrow light">LA PROSSIMA IDEA POTREBBE ESSERE LA TUA.</span><h2>${invitation}</h2><div class="contact-actions">${contact.email?`<a class="button cream-button" href="mailto:${escape(contact.email)}">${icon('mail')} Scrivimi una mail ${icon('diagonal')}</a>`:''}${contact.linkedin?`<a class="button cream-button" href="${escape(contact.linkedin)}" target="_blank" rel="noopener noreferrer">${icon('link')} Ci vediamo su LinkedIn ${icon('diagonal')}</a>`:''}${!contact.email&&!contact.linkedin?`<span class="contact-placeholder">${icon('chat')} ${escape(contact.placeholder)}</span>`:''}</div></div><div class="contact-side"><span class="contact-star">✳</span><div class="contact-ticket">${contact.qrImageDataUrl.startsWith('data:image/')?`<img class="qr-image" src="${escape(contact.qrImageDataUrl)}" alt="${escape(contact.qrLabel)}" /><span>${escape(contact.qrLabel)}</span>`:`${icon('chat')}<strong>${escape(contact.name)}</strong><span>Uno scambio di idee.<br>Il primo passo è questo.</span>`}</div></div></div></section>
    </main><footer class="footer wrap"><a class="brand" href="#"><span class="brand-mark">${mark}</span>devin</a><span>Costruito con Devin. Da esplorare con curiosità.</span><div><span>MUSE × Speck&Tech · Trento</span><button id="reset-progress" title="Azzera le demo esplorate">Ricomincia ${icon('refresh')}</button></div></footer><div id="modal-root"></div><div class="toast" role="status" id="toast"></div>`;
  bindPage();
}
function bindPage() {
  document.querySelectorAll<HTMLButtonElement>('[data-demo]').forEach(b=>b.onclick=()=>openDemo(b.dataset.demo!));
  document.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach(b=>b.onclick=()=>{
    filter=b.dataset.filter!;
    const scroll=window.scrollY;
    render();
    window.scrollTo(0,scroll);
    document.querySelector<HTMLButtonElement>(`[data-filter="${filter}"]`)?.focus({preventScroll:true});
  });
  document.querySelector<HTMLButtonElement>('#surprise')!.onclick=()=>{
    const available=demos.filter(d=>!explored.has(d.id));
    openDemo((available.length?available:demos)[Math.floor(Math.random()*(available.length||demos.length))].id);
  };
  document.querySelector<HTMLButtonElement>('#reset-progress')!.onclick=()=>{
    if(!explored.size) return toast('Tutto pronto per la tua prima missione.');
    explored.clear(); saveProgress(); const y=window.scrollY; render(); window.scrollTo(0,y); toast('Si riparte! Le possibilità sono tutte da esplorare.');
  };
}
function saveProgress(){try{localStorage.setItem('devin-explored',JSON.stringify([...explored]));}catch{/* Not required. */}}
function toast(msg:string){const t=document.querySelector<HTMLElement>('#toast')!;t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3500);}
function done(){if(active){explored.add(active.id);saveProgress();}}
function openDemo(id:string){
  active=demos.find(d=>d.id===id)!;phase=0;autoCount=0;selected='Marketing';channel='Slack';selectedTasks=new Set([0,1,2]);
  previousFocus=document.activeElement as HTMLElement;document.body.classList.add('modal-open');renderModal();
  document.querySelector<HTMLButtonElement>('#close-modal')?.focus();
}
function closeDemo(){
  const openerId=previousFocus?.dataset.demo;active=null;document.body.classList.remove('modal-open');const y=window.scrollY;render();window.scrollTo(0,y);
  if(previousFocus?.id==='surprise')document.querySelector<HTMLButtonElement>('#surprise')?.focus({preventScroll:true});
  else (document.querySelector<HTMLButtonElement>(`[data-demo="${openerId}"]`)??document.querySelector<HTMLButtonElement>('[data-filter][aria-pressed="true"]'))?.focus({preventScroll:true});
}
const status=(text:string,good=true)=>`<div class="result-banner ${good?'success':'warning'}">${icon(good?'check':'search')}<span>${text}</span></div>`;
const action=(label:string,which='next',extra='')=>`<button class="button primary demo-action" data-action="${which}" ${extra}>${label} ${icon('arrow')}</button>`;
const windowBar=(title:string)=>`<div class="demo-window-bar"><span class="window-dots"><i></i><i></i><i></i></span><span>${title}</span><span class="simulation-dot"></span></div>`;
const tasks=['Legge il tuo obiettivo','Prepara un piano','Costruisce la pagina','Controlla il risultato'];
function demoView(d:Demo):string{
  if(d.id==='sessioni'){
    if(phase===0)return `${windowBar('Una nuova sessione')}<div class="demo-body"><span class="demo-eyebrow">COSA VORRESTI CREARE?</span><label class="sr-only" for="task-prompt">Il tuo obiettivo</label><textarea id="task-prompt" maxlength="180" rows="3">${escape(prompt)}</textarea><div class="suggestions"><button data-preset="Crea una pagina per il nostro prossimo meetup">Un sito per il meetup</button><button data-preset="Crea una pagina con il menu del mio bar">Il menu del mio bar</button></div><div class="tool-row"><span>${icon('terminal')} Codice</span><span>${icon('browser')} Browser</span><span>${icon('search')} Ricerca</span></div>${action('Affida il compito a Devin','session-start')}<p class="fine-print">Nella demo il risultato è illustrativo, non generato dall’AI.</p></div>`;
    if(phase===1)return `${windowBar('Devin è al lavoro')}<div class="demo-body"><div class="prompt-summary">${icon('chat')} ${escape(prompt)}</div><div class="task-timeline">${tasks.map((t,i)=>`<div class="timeline-item"><span class="timeline-check">${icon('check')}</span><div><strong>${t}</strong><small>${['Comprende il contesto della richiesta','Divide il lavoro in passaggi chiari','Scrive e organizza i contenuti','Verifica la pagina nel browser'][i]}</small></div><span class="step-time">0${i+1}</span></div>`).join('')}</div>${action('Guarda la prima versione')}</div>`;
    return `${windowBar('La tua prima versione')}<div class="demo-body"><div class="result-page"><span class="result-page-label">LA TUA IDEA PRENDE FORMA</span><h3>${escape(prompt.toLowerCase().includes('bar')?'Una pausa, fatta bene.':'Le idee migliori si incontrano.')}</h3><p>${escape(prompt)}</p><div class="result-shapes"><span>✳</span><span>↗</span><span>◎</span></div></div>${status('Prima versione pronta da controllare.')}<p class="fine-print">Puoi chiedere modifiche prima di approvare. Questo è un esempio visivo.</p>${action('Esplora un’altra possibilità','another')}</div>`;
  }
  if(d.id==='bot')return `${windowBar('Il tuo Bot, il tuo contesto')}<div class="demo-body"><span class="demo-eyebrow">SCEGLI IL SUO RUOLO</span><div class="segmented">${['Marketing','Prodotto','Operations'].map(x=>`<button data-role="${x}" class="${selected===x?'selected':''}" aria-pressed="${selected===x}">${x}</button>`).join('')}</div><div class="bot-profile"><span class="bot-face">${icon('bot')}</span><div><h3>Il tuo collega ${selected}</h3><p>Una specialità. Le tue istruzioni.</p></div><span class="online-status"></span></div><div class="memory-box"><span>${icon('layers')} COSA SA GIÀ</span><p>${{Marketing:'Tono amichevole, testi brevi, pubblico italiano.',Prodotto:'Prima l’accessibilità. Spiega ogni scelta in modo semplice.',Operations:'Riepiloghi sintetici. Evidenzia solo le attività da seguire.'}[selected]}</p></div>${phase===0?action('Assegna una missione'): `<div class="bot-response"><strong>Devin · ${selected}</strong><p>${{Marketing:'Ecco una bozza per invitare le persone al meetup: “Un’idea, una domanda, un ciao. Ci vediamo a Trento?”',Prodotto:'Ho preparato una proposta: un pulsante più chiaro, leggibile e utilizzabile anche da tastiera.',Operations:'Riepilogo pronto: 3 attività concluse, 1 da approvare. Ho messo in evidenza il prossimo passo.'}[selected]}</p></div>${status('Risultato coerente con le istruzioni del Bot.')}${action('Esplora un’altra possibilità','another')}`}</div>`;
  if(d.id==='review')return `${windowBar('Proposta di modifica · #42')}<div class="demo-body"><div class="pr-header"><span class="pr-label">${icon('branch')} Proposta aperta</span><h3>Iscrizione al prossimo meetup</h3><p>Un controllo in più, prima di pubblicare.</p></div><div class="code-block"><div class="code-file">iscrizione.js <span>esempio semplificato</span></div><div class="code-line ${phase>1?'removed':''}"><span>12</span><code>iscrivi(email);</code></div>${phase>1?'<div class="code-line added"><span>12</span><code>if (emailValida(email)) {</code></div><div class="code-line added"><span>13</span><code>  iscrivi(email);</code></div><div class="code-line added"><span>14</span><code>}</code></div>':''}</div>${phase===0?action('Chiedi una code review'):phase===1?`<div class="review-comment"><span class="review-avatar">${icon('bot')}</span><div><strong>Devin ha un suggerimento</strong><p>E se qualcuno non inserisce l’email? Controlliamola prima di registrare l’iscrizione.</p></div></div>${action('Accetta il suggerimento')}`:`${status('Controllo aggiunto. Ora il team può verificare.')}<p class="fine-print">Una review aiuta, ma non garantisce di trovare ogni errore. L’approvazione resta alle persone.</p>${action('Esplora un’altra possibilità','another')}`}</div>`;
  if(d.id==='test')return `${windowBar('Browser di prova · iscrizione')}<div class="demo-body"><div class="test-form"><span class="test-brand">MEETUP.</span><h3>Ci vediamo al prossimo evento?</h3><p>Lasciaci la tua email.</p><div class="mock-input ${phase===2?'input-error':''}">La tua email <span>|</span></div><span class="mock-submit">Iscrivimi ${icon('arrow')}</span>${phase===1?'<p class="bad-feedback">Iscrizione riuscita… anche senza email!</p>':phase===2?'<p class="good-feedback">Inserisci un’email valida per continuare.</p>':''}</div>${phase===0?`<div class="test-scenario">${icon('browser')} Scenario: iscriversi senza inserire l’email.</div>${action('Fai provare il modulo a Devin')}`:phase===1?`${status('Trovato un problema: il modulo accetta email vuote.',false)}${action('Simula la correzione e riprova')}`:`<div class="test-checks"><span>${icon('check')} Email vuota: bloccata</span><span>${icon('check')} Email valida: accettata</span><span>${icon('check')} Messaggio di errore: visibile</span></div>${status('3 controlli simulati superati.')}${action('Esplora un’altra possibilità','another')}`}</div>`;
  if(d.id==='automazioni')return `${windowBar('La tua prossima automazione')}<div class="demo-body"><span class="demo-eyebrow">QUANDO DEVE PARTIRE?</span><div class="trigger-options">${['Ogni lunedì alle 9','Quando arriva un ticket','A ogni nuova PR'].map((x,i)=>`<button class="trigger-option ${selected===x||selected==='Marketing'&&i===0?'selected':''}" data-trigger="${x}" aria-pressed="${selected===x||selected==='Marketing'&&i===0}"><span class="radio-dot"></span>${icon(['refresh','chat','branch'][i])}${x}</button>`).join('')}</div><div class="automation-flow"><span>${icon('bolt')}</span><div><small>ALLORA DEVIN</small><strong>${selected==='Quando arriva un ticket'?'Prepara un primo piano d’azione':selected==='A ogni nuova PR'?'Controlla la proposta di modifica':'Prepara il riepilogo della settimana'}</strong></div></div>${phase===0?action('Attiva nella demo'):`<div class="automation-live"><span class="live-dot"></span> Automazione attiva in questa demo</div>${autoCount?status(`Evento ${autoCount} elaborato. ${selected==='Quando arriva un ticket'?'Piano pronto da leggere.':selected==='A ogni nuova PR'?'Review pronta da controllare.':'Riepilogo pronto da leggere.'}`):''}${action(autoCount?'Simula un altro evento':'Simula il primo evento','auto-event')}<p class="fine-print">Nessuna pianificazione reale: gli eventi partono solo con il tuo clic.</p>`}</div>`;
  if(d.id==='chat')return `${windowBar('Un messaggio, un punto di partenza')}<div class="demo-body"><div class="segmented">${['Slack','iMessage'].map(x=>`<button data-channel="${x}" class="${channel===x?'selected':''}" aria-pressed="${channel===x}">${x}</button>`).join('')}</div><div class="chat-window ${channel==='iMessage'?'imessage':''}"><div class="chat-header">${channel==='Slack'?'<b>#</b> il-prossimo-meetup':'<span class="imessage-avatar">D</span> Devin'}</div><div class="chat-message incoming"><span class="chat-author">Devin</span><p>Ciao! Qual è la prossima cosa che facciamo?</p></div>${phase>0?`<div class="chat-message outgoing"><span class="chat-author">Tu</span><p>${escape(chatText)}</p></div><div class="chat-message incoming"><span class="chat-author">Devin</span><p>${phase===1?'Ricevuto! Ho preparato un piano e una prima versione da controllare.':'Ecco il risultato: una prima pagina con programma, luogo e iscrizione. Puoi chiedermi di modificarla.'}</p>${phase===1?'<button class="chat-link" data-action="next">Apri il risultato ↗</button>':'<span class="chat-ready">✓ Risultato condiviso nella chat</span>'}</div>`:''}</div>${phase===0?`<form id="chat-form" class="chat-compose"><label class="sr-only" for="chat-input">Messaggio a Devin</label><input id="chat-input" maxlength="180" required value="${escape(chatText)}" /><button type="submit" aria-label="Invia messaggio">${icon('send')}</button></form>`:phase===2?action('Esplora un’altra possibilità','another'):''}<p class="fine-print">Chat simulata. Le integrazioni reali dipendono dal canale e dagli accessi configurati.</p></div>`;
  if(d.id==='ricerca')return `${windowBar('Un confronto, non venti schede')}<div class="demo-body"><div class="research-question">${icon('search')}<h3>Quale spazio scegliamo per un piccolo evento?</h3></div><div class="source-list">${[['Spazio A','80 posti','€ 450','Accessibile'],['Spazio B','50 posti','€ 300','Da verificare'],['Spazio C','100 posti','€ 600','Accessibile']].map((x,i)=>`<div class="source-row ${phase>0&&i===0?'recommended':''}"><span class="source-letter">${['A','B','C'][i]}</span><div><strong>${x[0]}</strong><small>${x[1]} · ${x[2]} · ${x[3]}</small></div>${phase>0&&i===0?'<span class="best-badge">Da valutare</span>':icon('check')}</div>`).join('')}</div>${phase===0?`<div class="research-brief">Obiettivo: circa 70 persone, accessibilità, budget massimo € 500.</div>${action('Confronta le tre proposte')}`:`<div class="research-answer"><span>${icon('spark')} LA SINTESI DI DEVIN</span><p><strong>Lo Spazio A è il più adatto ai criteri.</strong> B ha pochi posti e l’accessibilità da verificare; C supera il budget.</p><small>Riferimenti: le tre schede qui sopra. Verifica disponibilità e costi prima di prenotare.</small></div>${action('Esplora un’altra possibilità','another')}`}<p class="fine-print">Dati completamente inventati per la demo. Nessuna ricerca online in corso.</p></div>`;
  return `${windowBar('Una squadra di sessioni')}<div class="demo-body"><span class="demo-eyebrow">DIVIDI IL LAVORO IN MISSIONI INDIPENDENTI</span><div class="parallel-tasks">${[['Una pagina per il meetup','Sito e contenuti','browser'],['Un controllo al modulo','Test del percorso','shield'],['Un confronto tra location','Sintesi delle informazioni','search']].map((t,i)=>`<label class="parallel-task ${phase>0&&selectedTasks.has(i)?'task-completed':''}"><input type="checkbox" data-task="${i}" ${selectedTasks.has(i)?'checked':''} ${phase>0?'disabled':''}/><span class="parallel-task-icon">${icon(t[2])}</span><span><strong>${t[0]}</strong><small>${phase>0&&selectedTasks.has(i)?'Risultato pronto da verificare':t[1]}</small></span>${phase>0&&selectedTasks.has(i)?icon('check'):''}</label>`).join('')}</div>${phase===0?`<p class="selection-count">${selectedTasks.size} missioni selezionate · scegli almeno 2</p>${action('Avvia le sessioni in parallelo','parallel-start',selectedTasks.size<2?'disabled':'')}`:`<div class="parallel-results">${[...selectedTasks].map(i=>`<div><span>SESSIONE 0${i+1}</span><strong>${['Pagina pronta','Controlli conclusi','Confronto pronto'][i]}</strong></div>`).join('')}</div>${status(`${selectedTasks.size} risultati separati. Tu coordini e controlli.`)}${action('Esplora un’altra possibilità','another')}`}<p class="fine-print">Nella demo i risultati sono immediati. Nel lavoro reale tempi e qualità dipendono dal compito.</p></div>`;
}
function renderModal(){
  if(!active)return;
  const d=active;const i=demos.indexOf(d);
  document.querySelector<HTMLDivElement>('#modal-root')!.innerHTML=`<div class="modal-backdrop"><section class="demo-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" aria-describedby="modal-description"><div class="modal-top"><span><span class="live-dot"></span> IL TUO SPAZIO PER SPERIMENTARE</span><div><span class="simulated-label">Simulazione interattiva</span><button id="close-modal" aria-label="Chiudi la demo">${icon('close')}</button></div></div><div class="modal-content"><div class="modal-intro ${d.color}"><div class="modal-demo-label"><span class="card-icon">${icon(d.icon)}</span><span>0${i+1} / ${d.tag}</span></div><h2 id="modal-title">${d.title}</h2><p id="modal-description">${d.desc}</p><div class="modal-benefit">${icon('spark')}<strong>${d.benefit}</strong></div><p class="modal-example">${d.example}</p><div class="modal-controls"><button data-action="restart">${icon('refresh')} Ricomincia la demo</button><span>ESC per uscire</span></div></div><div class="modal-workspace"><div class="demo-window">${demoView(d)}</div></div></div><div class="modal-bottom"><span>${icon('shield')} Tutto resta qui. Nessuna operazione reale.</span><button data-action="next-demo">Prossima possibilità ${icon('arrow')}</button></div></section></div>`;
  document.querySelector<HTMLButtonElement>('#close-modal')!.onclick=closeDemo;
  document.querySelector<HTMLElement>('.modal-backdrop')!.onclick=e=>{if(e.target===e.currentTarget)closeDemo();};
  document.querySelectorAll<HTMLButtonElement>('[data-action]').forEach(b=>b.onclick=()=>{
    const a=b.dataset.action;
    if(a==='restart'){phase=0;autoCount=0;renderModal();}
    else if(a==='another'||a==='next-demo'){const next=demos[(i+1)%demos.length];active=next;phase=0;autoCount=0;selected='Marketing';channel='Slack';selectedTasks=new Set([0,1,2]);renderModal();}
    else if(a==='session-start'){const value=document.querySelector<HTMLTextAreaElement>('#task-prompt')!.value.trim();if(!value){document.querySelector<HTMLTextAreaElement>('#task-prompt')!.focus();return;}prompt=value;phase=1;renderModal();}
    else if(a==='parallel-start'){if(selectedTasks.size<2)return;phase=1;done();renderModal();}
    else if(a==='auto-event'){autoCount++;done();renderModal();}
    else {phase++;if((d.id==='bot'||d.id==='ricerca')&&phase>=1||['sessioni','review','test','chat'].includes(d.id)&&phase>=2)done();renderModal();}
    (document.querySelector<HTMLElement>('.demo-action:not(:disabled)')??document.querySelector<HTMLElement>('.chat-link')??document.querySelector<HTMLElement>('.demo-modal input:not(:disabled), .demo-modal textarea')??document.querySelector<HTMLElement>('#close-modal'))?.focus();
  });
  document.querySelectorAll<HTMLButtonElement>('[data-preset]').forEach(b=>b.onclick=()=>{prompt=b.dataset.preset!;document.querySelector<HTMLTextAreaElement>('#task-prompt')!.value=prompt;});
  document.querySelectorAll<HTMLButtonElement>('[data-role]').forEach(b=>b.onclick=()=>{selected=b.dataset.role!;phase=0;renderModal();document.querySelector<HTMLButtonElement>(`[data-role="${selected}"]`)?.focus();});
  document.querySelectorAll<HTMLButtonElement>('[data-trigger]').forEach(b=>b.onclick=()=>{selected=b.dataset.trigger!;phase=0;autoCount=0;renderModal();document.querySelector<HTMLButtonElement>(`[data-trigger="${selected}"]`)?.focus();});
  document.querySelectorAll<HTMLButtonElement>('[data-channel]').forEach(b=>b.onclick=()=>{channel=b.dataset.channel!;phase=0;renderModal();document.querySelector<HTMLButtonElement>(`[data-channel="${channel}"]`)?.focus();});
  document.querySelectorAll<HTMLInputElement>('[data-task]').forEach(b=>b.onchange=()=>{const t=Number(b.dataset.task);b.checked?selectedTasks.add(t):selectedTasks.delete(t);renderModal();document.querySelector<HTMLInputElement>(`[data-task="${t}"]`)?.focus();});
  const chatInput=document.querySelector<HTMLInputElement>('#chat-input');if(chatInput)chatInput.oninput=()=>{chatText=chatInput.value;};
  const chat=document.querySelector<HTMLFormElement>('#chat-form');if(chat)chat.onsubmit=e=>{e.preventDefault();const v=document.querySelector<HTMLInputElement>('#chat-input')!.value.trim();if(!v)return;chatText=v;phase=1;renderModal();document.querySelector<HTMLButtonElement>('.chat-link')?.focus();};
}
document.addEventListener('keydown',e=>{
  if(!active)return;
  if(e.key==='Escape'){closeDemo();return;}
  if(e.key==='Tab'){
    const focusables=[...document.querySelectorAll<HTMLElement>('.demo-modal button:not([disabled]), .demo-modal input:not([disabled]), .demo-modal textarea, .demo-modal a[href]')];
    const first=focusables[0],last=focusables[focusables.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}
  }
});
render();
