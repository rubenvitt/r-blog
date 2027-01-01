import type { LandingCopy } from './de';

export const nl: LandingCopy = {
  title: 'Ruben Vitt: AI in producten en software voor vrijwilligers',
  description:
    'Ik ben Ruben, consultant bij INNOQ en vrijwilliger in de rampenbestrijding. Hier vind je mijn werk met AI in producten, mijn projecten en mijn blog.',
  aiNote:
    'De tekst van deze pagina is met generatieve AI gemaakt en uit het Duitse origineel vertaald.',
  me: {
    title: 'Hoi, ik ben Ruben.',
    lead: 'Ik ben consultant bij INNOQ en adviseer teams hoe ze AI zo in hun software inbouwen dat je erop kunt vertrouwen. In mijn vrije tijd ben ik vrijwilliger in de rampenbestrijding en bouw ik de software die we daar misten.',
    jump: 'Direct naar',
    work: ['Werk', 'Advies over AI, workshops, talks'],
    projects: ['Projecten', 'Lifeline Hub, Bereitstand, einsatzzeichen en meer'],
    blog: ['Blog', 'Wat ik van allebei leer'],
  },
  work: {
    title: 'Op mijn werk adviseer ik klanten over AI en software.',
    text: [
      'Voordat ik iets aanraad, kijk ik wat er al is en waar het vastloopt. Daarna zoeken we samen uit waar AI echt helpt en wat dat voor de architectuur betekent. Als gewone software genoeg is, zeg ik dat ook.',
      'Bij het bouwen help ik om van de demo iets te maken dat in de praktijk werkt. Met Michael Seel heb ik daarvoor bij INNOQ het thema AI Product Engineering opgezet. We geven er ook workshops over.',
      'Intern houd ik me bezig met hoe AI ons helpt om onze kennis bij te houden en terug te vinden.',
    ],
    link: 'AI Product Engineering',
    profile: 'Mijn profiel bij INNOQ',
  },
  talks: {
    title: 'Hier kun je me ontmoeten',
    all: 'Alle talks',
    with: 'met',
  },
  run: {
    title: 'Zo bouw ik dat.',
    text: [
      'Het model mag voorstellen wat er daarna gebeurt. Of het ook echt gebeurt, bepaalt de code eromheen, en als het gevoelig ligt een mens. Deze vijf dingen horen er voor mij bij:',
    ],
    steps: [
      ['Contract', 'Prompt, schema, model, tools en evals krijgen samen één versie.'],
      ['Model', 'Het doet voorstellen. De code stuurt het verloop.'],
      ['Tools', 'Wat een tool mag, staat in de code en niet in de prompt.'],
      ['Evals', 'Ze draaien bij elke wijziging mee in de CI.'],
      ['Goedkeuring', 'Bij gevoelige acties wacht het systeem op een mens.'],
    ],
    read: 'Wat er in zo’n contract staat',
  },
  volunteer: {
    title: 'Na het werk zit ik in de rampenbestrijding.',
    text: [
      'Daar ben ik vrijwilliger in de groep Informatie en Communicatie. Voor veel van wat we nodig hadden, was er niets passends of was het te duur. Dus ben ik het ’s avonds met AI zelf gaan bouwen.',
      'Op een gegeven moment draaiden er negen kleine apps, en ik mocht voor alle negen zorgen. Bij één braken de downloads af terwijl de monitoring rustig groen bleef. Toen wist ik dat ik het anders moest aanpakken.',
    ],
    first: 'Drie avonden, drie tools',
    later: 'Wat ik van het beheer heb geleerd',
  },
  bereitstand: {
    title: 'De negen apps werden Bereitstand.',
    text: [
      'Materiaal, voertuigen, apparaten en oefenavonden zitten nu in één applicatie, en je logt nog maar één keer in. Bereitstand is bedoeld voor alles wat een vrijwilligerseenheid voor en na een inzet te doen heeft.',
    ],
    link: 'Naar Bereitstand',
    shot: 'De interface van Bereitstand',
  },
  offline: {
    title: 'Tijdens de inzet is er Lifeline Hub.',
    text: [
      'In het commandovoertuig kan ik niet op internet rekenen. Daarom is Lifeline Hub één bestand dat je naar de computer kopieert en start. De kaart, het overzicht van eenheden en het logboek werken dan ook zonder netwerk.',
      'Sinds december 2026 is er een bèta voor testers die een instructie hebben gehad.',
    ],
    link: 'Naar Lifeline Hub',
    shot: 'De interface van Lifeline Hub',
  },
  signs: {
    title: 'Hier bouw je je eigen tactische tekens.',
    text: [
      'Duitse hulpdiensten gebruiken ze op hun kaarten. Meestal zijn het verzamelingen van kant-en-klare plaatjes, en dan ontbreekt net de combinatie die je nodig hebt. einsatzzeichen stelt ze samen uit een beschrijving. Probeer het, je teken komt op de kaart.',
    ],
    link: 'Naar einsatzzeichen',
    who: 'Wie',
    what: 'Wat',
    task: 'Taak',
    organizations: {
      hilfsorganisation: 'Hulporganisatie',
      feuerwehr: 'Brandweer',
      thw: 'THW',
      polizei: 'Politie',
      'fuehrung-leitung': 'Leiding',
    },
    kinds: { formation: 'Eenheid', 'vehicle-land': 'Voertuig', person: 'Persoon', post: 'Post' },
    tasks: {
      none: 'geen',
      reconnaissance: 'Verkennen',
      'biological-location': 'Zoeken met honden',
      'medical-service': 'Geneeskundige dienst',
      care: 'Opvang',
      'fire-fighting': 'Brandbestrijding',
      recovery: 'Redding',
    },
  },
  drones: {
    title: 'En dan zijn er nog de drones.',
    text: [
      'Voor elke dronevlucht is er papierwerk: weer, risico, checklists. Onze papieren lagen in het voertuig en de piloot stond vaak een heel eind verderop. Met Flugmappe doe je het op je telefoon, ook zonder netwerk.',
      'Ook Suchlage is al in gebruik. Bij een zoekactie ziet het commandovoertuig daarmee ook wat de drone ziet.',
    ],
    link: 'Naar Flugmappe',
    read: 'Waarom papier niet vliegt',
    suchlage: 'Suchlage op GitHub',
  },
  labs: {
    title: 'Om uit te proberen',
    text: 'Als een vraag uit een project me niet loslaat, bouw ik er iets kleins bij. De code kun je van allemaal bekijken.',
    items: {
      'grader-lab': 'Welke eval-grader vindt welke fout?',
      'refund-agent': 'Heeft de agent echt de juiste tool aangeroepen?',
      'memory-lab': 'Wat blijft er over als iemand de chat wist?',
      'multi-turn-lab': 'Haalt een agent oude wensen weer tevoorschijn?',
      'cefr-loop': 'Wanneer is een tekst eenvoudig genoeg?',
      'plan-from-issue': 'Hoe wordt een issue een plan?',
    },
  },
  projects: {
    title: 'Mijn projecten',
    items: {
      'lifeline-hub': 'Voor de leiding, terwijl de inzet loopt. Ook zonder internet.',
      bereitstand: 'Voor alles wat een eenheid voor en na de inzet te doen heeft.',
      einsatzzeichen: 'Tactische tekens om zelf samen te stellen, ook als bibliotheek.',
      flugmappe: 'Checklists, weer en risicobeoordeling voor dronevluchten.',
      suchlage: 'Het dronebeeld in het commandovoertuig.',
    },
    beta: 'Bèta',
    all: 'Alle projecten',
  },
  blog: {
    title: 'Laatst geschreven',
    all: 'Naar de blog',
  },
  contact: {
    title: 'Schrijf me gerust.',
    text: 'Of je nu AI in je product wilt inbouwen, software voor vrijwilligers zoekt of gewoon een vraag hebt.',
    about: 'Meer over mij',
  },
};
