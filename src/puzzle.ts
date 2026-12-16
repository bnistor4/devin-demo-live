type Topic = { id: string; tag: string; icon: string };
type Icon = (name: string, extra?: string) => string;

const widePositions = [[0,0], [0,1], [0,2], [1,0], [1,2], [2,0], [2,1], [2,2]];
const headlines = [
  'Tu chiedi.<br>Devin costruisce.',
  'Un collega.<br>Il tuo contesto.',
  'Un secondo<br>paio di occhi.',
  'Fatto.<br>E anche provato.',
  'Le routine?<br>Ci pensa lui.',
  'Una chat.<br>E si parte.',
  'Meno schede.<br>Più risposte.',
  'Più missioni.<br>Insieme.',
];
const mobileHeadlines = [
  'Tu chiedi.<br>Lui crea.', 'Il tuo<br>collega AI.',
  'Un secondo<br>sguardo.', 'Fatto.<br>E provato.',
  'Le routine?<br>Le fa lui.', 'Una chat.<br>Si parte.',
  'Cerca.<br>Confronta.', 'Più cose.<br>Insieme.',
];
const shortTags = ['Sessioni', 'Bot', 'PR / review', 'Test UI', 'Automazioni', 'Chat', 'Ricerca', 'In parallelo'];

// One continuous contour per piece. Shared edges have opposite normals, so
// every tab fits the neighbouring socket, including the 2×4 mobile puzzle.
function contour(row: number, col: number, rows: number, cols: number, normalized = false) {
  const p = (x: number, y: number) => normalized
    ? `${((x + 60) / 420).toFixed(6)} ${((y + 60) / 420).toFixed(6)}`
    : `${x + 60} ${y + 60}`;
  let path = `M ${p(0,0)}`;
  const edge = (x: number, y: number, ux: number, uy: number, nx: number, ny: number, tab: number) => {
    const q = (a: number, b: number) => p(x + ux * a + nx * b * tab, y + uy * a + ny * b * tab);
    if (!tab) return ` L ${q(300,0)}`;
    return ` L ${q(115,0)} C ${q(125,0)} ${q(126,0)} ${q(126,8)} C ${q(126,15)} ${q(115,18)} ${q(115,32)} C ${q(115,58)} ${q(185,58)} ${q(185,32)} C ${q(185,18)} ${q(174,15)} ${q(174,8)} C ${q(174,0)} ${q(175,0)} ${q(185,0)} L ${q(300,0)}`;
  };
  const right = (r: number, c: number) => (r + c) % 2 ? 1 : -1;
  const bottom = (r: number, c: number) => (r + c) % 2 ? -1 : 1;
  path += edge(0,0,1,0,0,-1,row ? -bottom(row-1,col) : 0);
  path += edge(300,0,0,1,1,0,col < cols-1 ? right(row,col) : 0);
  path += edge(300,300,-1,0,0,1,row < rows-1 ? bottom(row,col) : 0);
  path += edge(0,300,0,-1,-1,0,col ? -right(row,col-1) : 0);
  return path + ' Z';
}

const surface = (path: string, variant: string) => `<svg class="piece-surface ${variant}" viewBox="0 0 420 420" preserveAspectRatio="none" aria-hidden="true"><path d="${path}" vector-effect="non-scaling-stroke" /></svg>`;

export function renderPuzzle(topics: Topic[], explored: Set<string>, icon: Icon) {
  let definitions = '';
  const pieces = topics.map((topic, i) => {
    const [row, col] = widePositions[i];
    const mr = Math.floor(i / 2), mc = i % 2;
    definitions += `<clipPath id="piece-${i}" clipPathUnits="objectBoundingBox"><path d="${contour(row,col,3,3,true)}" /></clipPath><clipPath id="piece-mobile-${i}" clipPathUnits="objectBoundingBox"><path d="${contour(mr,mc,4,2,true)}" /></clipPath>`;
    const seen = explored.has(topic.id);
    return `<button class="puzzle-piece piece-${i} ${seen ? 'is-explored' : ''}" data-demo="${topic.id}" style="--row:${row};--col:${col};--mobile-row:${mr};--mobile-col:${mc};--piece-clip:url(#piece-${i});--mobile-clip:url(#piece-mobile-${i})" aria-label="${topic.tag}${shortTags[i] === topic.tag ? '' : ` (${shortTags[i]})`}. Esplora la simulazione.${seen ? ' Già esplorata.' : ''}">
      ${surface(contour(row,col,3,3),'piece-wide')}${surface(contour(mr,mc,4,2),'piece-mobile')}
      <span class="piece-content"><span class="piece-meta"><span class="piece-topic">${icon(topic.icon)}<span class="piece-tag-wide">${topic.tag}</span><span class="piece-tag-mobile">${shortTags[i]}</span></span><span class="piece-number">${String(i+1).padStart(2,'0')}</span></span><span class="piece-title"><span class="piece-title-wide">${headlines[i]}</span><span class="piece-title-mobile">${mobileHeadlines[i]}</span></span><span class="piece-bottom"><span class="piece-hint">${seen ? `${icon('check')} Esplorato` : 'Entra ed esplora'}</span><span class="piece-arrow">${icon('diagonal')}</span></span></span>
    </button>`;
  }).join('');
  definitions += `<clipPath id="piece-center" clipPathUnits="objectBoundingBox"><path d="${contour(1,1,3,3,true)}" /></clipPath>`;
  return `<svg class="puzzle-definitions" aria-hidden="true"><defs>${definitions}</defs></svg><div class="puzzle-board" role="group" aria-label="Il puzzle di Devin: scegli uno degli otto argomenti">${pieces}<div class="puzzle-center" aria-hidden="true">${surface(contour(1,1,3,3),'piece-wide')}</div></div>`;
}
