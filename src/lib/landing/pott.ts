import type { LandingCopy } from './de';

export const pott: LandingCopy = {
  title: 'Ruben Vitt: KI, die wat taugt, und Software fürs Ehrenamt',
  description:
    'Tach, ich bin Ruben, Consultant bei INNOQ und im Katastrophenschutz unterwegs. Hier geht et um KI in Produkten, um Lifeline Hub, Bereitstand und einsatzzeichen und darum, wann man sich auf Software verlassen kann.',
  aiNote:
    'Den Text auf der Startseite hat ’ne generative KI gemacht und ausm Hochdeutschen übersetzt.',
  search: {
    title: 'Da wird einer vermisst. Und et wird langsam duster.',
    lead: 'Stell dir ma ’ne Personensuche vor. Überm Wald steht ’ne Drohne. Im Einsatzleitwagen will die Einsatzleitung sehen, wat die Drohne sieht.',
    jump: 'Direkt nach',
    work: ['Maloche', 'KI, auf die man sich verlassen kann'],
    projects: ['Baustellen', 'Lifeline Hub, Bereitstand, einsatzzeichen'],
    blog: ['Blog', 'Wat gut lief und wat nich'],
  },
  intro: {
    title: 'Ich bin dat Ruben.',
    text: [
      'Ich mach Software und bin im Katastrophenschutz. Damit dat Bild vonne Drohne auch im Einsatzleitwagen ankommt, bau ich nach Feierabend an Suchlage. Dat is noch am Ausprobieren.',
      'Auf Maloche berat ich bei INNOQ Teams, die KI in ihre Produkte packen. Klingt weit wech vom Wald, is aber dieselbe Frage: Kann man sich da drauf verlassen?',
    ],
    link: 'Suchlage ankucken',
  },
  paper: {
    title: 'Papier fliecht nich.',
    text: [
      'Vor jedem Drohnenflug musse aufschreiben: Wetter, Risiko, Checklisten. Der Papierkram lach im Auto, geflogen wurd oft zich Meter weiter. Und Papier rechnet dir nich aus, wie dat auf 120 Meter Höhe bläst.',
      'Da is die Flugmappe draus geworden. Die steckt im Handy, rechnet mit und läuft auch ohne Netz.',
    ],
    link: 'Flugmappe aufmachen',
    read: 'Die Geschichte dazu',
  },
  evenings: {
    title: 'Drei Abende, drei Tools.',
    text: [
      'Flugmappe, anonymet Feedback nachm Dienstabend, Dateien rüberschieben. Den Code hat die KI geschrieben, ich hab gesacht, wat am Ende rauskommen soll. Alle drei sind in Betrieb gegangen.',
    ],
    read: 'Drei Abende, drei Tools lesen',
  },
  building: {
    title: 'Bauen war dat Leichte.',
    text: [
      '’n halbet Jahr später liefen neun kleine Apps. Jede mit eigener Datenbank, eigener Pipeline und eigenem Backup. Oder eben keinem.',
      'Dann hingen die Downloads, und der Health-Check stand die ganze Zeit auf Grün. Der hat gekuckt, ob die App antwortet. Ob se dat kann, wofür man se aufmacht, hat den keiner gefracht.',
    ],
    read: 'Wat der Betrieb mir beigebracht hat',
  },
  bereitstand: {
    title: 'Aus neun mach eine.',
    text: [
      'Bereitstand is ’ne Web-Suite für den Alltach vonne Bereitschaft: Material, Fahrzeuge, Geräte, Dienstabende. Einmal anmelden, eine Oberfläche, für die Zeit vorm und nachm Einsatz.',
    ],
    link: 'Ab nach Bereitstand',
    shot: 'So sieht Bereitstand aus',
  },
  offline: {
    title: 'Und wenn dat Netz wech is?',
    text: [
      'Im Einsatz darf nix da dran hängen, ob grad Empfang is. Lifeline Hub is Führungsunterstützung in einer einzigen Datei. Lage, Kräfte und Einsatztagebuch laufen im Einsatzleitwagen, ganz ohne Internet.',
      'Seit Dezember 2026 gibbet ’ne erste Beta für eingewiesene Tester.',
    ],
    link: 'Ab nach Lifeline Hub',
    shot: 'So sieht Lifeline Hub aus',
  },
  signs: {
    title: 'Zeichen, die jeder gleich liest.',
    text: [
      'Auf soner Lagekarte heißt jedet Zeichen wat: wer da is, womit und wofür. einsatzzeichen baut die nach Regeln zusammen, statt Bildkes zu sammeln. Mach dir eins, dat landet auf der Karte.',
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
  work: {
    title: 'Auf Maloche dieselbe Frage.',
    text: [
      'Auch ’n KI-Feature kann überall Grün melden und trotzdem Mist bauen. Bei INNOQ hab ich mit Michael Seel dat Thema AI Product Engineering aufgebaut: KI kommt raus ausm Chatfenster und rein inne Produktlogik.',
    ],
    steps: [
      [
        'Vertrach',
        'Prompt, Schema, Modell, Tools und Eval-Set gehören zusammen und kriegen eine Version.',
      ],
      ['Modell', 'Dat schlächt vor. Den Ablauf behält der Code.'],
      ['Tools', 'Die dürfen nur, wat der Code erlaubt.'],
      ['Evals', 'Die laufen inne CI, bei jeder Änderung.'],
      ['Freigabe', 'Wo et heikel wird, sacht ’n Mensch wat Sache is.'],
    ],
    link: 'AI Product Engineering',
    profile: 'Mein Profil bei INNOQ',
  },
  labs: {
    title: 'Nachmessen statt glauben.',
    text: 'Kleine Experimente und Demos zu Fragen, die mir auf Maloche übern Weg laufen. Der Quellcode is immer offen.',
    items: {
      'grader-lab': 'Welcher Eval-Grader findet welchen Bock?',
      'refund-agent': 'Is der richtige Tool-Call echt passiert?',
      'memory-lab': 'Wat bleibt übrich, wenn einer den Chat löscht?',
      'multi-turn-lab': 'Kramt ’n Agent alte Wünsche wieder raus?',
      'cefr-loop': 'Wann is ’n Text einfach genuch?',
      'plan-from-issue': 'Wie wird ausm Issue ’n Plan?',
    },
  },
  stage: { title: 'Auffe Bühne', all: 'Alle Talks', with: 'mit' },
  written: 'Bei INNOQ geschrieben',
  projects: {
    title: 'Eine Karte, fünf Baustellen.',
    items: {
      'lifeline-hub': 'Führt den laufenden Einsatz, auch ohne Internet.',
      bereitstand: 'Hält den Alltach vonne Bereitschaft am Laufen, vorm und nachm Einsatz.',
      einsatzzeichen: 'Taktische Zeichen nach Regeln, als Bibliothek und Baukasten.',
      flugmappe: 'Checklisten, Wetter und Risiko für Drohnenflüge.',
      suchlage: 'Bringt dat Bild vonne Drohne in den Einsatzleitwagen.',
    },
    beta: 'Beta',
    trial: 'am Ausprobieren',
    all: 'Alle Baustellen',
  },
  blog: { title: 'Frisch geschrieben', all: 'Ab zum Blog' },
  contact: {
    title: 'Schreib ma.',
    text: 'Zu KI im Produkt, zu Software im Ehrenamt oder wenne wat davon ausprobieren willst.',
    about: 'Mehr über mich',
  },
};
