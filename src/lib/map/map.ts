// Zeichnet die Lagekarte auf ein Canvas. Die Karte ist Schmuck, jeder Inhalt steht im HTML.
import { contours, riverY, noise, TILE_SIZE, WORLD, type Tile } from './terrain';
import {
  APP_SIZE,
  SCATTERED_APPS,
  FLIGHT,
  UNITS,
  RUN,
  COMMAND_VEHICLE,
  COMMAND_VEHICLE_OFFLINE,
  CELL_TOWER,
  CITY,
  LAUNCH_SITE,
  CHECKPOINTS,
  ROADS,
  SEARCH_AREA,
  STATION,
  FOREST,
  type Camera,
  type Point,
} from './places';

type Color = readonly [number, number, number];

interface Palette {
  ground: Color;
  line: Color;
  lineAlpha: number;
  forest: Color;
  water: Color;
  road: Color;
  track: Color;
  signal: Color;
  text: Color;
}

// Die Werte folgen den Tokens aus global.css (Petrol, Signal, Moos), hier als RGB zum Mischen.
const DUSK: Palette = {
  ground: [24, 50, 59],
  line: [146, 200, 208],
  lineAlpha: 0.26,
  forest: [44, 82, 72],
  water: [58, 108, 124],
  road: [112, 146, 150],
  track: [154, 221, 230],
  signal: [255, 132, 66],
  text: [233, 235, 230],
};
const NIGHT: Palette = {
  ground: [10, 16, 19],
  line: [108, 201, 214],
  lineAlpha: 0.25,
  forest: [17, 36, 32],
  water: [18, 48, 58],
  road: [58, 74, 80],
  track: [108, 201, 214],
  signal: [255, 132, 66],
  text: [233, 235, 230],
};
const DAY: Palette = {
  ground: [231, 233, 227],
  line: [84, 91, 97],
  lineAlpha: 0.24,
  forest: [206, 221, 196],
  water: [186, 212, 216],
  road: [255, 255, 255],
  track: [11, 91, 107],
  signal: [238, 106, 31],
  text: [20, 23, 26],
};

export const clamp = (v: number) => Math.min(1, Math.max(0, v));
/** 0 bis `von`, 1 ab `bis`, dazwischen weich. */
export const ramp = (v: number, from: number, to: number) => {
  const t = clamp((v - from) / (to - from));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpColor = (a: Color, b: Color, t: number): Color => [
  lerp(a[0], b[0], t),
  lerp(a[1], b[1], t),
  lerp(a[2], b[2], t),
];
function lerpPalette(a: Palette, b: Palette, t: number): Palette {
  if (t <= 0) return a;
  if (t >= 1) return b;
  return {
    ground: lerpColor(a.ground, b.ground, t),
    line: lerpColor(a.line, b.line, t),
    lineAlpha: lerp(a.lineAlpha, b.lineAlpha, t),
    forest: lerpColor(a.forest, b.forest, t),
    water: lerpColor(a.water, b.water, t),
    road: lerpColor(a.road, b.road, t),
    track: lerpColor(a.track, b.track, t),
    signal: lerpColor(a.signal, b.signal, t),
    text: lerpColor(a.text, b.text, t),
  };
}
export const css = (f: Color, alpha = 1) =>
  `rgb(${Math.round(f[0])} ${Math.round(f[1])} ${Math.round(f[2])} / ${alpha})`;

export interface State {
  camera: Camera;
  /** Stelle in der Geschichte, stufenlos über SZENEN. */
  pos: number;
  /** 0 Nacht, 1 Tag. */
  day: number;
  /** Sekunden seit dem Start, für Drohne und Wind. */
  time: number;
  /** Mitte der freien Fläche und ihre Breite, in CSS-Pixeln. */
  centerX: number;
  centerY: number;
  freeWidth: number;
  /** Überblick: alle Orte auf einmal statt der Szene. */
  overview?: boolean;
}

/** Punkt auf einem Linienzug bei Anteil t der Länge. */
function pointOnPath(path: readonly Point[], t: number): { point: Point; to: number } {
  const lengths = path.slice(1).map((p, i) => Math.hypot(p[0] - path[i][0], p[1] - path[i][1]));
  let rest = clamp(t) * lengths.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lengths.length; i++) {
    if (rest <= lengths[i]) {
      const k = lengths[i] ? rest / lengths[i] : 0;
      return {
        point: [lerp(path[i][0], path[i + 1][0], k), lerp(path[i][1], path[i + 1][1], k)],
        to: i,
      };
    }
    rest -= lengths[i];
  }
  return { point: path[path.length - 1], to: path.length - 2 };
}

const polygon = (points: readonly Point[], closed: boolean) => {
  const p = new Path2D();
  points.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y)));
  if (closed) p.closePath();
  return p;
};

/** Linienzug mit gerundeten Ecken, für Straßen und Waldrand. */
const smoothPath = (points: readonly Point[], closed: boolean) => {
  const p = new Path2D();
  const n = points.length;
  const midpoint = (a: Point, b: Point): Point => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if (closed) {
    const start = midpoint(points[n - 1], points[0]);
    p.moveTo(start[0], start[1]);
    for (let i = 0; i < n; i++) {
      const m = midpoint(points[i], points[(i + 1) % n]);
      p.quadraticCurveTo(points[i][0], points[i][1], m[0], m[1]);
    }
    p.closePath();
  } else {
    p.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < n - 1; i++) {
      const m = i === n - 2 ? points[n - 1] : midpoint(points[i], points[i + 1]);
      p.quadraticCurveTo(points[i][0], points[i][1], m[0], m[1]);
    }
  }
  return p;
};

export class TacticalMap {
  readonly canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private tiles: Tile[];
  private forest = smoothPath(FOREST, true);
  private trees = new Path2D();
  private river = new Path2D();
  private roads = ROADS.map((s) => smoothPath(s, false));
  private cityGrid = new Path2D();
  private buildings = new Path2D();
  private searchArea = polygon(SEARCH_AREA, true);
  private width = 0;
  private height = 0;
  private dpr = 1;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.tiles = contours();
    this.buildTerrain();
    this.resize();
  }

  private buildTerrain() {
    for (let y = 130; y < 750; y += 17) {
      for (let x = 250; x < 910; x += 17) {
        const px = x + (noise(x * 0.7, y * 1.3) - 0.5) * 22;
        const py = y + (noise(x * 1.1, y * 0.9 + 50) - 0.5) * 22;
        if (!this.ctx.isPointInPath(this.forest, px, py)) continue;
        const r = 2.2 + noise(x * 2.3, y * 2.1) * 2.6;
        this.trees.moveTo(px + r, py);
        this.trees.arc(px, py, r, 0, Math.PI * 2);
      }
    }
    for (let x = WORLD.left; x <= WORLD.right; x += 20) {
      if (x === WORLD.left) this.river.moveTo(x, riverY(x));
      else this.river.lineTo(x, riverY(x));
    }
    const { x, y, width, height, cols, rows } = CITY;
    const bx = width / cols;
    const by = height / rows;
    for (let i = 0; i <= cols; i++) {
      this.cityGrid.moveTo(x + i * bx, y);
      this.cityGrid.lineTo(x + i * bx, y + height);
    }
    for (let j = 0; j <= rows; j++) {
      this.cityGrid.moveTo(x, y + j * by);
      this.cityGrid.lineTo(x + width, y + j * by);
    }
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        if (noise(i * 3.1 + 5, j * 2.7) < 0.22) continue;
        const t = 0.35 + noise(i * 1.9, j * 4.3 + 8) * 0.65;
        this.buildings.rect(x + i * bx + 9, y + j * by + 9, (bx - 18) * t, by - 18);
        if (t < 0.75)
          this.buildings.rect(
            x + i * bx + 15 + (bx - 18) * t,
            y + j * by + 9,
            (bx - 24) * (1 - t),
            (by - 18) * 0.6,
          );
      }
    }
  }

  resize() {
    const r = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = r.width;
    this.height = r.height;
    this.canvas.width = Math.round(r.width * this.dpr);
    this.canvas.height = Math.round(r.height * this.dpr);
  }

  /** Weltpunkt in CSS-Pixel des Canvas. */
  project(z: State, [x, y]: Point): Point {
    const s = z.freeWidth / z.camera.width;
    return [z.centerX + (x - z.camera.x) * s, z.centerY + (y - z.camera.y) * s];
  }

  /** Farben für Nacht und Tag; der Einstieg beginnt in der Dämmerung. */
  palette(z: State): Palette {
    const evening = z.overview ? NIGHT : lerpPalette(DUSK, NIGHT, ramp(z.pos, 0.15, 0.95));
    return lerpPalette(evening, DAY, z.day);
  }

  draw(z: State) {
    const { ctx } = this;
    const p = this.palette(z);
    const s = z.freeWidth / z.camera.width;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = css(p.ground);
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.setTransform(
      s * this.dpr,
      0,
      0,
      s * this.dpr,
      (z.centerX - z.camera.x * s) * this.dpr,
      (z.centerY - z.camera.y * s) * this.dpr,
    );
    const px = 1 / s;
    this.drawTerrain(z, p, s, 1);
    if (z.overview) {
      this.drawFlight(z, p, px, 1, 1);
      this.drawApps(p, px, 1, 9);
      this.drawRun(p, px, 1);
      return;
    }
    this.drawSearch(z, p, s, px);
    this.drawWind(z, p, px);
    this.drawNineApps(z, p, px);
    this.drawNetwork(z, p, px);
    this.drawRun(p, px, runProgress(z.pos));
  }

  /** Ist der Agentenlauf an Station i vorbei? */
  checkpointDone(pos: number, i: number): boolean {
    return checkpointReached(runProgress(pos), i);
  }

  private drawTerrain(z: State, p: Palette, s: number, strength: number) {
    const { ctx } = this;
    const px = 1 / s;
    const left = z.camera.x - z.centerX * px;
    const top = z.camera.y - z.centerY * px;
    const right = left + this.width * px;
    const bottom = top + this.height * px;

    ctx.fillStyle = css(p.forest);
    ctx.fill(this.forest);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = css(p.water);
    ctx.lineWidth = 26;
    ctx.stroke(this.river);

    ctx.strokeStyle = css(p.line, p.lineAlpha * 0.62 * strength);
    ctx.lineWidth = px;
    const visible = this.tiles.filter(
      (k) => k.x < right && k.x + TILE_SIZE > left && k.y < bottom && k.y + TILE_SIZE > top,
    );
    for (const k of visible) ctx.stroke(k.minor);
    ctx.strokeStyle = css(p.line, Math.min(1, p.lineAlpha * 1.5 * strength));
    ctx.lineWidth = 1.4 * px;
    for (const k of visible) ctx.stroke(k.major);

    ctx.fillStyle = css(p.line, p.lineAlpha * 0.8 * strength);
    ctx.fill(this.trees);
    ctx.strokeStyle = css(p.road, 0.9);
    ctx.lineWidth = Math.max(5, 2 * px);
    for (const w of this.roads) ctx.stroke(w);
    ctx.lineWidth = Math.max(4, px);
    ctx.stroke(this.cityGrid);
    ctx.fillStyle = css(p.line, p.lineAlpha * 0.55);
    ctx.fill(this.buildings);
  }

  /** Drohne im Suchgebiet. Im Lichtkegel ist das Gelände heller als ringsum. */
  private drawSearch(z: State, p: Palette, s: number, px: number) {
    const alpha = 1 - ramp(z.pos, 1.9, 2.6);
    if (alpha <= 0) return;
    const { ctx } = this;
    const progress = 0.24 + ((z.time / 70) % 1) * 0.76;
    const [dx, dy] = pointOnPath(FLIGHT, progress).point;
    const radius = 78;

    ctx.save();
    ctx.globalAlpha = alpha;
    const light = ctx.createRadialGradient(dx, dy, 0, dx, dy, radius * 2.3);
    light.addColorStop(0, css(p.track, 0.2));
    light.addColorStop(0.42, css(p.track, 0.13));
    light.addColorStop(1, css(p.track, 0));
    ctx.fillStyle = light;
    ctx.fillRect(dx - radius * 2.4, dy - radius * 2.4, radius * 4.8, radius * 4.8);
    ctx.beginPath();
    ctx.arc(dx, dy, radius, 0, Math.PI * 2);
    ctx.clip();
    this.drawTerrain(
      z,
      {
        ...p,
        forest: lerpColor(p.forest, p.track, 0.16),
        line: p.text,
        lineAlpha: p.lineAlpha * 1.7,
      },
      s,
      1,
    );
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = css(p.signal);
    ctx.lineWidth = 2 * px;
    ctx.setLineDash([9 * px, 7 * px]);
    ctx.stroke(this.searchArea);
    ctx.restore();

    this.drawFlight(z, p, px, alpha, progress);

    // Das Bild soll in den Einsatzleitwagen.
    const link = ramp(z.pos, 0.45, 0.95) * alpha;
    if (link > 0) {
      const target: Point = [
        lerp(dx, COMMAND_VEHICLE[0], link),
        lerp(dy, COMMAND_VEHICLE[1], link),
      ];
      ctx.save();
      ctx.globalAlpha = link;
      ctx.strokeStyle = css(p.text, 0.8);
      ctx.lineWidth = 1.5 * px;
      ctx.setLineDash([2 * px, 7 * px]);
      ctx.lineDashOffset = -z.time * 14 * px;
      ctx.beginPath();
      ctx.moveTo(dx, dy);
      ctx.lineTo(target[0], target[1]);
      ctx.stroke();
      ctx.restore();
    }
  }

  private drawFlight(_z: State, p: Palette, px: number, alpha: number, progress: number) {
    const { ctx } = this;
    const { point, to } = pointOnPath(FLIGHT, progress);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = css(p.track);
    ctx.lineWidth = 2.2 * px;
    ctx.beginPath();
    ctx.moveTo(FLIGHT[0][0], FLIGHT[0][1]);
    for (let i = 1; i <= to; i++) ctx.lineTo(FLIGHT[i][0], FLIGHT[i][1]);
    ctx.lineTo(point[0], point[1]);
    ctx.stroke();
    ctx.fillStyle = css(p.text);
    ctx.beginPath();
    ctx.arc(point[0], point[1], 5.5 * px, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = css(p.text, 0.7);
    ctx.lineWidth = 1.5 * px;
    ctx.beginPath();
    ctx.arc(point[0], point[1], 13 * px, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  /** Höhenwind über dem Startplatz und der Weg zwischen Fluggerät und Fahrzeug. */
  private drawWind(z: State, p: Palette, px: number) {
    const alpha = ramp(z.pos, 1.4, 1.9) * (1 - ramp(z.pos, 2.35, 2.8));
    if (alpha <= 0) return;
    const { ctx } = this;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.lineWidth = 1.6 * px;
    ctx.lineCap = 'round';
    const b = 620;
    const h = 620;
    for (let i = 0; i < 130; i++) {
      const speed = 0.05 + noise(i * 3.7, 2) * 0.06;
      const t = (noise(i * 5.3, 7) * 9 + z.time * speed) % 1;
      const y0 = LAUNCH_SITE[1] + 20 + (noise(i * 1.7, 11) - 0.5) * h * 1.5;
      const x0 = LAUNCH_SITE[0] + 80 - b * 0.8 + t * b * 1.6;
      const wave = (x: number) =>
        y0 + Math.sin(x / 90 + y0 / 60) * 16 - (x - LAUNCH_SITE[0]) * 0.18;
      ctx.strokeStyle = css(p.track, 0.6 * Math.sin(t * Math.PI));
      ctx.beginPath();
      ctx.moveTo(x0, wave(x0));
      ctx.quadraticCurveTo(x0 + 32, wave(x0 + 32), x0 + 64, wave(x0 + 64));
      ctx.stroke();
    }
    ctx.strokeStyle = css(p.signal);
    ctx.lineWidth = 2 * px;
    const [ax, ay] = LAUNCH_SITE;
    const [bx, by] = COMMAND_VEHICLE;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.stroke();
    const length = Math.hypot(bx - ax, by - ay);
    const nx = -(by - ay) / length;
    const ny = (bx - ax) / length;
    for (let i = 0; i <= 12; i++) {
      const k = i / 12;
      const m = (i % 4 === 0 ? 7 : 4) * px;
      const mx = lerp(ax, bx, k);
      const my = lerp(ay, by, k);
      ctx.beginPath();
      ctx.moveTo(mx - nx * m, my - ny * m);
      ctx.lineTo(mx + nx * m, my + ny * m);
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawNineApps(z: State, p: Palette, px: number) {
    const alpha = ramp(z.pos, 2.3, 2.6) * (1 - ramp(z.pos, 5.5, 5.9));
    if (alpha <= 0) return;
    const count =
      z.pos < 3.3 ? 3 * clamp((z.pos - 2.35) / 0.6) : 3 + 6 * clamp((z.pos - 3.3) / 0.6);
    this.drawApps(p, px, ramp(z.pos, 4.25, 4.95), count, alpha);
  }

  private drawApps(p: Palette, px: number, merged: number, count: number, alpha = 1) {
    const { ctx } = this;
    const [ux, uy] = STATION;
    const gap = 7;
    const pitch = APP_SIZE + gap;
    ctx.save();
    ctx.globalAlpha = alpha;
    SCATTERED_APPS.forEach(([vx, vy], i) => {
      const shown = ramp(count, i, i + 1);
      if (shown <= 0) return;
      const zx = ux + ((i % 3) - 1) * pitch;
      const zy = uy + (Math.floor(i / 3) - 1) * pitch;
      const x = lerp(vx, zx, merged);
      const y = lerp(vy, zy, merged);
      const k = (APP_SIZE / 2) * lerp(0.4, 1, shown);
      if (merged < 1) {
        ctx.strokeStyle = css(p.line, 0.5 * shown * (1 - merged));
        ctx.lineWidth = px;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(ux, uy);
        ctx.stroke();
      }
      ctx.fillStyle = css(lerpColor(p.text, p.track, merged), shown);
      ctx.fillRect(x - k, y - k, k * 2, k * 2);
    });
    if (merged > 0) {
      const k = pitch * 1.5 + 8;
      ctx.strokeStyle = css(p.signal, merged);
      ctx.lineWidth = 3 * px;
      ctx.strokeRect(ux - k, uy - k, k * 2, k * 2);
    }
    ctx.restore();
  }

  /** Erst hängt alles am Mast. Fällt er aus, sprechen die Kräfte mit dem Einsatzleitwagen. */
  private drawNetwork(z: State, p: Palette, px: number) {
    const alpha = ramp(z.pos, 5.3, 5.6) * (1 - ramp(z.pos, 7.4, 7.8));
    if (alpha <= 0) return;
    const { ctx } = this;
    const down = ramp(z.pos, 5.78, 5.88);
    const local = ramp(z.pos, 5.86, 6);
    const [mx, my] = CELL_TOWER;
    ctx.save();
    ctx.globalAlpha = alpha;
    if (down < 1) {
      for (let i = 0; i < 4; i++) {
        const t = (i / 4 + z.time * 0.09) % 1;
        ctx.strokeStyle = css(p.track, (1 - t) * 0.65 * (1 - down));
        ctx.lineWidth = 1.6 * px;
        ctx.beginPath();
        ctx.arc(mx, my, 40 + t * 380, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.strokeStyle = css(p.text, 0.5 * (1 - down));
      ctx.setLineDash([2 * px, 6 * px]);
      for (const [x, y] of [...UNITS, COMMAND_VEHICLE_OFFLINE]) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(mx, my);
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }
    ctx.strokeStyle = css(lerpColor(p.text, p.signal, down));
    ctx.lineWidth = 2.5 * px;
    const m = 15 * px;
    ctx.beginPath();
    ctx.moveTo(mx, my - m * 1.5);
    ctx.lineTo(mx - m * 0.7, my + m);
    ctx.moveTo(mx, my - m * 1.5);
    ctx.lineTo(mx + m * 0.7, my + m);
    ctx.moveTo(mx - m * 0.4, my + m * 0.2);
    ctx.lineTo(mx + m * 0.4, my + m * 0.2);
    if (down > 0.5) {
      ctx.moveTo(mx - m * 1.5, my - m * 1.5);
      ctx.lineTo(mx + m * 1.5, my + m * 1.2);
    }
    ctx.stroke();
    if (local > 0) {
      const [lx, ly] = COMMAND_VEHICLE_OFFLINE;
      ctx.strokeStyle = css(p.track, local);
      ctx.lineWidth = 2.4 * px;
      for (const [x, y] of UNITS) {
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lerp(lx, x, local), lerp(ly, y, local));
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  private drawRun(p: Palette, px: number, progress: number) {
    if (progress <= 0) return;
    const { ctx } = this;
    const { point, to } = pointOnPath(RUN, progress);
    ctx.save();
    ctx.strokeStyle = css(p.track);
    ctx.lineWidth = 5 * px;
    ctx.beginPath();
    ctx.moveTo(RUN[0][0], RUN[0][1]);
    for (let i = 1; i <= to; i++) ctx.lineTo(RUN[i][0], RUN[i][1]);
    ctx.lineTo(point[0], point[1]);
    ctx.stroke();
    CHECKPOINTS.forEach(([x, y], i) => {
      const shown = checkpointReached(progress, i);
      ctx.fillStyle = css(shown ? p.signal : p.ground);
      ctx.strokeStyle = css(shown ? p.signal : p.track);
      ctx.lineWidth = 2.5 * px;
      ctx.beginPath();
      ctx.arc(x, y, (shown ? 10 : 7) * px, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    ctx.restore();
  }
}

/** Der Lauf beginnt mit der Ankunft in der Stadt und endet mit dem letzten Kapitel. */
const runProgress = (pos: number) => clamp((pos - 7.75) / 1.05);

/** Anteil des Laufs, ab dem Station i erreicht ist. */
const CHECKPOINT_PROGRESS = (() => {
  const lengths = RUN.slice(1).map((q, i) => Math.hypot(q[0] - RUN[i][0], q[1] - RUN[i][1]));
  const total = lengths.reduce((a, b) => a + b, 0);
  return [0, 2, 4, 6, 7].map((n) => lengths.slice(0, n).reduce((a, b) => a + b, 0) / total);
})();
const checkpointReached = (progress: number, i: number) =>
  progress > 0 && progress >= CHECKPOINT_PROGRESS[i] - 0.001;
