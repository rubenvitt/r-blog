---
title: Multi-Turn Lab
tagline: Experiment zur Frage, ob ein Agent mit vollem Chatverlauf überholte Wünsche zurückholt und ob ein selbst geführter Entwurf daran etwas ändert.
area: ai-engineering
kind: demo
status: stabil
repo: rubenvitt/multi-turn-lab
app: https://rubenvitt.github.io/multi-turn-lab/
stack: [Node.js, JavaScript]
screenshot: ./_images/multi-turn-lab/screenshot.webp
screenshotAlt: "Multi-Turn Lab: die Seite „Springt die Karte zurück auf Donnerstag?“ mit den Nachrichten eines Termin-Wunsches Schritt für Schritt und der Kalenderkarte, die das Modell daraus baut"
license: Apache-2.0
posts: [multi-turn-agenten]
lastActivity: 2026-12-18
---

Ein Kalender-Assistent bekommt einen Terminwunsch, der sich über mehrere Nachrichten ändert. Gemessen wird, ob das Modell am Ende den aktuellen Stand trifft oder einen schon überholten Wunsch wieder hervorholt, etwa den Donnerstag, der längst verschoben war.

Verglichen werden drei Varianten: der volle Verlauf, ein Entwurf, den das Modell selbst führt, plus nur die letzte Nachricht, und beides zusammen. Dazu kommt eine Gegenprobe mit allem in einer einzigen Nachricht. Vier Szenarien, meist 20 Läufe je Zelle, bewertet wird per Code. Die Ergebnisse, die Rohantworten und eine Demo-Seite liegen im Repo, der Begleitartikel ordnet sie ein.
