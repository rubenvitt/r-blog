import type { LandingCopy } from './de';

export const nb: LandingCopy = {
  title: 'Ruben Vitt: pålitelige KI-systemer og programvare for frivillige',
  description:
    'Jeg er Ruben, konsulent i INNOQ og frivillig i sivilt beredskap. Her handler det om KI i produkter, om Lifeline Hub, Bereitstand og einsatzzeichen, og om når man kan stole på programvare.',
  aiNote: 'Teksten på denne siden er laget med generativ KI og oversatt fra den tyske originalen.',
  search: {
    title: 'Et menneske er savnet. Det begynner å mørkne.',
    lead: 'Tenk deg en leteaksjon. En drone henger over skogen. I kommandobilen vil innsatsledelsen se det dronen ser.',
    jump: 'Rett til',
    work: ['Jobb', 'KI du kan stole på'],
    projects: ['Prosjekter', 'Lifeline Hub, Bereitstand, einsatzzeichen'],
    blog: ['Blogg', 'Hva som gikk bra og hva som ikke gjorde det'],
  },
  intro: {
    title: 'Jeg er Ruben.',
    text: [
      'Jeg er programvareutvikler og frivillig i sivilt beredskap. For at bildet fra dronen også skal nå kommandobilen, bygger jeg Suchlage på fritiden. Det er fortsatt under utprøving.',
      'I INNOQ gir jeg råd til team som tar KI inn i produktene sine. Det høres langt unna skogen ut. Spørsmålet bak er det samme: Kan man stole på det?',
    ],
    link: 'Se Suchlage',
  },
  paper: {
    title: 'Papir flyr ikke.',
    text: [
      'Før hver droneflyging må det dokumenteres: vær, risiko, sjekklister. Papirene lå i bilen, mens flygingen ofte foregikk titalls meter unna. Og papir regner ikke ut hvor sterk vinden er på 120 meters høyde.',
      'Det ble til Flugmappe. Den ligger på mobilen, regner med deg og virker også uten nett.',
    ],
    link: 'Åpne Flugmappe',
    read: 'Historien bak',
  },
  evenings: {
    title: 'Tre kvelder, tre verktøy.',
    text: [
      'Flugmappe, anonym tilbakemelding etter øvelseskvelden, fildeling. KI skrev koden, jeg beskrev hva som skulle komme ut. Alle tre ble tatt i bruk.',
    ],
    read: 'Les Tre kvelder, tre verktøy',
  },
  building: {
    title: 'Å bygge var den lette delen.',
    text: [
      'Et halvt år senere kjørte det ni små apper. Hver med egen database, egen pipeline og egen sikkerhetskopi. Eller ingen.',
      'Så hang nedlastingene seg, og helsesjekken sto på grønt hele tiden. Den sjekket om appen svarte. Ingen hadde spurt om den kunne gjøre det folk åpner den for.',
    ],
    read: 'Hva driften lærte meg',
  },
  bereitstand: {
    title: 'Ni ble til én.',
    text: [
      'Bereitstand er en nettsuite for hverdagen i en frivillig enhet: materiell, kjøretøy, utstyr, øvelseskvelder. Én innlogging og ett grensesnitt for tiden før og etter innsatsen.',
    ],
    link: 'Til Bereitstand',
    shot: 'Grensesnittet i Bereitstand',
  },
  offline: {
    title: 'Og når nettet er borte?',
    text: [
      'Under en innsats kan ingenting avhenge av om det er dekning. Lifeline Hub er ledelsesstøtte i én enkelt fil. Situasjon, ressurser og innsatslogg kjører i kommandobilen, uten internett.',
      'Siden desember 2026 finnes en første beta for testere som har fått opplæring.',
    ],
    link: 'Til Lifeline Hub',
    shot: 'Grensesnittet i Lifeline Hub',
  },
  signs: {
    title: 'Tegn som alle leser likt.',
    text: [
      'På et situasjonskart betyr hvert tegn noe: hvem som er der, med hva og hvorfor. einsatzzeichen setter sammen de tyske taktiske tegnene etter regler i stedet for å samle bilder. Lag ditt eget, så havner det på kartet.',
    ],
    link: 'Til einsatzzeichen',
    who: 'Hvem',
    what: 'Hva',
    task: 'Oppgave',
    organizations: {
      hilfsorganisation: 'Hjelpeorganisasjon',
      feuerwehr: 'Brannvesen',
      thw: 'THW',
      polizei: 'Politi',
      'fuehrung-leitung': 'Ledelse',
    },
    kinds: { formation: 'Enhet', 'vehicle-land': 'Kjøretøy', person: 'Person', post: 'Post' },
    tasks: {
      none: 'ingen',
      reconnaissance: 'Rekognosering',
      'biological-location': 'Søk med hund',
      'medical-service': 'Sanitet',
      care: 'Omsorg',
      'fire-fighting': 'Brannslukking',
      recovery: 'Redning',
    },
  },
  work: {
    title: 'Samme spørsmål på jobb.',
    text: [
      'Også en KI-funksjon kan vise grønt overalt og likevel gjøre feil ting. I INNOQ har jeg sammen med Michael Seel bygget opp temaet AI Product Engineering: KI forlater chatvinduet og blir en del av produktlogikken.',
    ],
    steps: [
      ['Kontrakt', 'Prompt, skjema, modell, verktøy og evalsett hører sammen og får én versjon.'],
      ['Modell', 'Den foreslår. Koden beholder kontrollen over flyten.'],
      ['Verktøy', 'De får bare gjøre det koden tillater.'],
      ['Evals', 'De kjører i CI, ved hver endring.'],
      ['Godkjenning', 'Der det blir følsomt, bestemmer et menneske.'],
    ],
    link: 'AI Product Engineering',
    profile: 'Min profil hos INNOQ',
  },
  labs: {
    title: 'Mål det, ikke tro det.',
    text: 'Små eksperimenter og demoer om spørsmål jeg møter i prosjekter. Kildekoden er åpen hver gang.',
    items: {
      'grader-lab': 'Hvilken eval-grader finner hvilken feil?',
      'refund-agent': 'Skjedde det riktige verktøykallet virkelig?',
      'memory-lab': 'Hva er igjen når noen sletter chatten?',
      'multi-turn-lab': 'Henter en agent fram utdaterte ønsker?',
      'cefr-loop': 'Når er en tekst enkel nok?',
      'plan-from-issue': 'Hvordan blir et issue til en plan?',
    },
  },
  stage: { title: 'På scenen', all: 'Alle foredrag', with: 'med' },
  written: 'Skrevet hos INNOQ',
  projects: {
    title: 'Ett kart, fem prosjekter.',
    items: {
      'lifeline-hub': 'Leder den pågående innsatsen, også uten internett.',
      bereitstand: 'Bærer hverdagen i en enhet, før og etter innsatsen.',
      einsatzzeichen: 'Taktiske tegn etter regler, som bibliotek og byggesett.',
      flugmappe: 'Sjekklister, vær og risiko for droneflyging.',
      suchlage: 'Bringer bildet fra dronen til kommandobilen.',
    },
    beta: 'Beta',
    trial: 'under utprøving',
    all: 'Alle prosjekter',
  },
  blog: { title: 'Sist skrevet', all: 'Til bloggen' },
  contact: {
    title: 'Skriv til meg.',
    text: 'Om KI i produkter, om programvare for frivillige, eller hvis du vil prøve noe av dette.',
    about: 'Mer om meg',
  },
};
