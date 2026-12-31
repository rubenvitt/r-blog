// Orte und Kapitel der Lagekarte in Weltkoordinaten (die Orte liegen in 3000 × 1800). Eine Karte für alle Kapitel:
// beim Scrollen fliegt nur die Kamera.

export type Point = readonly [number, number];

/** Kapitel in Scrollreihenfolge. Die Position `pos` läuft stufenlos durch diese Liste. */
export const SCENES = [
  'search',
  'intro',
  'paper',
  'evenings',
  'building',
  'bereitstand',
  'offline',
  'signs',
  'work',
] as const;
export type Scene = (typeof SCENES)[number];

/** Mittelpunkt und sichtbare Breite in Weltkoordinaten. */
export interface Camera {
  x: number;
  y: number;
  width: number;
}

export const CAMERAS: Record<Scene, Camera> = {
  search: { x: 560, y: 470, width: 760 },
  intro: { x: 740, y: 590, width: 860 },
  paper: { x: 930, y: 720, width: 420 },
  evenings: { x: 1330, y: 1000, width: 900 },
  building: { x: 1450, y: 1040, width: 800 },
  bereitstand: { x: 1480, y: 1060, width: 360 },
  offline: { x: 1940, y: 620, width: 860 },
  signs: { x: 1900, y: 760, width: 460 },
  work: { x: 2520, y: 1050, width: 760 },
};

export const OVERVIEW: Camera = { x: 1540, y: 830, width: 2900 };

export const FOREST: Point[] = [
  [270, 300],
  [400, 150],
  [520, 250],
  [640, 130],
  [800, 250],
  [770, 400],
  [900, 500],
  [780, 650],
  [640, 590],
  [540, 740],
  [390, 640],
  [260, 640],
  [330, 470],
];

export const SEARCH_AREA: Point[] = [
  [395, 330],
  [700, 300],
  [745, 555],
  [440, 610],
];

/** Flug in Bahnen über das Suchgebiet, vom Startplatz aus. */
export const FLIGHT: Point[] = (() => {
  const points: Point[] = [[850, 690]];
  const lanes = 7;
  const lerp = (a: Point, b: Point, t: number): Point => [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
  ];
  for (let i = 0; i < lanes; i++) {
    const t = 1 - (i + 0.5) / lanes;
    const left = lerp(lerp(SEARCH_AREA[0], SEARCH_AREA[3], t), SEARCH_AREA[1], 0.04);
    const right = lerp(lerp(SEARCH_AREA[1], SEARCH_AREA[2], t), SEARCH_AREA[0], 0.04);
    if (i % 2 === 0) points.push(right, left);
    else points.push(left, right);
  }
  return points;
})();

export const LAUNCH_SITE: Point = [850, 690];
export const COMMAND_VEHICLE: Point = [1010, 755];

/** Die neun Apps: erst verstreut, dann als 3 × 3 an der Unterkunft. */
export const STATION: Point = [1480, 1060];
export const SCATTERED_APPS: Point[] = [
  [1150, 900],
  [1330, 1130],
  [1560, 900],
  [1230, 1050],
  [1660, 1180],
  [1390, 820],
  [1720, 980],
  [1480, 1230],
  [1270, 1230],
];
export const APP_SIZE = 44;

export const CELL_TOWER: Point = [1960, 450];
export const COMMAND_VEHICLE_OFFLINE: Point = [1900, 760];
export const UNITS: Point[] = [
  [1690, 640],
  [1740, 850],
  [2080, 870],
  [2190, 650],
];
export const OWN_SIGN: Point = [1960, 700];

/** Der Agentenlauf durch die Stadt, eine Station je Schritt. */
export const RUN: Point[] = [
  [2240, 1190],
  [2360, 1190],
  [2360, 1040],
  [2520, 1040],
  [2520, 900],
  [2680, 900],
  [2680, 1110],
  [2820, 1110],
];
export const CHECKPOINTS: Point[] = [RUN[0], RUN[2], RUN[4], RUN[6], RUN[7]];

export const ROADS: Point[][] = [
  [
    [-900, 1010],
    [-300, 960],
    [0, 900],
    [420, 800],
    [850, 745],
    [1010, 790],
    [1250, 960],
    [1480, 1010],
    [1760, 930],
    [1900, 800],
    [2110, 960],
    [2240, 1040],
    [3900, 1040],
  ],
  [
    [1480, 1010],
    [1540, 1300],
    [1500, 3300],
  ],
  [
    [1900, 800],
    [1880, 560],
    [2060, 260],
    [2100, -1500],
  ],
];

/** Straßenraster der Stadt. */
export const CITY = { x: 2240, y: 830, width: 580, height: 430, cols: 8, rows: 6 } as const;
