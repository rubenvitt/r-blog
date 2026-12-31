import type { LandingCopy } from './de';

export const sv: LandingCopy = {
  title: 'Ruben Vitt: pålitliga AI-system och programvara för ideella',
  description:
    'Jag är Ruben, konsult på INNOQ och frivillig i civilskyddet. Här handlar det om AI i produkter, om Lifeline Hub, Bereitstand och einsatzzeichen, och om när man kan lita på programvara.',
  aiNote:
    'Texten på den här sidan är skapad med generativ AI och översatt från det tyska originalet.',
  search: {
    title: 'Någon är försvunnen. Det börjar mörkna.',
    lead: 'Tänk dig ett sök efter en försvunnen person. En drönare hovrar över skogen. I ledningsfordonet vill insatsledningen se det som drönaren ser.',
    jump: 'Direkt till',
    work: ['Jobbet', 'AI som går att lita på'],
    projects: ['Projekt', 'Lifeline Hub, Bereitstand, einsatzzeichen'],
    blog: ['Blogg', 'Vad som gick bra och vad som inte gjorde det'],
  },
  intro: {
    title: 'Jag är Ruben.',
    text: [
      'Jag är programvaruutvecklare och frivillig i civilskyddet. För att drönarens bild ska nå ledningsfordonet bygger jag Suchlage på fritiden. Det testas fortfarande.',
      'På INNOQ ger jag råd till team som tar in AI i sina produkter. Det låter långt från skogen. Frågan bakom är densamma: går det att lita på?',
    ],
    link: 'Se Suchlage',
  },
  paper: {
    title: 'Papper flyger inte.',
    text: [
      'Inför varje drönarflygning ska det dokumenteras: väder, risk, checklistor. Pappren låg i fordonet, medan flygningen ofta skedde tiotals meter bort. Och papper räknar inte ut hur hårt det blåser på 120 meters höjd.',
      'Det blev Flugmappe. Den ryms i mobilen, räknar åt dig och fungerar även utan nät.',
    ],
    link: 'Öppna Flugmappe',
    read: 'Historien bakom',
  },
  evenings: {
    title: 'Tre kvällar, tre verktyg.',
    text: [
      'Flugmappe, anonym återkoppling efter övningskvällen, fildelning. AI skrev koden, jag beskrev vad som skulle komma ut. Alla tre togs i drift.',
    ],
    read: 'Läs Tre kvällar, tre verktyg',
  },
  building: {
    title: 'Att bygga var den lätta delen.',
    text: [
      'Ett halvår senare snurrade nio små appar. Var och en med egen databas, egen pipeline och egen säkerhetskopia. Eller ingen alls.',
      'Sedan hängde sig nedladdningarna, och hälsokontrollen lyste grönt hela tiden. Den kollade om appen svarade. Ingen hade frågat om den kunde göra det man öppnar den för.',
    ],
    read: 'Vad driften lärde mig',
  },
  bereitstand: {
    title: 'Nio blev en.',
    text: [
      'Bereitstand är en webbsvit för vardagen i en frivilligenhet: material, fordon, utrustning, övningskvällar. En inloggning och ett gränssnitt för tiden före och efter insatsen.',
    ],
    link: 'Till Bereitstand',
    shot: 'Gränssnittet i Bereitstand',
  },
  offline: {
    title: 'Och när nätet försvinner?',
    text: [
      'Under en insats får inget hänga på om det finns täckning. Lifeline Hub är ledningsstöd i en enda fil. Läge, resurser och insatsdagbok körs i ledningsfordonet, utan internet.',
      'Sedan december 2026 finns en första beta för instruerade testare.',
    ],
    link: 'Till Lifeline Hub',
    shot: 'Gränssnittet i Lifeline Hub',
  },
  signs: {
    title: 'Tecken som alla läser likadant.',
    text: [
      'På en lägeskarta betyder varje tecken något: vem som är där, med vad och varför. einsatzzeichen sätter ihop de tyska taktiska tecknen efter regler i stället för att samla bilder. Bygg ett eget, så hamnar det på kartan.',
    ],
    link: 'Till einsatzzeichen',
    who: 'Vem',
    what: 'Vad',
    task: 'Uppgift',
    organizations: {
      hilfsorganisation: 'Hjälporganisation',
      feuerwehr: 'Räddningstjänst',
      thw: 'THW',
      polizei: 'Polis',
      'fuehrung-leitung': 'Ledning',
    },
    kinds: { formation: 'Enhet', 'vehicle-land': 'Fordon', person: 'Person', post: 'Plats' },
    tasks: {
      none: 'ingen',
      reconnaissance: 'Rekognosering',
      'biological-location': 'Sök med hund',
      'medical-service': 'Sjukvård',
      care: 'Omsorg',
      'fire-fighting': 'Brandsläckning',
      recovery: 'Räddning',
    },
  },
  work: {
    title: 'Samma fråga på jobbet.',
    text: [
      'Även en AI-funktion kan visa grönt överallt och ändå göra fel. På INNOQ har jag tillsammans med Michael Seel byggt upp ämnet AI Product Engineering: AI lämnar chattfönstret och blir en del av produktlogiken.',
    ],
    steps: [
      [
        'Kontrakt',
        'Prompt, schema, modell, verktyg och evalset hör ihop och får en gemensam version.',
      ],
      ['Modell', 'Den föreslår. Koden behåller kontrollen över flödet.'],
      ['Verktyg', 'De får bara göra det koden tillåter.'],
      ['Evals', 'De körs i CI, vid varje ändring.'],
      ['Godkännande', 'Där det blir känsligt bestämmer en människa.'],
    ],
    link: 'AI Product Engineering',
    profile: 'Min profil på INNOQ',
  },
  labs: {
    title: 'Mät i stället för att tro.',
    text: 'Små experiment och demor kring frågor jag möter i projekt. Källkoden är öppen varje gång.',
    items: {
      'grader-lab': 'Vilken eval-grader hittar vilket fel?',
      'refund-agent': 'Skedde rätt verktygsanrop på riktigt?',
      'memory-lab': 'Vad blir kvar när någon raderar chatten?',
      'multi-turn-lab': 'Plockar en agent fram inaktuella önskemål?',
      'cefr-loop': 'När är en text enkel nog?',
      'plan-from-issue': 'Hur blir ett issue till en plan?',
    },
  },
  stage: { title: 'På scen', all: 'Alla föredrag', with: 'med' },
  written: 'Skrivet på INNOQ',
  projects: {
    title: 'En karta, fem projekt.',
    items: {
      'lifeline-hub': 'Leder den pågående insatsen, även utan internet.',
      bereitstand: 'Bär enhetens vardag, före och efter insatsen.',
      einsatzzeichen: 'Taktiska tecken efter regler, som bibliotek och byggsats.',
      flugmappe: 'Checklistor, väder och risk för drönarflygningar.',
      suchlage: 'Tar drönarens bild till ledningsfordonet.',
    },
    beta: 'Beta',
    trial: 'testas',
    all: 'Alla projekt',
  },
  blog: { title: 'Senast skrivet', all: 'Till bloggen' },
  contact: {
    title: 'Skriv till mig.',
    text: 'Om AI i produkter, om programvara för ideella eller om du vill prova något av det här.',
    about: 'Mer om mig',
  },
};
