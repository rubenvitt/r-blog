import type { LandingCopy } from './de';

export const nb: LandingCopy = {
  title: 'Ruben Vitt: KI i produkter og programvare for frivillige',
  description:
    'Jeg er Ruben, konsulent i INNOQ og frivillig i sivilt beredskap. Her finner du arbeidet mitt med KI i produkter, prosjektene mine og bloggen min.',
  aiNote: 'Teksten på denne siden er laget med generativ KI og oversatt fra den tyske originalen.',
  me: {
    title: 'Hei, jeg heter Ruben.',
    lead: 'Jeg er konsulent i INNOQ og gir team råd om hvordan de bygger KI inn i programvaren sin slik at man kan stole på den. På fritiden er jeg frivillig i beredskapen og lager programvaren vi manglet der.',
    jump: 'Rett til',
    work: ['Jobb', 'Rådgivning om KI, workshoper, foredrag'],
    projects: ['Prosjekter', 'Lifeline Hub, Bereitstand, einsatzzeichen og flere'],
    blog: ['Blogg', 'Det jeg lærer av begge deler'],
  },
  work: {
    title: 'På jobb gir jeg kunder råd om KI og programvare.',
    text: [
      'Før jeg anbefaler noe, ser jeg på hva som allerede finnes og hvor det stopper opp. Så finner vi sammen ut hvor KI virkelig hjelper, og hva det betyr for arkitekturen. Holder det med vanlig programvare, sier jeg det også.',
      'Når det skal bygges, hjelper jeg med å gjøre demoen til noe som fungerer i hverdagen. Sammen med Michael Seel har jeg bygget opp temaet AI Product Engineering i INNOQ for nettopp det. Vi holder også workshoper om det.',
      'Internt jobber jeg med hvordan KI kan hjelpe oss å holde kunnskapen vår ved like og finne den igjen.',
    ],
    link: 'AI Product Engineering',
    profile: 'Min profil hos INNOQ',
  },
  talks: {
    title: 'Her kan du treffe meg',
    all: 'Alle foredrag',
    with: 'med',
  },
  run: {
    title: 'Slik bygger jeg det.',
    text: [
      'Modellen får foreslå hva som skal skje videre. Om det faktisk skjer, bestemmer koden rundt, og et menneske når det er følsomt. For meg hører disse fem tingene med:',
    ],
    steps: [
      ['Kontrakt', 'Prompt, skjema, modell, verktøy og evals får én felles versjon.'],
      ['Modell', 'Den kommer med forslag. Koden styrer flyten.'],
      ['Verktøy', 'Hva et verktøy får gjøre, står i koden og ikke i prompten.'],
      ['Evals', 'De kjører i CI ved hver endring.'],
      ['Godkjenning', 'Ved følsomme handlinger venter systemet på et menneske.'],
    ],
    read: 'Hva som står i en slik kontrakt',
  },
  volunteer: {
    title: 'Etter jobb er jeg med i beredskapen.',
    text: [
      'Der er jeg frivillig i gruppen for informasjon og kommunikasjon. For mye av det vi trengte, fantes det ikke noe som passet, eller så var det for dyrt. Derfor begynte jeg å lage det selv om kveldene, med KI.',
      'Etter hvert kjørte det ni små apper, og jeg fikk passe på alle ni. I en av dem ble nedlastinger avbrutt mens overvåkingen blidt viste grønt. Da skjønte jeg at jeg måtte gjøre det på en annen måte.',
    ],
    first: 'Tre kvelder, tre verktøy',
    later: 'Hva driften har lært meg',
  },
  bereitstand: {
    title: 'De ni appene ble til Bereitstand.',
    text: [
      'Materiell, kjøretøy, utstyr og øvelseskvelder ligger nå i én applikasjon, og man logger bare inn én gang. Bereitstand er laget for alt en frivillig enhet har å gjøre før og etter en innsats.',
    ],
    link: 'Til Bereitstand',
    shot: 'Grensesnittet til Bereitstand',
  },
  offline: {
    title: 'Under innsatsen er det Lifeline Hub som hjelper.',
    text: [
      'I kommandobilen kan jeg ikke regne med internett. Derfor er Lifeline Hub én enkelt fil som man kopierer til maskinen og starter. Kartet, oversikten over enheter og loggen fungerer da også uten nett.',
      'Siden desember 2026 finnes det en beta for testere som har fått opplæring.',
    ],
    link: 'Til Lifeline Hub',
    shot: 'Grensesnittet til Lifeline Hub',
  },
  signs: {
    title: 'Her kan du lage dine egne taktiske tegn.',
    text: [
      'Tyske nødetater bruker dem på kartene sine. Som regel finnes de som samlinger av ferdige bilder, og da mangler akkurat den kombinasjonen man trenger. einsatzzeichen setter dem sammen ut fra en beskrivelse. Prøv det, tegnet ditt havner på kartet.',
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
  drones: {
    title: 'Og så er det dronene.',
    text: [
      'Før hver droneflyging venter papirarbeidet: vær, risiko, sjekklister. Papirene våre lå i bilen, og piloten sto ofte et godt stykke unna. Med Flugmappe gjør man det på mobilen, også uten nett.',
      'Suchlage er også allerede i bruk. Når vi leter etter en savnet person, ser også kommandobilen det dronen ser.',
    ],
    link: 'Til Flugmappe',
    read: 'Hvorfor papir ikke flyr',
    suchlage: 'Suchlage på GitHub',
  },
  labs: {
    title: 'Til å prøve ut',
    text: 'Når et spørsmål fra et prosjekt ikke slipper taket, lager jeg noe lite rundt det. Koden til alle kan du se på.',
    items: {
      'grader-lab': 'Hvilken eval-grader finner hvilken feil?',
      'refund-agent': 'Kalte agenten virkelig riktig verktøy?',
      'memory-lab': 'Hva er igjen når noen sletter chatten?',
      'multi-turn-lab': 'Graver en agent fram gamle ønsker igjen?',
      'cefr-loop': 'Når er en tekst enkel nok?',
      'plan-from-issue': 'Hvordan blir et issue til en plan?',
    },
  },
  projects: {
    title: 'Prosjektene mine',
    items: {
      'lifeline-hub': 'For innsatsledelsen mens innsatsen pågår. Også uten internett.',
      bereitstand: 'For alt en enhet har å gjøre før og etter innsatsen.',
      einsatzzeichen: 'Taktiske tegn du setter sammen selv, også som bibliotek.',
      flugmappe: 'Sjekklister, vær og risikovurdering for droneflyging.',
      suchlage: 'Dronebildet i kommandobilen.',
    },
    beta: 'Beta',
    all: 'Alle prosjekter',
  },
  blog: {
    title: 'Sist skrevet',
    all: 'Til bloggen',
  },
  contact: {
    title: 'Skriv gjerne til meg.',
    text: 'Enten du vil bygge KI inn i produktet ditt, trenger programvare for frivillige eller bare har et spørsmål.',
    about: 'Mer om meg',
  },
};
