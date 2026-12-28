---
title: Marktstand
tagline: Native Einkaufsliste für iPhone, Apple Watch und Mac, sofort, offline, ohne Werbung und über iCloud geteilt, ohne eigenen Server.
area: alltag
kind: ios
status: aktiv
repo: rubenvitt/marktstand
stack: [Swift, SwiftUI, CloudKit, GRDB, WidgetKit, watchOS]
lastActivity: 2026-12-23
---

Eine Einkaufsliste, die sofort da ist und auch ohne Netz funktioniert. Listen lassen sich über iCloud mit anderen teilen, einen eigenen Server gibt es nicht. Neben der iPhone-App gibt es eine Watch-App mit eigener Datenbank, eine Mac-App und ein Widget.

Für das Teilen schreibt die App ihre Konfliktregeln selbst: `CKSyncEngine` mit einer eigenen SQLite-Datenbank, eine Zone je Liste, Tombstones statt harter Löschungen und ein dreiseitiger Merge je Feld ohne Geräteuhren. Haken zwei Personen gleichzeitig ab oder ändert eine die Menge, während die andere löscht, laufen alle Geräte auf denselben Stand zusammen. Das hat eine Simulation mit 20 000 Zufallsläufen geprüft.

Preise merkt sich die App selbst und nur auf dem Gerät. Automatische Supermarktpreise hat eine Recherche im Repo geprüft und verworfen, weil es dafür keinen erlaubten Weg gibt.
