# Devin — dal dire al fare

Una piattaforma interattiva in italiano per il meetup MUSE × Speck&Tech del 17 dicembre 2026. La hero è un puzzle a tutto schermo con otto pezzi a incastro: scegli un argomento e si apre un workspace a passi, con fotogrammi reali e schermate ricostruite. L’ultimo passo, «In pratica», riassume come usare la funzione e perché è utile. Tornando al puzzle, puoi scegliere un altro pezzo. Informazioni e contatti si trovano sotto, scorrendo la pagina.

Otto esperienze guidate: sessioni, macchine virtuali, test end-to-end, Devin Review, Automations, Slack e chat, Bot e managed Devins. Ogni esperienza racconta il flusso con passi navigabili, immagini di prodotto o mock HTML statici. Tutto resta locale: nessuna AI, API o trasmissione di dati.

## Sviluppo

Richiede Node.js 22.12+ e npm. Non servono account o chiavi API.

```sh
npm ci
npm run dev
```

## Build completamente offline

```sh
npm run build
```

La cartella `dist` contiene **un solo file `index.html`** con JavaScript, CSS, font e SVG incorporati. Copialo sul laptop e aprilo con un doppio clic in Chrome, Edge, Firefox o Safari: non serve Node.js, un server o una connessione. Scaricare solo il sorgente del repository non basta: preparare la build prima di andare offline.

In alternativa, per servire la stessa build via HTTP:

```sh
npm start
# http://localhost:3000 — porta personalizzabile con PORT
```

Nessun CDN, tracker, fetch, API, service worker o risorsa esterna. I link di contatto, quando configurati, si aprono solo su clic e richiedono la relativa app o una connessione. L’unica persistenza è il contatore delle demo esplorate in localStorage; non è necessaria al funzionamento. “Ricomincia” nel piè di pagina lo azzera.

## Personalizza i contatti

Modifica `src/config/contact.ts`, poi ricrea la build. Sono disponibili:

- `name`: intestazione del biglietto di contatto;
- `email`: indirizzo senza `mailto:`; vuoto per nascondere il pulsante;
- `linkedin`: URL completo HTTPS; vuoto per nascondere il pulsante;
- `qrImageDataUrl`: immagine QR già generata, come data URL `data:image/png;base64,...`; vuota per mostrare il biglietto, senza un QR finto;
- `qrLabel`: testo alternativo e didascalia del QR;
- `placeholder`: messaggio in assenza di contatti.

Non inserire URL di immagini remote: una data URL mantiene il QR utilizzabile offline. La CTA richiesta è definita separatamente in `invitation` e mantenuta testualmente.

## Cosa dimostra (e cosa no)

Tutte le esperienze sono dichiaratamente simulate. Non avviano sessioni reali, non pubblicano modifiche, non programmano eventi e non inviano messaggi. I risultati illustrano i flussi di lavoro, non sono contenuti generati dinamicamente da un modello. Le capacità reali dipendono dagli accessi, dalla configurazione e dal compito; vanno verificati i risultati.

## Struttura

- `src/main.ts`: avvio, navigazione, progressi e interazioni accessibili;
- `src/content.ts`: testi, immagini e mock HTML delle otto esperienze;
- `src/workspace.ts`, `src/workspace.css`: workspace a passi e relativi visual;
- `src/page.ts`: pagina principale, hero-puzzle e contatti;
- `src/puzzle.ts`, `src/puzzle.css`: pezzi SVG a incastro con pulsanti nativi, layout 3×3 su desktop e 2×4 su telefono;
- `src/scene.ts`: espansione e ritorno animati con View Transitions native, fallback locale e rispetto di movimento ridotto;
- `src/style.css`, `src/puzzle.css`: stile della pagina e puzzle responsive;
- `src/design-system/`: token del tema chiaro Devin e font Inter;
- `src/assets/brand/`: loghi ufficiali Devin e Cognition, incorporati offline;
- `src/config/contact.ts`: contatti e CTA;
- `scripts/serve.mjs`: server della build di produzione;
- `vite.config.ts`: produzione di un singolo HTML auto-contenuto.

Il design usa i token del prodotto Devin, Inter e i loghi ufficiali Cognition/Devin, senza dipendenze di rete. Le fonti sono documentate in `BRAND_SOURCES.md`. Il font Inter è distribuito localmente tramite Fontsource, con licenza SIL Open Font License (vedi `THIRD_PARTY_NOTICES.md`).
