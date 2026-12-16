# Cognition / Devin: fonti del design

Questa demo usa il linguaggio visivo del prodotto Devin: superfici bianche e grigie, testo quasi nero, bordi sottili, accento blu e controlli compatti. Su richiesta del proprietario, la navigazione principale è un puzzle a tutto schermo: è una composizione originale per il meetup, non un componente ufficiale Cognition. I pezzi conducono con una transizione animata alle simulazioni a pannelli.

## Token del prodotto

`src/design-system/tokens.css` riporta i token del tema chiaro di **@devin/ds-kit 0.1.0**, il kit Devin fornito nell’ambiente di sviluppo: `--bg-page`, `--bg-wash`, `--bg-elevated`, `--text-primary`, bordi, accenti e stati semantici. Il file include la mappatura dei token usati dall’app. I componenti sono implementati in TypeScript/HTML/CSS, mantenendo il progetto senza dipendenze runtime e il funzionamento da un solo file HTML. Non è necessario React per questa demo.

Inter è il carattere della UI prodotto del kit, distribuito qui tramite `@fontsource-variable/inter`, con licenza SIL OFL incorporata nella build. I caratteri commerciali della comunicazione istituzionale Cognition e del sito marketing Devin non sono redistribuiti.

## Loghi ufficiali

Fonte: [Devin — Brand assets](https://devin.ai/brand).

File SVG originali, scaricati senza modificare tracciati o proporzioni:

- `src/assets/brand/devin-wordmark.svg` — https://devin.ai/assets/brand/logos/devin/Devin_Primary_Logo.svg
- `src/assets/brand/devin-symbol.svg` — https://devin.ai/assets/brand/logos/devin/Devin_Symbol.svg
- `src/assets/brand/cognition-wordmark.svg` — https://devin.ai/assets/brand/logos/cognition/Cognition_Primary_Logo.svg
- `src/assets/brand/cognition-symbol.svg` — https://devin.ai/assets/brand/logos/cognition/Cognition_Symbol.svg

Il wordmark Devin è nel menu e nel blocco contatto; il wordmark Cognition è nel piè di pagina. Il simbolo Devin è nei pannelli della demo, nella favicon e nelle icone di installazione. Sul fondo scuro il marchio monocromatico viene visualizzato in bianco. Le icone PNG derivano dal simbolo PNG ufficiale (https://devin.ai/assets/brand/logos/devin/Devin_Symbol.png), ridimensionato mantenendo le proporzioni e con margine bianco.

I nomi MUSE e Speck&Tech sono testo dell’evento, non riproduzioni dei loro loghi. I loghi Cognition e Devin restano marchi dei rispettivi titolari; la loro presenza non implica che le simulazioni siano sessioni reali o un sito ufficiale di Cognition.

## Immagini prodotto

I fotogrammi sono tratti da video e immagini delle documentazioni ufficiali su [docs.devin.ai](https://docs.devin.ai) (video Devin Review, primo avvio, Computer Use e macOS); le altre immagini provengono da [devin.ai](https://devin.ai). Sono incorporati localmente nella build. Non sono state apportate modifiche oltre al ridimensionamento e alla compressione.

## Offline

Tutti i file dei marchi e il font sono locali e incorporati nella build finale. I link sopra documentano le fonti: la demo non li richiede durante il caricamento o l’uso.
