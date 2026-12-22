type Topic = { id: string; tag: string; mobileTag: string; icon: string };
type Icon = (name: string, extra?: string) => string;

const widePositions = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1], [2, 2]];
const headlines = [
  'Chiedi.<br>Arriva la PR.',
  'Un computer<br>tutto suo.',
  'Prova l’app.<br>Ti manda il video.',
  'I bug, prima<br>del merge.',
  'Succede qualcosa?<br>Parte da solo.',
  '@Devin<br>nel thread.',
  'Un obiettivo.<br>Non un compito.',
  'Un lavoro grande.<br>Più Devin.',
];
const mobileHeadlines = [
  'Chiedi.<br>Arriva la PR.',
  'Un computer<br>tutto suo.',
  'Prova l’app.<br>Con video.',
  'Bug prima<br>del merge.',
  'Un evento.<br>Parte da solo.',
  '@Devin<br>nel thread.',
  'Un obiettivo,<br>non un task.',
  'Più Devin.<br>Insieme.',
];

function contour(row: number, col: number, rows: number, cols: number, normalized = false) {
  const point = (x: number, y: number) => normalized
    ? `${((x + 60) / 420).toFixed(6)} ${((y + 60) / 420).toFixed(6)}`
    : `${x + 60} ${y + 60}`;
  let path = `M ${point(0, 0)}`;
  const edge = (x: number, y: number, ux: number, uy: number, nx: number, ny: number, tab: number) => {
    const at = (a: number, b: number) => point(x + ux * a + nx * b * tab, y + uy * a + ny * b * tab);
    if (!tab) return ` L ${at(300, 0)}`;
    return ` L ${at(115, 0)} C ${at(125, 0)} ${at(126, 0)} ${at(126, 8)} C ${at(126, 15)} ${at(115, 18)} ${at(115, 32)} C ${at(115, 58)} ${at(185, 58)} ${at(185, 32)} C ${at(185, 18)} ${at(174, 15)} ${at(174, 8)} C ${at(174, 0)} ${at(175, 0)} ${at(185, 0)} L ${at(300, 0)}`;
  };
  const right = (r: number, c: number) => (r + c) % 2 ? 1 : -1;
  const bottom = (r: number, c: number) => (r + c) % 2 ? -1 : 1;
  path += edge(0, 0, 1, 0, 0, -1, row ? -bottom(row - 1, col) : 0);
  path += edge(300, 0, 0, 1, 1, 0, col < cols - 1 ? right(row, col) : 0);
  path += edge(300, 300, -1, 0, 0, 1, row < rows - 1 ? bottom(row, col) : 0);
  path += edge(0, 300, 0, -1, -1, 0, col ? -right(row, col - 1) : 0);
  return `${path} Z`;
}

const surface = (path: string, variant: string) => `<svg class="piece-surface ${variant}" viewBox="0 0 420 420" preserveAspectRatio="none" aria-hidden="true"><path d="${path}" vector-effect="non-scaling-stroke" /></svg>`;

export function renderPuzzle(topics: Topic[], explored: Set<string>, icon: Icon) {
  let definitions = '';
  const pieces = topics.map((topic, index) => {
    const [row, col] = widePositions[index];
    const mobileRow = Math.floor(index / 2);
    const mobileCol = index % 2;
    definitions += `<clipPath id="piece-${index}" clipPathUnits="objectBoundingBox"><path d="${contour(row, col, 3, 3, true)}" /></clipPath><clipPath id="piece-mobile-${index}" clipPathUnits="objectBoundingBox"><path d="${contour(mobileRow, mobileCol, 4, 2, true)}" /></clipPath>`;
    const seen = explored.has(topic.id);
    const hint = seen ? 'Visto' : 'Guarda come funziona';
    return `<button class="puzzle-piece piece-${index} ${seen ? 'is-explored' : ''}" data-demo="${topic.id}" style="--row:${row};--col:${col};--mobile-row:${mobileRow};--mobile-col:${mobileCol};--piece-clip:url(#piece-${index});--mobile-clip:url(#piece-mobile-${index})" aria-label="${topic.tag}. ${hint}.">
      ${surface(contour(row, col, 3, 3), 'piece-wide')}${surface(contour(mobileRow, mobileCol, 4, 2), 'piece-mobile')}
      <span class="piece-content"><span class="piece-meta"><span class="piece-topic">${icon(topic.icon)}<span class="piece-tag-wide">${topic.tag}</span><span class="piece-tag-mobile">${topic.mobileTag}</span></span><span class="piece-number">${String(index + 1).padStart(2, '0')}</span></span><span class="piece-title"><span class="piece-title-wide">${headlines[index]}</span><span class="piece-title-mobile">${mobileHeadlines[index]}</span></span><span class="piece-bottom"><span class="piece-hint">${hint}</span><span class="piece-arrow">${icon('diagonal')}</span></span></span>
    </button>`;
  }).join('');
  definitions += `<clipPath id="piece-center" clipPathUnits="objectBoundingBox"><path d="${contour(1, 1, 3, 3, true)}" /></clipPath>`;
  return `<svg class="puzzle-definitions" aria-hidden="true"><defs>${definitions}</defs></svg><div class="puzzle-board" role="group" aria-label="Il puzzle di Devin: scegli uno degli otto argomenti">${pieces}<div class="puzzle-center" aria-hidden="true">${surface(contour(1, 1, 3, 3), 'piece-wide')}</div></div>`;
}
