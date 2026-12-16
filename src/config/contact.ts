// URL pubblici per la licenza, il canale e gli eventi.
export const contact = {
  licenseUrl: 'https://bnistor.dev/hi',
  telegramUrl: 'https://bnistor.dev/devin-telegram/',
  lumaUrl: 'https://luma.com/devin-ai-trento',
};

export const displayUrl = (url: string) => url.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/+$/, '');

export const qrTargets = {
  license: {
    title: 'Chiedimi una licenza',
    url: contact.licenseUrl,
    ariaLabel: 'Mostra a schermo intero il QR per chiedere una licenza',
  },
  telegram: {
    title: 'Canale Telegram',
    url: contact.telegramUrl,
    ariaLabel: 'Mostra a schermo intero il QR per il canale Telegram',
  },
  luma: {
    title: 'Devin AI Trento su Luma',
    url: contact.lumaUrl,
    ariaLabel: 'Mostra a schermo intero il QR per gli eventi su Luma',
  },
} as const;

export type QrKind = keyof typeof qrTargets;

// Invito usato come titolo della sezione contatti.
export const invitation = 'Vuoi provare Devin nel tuo lavoro? Scrivimi e troviamo il modo per farti avere una licenza per provarlo';
