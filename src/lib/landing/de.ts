// Texte der Startseite auf Deutsch, dem Original. Die übrigen Sprachen müssen dieselbe Form haben.
// Nur belegte Aussagen: aus den Repos, den Projektseiten und den Artikeln.

export const de = {
  title: 'Ruben Vitt: verlässliche KI-Systeme und Software fürs Ehrenamt',
  description:
    'Ich bin Ruben, Consultant bei INNOQ und im Katastrophenschutz aktiv. Hier geht es um KI in Produkten, um Lifeline Hub, Bereitstand und einsatzzeichen und um die Frage, wann man sich auf Software verlassen kann.',
  aiNote: 'Der Text dieser Startseite wurde mit generativer KI erzeugt.',
  search: {
    title: 'Ein Mensch wird vermisst. Es wird langsam dunkel.',
    lead: 'Stell dir eine Personensuche vor. Über dem Waldstück steht eine Drohne. Im Einsatzleitwagen will die Einsatzleitung sehen, was die Drohne sieht.',
    jump: 'Direkt zu',
    work: ['Beruf', 'KI, auf die man sich verlassen kann'],
    projects: ['Projekte', 'Lifeline Hub, Bereitstand, einsatzzeichen'],
    blog: ['Blog', 'Was dabei gut ging und was nicht'],
  },
  intro: {
    title: 'Ich bin Ruben.',
    text: [
      'Ich bin Softwareentwickler und im Katastrophenschutz aktiv. Damit das Bild der Drohne auch im Einsatzleitwagen ankommt, baue ich in meiner Freizeit Suchlage. Das ist noch in Erprobung.',
      'Im Beruf berate ich bei INNOQ Teams, die KI in ihre Produkte bringen. Das klingt weit weg vom Wald. Die Frage dahinter ist dieselbe: Kann man sich darauf verlassen?',
    ],
    link: 'Suchlage ansehen',
  },
  paper: {
    title: 'Papier fliegt nicht.',
    text: [
      'Vor jedem Drohnenflug wird dokumentiert: Wetter, Risiko, Checklisten. Die Unterlagen lagen im Fahrzeug, geflogen wurde oft dutzende Meter weiter. Und Papier rechnet nicht aus, wie stark der Wind auf 120 Metern Höhe ist.',
      'Daraus wurde die Flugmappe. Sie steckt im Handy, rechnet mit und läuft auch ohne Netz.',
    ],
    link: 'Flugmappe öffnen',
    read: 'Die Geschichte dazu',
  },
  evenings: {
    title: 'Drei Abende, drei Tools.',
    text: [
      'Flugmappe, anonymes Feedback nach dem Dienstabend, Dateien teilen. Den Code hat die KI geschrieben, ich habe beschrieben, was am Ende herauskommen soll. Alle drei gingen in Betrieb.',
    ],
    read: 'Drei Abende, drei Tools lesen',
  },
  building: {
    title: 'Bauen war der leichte Teil.',
    text: [
      'Ein halbes Jahr später liefen neun kleine Apps. Jede mit eigener Datenbank, eigener Pipeline und eigenem Backup. Oder eben keinem.',
      'Dann hingen die Downloads, und der Health-Check stand die ganze Zeit auf Grün. Er prüfte, ob die App antwortet. Ob sie das kann, wofür man sie öffnet, hatte ihn niemand gefragt.',
    ],
    read: 'Was der Betrieb gelehrt hat',
  },
  bereitstand: {
    title: 'Aus neun wurde eine.',
    text: [
      'Bereitstand ist eine Web-Suite für den Alltag einer Bereitschaft: Material, Fahrzeuge, Geräte, Dienstabende. Ein Login und eine Oberfläche für die Zeit vor und nach dem Einsatz.',
    ],
    link: 'Zu Bereitstand',
    shot: 'Oberfläche von Bereitstand',
  },
  offline: {
    title: 'Und wenn das Netz fehlt?',
    text: [
      'Während des Einsatzes darf nichts daran hängen, ob gerade Empfang ist. Lifeline Hub ist Führungsunterstützung in einer einzigen Datei. Lage, Kräfte und Einsatztagebuch laufen im Einsatzleitwagen, ohne Internet.',
      'Seit Dezember 2026 gibt es eine erste Beta für eingewiesene Tester.',
    ],
    link: 'Zu Lifeline Hub',
    shot: 'Oberfläche von Lifeline Hub',
  },
  signs: {
    title: 'Zeichen, die alle gleich lesen.',
    text: [
      'Auf einer Lagekarte steht jedes Zeichen für etwas: wer da ist, womit und wofür. einsatzzeichen setzt sie nach Regeln zusammen, statt Bilder zu sammeln. Bau dir eins, es landet auf der Karte.',
    ],
    link: 'Zu einsatzzeichen',
    who: 'Wer',
    what: 'Was',
    task: 'Aufgabe',
    organizations: {
      hilfsorganisation: 'Hilfsorganisation',
      feuerwehr: 'Feuerwehr',
      thw: 'THW',
      polizei: 'Polizei',
      'fuehrung-leitung': 'Führung',
    },
    kinds: {
      formation: 'Einheit',
      'vehicle-land': 'Fahrzeug',
      person: 'Person',
      post: 'Stelle',
    },
    tasks: {
      none: 'keine',
      reconnaissance: 'Erkunden',
      'biological-location': 'Suchen mit Hund',
      'medical-service': 'Sanitätsdienst',
      care: 'Betreuung',
      'fire-fighting': 'Brandbekämpfung',
      recovery: 'Bergung',
    },
  },
  work: {
    title: 'Dieselbe Frage im Beruf.',
    text: [
      'Auch ein KI-Feature kann überall Grün melden und trotzdem das Falsche tun. Bei INNOQ habe ich mit Michael Seel das Thema AI Product Engineering aufgebaut: KI verlässt das Chatfenster und wird Teil der Produktlogik.',
    ],
    steps: [
      [
        'Vertrag',
        'Prompt, Schema, Modell, Tools und Eval-Set gehören zusammen und bekommen eine Version.',
      ],
      ['Modell', 'Es schlägt vor. Den Ablauf behält der Code.'],
      ['Tools', 'Sie dürfen nur, was der Code ihnen erlaubt.'],
      ['Evals', 'Sie laufen in der CI, bei jeder Änderung.'],
      ['Freigabe', 'Wo es heikel wird, entscheidet ein Mensch.'],
    ],
    link: 'AI Product Engineering',
    profile: 'Mein Profil bei INNOQ',
  },
  labs: {
    title: 'Nachmessen statt glauben.',
    text: 'Kleine Experimente und Demos zu Fragen, die mir in Projekten begegnen. Der Quellcode ist jedes Mal offen.',
    items: {
      'grader-lab': 'Welcher Eval-Grader findet welchen Fehler?',
      'refund-agent': 'Ist der richtige Tool-Call wirklich passiert?',
      'memory-lab': 'Was bleibt übrig, wenn jemand den Chat löscht?',
      'multi-turn-lab': 'Holt ein Agent überholte Wünsche zurück?',
      'cefr-loop': 'Wann ist ein Text einfach genug?',
      'plan-from-issue': 'Wie wird aus einem Issue ein Plan?',
    },
  },
  stage: { title: 'Auf der Bühne', all: 'Alle Talks', with: 'mit' },
  written: 'Bei INNOQ geschrieben',
  projects: {
    title: 'Eine Karte, fünf Projekte.',
    items: {
      'lifeline-hub': 'Führt den laufenden Einsatz, auch ohne Internet.',
      bereitstand: 'Trägt den Alltag einer Bereitschaft, vor und nach dem Einsatz.',
      einsatzzeichen: 'Taktische Zeichen nach Regeln, als Bibliothek und Baukasten.',
      flugmappe: 'Checklisten, Wetter und Risiko für Drohnenflüge.',
      suchlage: 'Bringt das Bild der Drohne in den Einsatzleitwagen.',
    },
    beta: 'Beta',
    trial: 'in Erprobung',
    all: 'Alle Projekte',
  },
  blog: { title: 'Zuletzt geschrieben', all: 'Zum Blog' },
  contact: {
    title: 'Schreib mir.',
    text: 'Zu KI im Produkt, zu Software im Ehrenamt oder wenn du etwas davon ausprobieren willst.',
    about: 'Mehr über mich',
  },
};

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> };
export type LandingCopy = Widen<typeof de>;
