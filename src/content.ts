import sessionPrompt from './assets/product/session-1-prompt.webp';
import sessionWorking from './assets/product/session-2-working.webp';
import sessionPr from './assets/product/session-3-pr.webp';
import sessionMerged from './assets/product/session-4-merged.webp';
import vmChoose from './assets/product/vm-1-choose.webp';
import vmIosPrompt from './assets/product/vm-2-ios-prompt.webp';
import vmIphone from './assets/product/vm-3-iphone.webp';
import testComputer from './assets/product/test-1-computer.webp';
import testRecording from './assets/product/test-2-recording.webp';
import testPassed from './assets/product/test-3-passed.webp';
import testSeat from './assets/product/test-5-seat.webp';
import reviewOpen from './assets/product/review-1-open.webp';
import reviewBugs from './assets/product/review-2-bugs.webp';
import reviewExplain from './assets/product/review-3-explain.webp';
import reviewFix from './assets/product/review-4-fix.webp';
import reviewAuto from './assets/product/review-5-auto.webp';
import recording from './assets/product/review-6-recording.webp';
import jinAvatar from './assets/product/avatar-jin.webp';
import pagerDuty from './assets/product/pagerduty.webp';
import botBlue from './assets/product/bot-blue.webp';
import botGrey from './assets/product/bot-grey.webp';
import botOrange from './assets/product/bot-orange.webp';
import slackThread from './assets/product/slack-1-thread.webp';

export type Step = {
  title: string;
  text: string;
  image?: string;
  alt?: string;
  source?: 'video' | 'site' | 'docs';
  mock?: () => string;
};

export type Demo = {
  id: string;
  tag: string;
  mobileTag: string;
  icon: string;
  title: string;
  subtitle: string;
  steps: Step[];
  howTo: string[];
  why: string[];
};

const vmMock = () => `
  <div class="vm-options" aria-label="Sistemi disponibili">
    <article class="vm-option is-active"><strong>Linux</strong><span>Predefinito · terminale, browser, desktop</span></article>
    <article class="vm-option"><strong>macOS</strong><span>Xcode · simulatore iOS · TestFlight</span></article>
    <article class="vm-option"><strong>Windows</strong><span>App desktop native · accesso su richiesta</span></article>
  </div>
  <div class="computer-use"><strong>Computer Use</strong><span>mouse · tastiera · screenshot · Chrome · registrazione</span></div>`;

const automationTriggers = () => `
  <div class="trigger-grid" aria-label="Sorgenti di automazione">
    <span class="trigger-chip">Slack</span><span class="trigger-chip">Microsoft Teams</span>
    <span class="trigger-chip is-active">GitHub · CI fallita</span><span class="trigger-chip">GitLab</span>
    <span class="trigger-chip">Linear</span><span class="trigger-chip">Jira</span>
    <span class="trigger-chip">Pianificazione</span><span class="trigger-chip">Webhook</span>
  </div>`;

const automationFlow = (trigger: string, condition: string, action: string) => `
  <div class="automation-card">
    <div class="automation-flow-step"><small>Trigger</small><strong>${trigger}</strong></div>
    <span class="automation-flow-arrow" aria-hidden="true">↓</span>
    <div class="automation-flow-step"><small>Condizioni</small><strong>${condition}</strong></div>
    <span class="automation-flow-arrow" aria-hidden="true">↓</span>
    <div class="automation-flow-step"><small>Azione</small><strong>${action}</strong></div>
  </div>`;

const alertMock = () => `
  <div class="automation-chat">
    <article class="automation-message">
      <header><img src="${pagerDuty}" alt="PagerDuty" /><strong>PagerDuty</strong><span class="severity-dot"></span></header>
      <p>Alta gravità: tasso di errori elevato in api-server. Oltre l’8% dopo l’ultimo rilascio.</p>
    </article>
    <article class="automation-message from-devin">
      <header><span class="mini-devin">D</span><strong>Devin</strong></header>
      <p>Gli errori arrivano dall’ultimo rilascio di api-server. Sto riproducendo il problema e preparo una correzione.</p>
    </article>
    <div class="automation-pr"><small>PULL REQUEST · ACME-API</small><strong>fix: handle null user in api-server auth middleware</strong><span>#30146</span></div>
  </div>`;

const scheduledMock = () => `
  ${automationFlow('Ogni mattina · 9:00', 'Linear · team engineering · stato todo', 'Rivedi i ticket senza attività recente')}`;

const slackMessage = () => `
  <div class="slack-mock">
    <header class="slack-channel"><strong>#</strong> eng-bugs</header>
    <article class="slack-post">
      <img src="${jinAvatar}" alt="Jin Park" />
      <div><header><strong>Jin Park</strong><time>11:55</time></header><p>L’API restituisce risultati duplicati quando carico la pagina successiva. <b>@Devin</b> puoi sistemarlo?</p></div>
    </article>`;

const botTemplates = () => `
  <div class="bot-templates">
    <article class="bot-template"><img src="${botBlue}" alt="Icona QA Engineer" /><div><strong>QA Engineer</strong><p>Prova ogni pull request come un utente e pubblica la registrazione.</p></div></article>
    <article class="bot-template"><img src="${botGrey}" alt="Icona Software Factory" /><div><strong>Software Factory</strong><p>Trova bug e migliorie nell’area che indichi e apre una piccola PR per ognuno, con la prova che funziona.</p></div></article>
    <article class="bot-template"><img src="${botOrange}" alt="Icona Latency Optimizer" /><div><strong>Latency Optimizer</strong><p>Trova gli endpoint più lenti e una volta a settimana prova a velocizzare il peggiore.</p></div></article>
    <article class="bot-template"><span class="template-placeholder">CS</span><div><strong>Chief of Staff</strong><p>Segue i canali, pubblica gli aggiornamenti e assegna il lavoro al resto del team.</p></div></article>
  </div>`;

const parallelCoordinator = () => `
  <div class="parallel-tree">
    <article class="coordinator-card"><span class="coordinator-avatar">D</span><div><strong>Devin · coordinatore</strong><small>Divide il lavoro e segue i progressi</small></div></article>
    <div class="parallel-branches">
      <article><strong>Aggiorna React</strong><span>VM isolata</span></article>
      <article><strong>Aggiorna Next.js</strong><span>VM isolata</span></article>
      <article><strong>Riscrivi notifiche</strong><span>VM isolata</span></article>
      <article><strong>Pannello notifiche</strong><span>VM isolata</span></article>
    </div>
  </div>`;

const parallelProgress = () => `
  <div class="parallel-progress">
    <article><span class="progress-status is-ready">PR pronta</span><strong>Upgrade React to 19.2</strong></article>
    <article><span class="progress-status is-ready">PR pronta</span><strong>Bump Next.js to 16.3</strong></article>
    <article><span class="progress-status is-working">In lavoro</span><strong>Architecture rewrite</strong></article>
    <article><span class="progress-status is-review">Da rivedere</span><strong>Notification panel UX</strong></article>
  </div>`;

export const demos: Demo[] = [
  {
    id: 'sessioni',
    tag: 'Sessioni',
    mobileTag: 'Sessioni',
    icon: 'terminal',
    title: 'Gli spieghi cosa vuoi. Torna con una pull request.',
    subtitle: 'Una sessione è Devin al lavoro su un compito, dall’inizio alla fine.',
    steps: [
      {
        title: 'Descrivi il compito',
        text: 'Scrivi in parole normali cosa vuoi ottenere e com’è fatto il risultato finito. Puoi farlo dal sito di Devin, da Slack o Teams, da un ticket Linear o Jira, o con un commento /devin su GitHub.',
        image: sessionPrompt,
        source: 'video',
        alt: 'Schermata Devin con la descrizione di un compito per una nuova sessione',
      },
      {
        title: 'Devin lavora sul suo computer',
        text: 'Legge il codice, esegue comandi, scrive le modifiche. Puoi guardarlo lavorare e correggere la rotta in qualsiasi momento, oppure chiudere il portatile: continua nel cloud.',
        image: sessionWorking,
        source: 'video',
        alt: 'Devin al lavoro nel terminale e nell’editor della sua macchina virtuale',
      },
      {
        title: 'Apre la pull request',
        text: 'Quando ha finito, ti consegna una pull request: la proposta di modifica che il tuo team rivede, con la spiegazione di cosa ha fatto e perché. E si offre di testarla.',
        image: sessionPr,
        source: 'video',
        alt: 'Pull request preparata da Devin con descrizione delle modifiche',
      },
      {
        title: 'Tu decidi',
        text: 'Rivedi, chiedi modifiche nella stessa chat, e quando ti convince fai il merge. L’ultima parola resta alle persone.',
        image: sessionMerged,
        source: 'video',
        alt: 'Pull request pronta per la revisione e il merge da parte del team',
      },
    ],
    howTo: [
      'Dal sito di Devin, Slack, Teams, Linear, Jira o GitHub',
      'Modalità Ask per esplorare e pianificare, Agent per far lavorare Devin',
      'Più il compito è chiaro, migliore è il risultato',
    ],
    why: [
      'Deleghi un compito intero, non una riga di codice',
      'Ricevi un risultato verificabile: una pull request',
      'Mentre lavora, tu fai altro',
    ],
  },
  {
    id: 'vm',
    tag: 'Macchine virtuali',
    mobileTag: 'Macchine virtuali',
    icon: 'monitor',
    title: 'Ogni sessione ha un computer tutto suo.',
    subtitle: 'Una macchina virtuale nel cloud con terminale, editor, browser e desktop: Linux, Windows o macOS.',
    steps: [
      {
        title: 'Scegli il sistema',
        text: 'Linux è la scelta predefinita. Per le app che lo richiedono, Devin può lavorare anche su macOS o Windows: lo scegli quando avvii la sessione.',
        image: vmChoose,
        source: 'video',
        alt: 'Impostazioni per scegliere il sistema operativo della macchina virtuale',
      },
      {
        title: 'Usa il computer come una persona',
        text: 'Mouse, tastiera, screenshot, Chrome: Devin usa il desktop per provare siti, app desktop e strumenti grafici, non solo il codice.',
        mock: vmMock,
      },
      {
        title: 'macOS: app per iPhone e Mac',
        text: 'Sulle macchine macOS ha Xcode e il simulatore iOS: può costruire e testare app per iPhone e Mac, e caricare le build su TestFlight.',
        image: vmIosPrompt,
        source: 'video',
        alt: 'Richiesta di Devin per costruire e testare un’app su macOS con Xcode',
      },
      {
        title: 'Il risultato, sul simulatore',
        text: 'Qui Devin ha costruito un’app di finanza personale e la sta provando su un iPhone 17 simulato, dentro la sua macchina macOS.',
        image: vmIphone,
        source: 'site',
        alt: 'App di finanza personale aperta sul simulatore di iPhone 17 nella macchina macOS',
      },
    ],
    howTo: [
      'Linux di default, per la maggior parte dei progetti',
      'macOS per app iOS e Mac (Xcode, simulatore, TestFlight)',
      'Windows per app desktop native (accesso su richiesta)',
    ],
    why: [
      'Il tuo computer resta libero',
      'Ogni sessione è isolata: niente conflitti tra lavori',
      'Può provare davvero l’app, non solo scriverla',
    ],
  },
  {
    id: 'test',
    tag: 'Test end-to-end',
    mobileTag: 'Test end-to-end',
    icon: 'browser',
    title: 'Non si ferma al codice: prova l’app e ti manda il video.',
    subtitle: 'Test end-to-end: usa l’app come farebbe un utente, dall’inizio alla fine.',
    steps: [
      {
        title: 'Prepara l’ambiente',
        text: 'Dopo aver aperto la pull request, Devin avvia l’app sul suo computer: installa le dipendenze, accende i servizi, fa il login dove serve.',
        image: testComputer,
        source: 'video',
        alt: 'Schermata del computer di Devin mentre prepara l’ambiente per provare l’app',
      },
      {
        title: 'Clicca come un utente',
        text: 'Legge le modifiche, scrive un piano di test breve e lo esegue nel browser: clic, moduli, trascinamenti, sul percorso che dimostra che la modifica funziona.',
        image: recording,
        source: 'site',
        alt: 'Registrazione del test end-to-end mentre Devin usa l’app nel browser',
      },
      {
        title: 'Registra tutto',
        text: 'Mentre prova, registra lo schermo e annota i momenti chiave. Il video arriva a te come allegato: non devi scaricare niente per vedere se funziona.',
        image: testRecording,
        source: 'video',
        alt: 'Video della prova dell’app allegato al riepilogo del test',
      },
      {
        title: 'Ogni controllo, verificato',
        text: 'Nel riepilogo vedi quali controlli sono passati e quali no. Qui: 7 superati, 0 falliti.',
        image: testPassed,
        source: 'video',
        alt: 'Riepilogo dei test end-to-end con sette controlli superati e zero falliti',
      },
      {
        title: 'Anche su telefono e desktop',
        text: 'Lo stesso vale per app mobili e desktop: qui un flusso di prenotazione provato sia su iPhone simulato sia nel browser.',
        image: testSeat,
        source: 'site',
        alt: 'Flusso di prenotazione verificato su iPhone simulato e nel browser desktop',
      },
    ],
    howTo: [
      'Dopo la PR, clicca «Test the app»',
      'Oppure chiedi: «prova la pagina di login e mandami un video»',
      'Puoi pre-approvare i test nelle impostazioni',
    ],
    why: [
      'Chi revisiona vede la prova, non solo il codice',
      'I bug visibili emergono prima del merge',
      'Meno tempo a scaricare e provare a mano',
    ],
  },
  {
    id: 'review',
    tag: 'Devin Review',
    mobileTag: 'Devin Review',
    icon: 'branch',
    title: 'Devin Review trova i bug prima che arrivino ai clienti.',
    subtitle: 'Legge la pull request, la spiega e segnala bug e problemi di sicurezza.',
    steps: [
      {
        title: 'Apri la pull request',
        text: 'Basta un commento /devin review sulla PR, oppure aggiungere Devin tra i revisori su GitHub.',
        image: reviewOpen,
        source: 'video',
        alt: 'Pull request pronta per essere esaminata da Devin Review',
      },
      {
        title: 'Trova i problemi',
        text: 'Raggruppa le modifiche collegate e segnala bug e vulnerabilità. Qui ne ha trovati due: una barra che si blocca dopo il caricamento e controlli che escono dallo schermo sui telefoni stretti.',
        image: reviewBugs,
        source: 'video',
        alt: 'Devin Review segnala due problemi nella pull request, inclusi controlli fuori schermo',
      },
      {
        title: 'Spiega, citando il codice',
        text: 'Puoi fargli domande sul diff: risponde indicando le righe esatte e il perché del problema.',
        image: reviewExplain,
        source: 'video',
        alt: 'Spiegazione di Devin Review con riferimenti alle righe del codice modificato',
      },
      {
        title: 'Propone la correzione',
        text: 'Prepara la modifica e la lascia a te da approvare. Con Auto-Fix, la sessione che ha aperto la PR può correggere da sola.',
        image: reviewFix,
        source: 'video',
        alt: 'Correzione proposta da Devin Review e in attesa di approvazione',
      },
      {
        title: 'Su ogni nuova PR',
        text: 'Puoi attivare la revisione automatica per i repository o gli autori che scegli.',
        image: reviewAuto,
        source: 'video',
        alt: 'Impostazioni per attivare Devin Review automaticamente su nuove pull request',
      },
    ],
    howTo: [
      'Commenta /devin review su una PR GitHub o GitLab',
      'Sostituisci github.com con devinreview.com nell’indirizzo della PR',
      'Attiva la revisione automatica per i tuoi repository',
    ],
    why: [
      'Un primo controllo su ogni PR, in pochi minuti',
      'Spiegazioni accanto al codice, non un elenco di errori',
      'Il revisore umano si concentra sulle scelte importanti',
    ],
  },
  {
    id: 'automations',
    tag: 'Automations',
    mobileTag: 'Automations',
    icon: 'bolt',
    title: 'Automations: quando succede qualcosa, Devin parte da solo.',
    subtitle: 'Definisci una volta l’evento e cosa fare. Poi ci pensa Devin, ogni volta.',
    steps: [
      {
        title: 'Scegli l’evento',
        text: 'Un messaggio su Slack o Teams, un test fallito su GitHub, un ticket Linear o Jira, un orario, un webhook.',
        mock: automationTriggers,
      },
      {
        title: 'Aggiungi le condizioni',
        text: 'Filtri facoltativi: solo un repository, solo una certa etichetta, solo un canale.',
        mock: () => automationFlow(
          'GitHub · check fallito',
          'repository acme-api · branch main',
          'Avvia una sessione Devin: trova la causa e apri una PR con la correzione',
        ),
      },
      {
        title: 'Esempio: un alert in produzione',
        text: 'Arriva un alert: errori oltre l’8% su api-server dopo l’ultimo rilascio. Devin trova la causa, riproduce il problema e prepara la correzione.',
        mock: alertMock,
      },
      {
        title: 'Esempio: ogni mattina',
        text: '«Ogni giorno alle 9, trova i ticket Linear fermi da troppo tempo: chiudili o sollecita il responsabile.»',
        mock: scheduledMock,
      },
    ],
    howTo: [
      'Menu Automations → Create automation',
      'Trigger + condizioni + azione (nuova sessione, messaggio a una sessione, email)',
      'Pianificazioni: ogni ora, giorno, settimana o personalizzata',
    ],
    why: [
      'I lavori ripetitivi partono senza che nessuno li ricordi',
      'Bug, CI fallite e alert vengono presi in carico subito',
      'Tu ricevi il risultato, non il compito',
    ],
  },
  {
    id: 'chat',
    tag: 'Slack, Teams e iMessage',
    mobileTag: 'Slack e chat',
    icon: 'chat',
    title: 'Lo tagghi nel thread, come un collega.',
    subtitle: '@Devin in Slack o Teams: legge la conversazione, risponde nel thread e si mette al lavoro.',
    steps: [
      {
        title: 'Qualcuno segnala un problema',
        text: 'In un canale del team arriva una segnalazione. Basta menzionare @Devin.',
        mock: slackMessage,
      },
      {
        title: 'Devin risponde nel thread',
        text: 'Legge tutto il thread, risponde alle domande successive e lavora. Gli aggiornamenti arrivano lì, dove il team già parla.',
        mock: () => `${slackMessage()}
          <article class="slack-post slack-reply"><span class="mini-devin">D</span><div><header><strong>Devin</strong><time>11:55</time></header><p>Sistemato e aggiunto un test di regressione. Ecco la PR:</p><div class="slack-pr"><strong>#1934</strong><span>Duplicate content</span></div></div></article></div>`,
      },
      {
        title: 'Funziona così anche in Slack',
        text: 'Un esempio reale di conversazione con Devin in Slack: risponde nel thread e tiene aggiornati tutti.',
        image: slackThread,
        source: 'docs',
        alt: 'Conversazione reale con Devin in un thread Slack, con aggiornamenti sulla pull request',
      },
      {
        title: 'Anche da iMessage',
        text: 'Puoi scrivere a un tuo Bot Devin da Messaggi su iPhone: è la stessa chat del sito, con lo stesso contesto. (Non disponibile sui piani Enterprise.)',
        mock: () => `
          <div class="imessage-mock">
            <header><span class="imessage-contact">D</span><strong>Bot Devin</strong></header>
            <p class="imessage-bubble from-user">Ci sono PR che aspettano me?</p>
            <p class="imessage-bubble from-bot">Sì, due: la correzione del checkout e l’aggiornamento di Next.js. Entrambe con test superati.</p>
          </div>`,
      },
    ],
    howTo: [
      'Installa l’integrazione e scrivi @Devin in un canale',
      'Su Microsoft Teams funziona allo stesso modo',
      'iMessage: collega il numero dalla pagina del Bot',
    ],
    why: [
      'Nessuno strumento nuovo da imparare',
      'Dalla segnalazione alla PR, nello stesso thread',
      'Tutto il team vede cosa sta succedendo',
    ],
  },
  {
    id: 'bot',
    tag: 'Bot',
    mobileTag: 'Bot',
    icon: 'bot',
    title: 'Un Bot non riceve un compito: possiede un obiettivo.',
    subtitle: 'Pianifica il lavoro, avvia le sessioni, le segue e torna da te solo quando serve.',
    steps: [
      {
        title: 'Dagli un obiettivo',
        text: 'Non «sistema il pulsante del checkout», ma «occupati del checkout». Il Bot decide i passi e va avanti.',
        mock: () => `
          <div class="bot-conversation">
            <article class="bot-bubble from-user">Ora l’app Android è tua. Mantienila allo stesso livello di quella iOS.</article>
            <article class="bot-bubble from-bot"><span class="mini-devin">D</span><div><strong>Bot Devin</strong><p>Ricevuto. Confronto le due app, divido il lavoro e ti aggiorno qui quando serve una tua decisione.</p></div></article>
          </div>`,
      },
      {
        title: 'Avvia e segue le sessioni',
        text: 'Per ogni pezzo di lavoro avvia una sessione con il suo computer, la segue e raccoglie le pull request.',
        mock: () => `
          <div class="bot-session-list">
            <article><span class="session-state is-ready">PR pronta</span><strong>Allinea schermata profilo</strong><small>Sessione · Macchina virtuale</small></article>
            <article><span class="session-state is-working">In lavoro</span><strong>Aggiungi notifiche push</strong><small>Sessione · Macchina virtuale</small></article>
            <article><span class="session-state is-ready">PR pronta</span><strong>Correggi crash all’avvio</strong><small>Sessione · Macchina virtuale</small></article>
          </div>`,
      },
      {
        title: 'Torna da te solo quando serve',
        text: 'Approvazioni, decisioni e PR da rivedere finiscono in un’unica lista: «Needs you». Ricorda cosa impara per le volte successive.',
        mock: () => `
          <div class="needs-you">
            <header><strong>Needs you</strong><span>2</span></header>
            <article><span class="needs-icon">PR</span><div><strong>Rivedi la pull request</strong><small>Aggiornamento schermata checkout</small></div><span class="needs-arrow">›</span></article>
            <article><span class="needs-icon">?</span><div><strong>Serve una decisione</strong><small>Scegliere la libreria per i grafici</small></div><span class="needs-arrow">›</span></article>
          </div>`,
      },
      {
        title: 'Parti da un modello',
        text: 'Ci sono Bot già pronti per mestieri precisi.',
        mock: botTemplates,
      },
    ],
    howTo: [
      'Barra laterale → Bots → Create new Bot',
      'Scegli un modello o parti da zero',
      'Parlagli dal sito, da Slack o da iMessage',
    ],
    why: [
      'Deleghi un risultato, non una lista di compiti',
      'Lavora anche su pianificazione o eventi, senza un tuo messaggio',
      'Ha accessi e memoria suoi, separati dalle persone',
    ],
  },
  {
    id: 'parallelo',
    tag: 'Managed Devins',
    mobileTag: 'In parallelo',
    icon: 'layers',
    title: 'Un lavoro grande, diviso tra più Devin.',
    subtitle: 'Managed Devins: un Devin coordina, gli altri lavorano in parallelo, ognuno sul suo computer.',
    steps: [
      {
        title: 'Un compito troppo grande',
        text: 'Per esempio: aggiornare tutte le dipendenze di un progetto, o riscrivere una parte dell’architettura.',
        mock: () => `<div class="parallel-request"><small>RICHIESTA</small><p>Aggiorna le dipendenze della settimana e riscrivi l’architettura delle notifiche.</p></div>`,
      },
      {
        title: 'Il coordinatore divide il lavoro',
        text: 'Un Devin delimita le parti e assegna ciascuna a un managed Devin, ognuno nella sua macchina virtuale isolata.',
        mock: parallelCoordinator,
      },
      {
        title: 'Lavorano tutti insieme',
        text: 'Il coordinatore segue i progressi e risolve i conflitti. Ogni parte arriva come una sua pull request.',
        mock: parallelProgress,
      },
      {
        title: 'Un unico resoconto',
        text: 'Alla fine ricevi un riepilogo con tutti i risultati, anche se nel frattempo hai chiuso il portatile.',
        mock: () => `
          <div class="parallel-summary">
            <header><span class="summary-check">✓</span><div><strong>Lavoro completato</strong><small>Riepilogo del coordinatore</small></div></header>
            <div class="summary-stats"><span><strong>4</strong><small>parti</small></span><span><strong>3</strong><small>PR pronte</small></span><span><strong>1</strong><small>da rivedere</small></span></div>
          </div>`,
      },
    ],
    howTo: [
      'Chiedi esplicitamente di parallelizzare, o lascia decidere a Devin',
      'Ogni managed Devin ha la sua VM',
      'Il coordinatore ti riporta un risultato unico',
    ],
    why: [
      'Lavori lunghi finiscono prima',
      'Le parti non si pestano i piedi',
      'Tu controlli un solo resoconto',
    ],
  },
];
