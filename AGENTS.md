# AGENTS.md

This file provides guidance to Codex (Codex.ai/code) when working with code in this repository.

## Projekt

Persönlicher deutschsprachiger Tech-Blog von Ruben (rubeen.dev). Themen: AI Systems Engineering, Evals, Observability, Tool-Sicherheit in Agent-Architekturen. Gehostet auf Cloudflare Pages.

## Commands

```bash
pnpm dev          # Dev-Server auf localhost:4321
pnpm build        # Astro build + Pagefind-Index generieren
pnpm preview      # Production-Build lokal testen
pnpm lint         # oxlint
pnpm lint:fix     # oxlint --fix
pnpm format       # oxfmt
pnpm format:check # oxfmt --check
```

## Tech Stack

- **Astro 6** mit MDX und Content Collections (glob loader)
- **Tailwind CSS 4** via Vite-Plugin (kein PostCSS)
- **Pagefind** für Client-seitige Suche (wird im Build generiert)
- **Shiki** Syntax Highlighting mit dual theme (github-light / github-dark)
- **sharp** für Bildoptimierung
- **oxlint / oxfmt** statt ESLint/Prettier

## Architektur

### Content Collection

Collection `blog` in `src/content.config.ts`. Schema-Felder: `title`, `description`, `date`, `updatedDate?`, `tags[]`, `aliases[]`, `image?`, `draft`, `ai`. Posts sind MDX-Dateien in `src/content/blog/`.

`aliases` ermöglicht alte URLs als 301-Redirects (generiert in `[...slug].astro`). Zusätzlich existieren manuelle Redirects in `astro.config.mjs`.

### Projekte

Zweite Collection `projects` in `src/content/projects/`, eine Markdown-Datei pro Projekt. Seiten: `/projekte` (gruppiert nach `area`, `featured` als Karten oben) und `/projekte/[slug]`. Hilfsfunktionen und Labels in `src/lib/projects.ts`. Kriterien, Felder und der regelmäßige Abgleich per Routine stehen in `docs/projekte.md`; dort auch die Liste der bewusst nicht gezeigten Repos.

### Artikel an anderer Stelle

Dritte Collection `extern` in `src/content/extern/` (nur Frontmatter, Link nach außen, z. B. INNOQ-Blog). Die Blog-Seite `/blog` mischt sie unter die Posts (`PostCard` mit `external`), die Startseite zeigt den neuesten von INNOQ, Projektseiten zeigen sie, wenn ihr Slug in `projects` steht. `language: en` markiert englische Originale.

### Talks

Vierte Collection `talks` in `src/content/talks/` (nur Frontmatter, ein Termin pro Datei). Seite `/talks` teilt zur Build-Zeit in „Demnächst“ und „Gehalten“, die Startseite zeigt kommende Termine. Der Titel verlinkt `url` (Detailseite mit Abstract), der Veranstaltungsname `eventUrl`; sobald die Konferenz eine eigene Session-Seite hat, gehört die in `eventUrl`. Beschreibung in eigenen Worten, keinen Abstract kopieren. Hilfsfunktionen in `src/lib/talks.ts`.

### Startseite

Die Startseite stellt Ruben vor und erzählt dann in Kapiteln, was er macht: erst Beruf und KI, nach Feierabend Ehrenamt und Projekte. Dazu läuft eine Lagekarte mit, auf der er als Zeichen „Person“ von Ort zu Ort zieht. Die Reihenfolge ist nach Wichtigkeit gewählt, die Person steht immer zuerst. Der Blog ist ein eigener Teil unter `/blog`.

- Texte: `src/lib/landing/<locale>.ts`, Original ist `de.ts`. Die anderen Sprachen haben denselben Typ, eine Änderung gehört in alle sieben Dateien. Ton: so, wie Ruben es jemandem erzählen würde, in ganzen Sätzen, ohne Slogans, Pointen und Gegensatzpaare („nicht X, sondern Y“). Nur Belegtes schreiben; ändert sich der Reifegrad eines Projekts, auch hier nachziehen.
- Karte: `src/lib/map/`. `places.ts` hält Orte, Kamera je Kapitel und Rubens Weg (`WAY`), `terrain.ts` rechnet das Gelände, `map.ts` zeichnet, `story.ts` verbindet das Scrollen. Die Reihenfolge von `SCENES` und den Abschnitten mit `data-scene` in `Story.astro` muss übereinstimmen; ein Kapitel mit `data-span="2"` belegt zwei Stationen. Die Karte ist Schmuck (`aria-hidden`), jeder Inhalt steht im HTML.
- Taktische Zeichen zeichnet `src/lib/signs.ts` beim Bauen mit `@einsatzzeichen/core`; der Baukasten lädt sie fertig aus `/signs.json`.

### KI-Kennzeichnung

Das Frontmatter-Feld `ai` steuert den Transparenzhinweis nach Art. 50 KI-VO — `generated` (Default), `assisted` oder `none`. `BlogPost.astro` und die Projektseiten rendern daraus zwei Teile: `AiMarker.astro` als kurzes Label in der Metazeile **oben** (Art. 50 Abs. 5: spätestens bei erster Wahrnehmung) und `AiDisclosure.astro` als ausführlichen, zurückhaltenden Hinweis am Ende (`#ki-hinweis`), auf den das Label verlinkt. Das Label oben nie entfernen, nur der ausführliche Text steht unten. Derselbe Hinweis geht in `rss.xml.ts`; der Podcast-Feed und der Player weisen zusätzlich auf die synthetischen Stimmen hin. Details und die benannte redaktionelle Verantwortung stehen auf `/ki-transparenz`.

Keine manuellen Transparenz-Callouts in Posts — das Feld ist die einzige Quelle.

### Sprachen

Deutsch ist das Original (ohne Präfix). Übersetzungen: en, fr, nl, sv, nb unter `/<code>/`, dazu `pott` (Ruhrdeutsch, Spaß-Fassung: noindex, kein hreflang, nicht in Sitemap und Feeds). Übersetzte Posts liegen in `src/content/translations/<code>/<slug>.mdx` (Collection `translations`, gleicher Slug wie das Original, `ai: generated`). Nach dem Anlegen `node scripts/localize-translations.mjs` laufen lassen, das schreibt Importe, Bildpfade und interne `/blog/`-Links um. Ein Post ohne Übersetzung erscheint in der Sprache einfach nicht.

UI-Texte: `src/lib/i18n.ts` (de, en) und `src/lib/i18n-locales.ts` (übrige); Komponenten holen die Sprache über `getLocale(Astro.url)`. Seiten für alle Sprachen kommen aus `src/components/pages/*`, die Routen unter `src/pages/[lang]/` sind dünne Hüllen. Projekte und Talks gibt es nur auf Deutsch.

Sprachwahl: Inline-Skript in `BaseLayout.astro`. Gespeicherte Wahl (`localStorage.locale`, gesetzt im `LanguageSwitcher`) schlägt Browser-Sprache; automatisch nur beim Einstieg von außen und nie für Crawler.

### Layouts

- `BaseLayout.astro` — HTML-Shell mit Dark-Mode (3-State: system/light/dark via `data-theme`), Fonts (Bricolage Grotesque + Atkinson Hyperlegible Next/Mono), Pagefind Search Modal, Image Zoom, externe Links auto `target="_blank"`
- `BlogPost.astro` — Hero-Header (mit/ohne Bild), Lesezeit-Berechnung, Reading Progress Bar

### MDX Widgets

In Posts als Astro-Komponenten importiert und inline genutzt:

- `Callout` — type: info | warning | tip | danger
- `Figure` — Bild mit optionaler Caption, zoombar via `data-zoomable`
- `LinkCard` — automatische Metadaten-Auflösung (intern: aus Collection, extern: gecached via fetch). Interne Cards zeigen Hero-Image.
- `Accordion`, `CodeTabs`, `InfoBox`, `Embed`

### Styling

Kein `@tailwindcss/typography` — eigene Prose-Styles in `global.css`. Dark-Mode via `.dark`-Klasse auf `<html>`. Design-Tokens als CSS Custom Properties in `@theme`.

Content-Width: `--content-width: 760px`, Wide: `--content-width-wide: 1120px`. Designsystem „Lagebild“ (https://claude.ai/artifact/NMvWfeYURG2wz2uy1s5CUV): `--color-accent` ist Petrol (Links, Navigation, Fokus, Primärbutton mit `--color-on-accent`), `--color-signal` ist Signalorange und nur Markierung (h2-Marker, Lesefortschritt, kleine Akzente), nie Button-Fläche und nie Text auf `--color-bg`. Überschriften in `--font-display`, Metadaten und Tags in `--font-mono`, Daten im ISO-Format. Codeblöcke sind in beiden Themes dunkel.

### Bilder

Post-Bilder liegen in `src/content/blog/_images/<post-slug>/`. Hero-Bilder heißen `hero.png`. Im Frontmatter referenziert als `image: ./_images/<post-slug>/hero.png`. Inline-Bilder werden per ESM-Import im MDX referenziert und an die `Figure`-Komponente übergeben.

## Blog-Sprachstil (für neue Posts)

- **Sprache**: Deutsch, aber englische Fachbegriffe bleiben englisch (Contract, Eval, Tool-Call, Observability, Prompt, Agent, Orchestrator)
- **Perspektive**: Ich-Form, bezieht Leser mit "wir" ein
- **Ton**: Fachlich fundiert, aber zugänglich und direkt. Gelegentlich provokant/pointiert
- **Blockquotes** als prägnante Kernthesen/Takeaways, oft am Ende eines Abschnitts
- **Rhetorische Fragen** zum Einbinden des Lesers ("Woher weiß ich, dass das Ergebnis ein gutes Ergebnis ist?")
- **Kurze Sätze neben längeren Erklärungen** für Rhythmus ("40 Zeilen Ergebnis. LGTM. Done. Oder... nicht?")
- **Konkrete Beispiele** mit Links zu echten Repos und Live-Demos
- **Artikel bauen aufeinander auf** — Rückverweise auf vorherige Posts via LinkCard
- Gelegentlicher Humor und Selbstironie ("Meine ehrliche Meinung dazu? Das möchte ich nicht, nein!")