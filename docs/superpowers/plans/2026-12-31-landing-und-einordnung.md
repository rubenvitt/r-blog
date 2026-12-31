# Landing und Einordnung: Plan

**Spec:** `docs/superpowers/specs/2026-12-31-landing-und-einordnung-design.md`

**Ziel:** Drei Pull Requests, je Repo einer.

## Dateien in diesem Repo

- `src/lib/landing/`: Texte je Sprache, typisiert; fehlt ein Schlüssel, bricht der Typcheck.
- `src/lib/map/`: Gelände (Rauschen, Höhenlinien), Kamera, Zeichnen.
- `src/lib/signs.ts` und `src/pages/signs.json.ts`: Zeichen beim Bauen erzeugen.
- `src/components/landing/`: Karte, Kapitel, Zeichenbaukasten, Beruf, Weiter.
- `src/components/pages/HomePage.astro`: setzt die Kapitel zusammen.
- `src/components/pages/BlogPage.astro`, `src/pages/blog/index.astro`, `src/pages/[lang]/blog/index.astro`.
- `src/components/layout/Header.astro`: Blog zeigt auf `/blog`.

## Schritte

- [x] bereitstand.de: Abschnitt, Bedienung, Bilder prüfen
- [x] lifeline-hub.de: Band, Prettier, Bilder prüfen
- [x] `/blog` in allen Sprachen, Navigation
- [x] Karte und Kapitel auf Deutsch, dann Übersetzungen
- [x] Baukasten, Beruf, Weiter
- [x] Prüfen: Lint, Format, Build, Telefon, hell und dunkel, reduzierte Bewegung, ohne JavaScript, Tastatur
- [x] AGENTS.md und `docs/projekte.md` nachziehen
