// Verbindet das Scrollen durch die Geschichte mit der Lagekarte. Der Text steht vollständig im HTML;
// ohne dieses Skript bleibt die Bühne eine ruhige Fläche.
import { TacticalMap, css, ramp, type State } from './map';
import { CAMERAS, OVERVIEW, SCENES, WAY, type Camera, type Point } from './places';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const isLight = () => !document.documentElement.classList.contains('dark');
/** Breite, ab der Text und Karte nebeneinander stehen. */
const wide = matchMedia('(min-width: 900px)');

interface Marker {
  el: HTMLElement;
  at: Point;
  from: number;
  to: number;
}

const readMarkers = (root: HTMLElement): Marker[] =>
  [...root.querySelectorAll<HTMLElement>('[data-x]')].map((el) => ({
    el,
    at: [Number(el.dataset.x), Number(el.dataset.y)],
    from: Number(el.dataset.from ?? -1),
    to: Number(el.dataset.to ?? 99),
  }));

function placeMarkers(map: TacticalMap, state: State, markers: Marker[]) {
  for (const { el, at, from, to } of markers) {
    const alpha = state.overview
      ? 1
      : ramp(state.pos, from - 0.25, from) * (1 - ramp(state.pos, to, to + 0.25));
    const [x, y] = map.project(state, at);
    el.style.opacity = String(alpha);
    el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
  }
}

/** Kamerafahrt zwischen zwei Kapiteln: kurz halten, fliegen, kurz halten. */
function cameraAt(pos: number): Camera {
  const i = Math.min(SCENES.length - 1, Math.max(0, Math.floor(pos)));
  const a = CAMERAS[SCENES[i]];
  const b = CAMERAS[SCENES[Math.min(SCENES.length - 1, i + 1)]];
  const t = ramp(pos - i, 0.12, 0.88);
  const distance = Math.hypot(b.x - a.x, b.y - a.y);
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
    // Weite Wege zieht die Kamera in der Mitte etwas auf.
    width:
      Math.exp(Math.log(a.width) * (1 - t) + Math.log(b.width) * t) +
      Math.sin(t * Math.PI) * distance * 0.45,
  };
}

/** Wo Ruben gerade auf der Karte steht. */
function wayAt(pos: number): Point {
  const next = WAY.findIndex(([at]) => at > pos);
  if (next === 0) return [WAY[0][1], WAY[0][2]];
  const [p1, x1, y1] = WAY.at(next)!;
  if (next === -1) return [x1, y1];
  const [p0, x0, y0] = WAY[next - 1];
  const t = (pos - p0) / (p1 - p0);
  return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t];
}

/** Kapitel ohne eigene Bewegung: Dort ruht die Zeichenschleife, bis wieder gescrollt wird. */
const isStill = (pos: number) => pos < 5.3 || (pos > 5.88 && pos < 7.3);

export function startStory(root: HTMLElement) {
  const canvas = root.querySelector('canvas');
  const beats = [...root.querySelectorAll<HTMLElement>('[data-scene]')];
  const spans = beats.map((beat) => Number(beat.dataset.span ?? 1));
  if (!canvas || spans.reduce((a, b) => a + b, 0) !== SCENES.length) return;

  const map = new TacticalMap(canvas);
  const header = document.querySelector<HTMLElement>('body > header');
  const markers = readMarkers(root);
  const steps = [...root.querySelectorAll<HTMLElement>('[data-step]')];
  const me = root.querySelector<HTMLElement>('[data-me]');
  const heading = root.querySelector('h1');
  let headingTop = 0;
  let skip = false;
  let knots: [number, number][] = [];
  let shown = -1;
  let visible = true;
  let frame = 0;
  let last = performance.now();
  let time = 0;

  const measure = () => {
    map.resize();
    const vh = innerHeight;
    headingTop = heading ? heading.getBoundingClientRect().top + scrollY : vh / 2;
    let scene = 0;
    knots = beats.flatMap((beat, i): [number, number][] => {
      const top = beat.getBoundingClientRect().top + scrollY;
      const start = i === 0 ? 0 : top;
      const end = Math.max(start, top + beat.offsetHeight - vh);
      const first = scene;
      scene += spans[i];
      return [
        [start, first],
        [end, scene - 1],
      ];
    });
  };

  const target = () => {
    const y = scrollY;
    const k = knots.findIndex(([at]) => at > y);
    if (k === -1) return SCENES.length - 1;
    if (k === 0) return 0;
    const [y0, p0] = knots[k - 1];
    const [y1, p1] = knots[k];
    return p0 + ((p1 - p0) * (y - y0)) / Math.max(1, y1 - y0);
  };

  const render = () => {
    const pos = shown;
    const { width, height } = canvas.getBoundingClientRect();
    const day = isLight() ? 1 - ramp(pos, 3.25, 3.8) + ramp(pos, 8.55, 8.95) : 0;
    // Schmal steht die Überschrift des Einstiegs unter der Karte. Wie viel Platz darüber bleibt,
    // hängt von Sprache und Gerät ab.
    const opening = 1 - ramp(pos, 0, 0.6);
    const narrowY = height * 0.27 + ((headingTop + 58) / 2 - height * 0.27) * opening;
    const fits = Math.min(width * 0.96, Math.max(width * 0.5, (headingTop - 74) / 0.87));
    const state: State = {
      camera: cameraAt(pos),
      pos,
      day,
      time,
      centerX: wide.matches ? width * 0.69 : width / 2,
      centerY: wide.matches ? height * 0.52 : narrowY,
      freeWidth: wide.matches ? width * 0.56 : width * 0.96 + (fits - width * 0.96) * opening,
    };
    map.draw(state);
    placeMarkers(map, state, markers);
    if (me) {
      const [x, y] = map.project(state, wayAt(pos));
      me.style.opacity = '1';
      me.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${wide.matches ? 1 + opening * 0.4 : 1})`;
    }
    root.style.setProperty('--ground', css(map.palette(state).ground));
    const night = day < 0.5;
    root.classList.toggle('dark', night);
    header?.classList.toggle('dark', night && root.getBoundingClientRect().bottom > 40);
    steps.forEach((step, i) => step.toggleAttribute('data-done', map.checkpointDone(pos, i)));
  };

  const tick = (now: number) => {
    frame = 0;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    const goal = target();
    if (reducedMotion.matches) {
      // Ohne Bewegung: keine Kamerafahrt, die Karte wechselt mit dem Kapitel.
      const still = Math.round(goal);
      time = 34;
      if (still !== shown) {
        shown = still;
        render();
      }
      return;
    }
    time += dt;
    // Ein Sprung über mehrere Kapitel (Direktlink) fliegt nicht durch alles dazwischen.
    const jump = shown < 0 || Math.abs(goal - shown) > 2;
    shown = jump ? goal : shown + (goal - shown) * (1 - Math.exp(-dt * 9));
    const settled = Math.abs(goal - shown) < 0.0005;
    if (settled) shown = goal;
    // Bewegt sich nur noch die Szene selbst, reicht jedes zweite Bild.
    skip = settled && !jump && !skip;
    if (!skip || isStill(shown)) render();
    if (visible && !(settled && isStill(shown))) frame = requestAnimationFrame(tick);
  };
  const wake = () => {
    if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };
  const redraw = () => {
    measure();
    if (reducedMotion.matches) shown = -1;
    wake();
  };

  new ResizeObserver(redraw).observe(root);
  addEventListener('resize', redraw);
  addEventListener('scroll', wake, { passive: true });
  reducedMotion.addEventListener('change', redraw);
  new MutationObserver((changes) => {
    if (changes.some((c) => c.target === document.documentElement)) redraw();
  }).observe(document.documentElement, { attributeFilter: ['class'] });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
    else header?.classList.remove('dark');
  }).observe(root);
  measure();
  wake();
}

/** Überblick über alle Orte. Steht still und hebt hervor, was in der Liste gewählt ist. */
export function startOverview(root: HTMLElement) {
  const canvas = root.querySelector('canvas');
  if (!canvas) return;
  const markers = readMarkers(root);
  let map: TacticalMap | undefined;

  const render = () => {
    map ??= new TacticalMap(canvas);
    map.resize();
    const { width, height } = canvas.getBoundingClientRect();
    const state: State = {
      camera: OVERVIEW,
      pos: SCENES.length,
      day: isLight() ? 1 : 0,
      time: 0,
      centerX: wide.matches ? width * 0.74 : width / 2,
      centerY: height / 2,
      freeWidth: wide.matches ? width * 0.52 : width,
      overview: true,
    };
    map.draw(state);
    placeMarkers(map, state, markers);
  };

  // Erst rechnen, wenn der Abschnitt naht.
  new IntersectionObserver(
    ([entry], observer) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      new ResizeObserver(render).observe(canvas);
      new MutationObserver(render).observe(document.documentElement, {
        attributeFilter: ['class'],
      });
    },
    { rootMargin: '600px' },
  ).observe(root);

  const highlight = (id?: string) => {
    for (const { el } of markers) el.toggleAttribute('data-active', el.dataset.place === id);
  };
  for (const link of root.querySelectorAll<HTMLElement>('[data-project]')) {
    link.addEventListener('pointerenter', () => highlight(link.dataset.project));
    link.addEventListener('pointerleave', () => highlight());
    link.addEventListener('focusin', () => highlight(link.dataset.project));
    link.addEventListener('focusout', () => highlight());
  }
}

/** Zeichenbaukasten: lädt die fertigen Zeichen, sobald das Kapitel naht, und tauscht die Bilder. */
export function startSignBuilder(form: HTMLFormElement) {
  let signs: Promise<Record<string, string>> | undefined;
  const load = () => (signs ??= fetch('/signs.json').then((r) => r.json()));
  const images = document.querySelectorAll<HTMLImageElement>('[data-own-sign]');
  const name = form.querySelector<HTMLElement>('[data-sign-name]');

  new IntersectionObserver(
    ([entry], observer) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      load().catch(() => (signs = undefined));
    },
    { rootMargin: '800px' },
  ).observe(form);

  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('change', async () => {
    const data = new FormData(form);
    const fields = ['organization', 'kind', 'task'].map((k) => String(data.get(k)));
    const labels = [...form.querySelectorAll<HTMLInputElement>('input:checked')]
      .filter((input) => input.value !== 'none')
      .map((input) => input.labels?.[0]?.textContent?.trim());
    try {
      const svg = (await load())[fields.join('.')];
      if (!svg) return;
      for (const image of images) {
        image.src = `data:image/svg+xml,${encodeURIComponent(svg)}`;
        if (!reducedMotion.matches)
          image.animate([{ transform: 'scale(0.86)' }, { transform: 'none' }], {
            duration: 260,
            easing: 'cubic-bezier(0.2, 1.4, 0.4, 1)',
          });
      }
      if (name) name.textContent = labels.join(', ');
    } catch {
      // Ohne Netz bleibt das zuletzt gezeigte Zeichen stehen.
      signs = undefined;
    }
  });
}
