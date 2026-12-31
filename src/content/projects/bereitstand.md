---
title: Bereitstand
tagline: Web-Suite für die Informations- und Kommunikationsarbeit einer ehrenamtlichen Einheit im Bevölkerungsschutz, mit einem Login für alle Module.
area: bevoelkerungsschutz
kind: web
status: aktiv
repo: rubenvitt/iuk-suite
website: https://bereitstand.de
screenshot: ./_images/bereitstand/screenshot.webp
screenshotAlt: "Bereitstand: Portal mit „Was steht an“ und den Kacheln aller Module, gruppiert nach Einsatz und Lage, Material und Technik, Menschen und Planung sowie Austausch"
stack: [Next.js, React, Ant Design, Drizzle, SQLite, Auth.js, Tauri, Rust, Playwright]
posts: [drei-abende-drei-tools, ehrenamt-software-betreiben]
lastActivity: 2026-12-27
---

Über die Zeit sind für unsere Bereitschaft viele kleine Anwendungen entstanden: QR-Codes, Feedback zu Dienstabenden, Dateifreigaben, Materialverwaltung, Funkgeräte-Ausleihe, Drohnentraining. Bereitstand holt sie unter ein Dach. Bis Ende 2026 hieß das Projekt IuK-Suite, das Repo trägt noch diesen Namen.

Technisch heißt das ein Container, mehrere Domains und ein Login. Jedes Modul läuft unter einem eigenen Host. Alle teilen sich aber denselben Next.js-Prozess, dasselbe Single Sign-on über Pocket ID und dieselbe Oberfläche. Die Daten liegen pro Modul in einer eigenen SQLite-Datei. Wer welches Modul sehen darf, entscheidet allein eine zentrale Registry.

Die alten Anwendungen habe ich per Import übernommen und ihre Domains auf die Suite umgestellt. Für Helferinnen und Helfer ändert sich dadurch nichts, außer dass jetzt alles gleich aussieht.

Ein Modul fällt aus dem Rahmen: das Einsatzbuch. Damit dokumentieren wir Einsätze nach ihrem Ende, und die Daten bleiben auf dem einen Rechner, auf dem sie erfasst werden. Dort läuft eine Desktop-App mit Tauri für Windows und macOS. Nach dem Absenden bleibt eine kurze Frist für Korrekturen, danach wird der Einsatz versiegelt. Jeder Einsatz wird einzeln verschlüsselt und als Block an eine Hash-Kette gehängt. Verschlüsseln geht ohne Anmeldung, lesen kann nur die Verwaltung. Den Schlüssel dafür hält die Suite, und ihr Reader öffnet einen Export komplett im Browser, prüft die Kette und druckt den Einsatzbericht. Formate, Kette und Ansichten sind ein gemeinsamer TypeScript-Kern, den App und Suite gleichermaßen nutzen.
