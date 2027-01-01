# Landingpage mit Geschichte und Einordnung der Projekte

Freigegeben am 31.12.2026 im Gespräch. Betrifft drei Seiten: rubeen.dev (dieses Repo), bereitstand.de
(`iuk-suite/website`) und lifeline-hub.de (`lifeline-hub/website`).

## Warum

rubeen.dev begann mit dem Blog. Die Projekte, KI und der Beruf kamen erst danach, der Zusammenhang gar nicht.
Bereitstand und Lifeline Hub nennen beide ein Einsatztagebuch, ohne zu sagen, welches wofür da ist.

Kernaussage: KI im Beruf und Software fürs Ehrenamt sind dasselbe Thema. Systeme, auf die man sich verlassen kann.

## rubeen.dev

Eine Lagekarte begleitet das Scrollen. Es ist eine einzige Karte, die Kamera fliegt von Ort zu Ort.

| Kapitel | Ort auf der Karte | Inhalt |
|---|---|---|
| Die Suche | Waldstück, Drohne mit Lichtkegel | Szene aus „Ehrenamt-Software betreiben“, dann „Ich bin Ruben“ |
| Papier fliegt nicht | Startplatz, Höhenwind | Flugmappe, drei Abende, drei Tools |
| Bauen war der leichte Teil | Unterkunft, neun Punkte werden einer | Bereitstand |
| Wenn das Netz fehlt | Funkmast fällt aus, Fahrzeuge bleiben verbunden | Lifeline Hub, einsatzzeichen zum Selbstbauen |
| Dieselbe Frage im Beruf | Stadt, die Flugspur wird zum Agentenlauf | INNOQ, AI Product Engineering, Labs, Talks |
| Weiter | Überblick | drei Posts, Projekte, Kontakt |

- Beruf, Projekte und Blog sind ganz oben direkt erreichbar.
- Der Blog bekommt `/blog` in allen Sprachen, Artikeladressen bleiben.
- Alle sieben Sprachen. Talks und Projektseiten gibt es weiter nur auf Deutsch.
- Reife steht dabei: Lifeline Hub ist Beta. Suchlage ist im Einsatz und braucht keinen Hinweis.

## bereitstand.de und lifeline-hub.de

„Davor, währenddessen, danach“. Auf bereitstand.de groß und bedienbar direkt nach dem Einstieg, auf
lifeline-hub.de als kompaktes Band. Bereitstand trägt davor und danach, Lifeline Hub den laufenden Einsatz,
Flugmappe, Suchlage und Lagemonitor ergänzen. einsatzzeichen liefert die Zeichen für alle.

## Verworfen

- **Nur ein neuer Hero über dem Blog:** erzählt nichts, der Blog bleibt die Seite.
- **Kachelübersicht der Projekte:** zeigt Dinge, nicht warum es sie gibt.

## Grenzen

- Nur belegte Aussagen aus Repos, Projektseiten und Artikeln.
- Ohne JavaScript und mit reduzierter Bewegung vollständig lesbar.
- Jede Seite behält ihr Designsystem.

## Umsetzungsentscheidungen

- Karte als Canvas, Gelände im Browser gerechnet (fester Startwert). Kein Bild, keine Bibliothek zur Laufzeit.
- Taktische Zeichen entstehen beim Bauen aus `@einsatzzeichen/core` und kommen als JSON, wenn das Kapitel naht.
  Die Bibliothek selbst wöge im Browser rund 235 kB gepackt.
- Text liegt im HTML, die Karte ist Schmuck und für Screenreader ausgeblendet.
