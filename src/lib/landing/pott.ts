import type { LandingCopy } from './de';

export const pott: LandingCopy = {
  title: 'Ruben Vitt: KI im Produkt und Software fürs Ehrenamt',
  description:
    'Tach, ich bin Ruben, Consultant bei INNOQ und ehrenamtlich im Katastrophenschutz. Hier findse meine Arbeit mit KI in Produkten, meine Baustellen und mein Blog.',
  aiNote:
    'Den Text auf der Startseite hat ’ne generative KI gemacht und ausm Hochdeutschen übersetzt.',
  me: {
    title: 'Tach, ich bin der Ruben.',
    lead: 'Ich bin Consultant bei INNOQ und berat Teams, wie se KI so in ihre Software reinbauen, dat man sich drauf verlassen kann. Nach Feierabend bin ich im Katastrophenschutz und bau die Software, die uns da gefehlt hat.',
    jump: 'Direkt nach',
    work: ['Maloche', 'Beratung zu KI, Workshops, Vorträge'],
    projects: ['Baustellen', 'Lifeline Hub, Bereitstand, einsatzzeichen und noch wat'],
    blog: ['Blog', 'Wat ich bei beidem lern'],
  },
  work: {
    title: 'Auf Maloche berat ich Kunden zu KI und Software.',
    text: [
      'Bevor ich wat empfehl, guck ich mir an, wat schon da is und wo et hakt. Dann klären wir zusammen, wo KI echt hilft und wat dat für die Architektur heißt. Wenn normale Software reicht, sach ich dat auch.',
      'Beim Bauen helf ich, aus der Demo wat zu machen, dat im Alltach läuft. Mit Michael Seel hab ich dafür bei INNOQ dat Thema AI Product Engineering aufgebaut. Wir geben da auch Workshops zu.',
      'Intern kümmer ich mich auch noch drum, wie wir unser Wissen besser aufbereiten können.',
    ],
    link: 'AI Product Engineering',
    profile: 'Mein Profil bei INNOQ',
  },
  talks: {
    title: 'Hier kannze mich treffen',
    all: 'Alle Talks',
    with: 'mit',
  },
  run: {
    title: 'So bau ich dat.',
    text: [
      'Dat Modell darf vorschlagen, wat als Nächstes passiert. Ob et echt passiert, entscheidet der Code drumrum, und wenn et heikel wird, ’n Mensch. Die fünf Sachen gehören für mich dazu:',
    ],
    steps: [
      ['Vertrach', 'Prompt, Schema, Modell, Tools und Evals kriegen zusammen eine Version.'],
      ['Modell', 'Dat macht Vorschläge. Den Ablauf steuert der Code.'],
      ['Tools', 'Wat ’n Tool darf, steht im Code und nich im Prompt.'],
      ['Evals', 'Die laufen bei jeder Änderung inne CI mit.'],
      ['Freigabe', 'Wenn et heikel is, wartet dat System auf ’n Mensch.'],
    ],
    read: 'Wat in so ’nem Vertrach drinsteht',
  },
  volunteer: {
    title: 'Nach Feierabend bin ich im Katastrophenschutz.',
    text: [
      'Da bin ich ehrenamtlich inne Fachgruppe Information und Kommunikation. Für vieles, wat wir gebraucht hätten, gab et nix Passendes oder et war zu teuer. Also hab ich abends angefangen, dat mit KI selber zu bauen.',
      'Irgendwann liefen neun kleine Apps, und ich durfte mich um alle neune kümmern. Bei einer sind die Downloads abgebrochen, und die Überwachung hat brav weiter Grün gezeigt. Da war klar, dat ich dat anders machen muss.',
    ],
    first: 'Drei Abende, drei Tools',
    later: 'Wat ich im Betrieb gelernt hab',
  },
  bereitstand: {
    title: 'Aus die neun Apps is Bereitstand geworden.',
    text: [
      'Material, Fahrzeuge, Geräte und Dienstabende liegen jetz in einer Anwendung, und anmelden musse dich nur noch einma. Bereitstand is für alles, wat ’ne Bereitschaft vorm und nachm Einsatz zu tun hat.',
    ],
    link: 'Ab nach Bereitstand',
    shot: 'Oberfläche von Bereitstand',
  },
  offline: {
    title: 'Im Einsatz hilft Lifeline Hub.',
    text: [
      'Im Einsatzleitwagen kann ich nich mit Internet rechnen. Deswegen is Lifeline Hub eine einzige Datei, die kopierse aufn Rechner und startest se. Lagekarte, Kräfteübersicht und Einsatztagebuch laufen dann auch ohne Netz.',
      'Seit Dezember 2026 gibbet ’ne Beta für eingewiesene Testerinnen und Tester.',
    ],
    link: 'Ab nach Lifeline Hub',
    shot: 'Oberfläche von Lifeline Hub',
  },
  signs: {
    title: 'Taktische Zeichen kannze dir hier selber bauen.',
    text: [
      'Meistens gibbet die als Sammlung fertiger Bilder, und dann fehlt genau die Kombination, die de grad brauchst. einsatzzeichen baut se aus ’ner Beschreibung zusammen. Probier ma, dein Zeichen landet auffe Karte.',
    ],
    link: 'Ab nach einsatzzeichen',
    who: 'Wer',
    what: 'Wat',
    task: 'Aufgabe',
    organizations: {
      hilfsorganisation: 'Hilfsorganisation',
      feuerwehr: 'Feuerwehr',
      thw: 'THW',
      polizei: 'Polizei',
      'fuehrung-leitung': 'Führung',
    },
    kinds: { formation: 'Einheit', 'vehicle-land': 'Auto', person: 'Person', post: 'Stelle' },
    tasks: {
      none: 'keine',
      reconnaissance: 'Kucken gehen',
      'biological-location': 'Suchen mit Hund',
      'medical-service': 'Sanitätsdienst',
      care: 'Betreuung',
      'fire-fighting': 'Löschen',
      recovery: 'Bergung',
    },
  },
  drones: {
    title: 'Und dann sind da noch die Drohnen.',
    text: [
      'Vor jedem Drohnenflug is Papierkram fällig: Wetter, Risiko, Checklisten. Die Unterlagen lagen bei uns im Fahrzeug, und der Pilot stand oft ’n ganzes Stück weiter wech. Mit der Flugmappe geht dat am Handy, auch ohne Netz.',
      'Suchlage is auch schon im Einsatz. Damit sieht bei ’ner Personensuche auch der Einsatzleitwagen, wat die Drohne sieht.',
    ],
    link: 'Ab zur Flugmappe',
    read: 'Warum Papier nich fliegt',
    suchlage: 'Suchlage auf GitHub',
  },
  labs: {
    title: 'Zum Ausprobieren',
    text: 'Wenn mich ’ne Frage aus ’nem Projekt nich in Ruhe lässt, bau ich wat Kleines dazu. Den Code kannze dir bei allen angucken.',
    items: {
      'grader-lab': 'Welcher Eval-Grader findet welchen Bock?',
      'refund-agent': 'Hat der Agent echt dat richtige Tool aufgerufen?',
      'memory-lab': 'Wat bleibt übrich, wenn einer den Chat löscht?',
      'multi-turn-lab': 'Kramt ’n Agent alte Wünsche wieder raus?',
      'cefr-loop': 'Wann is ’n Text einfach genuch?',
      'plan-from-issue': 'Wie wird ausm Issue ’n Plan?',
    },
  },
  projects: {
    title: 'Meine Baustellen',
    items: {
      'lifeline-hub': 'Für die Einsatzleitung, solang der Einsatz läuft. Auch ohne Internet.',
      bereitstand: 'Für alles, wat ’ne Bereitschaft vorm und nachm Einsatz zu tun hat.',
      einsatzzeichen: 'Taktische Zeichen zum Zusammenbauen, auch als Bibliothek.',
      flugmappe: 'Checklisten, Wetter und Risikobewertung für Drohnenflüge.',
      suchlage: 'Dat Drohnenbild im Einsatzleitwagen.',
    },
    beta: 'Beta',
    all: 'Alle Baustellen',
  },
  blog: {
    title: 'Frisch geschrieben',
    all: 'Ab zum Blog',
  },
  contact: {
    title: 'Schreib mir ruhich.',
    text: 'Ob de KI in dein Produkt bauen willst, Software fürs Ehrenamt suchst oder einfach ’ne Frage hast.',
    about: 'Mehr über mich',
  },
};
