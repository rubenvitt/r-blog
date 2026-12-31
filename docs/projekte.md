# Projekte auf rubeen.dev

Der Bereich `/projekte` zeigt eine kuratierte Auswahl meiner GitHub-Repos. Jedes Projekt ist eine
Markdown-Datei in `src/content/projects/`, das Schema steht in `src/content.config.ts`.

## Eine Projektdatei

```md
---
title: Flugmappe
tagline: Ein Satz, was es ist und für wen. Erscheint in der Liste und als Meta-Description.
area: bevoelkerungsschutz   # bevoelkerungsschutz | ai-engineering | werkzeuge | alltag
kind: web                   # web | desktop | ios | bibliothek | server | demo | cli
status: aktiv               # aktiv | alpha | beta | stabil | pausiert | archiviert
repo: rubenvitt/uav-checklists
website: https://flugmappe.de       # optional, Marketing- oder Projektseite
app: https://app.flugmappe.de       # optional, die laufende Anwendung
stack: [React, Vite, PWA]
screenshot: ./_images/flugmappe/screenshot.webp   # optional, echter Screenshot
screenshotAlt: "Was auf dem Bild zu sehen ist"
screenshotIllustration: false   # true, wenn das Bild kein echter Screenshot ist
license: MIT                # optional, so wie im Repo
posts: [papier-fliegt-nicht]        # optional, Slugs von Blogposts zum Projekt
featured: true              # optional, Karte oben auf /projekte (höchstens vier)
order: 1                    # optional, Default 0; höhere Werte stehen im Bereich weiter unten
lastActivity: 2026-10-03    # letzter Push laut GitHub
---

Zwei bis vier kurze Absätze: welches Problem, was es kann, was daran besonders ist.
Nur Fakten aus Repo, README und Blogposts, nichts erfinden.
```

Eigene Artikel, die woanders erschienen sind (z. B. bei INNOQ), stehen nicht im Projekt, sondern
als eigene Datei in `src/content/extern/<slug>.md` (nur Frontmatter: `title`, `description`, `url`,
`publisher`, `coAuthors`, `date`, `projects`). Sie erscheinen in der Post-Liste der Startseite und
unter „Darüber geschrieben“ bei jedem Projekt, das in `projects` steht.

Der Dateiname ist der Slug unter `/projekte/<slug>`. Nimm den Produktnamen, nicht zwingend den
Repo-Namen. `ai` steht standardmäßig auf `generated`, die Seite zeigt dann den KI-Hinweis.

## Screenshots

Jedes Projekt mit Oberfläche bekommt einen echten Screenshot unter
`src/content/projects/_images/<slug>/screenshot.webp`, als WebP, höchstens 1600 px breit. Diese
Bilder liegen bewusst direkt im Git und nicht in LFS (siehe `.gitattributes`). Quellen in dieser
Reihenfolge: Bilder aus dem Repo oder aus Blogposts, sonst die App lokal starten und mit Playwright
abfotografieren. Keine erfundenen Oberflächen, keine echten Personendaten, und „DRK“ darf auf
keinem Bild und in keinem Text vorkommen. Beispieldaten in einer echten Oberfläche
sind in Ordnung (cefr-loop). Native Apps (macOS, iOS) lassen sich hier nicht starten: dafür liefert
Ruben die Bilder, bei Bedarf auch als KI-Illustration. Dann `screenshotIllustration: true` setzen, damit die
Kopfzeile „Illustration“ zeigt, und den Alt-Text mit „Illustration:“ beginnen.

## Was gezeigt wird

Aufnehmen:

- öffentliches Repo, nicht archiviert, kein Fork
- in den letzten zwölf Monaten bewegt
- ein README, aus dem hervorgeht, was das Projekt tut
- etwas, das andere benutzen, wiederverwenden oder daraus lernen können

Nicht aufnehmen:

- private Repos (auch nicht, wenn sie spannend sind: das entscheide ich selbst)
- Kurs-, Tutorial- und Übungsrepos, Konfigurationen, Deploy-Stacks
- Projekte, die in einem anderen aufgegangen sind (dann im Nachfolger erwähnen)

Status: `aktiv` heißt regelmäßige Commits, `alpha`/`beta` sagt das Projekt selbst über sich,
`stabil` ist fertig und wird gepflegt, `pausiert` ruht seit mehr als sechs Monaten. `archiviert` nur für abgeschlossene Projekte, die als Referenz stehen bleiben sollen. Ein eigenes Archiv gibt es nicht: abgelöste oder eingestellte Projekte kommen ganz raus, stehen unten unter „Bewusst nicht gezeigt“ und werden beim Nachfolger erwähnt.

## Regelmäßiger Abgleich

Eine Claude-Routine prüft wöchentlich die Repos von `rubenvitt` und öffnet bei Bedarf **einen**
PR gegen `main` mit:

1. neuen Projekten, die die Kriterien erfüllen
2. aktualisierten Einträgen, wenn sich README, Website oder Status deutlich geändert haben
3. nachgezogenem `lastActivity` bei allen gezeigten Projekten

Gibt es nichts zu tun, kommt kein PR. Was ich in einem PR ablehne, trage ich unten ein, damit es
nicht wieder vorgeschlagen wird.

## Bewusst nicht gezeigt

Repos, die die Routine nicht vorschlagen soll, mit kurzem Grund.

| Repo | Grund |
|---|---|
| rubenvitt/dotfiles | Konfiguration |
| rubenvitt/r-blog | diese Website |
| rubenvitt/bluelight-hub | Vorgänger von Lifeline Hub |
| rubenvitt/ember-rescue | Vorgänger von Lifeline Hub |
| rubenvitt/uav-lagebild | Vorgänger von Suchlage, archiviert |
| rubenvitt/uav-praxis | in Bereitstand (ehemals IuK-Suite) aufgegangen (Modul `uav`) |
| rubenvitt/da-feedback | in Bereitstand (ehemals IuK-Suite) aufgegangen (Modul `feedback`) |
| rubenvitt/vault-mcp | in Vault Cockpit aufgegangen, archiviert |
| rubenvitt/vault-cockpit | privat |
| rubenvitt/material-dienstabende | Sammlung für die eigene Bereitschaft |
| rubenvitt/life-automations | ohne README |
| rubenvitt/rubenvitt | GitHub-Profil |
| rubenvitt/test | Testrepo |
| rubenvitt/piano | auf Rubens Wunsch entfernt (2026-12-26) |
| rubenvitt/funke | von Zunder abgelöst, entfernt (2026-12-26) |
| rubenvitt/pocketid-webfinger | kleiner Dienst ohne Oberfläche, seit 2026-02 unverändert, entfernt (2026-12-26) |
| rubenvitt/teilnehmerliste | eingestellt, Deployment abgeschaltet, entfernt (2026-12-31) |

## Offen

Noch nicht entschieden, ob und wie sie rein sollen: `lichtung` (laut README im Aufbau, Repo seit 2026-10-23),
`lagemonitor` (v1 läuft, aber für einen Screenshot braucht es den Rust-Server mit Kartendaten; ohne Lizenzdatei),
`iuk-monitoring` (überwiegend Compose-Stack und Konfiguration für Beszel),
`simple-todo-app` (letzter Commit 2025-06, README größtenteils NestJS-Vorlage),
`rubeen-email` (nur die Standard-README von create-next-app),
`r-worktime` (eigene Zeiterfassung mit Anmeldung, an Timing und einen Arbeitgeber-Kalender gebunden), `r-times`, `docker-update-dashboard`, `cv-hub`, `momentchen-app`, `airport-db`,
`bookmark-manager`, `reiseplaner`, `naehrwert-tracker`, `r-rezepte`,
`witterung` (persönliche Wetter-App für genau eine angemeldete Person, läuft nur auf dem Homelab, Image privat, ohne Lizenzdatei),
`typo3-drk-dienstabende` (TYPO3-Extension, Name, Paket und Screenshots tragen „DRK“, das auf der Website nicht vorkommen darf),
`drk-kalender` (Terminkalender für die Vereinsseite, Name und Inhalt tragen „DRK“, teils noch Beispieldaten),
`freiraum` (Finanz-Cockpit für Paare, Repo seit 2026-11-17, noch im Aufbau),
`session-journal` (Claude-Code-Mod fürs Tagesjournal; README nennt das Repo privat und hängt in Cloud-Sessions am Vault Cockpit, das selbst noch als privat geführt ist),
`phoenix-progression-site` (statische Seite, die Rubens eigenes Arbeitssystem „Phönix-Progression“ mit erfundenen Beispielen erklärt, ohne eigene Adresse; offen, ob das als Projekt gezeigt werden soll),
`iuk-factory` (Agenten-Dienst für Bereitstand (ehemals IuK-Suite), startet Claude Code bei Server-Alarmen und Features, hängt an Rubens eigenem Server und Betrieb).
