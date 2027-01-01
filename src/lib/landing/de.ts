// Texte der Startseite auf Deutsch, dem Original. Die übrigen Sprachen müssen dieselbe Form haben.
// Nur belegte Aussagen: aus den Repos, den Projektseiten und den Artikeln.

export const de = {
  title: 'Ruben Vitt: KI im Produkt und Software fürs Ehrenamt',
  description:
    'Ich bin Ruben, Consultant bei INNOQ und ehrenamtlich im Katastrophenschutz. Hier findest du meine Arbeit mit KI in Produkten, meine Projekte und meinen Blog.',
  aiNote: 'Der Text dieser Startseite wurde mit generativer KI erzeugt.',
  me: {
    title: 'Hallo, ich bin Ruben.',
    lead: 'Ich bin Consultant bei INNOQ und berate Teams, wie sie KI so in ihre Software einbauen, dass man sich darauf verlassen kann. In meiner Freizeit bin ich im Katastrophenschutz und baue die Software, die uns dort gefehlt hat.',
    jump: 'Direkt zu',
    work: ['Beruf', 'Beratung zu KI, Workshops, Vorträge'],
    projects: ['Projekte', 'Lifeline Hub, Bereitstand, einsatzzeichen und mehr'],
    blog: ['Blog', 'Was ich bei beidem lerne'],
  },
  work: {
    title: 'Im Job berate ich Kunden zu KI und Software.',
    text: [
      'Bevor ich etwas empfehle, schaue ich mir an, was schon da ist und wo es hakt. Dann klären wir zusammen, wo KI wirklich hilft und was das für die Architektur heißt. Wenn normale Software reicht, sage ich das auch.',
      'Beim Bauen helfe ich, aus der Demo etwas zu machen, das im Alltag funktioniert. Mit Michael Seel habe ich dafür bei INNOQ das Thema AI Product Engineering aufgebaut. Wir geben dazu auch Workshops.',
      'Intern beschäftige ich mich damit, wie KI uns hilft, unser Wissen zu pflegen und wiederzufinden.',
    ],
    link: 'AI Product Engineering',
    profile: 'Mein Profil bei INNOQ',
  },
  talks: {
    title: 'Hier kannst du mich treffen',
    all: 'Alle Talks',
    with: 'mit',
  },
  run: {
    title: 'So baue ich das.',
    text: [
      'Das Modell darf vorschlagen, was als Nächstes passiert. Ob es wirklich passiert, entscheidet der Code drumherum, und wenn es heikel wird, ein Mensch. Diese fünf Dinge gehören für mich dazu:',
    ],
    steps: [
      ['Vertrag', 'Prompt, Schema, Modell, Tools und Evals bekommen zusammen eine Version.'],
      ['Modell', 'Es macht Vorschläge. Den Ablauf steuert der Code.'],
      ['Tools', 'Was ein Tool darf, steht im Code und nicht im Prompt.'],
      ['Evals', 'Sie laufen bei jeder Änderung in der CI mit.'],
      ['Freigabe', 'Bei heiklen Aktionen wartet das System auf einen Menschen.'],
    ],
    read: 'Was in so einem Vertrag steht',
  },
  volunteer: {
    title: 'Nach Feierabend bin ich im Katastrophenschutz.',
    text: [
      'Dort bin ich ehrenamtlich in der Fachgruppe Information und Kommunikation. Für vieles, was wir gebraucht hätten, gab es nichts Passendes oder es war zu teuer. Also habe ich abends angefangen, es mit KI selbst zu bauen.',
      'Irgendwann liefen neun kleine Apps, und ich durfte mich um alle neun kümmern. Bei einer brachen die Downloads ab, während die Überwachung brav weiter Grün anzeigte. Da war klar, dass ich das anders machen muss.',
    ],
    first: 'Drei Abende, drei Tools',
    later: 'Was ich im Betrieb gelernt habe',
  },
  bereitstand: {
    title: 'Aus den neun Apps wurde Bereitstand.',
    text: [
      'Material, Fahrzeuge, Geräte und Dienstabende liegen jetzt in einer Anwendung, und man meldet sich nur noch einmal an. Bereitstand ist für alles gedacht, was eine Bereitschaft vor und nach einem Einsatz zu tun hat.',
    ],
    link: 'Zu Bereitstand',
    shot: 'Oberfläche von Bereitstand',
  },
  offline: {
    title: 'Im Einsatz hilft Lifeline Hub.',
    text: [
      'Im Einsatzleitwagen kann ich nicht mit Internet rechnen. Deshalb ist Lifeline Hub eine einzige Datei, die man auf den Rechner kopiert und startet. Lagekarte, Kräfteübersicht und Einsatztagebuch funktionieren dann auch ohne Netz.',
      'Seit Dezember 2026 gibt es eine Beta für eingewiesene Testerinnen und Tester.',
    ],
    link: 'Zu Lifeline Hub',
    shot: 'Oberfläche von Lifeline Hub',
  },
  signs: {
    title: 'Taktische Zeichen kannst du dir hier selbst bauen.',
    text: [
      'Meistens gibt es sie als Sammlung fertiger Bilder, und dann fehlt genau die Kombination, die man gerade braucht. einsatzzeichen setzt sie aus einer Beschreibung zusammen. Probier es aus, dein Zeichen landet auf der Karte.',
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
  drones: {
    title: 'Und dann sind da noch die Drohnen.',
    text: [
      'Vor jedem Drohnenflug ist Papierkram fällig: Wetter, Risiko, Checklisten. Die Unterlagen lagen bei uns im Fahrzeug, der Pilot stand oft ein ganzes Stück weiter weg. Mit der Flugmappe geht das am Handy, auch ohne Netz.',
      'Suchlage ist auch schon im Einsatz. Damit sieht bei einer Personensuche auch der Einsatzleitwagen, was die Drohne sieht.',
    ],
    link: 'Zur Flugmappe',
    read: 'Warum Papier nicht fliegt',
    suchlage: 'Suchlage auf GitHub',
  },
  labs: {
    title: 'Zum Ausprobieren',
    text: 'Wenn mich eine Frage aus einem Projekt nicht loslässt, baue ich etwas Kleines dazu. Den Code kannst du dir bei allen ansehen.',
    items: {
      'grader-lab': 'Welcher Eval-Grader findet welchen Fehler?',
      'refund-agent': 'Hat der Agent das richtige Tool wirklich aufgerufen?',
      'memory-lab': 'Was bleibt übrig, wenn jemand den Chat löscht?',
      'multi-turn-lab': 'Kramt ein Agent alte Wünsche wieder hervor?',
      'cefr-loop': 'Wann ist ein Text einfach genug?',
      'plan-from-issue': 'Wie wird aus einem Issue ein Plan?',
    },
  },
  projects: {
    title: 'Meine Projekte',
    items: {
      'lifeline-hub': 'Für die Einsatzleitung, während der Einsatz läuft. Auch ohne Internet.',
      bereitstand: 'Für alles, was eine Bereitschaft vor und nach dem Einsatz zu tun hat.',
      einsatzzeichen: 'Taktische Zeichen zum Zusammenbauen, auch als Bibliothek.',
      flugmappe: 'Checklisten, Wetter und Risikobewertung für Drohnenflüge.',
      suchlage: 'Das Drohnenbild im Einsatzleitwagen.',
    },
    beta: 'Beta',
    all: 'Alle Projekte',
  },
  blog: {
    title: 'Zuletzt geschrieben',
    all: 'Zum Blog',
  },
  contact: {
    title: 'Schreib mir gern.',
    text: 'Ob du KI in dein Produkt einbauen willst, Software fürs Ehrenamt suchst oder einfach eine Frage hast.',
    about: 'Mehr über mich',
  },
};

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> };
export type LandingCopy = Widen<typeof de>;
