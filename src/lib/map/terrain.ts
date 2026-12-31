// Gelände der Lagekarte: Höhenfeld aus Rauschen mit festem Startwert, daraus Höhenlinien
// (Marching Squares). Rechnet im Browser in wenigen Millisekunden, darum liegt nirgends ein Bild.

/** Kartenausschnitt mit Rand: Auch breite Fenster sehen nie das Ende des Geländes. */
export const WORLD = { left: -900, top: -1500, right: 3900, bottom: 3300 } as const;

const CELL = 12;
const TILE = 300;
const STEP = 0.055;

export interface Tile {
  x: number;
  y: number;
  minor: Path2D;
  /** Jede fünfte Linie, etwas kräftiger, wie auf einer topografischen Karte. */
  major: Path2D;
}

function hash(x: number, y: number): number {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + 144269;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

export function noise(x: number, y: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const u = (x - xi) ** 2 * (3 - 2 * (x - xi));
  const v = (y - yi) ** 2 * (3 - 2 * (y - yi));
  const top = hash(xi, yi) * (1 - u) + hash(xi + 1, yi) * u;
  const bottom = hash(xi, yi + 1) * (1 - u) + hash(xi + 1, yi + 1) * u;
  return top * (1 - v) + bottom * v;
}

/** Mittellinie des Flusses, zugleich das Tal im Gelände. */
export function riverY(x: number): number {
  return 1180 + Math.sin(x / 310) * 120 + Math.sin(x / 127 + 1.3) * 34 - x * 0.09;
}

const bump = (x: number, y: number, mx: number, my: number, r: number) =>
  Math.exp(-((x - mx) ** 2 + (y - my) ** 2) / (2 * r * r));

function height(x: number, y: number): number {
  const coarse = noise(x / 420, y / 420) * 0.6 + noise(x / 190 + 9, y / 190) * 0.27;
  const detail = noise(x / 80, y / 80 + 40) * 0.09;
  const hills = bump(x, y, 520, 420, 260) * 0.42 + bump(x, y, 1960, 470, 210) * 0.4;
  const valley = Math.exp(-(((y - riverY(x)) / 150) ** 2)) * 0.3;
  const plain = bump(x, y, 2520, 1060, 330);
  return (coarse + detail) * (1 - plain * 0.85) + hills - valley + plain * 0.3;
}

/** Kanten je Fall: 0 oben, 1 rechts, 2 unten, 3 links. */
const EDGES: number[][] = [
  [],
  [3, 2],
  [2, 1],
  [3, 1],
  [0, 1],
  [0, 3, 2, 1],
  [0, 2],
  [0, 3],
  [0, 3],
  [0, 2],
  [0, 1, 3, 2],
  [0, 1],
  [3, 1],
  [2, 1],
  [3, 2],
  [],
];

let cached: Tile[] | undefined;

/** Höhenlinien in Kacheln. Beide Karten der Startseite teilen sich das Ergebnis. */
export const contours = (): Tile[] => (cached ??= computeContours());

function computeContours(): Tile[] {
  const nx = (WORLD.right - WORLD.left) / CELL + 1;
  const ny = (WORLD.bottom - WORLD.top) / CELL + 1;
  const field = new Float32Array(nx * ny);
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++)
      field[j * nx + i] = height(WORLD.left + i * CELL, WORLD.top + j * CELL);
  }

  const tiles = new Map<string, Tile>();
  const point = [0, 0];
  for (let j = 0; j < ny - 1; j++) {
    for (let i = 0; i < nx - 1; i++) {
      const a = field[j * nx + i];
      const b = field[j * nx + i + 1];
      const c = field[(j + 1) * nx + i + 1];
      const d = field[(j + 1) * nx + i];
      const from = Math.ceil(Math.min(a, b, c, d) / STEP);
      const to = Math.floor(Math.max(a, b, c, d) / STEP);
      for (let n = from; n <= to; n++) {
        const h = n * STEP;
        const edges = EDGES[(a > h ? 8 : 0) | (b > h ? 4 : 0) | (c > h ? 2 : 0) | (d > h ? 1 : 0)];
        if (!edges.length) continue;
        const kx = Math.floor((i * CELL) / TILE);
        const ky = Math.floor((j * CELL) / TILE);
        const key = `${kx}/${ky}`;
        let tile = tiles.get(key);
        if (!tile) {
          tile = {
            x: WORLD.left + kx * TILE,
            y: WORLD.top + ky * TILE,
            minor: new Path2D(),
            major: new Path2D(),
          };
          tiles.set(key, tile);
        }
        const path = n % 5 === 0 ? tile.major : tile.minor;
        edges.forEach((edge, k) => {
          if (edge === 0) put(point, i + (h - a) / (b - a), j);
          else if (edge === 1) put(point, i + 1, j + (h - b) / (c - b));
          else if (edge === 2) put(point, i + (h - d) / (c - d), j + 1);
          else put(point, i, j + (h - a) / (d - a));
          if (k % 2 === 0) path.moveTo(point[0], point[1]);
          else path.lineTo(point[0], point[1]);
        });
      }
    }
  }
  return [...tiles.values()];
}

function put(point: number[], i: number, j: number) {
  point[0] = WORLD.left + i * CELL;
  point[1] = WORLD.top + j * CELL;
}

export const TILE_SIZE = TILE;
