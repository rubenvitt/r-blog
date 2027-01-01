import type { LandingCopy } from './de';

export const sv: LandingCopy = {
  title: 'Ruben Vitt: AI i produkter och programvara för ideella',
  description:
    'Jag är Ruben, konsult på INNOQ och frivillig i civilskyddet. Här hittar du mitt arbete med AI i produkter, mina projekt och min blogg.',
  aiNote:
    'Texten på den här sidan är skapad med generativ AI och översatt från det tyska originalet.',
  me: {
    title: 'Hej, jag heter Ruben.',
    lead: 'Jag är konsult på INNOQ och ger team råd om hur de bygger in AI i sin programvara så att det går att lita på den. På fritiden är jag frivillig i civilskyddet och bygger den programvara som vi saknade där.',
    jump: 'Direkt till',
    work: ['Jobbet', 'Rådgivning om AI, workshoppar, föredrag'],
    projects: ['Projekt', 'Lifeline Hub, Bereitstand, einsatzzeichen med flera'],
    blog: ['Blogg', 'Det jag lär mig av båda'],
  },
  work: {
    title: 'På jobbet ger jag kunder råd om AI och programvara.',
    text: [
      'Innan jag rekommenderar något tittar jag på vad som redan finns och var det tar stopp. Sedan reder vi tillsammans ut var AI verkligen hjälper och vad det betyder för arkitekturen. Räcker det med vanlig programvara säger jag det också.',
      'När det är dags att bygga hjälper jag till att göra demon till något som fungerar i vardagen. Tillsammans med Michael Seel har jag byggt upp området AI Product Engineering på INNOQ för just det. Vi håller också workshoppar om det.',
      'Internt arbetar jag med hur AI kan hjälpa oss att vårda vår kunskap och hitta den igen.',
    ],
    link: 'AI Product Engineering',
    profile: 'Min profil på INNOQ',
  },
  talks: {
    title: 'Här kan du träffa mig',
    all: 'Alla föredrag',
    with: 'med',
  },
  run: {
    title: 'Så här bygger jag det.',
    text: [
      'Modellen får föreslå vad som ska hända härnäst. Om det verkligen händer avgör koden runt omkring, och en människa när det är känsligt. För mig hör de här fem sakerna dit:',
    ],
    steps: [
      ['Kontrakt', 'Prompt, schema, modell, verktyg och evals får en gemensam version.'],
      ['Modell', 'Den kommer med förslag. Koden styr flödet.'],
      ['Verktyg', 'Vad ett verktyg får göra står i koden, inte i prompten.'],
      ['Evals', 'De körs i CI vid varje ändring.'],
      ['Godkännande', 'Vid känsliga åtgärder väntar systemet på en människa.'],
    ],
    read: 'Vad som står i ett sådant kontrakt',
  },
  volunteer: {
    title: 'Efter jobbet är jag med i civilskyddet.',
    text: [
      'Där är jag frivillig i gruppen för information och kommunikation. För mycket av det vi behövde fanns inget som passade, eller så var det för dyrt. Så jag började bygga det själv på kvällarna, med AI.',
      'Till slut var nio små appar i drift, och jag fick ta hand om alla nio. I en av dem avbröts nedladdningarna medan övervakningen glatt visade grönt. Då förstod jag att jag måste göra på ett annat sätt.',
    ],
    first: 'Tre kvällar, tre verktyg',
    later: 'Vad driften har lärt mig',
  },
  bereitstand: {
    title: 'De nio apparna blev Bereitstand.',
    text: [
      'Materiel, fordon, utrustning och övningskvällar finns nu i en och samma applikation, och man loggar bara in en gång. Bereitstand är till för allt som en frivilligenhet har att göra före och efter en insats.',
    ],
    link: 'Till Bereitstand',
    shot: 'Bereitstands gränssnitt',
  },
  offline: {
    title: 'Under insatsen finns Lifeline Hub.',
    text: [
      'I ledningsfordonet kan jag inte räkna med internet. Därför är Lifeline Hub en enda fil som man kopierar till datorn och startar. Lägeskartan, översikten över enheter och insatsdagboken fungerar då även utan nät.',
      'Sedan december 2026 finns en beta för testare som har fått en genomgång.',
    ],
    link: 'Till Lifeline Hub',
    shot: 'Lifeline Hubs gränssnitt',
  },
  signs: {
    title: 'Här kan du bygga egna taktiska tecken.',
    text: [
      'Tysk räddningstjänst använder dem på sina lägeskartor. Oftast finns de som samlingar av färdiga bilder, och då saknas just den kombination man behöver. einsatzzeichen sätter ihop dem utifrån en beskrivning. Prova, ditt tecken hamnar på kartan.',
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
  drones: {
    title: 'Och så har vi drönarna.',
    text: [
      'Före varje drönarflygning väntar pappersarbete: väder, risk, checklistor. Våra papper låg i fordonet och piloten stod ofta en bra bit därifrån. Med Flugmappe gör man det i mobilen, även utan nät.',
      'Suchlage används också redan. När vi söker efter en försvunnen person ser även ledningsfordonet det som drönaren ser.',
    ],
    link: 'Till Flugmappe',
    read: 'Varför papper inte flyger',
    suchlage: 'Suchlage på GitHub',
  },
  labs: {
    title: 'Att prova på',
    text: 'När en fråga från ett projekt inte släpper taget om mig bygger jag något litet kring den. Koden till alla går att titta på.',
    items: {
      'grader-lab': 'Vilken eval-grader hittar vilket fel?',
      'refund-agent': 'Anropade agenten verkligen rätt verktyg?',
      'memory-lab': 'Vad blir kvar när någon raderar chatten?',
      'multi-turn-lab': 'Gräver en agent fram gamla önskemål igen?',
      'cefr-loop': 'När är en text enkel nog?',
      'plan-from-issue': 'Hur blir ett issue till en plan?',
    },
  },
  projects: {
    title: 'Mina projekt',
    items: {
      'lifeline-hub': 'För insatsledningen medan insatsen pågår. Även utan internet.',
      bereitstand: 'För allt som en enhet har att göra före och efter insatsen.',
      einsatzzeichen: 'Taktiska tecken att sätta ihop själv, även som bibliotek.',
      flugmappe: 'Checklistor, väder och riskbedömning för drönarflygningar.',
      suchlage: 'Drönarbilden i ledningsfordonet.',
    },
    beta: 'Beta',
    all: 'Alla projekt',
  },
  blog: {
    title: 'Senast skrivet',
    all: 'Till bloggen',
  },
  contact: {
    title: 'Skriv gärna till mig.',
    text: 'Oavsett om du vill bygga in AI i din produkt, behöver programvara för ideella eller bara har en fråga.',
    about: 'Mer om mig',
  },
};
