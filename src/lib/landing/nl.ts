import type { LandingCopy } from './de';

export const nl: LandingCopy = {
  title: 'Ruben Vitt: betrouwbare AI-systemen en software voor vrijwilligers',
  description:
    'Ik ben Ruben, consultant bij INNOQ en vrijwilliger in de rampenbestrijding. Hier gaat het over AI in producten, over Lifeline Hub, Bereitstand en einsatzzeichen, en over de vraag wanneer je op software kunt vertrouwen.',
  aiNote:
    'De tekst van deze pagina is met generatieve AI gemaakt en uit het Duitse origineel vertaald.',
  search: {
    title: 'Er wordt iemand vermist. Het wordt langzaam donker.',
    lead: 'Stel je een zoekactie voor. Boven het bos hangt een drone. In het commandovoertuig wil de leiding zien wat de drone ziet.',
    jump: 'Direct naar',
    work: ['Werk', 'AI waar je op kunt vertrouwen'],
    projects: ['Projecten', 'Lifeline Hub, Bereitstand, einsatzzeichen'],
    blog: ['Blog', 'Wat goed ging en wat niet'],
  },
  intro: {
    title: 'Ik ben Ruben.',
    text: [
      'Ik ben softwareontwikkelaar en vrijwilliger in de rampenbestrijding. Om het beeld van de drone ook in het commandovoertuig te krijgen, bouw ik in mijn vrije tijd Suchlage. Dat wordt nog getest.',
      'Bij INNOQ adviseer ik teams die AI in hun producten brengen. Dat klinkt ver weg van het bos. De vraag erachter is dezelfde: kun je erop vertrouwen?',
    ],
    link: 'Suchlage bekijken',
  },
  paper: {
    title: 'Papier vliegt niet.',
    text: [
      'Voor elke dronevlucht wordt er gedocumenteerd: weer, risico, checklists. De papieren lagen in het voertuig, terwijl er vaak tientallen meters verderop werd gevlogen. En papier rekent niet uit hoe hard het waait op 120 meter hoogte.',
      'Daaruit ontstond Flugmappe. Die zit in je telefoon, rekent mee en werkt ook zonder netwerk.',
    ],
    link: 'Flugmappe openen',
    read: 'Het verhaal erachter',
  },
  evenings: {
    title: 'Drie avonden, drie tools.',
    text: [
      'Flugmappe, anonieme feedback na een oefenavond, bestanden delen. AI schreef de code, ik beschreef wat eruit moest komen. Alle drie gingen in gebruik.',
    ],
    read: 'Drie avonden, drie tools lezen',
  },
  building: {
    title: 'Bouwen was het makkelijke deel.',
    text: [
      'Een halfjaar later draaiden er negen kleine apps. Elk met een eigen database, een eigen pipeline en een eigen back-up. Of juist geen.',
      'Toen bleven downloads hangen, en de healthcheck stond de hele tijd op groen. Die keek of de app antwoordde. Niemand had gevraagd of de app ook deed waarvoor je hem opent.',
    ],
    read: 'Wat het beheer mij leerde',
  },
  bereitstand: {
    title: 'Van negen naar één.',
    text: [
      'Bereitstand is een websuite voor het dagelijks werk van een vrijwilligerseenheid: materiaal, voertuigen, apparatuur, oefenavonden. Eén login en één interface voor de tijd voor en na de inzet.',
    ],
    link: 'Naar Bereitstand',
    shot: 'De interface van Bereitstand',
  },
  offline: {
    title: 'En als het netwerk wegvalt?',
    text: [
      'Tijdens een inzet mag niets afhangen van bereik. Lifeline Hub is ondersteuning voor de leiding in één enkel bestand. Situatie, eenheden en logboek draaien in het commandovoertuig, zonder internet.',
      'Sinds december 2026 is er een eerste bèta voor geïnstrueerde testers.',
    ],
    link: 'Naar Lifeline Hub',
    shot: 'De interface van Lifeline Hub',
  },
  signs: {
    title: 'Tekens die iedereen hetzelfde leest.',
    text: [
      'Op een situatiekaart staat elk teken ergens voor: wie er is, waarmee en waarvoor. einsatzzeichen stelt de Duitse tactische tekens samen volgens regels in plaats van plaatjes te verzamelen. Maak er een, en hij komt op de kaart.',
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
  work: {
    title: 'Dezelfde vraag op het werk.',
    text: [
      'Ook een AI-feature kan overal groen melden en toch het verkeerde doen. Bij INNOQ heb ik met Michael Seel het thema AI Product Engineering opgebouwd: AI verlaat het chatvenster en wordt onderdeel van de productlogica.',
    ],
    steps: [
      [
        'Contract',
        'Prompt, schema, model, tools en evalset horen bij elkaar en krijgen één versie.',
      ],
      ['Model', 'Het doet voorstellen. De code houdt de regie.'],
      ['Tools', 'Ze mogen alleen wat de code toestaat.'],
      ['Evals', 'Ze draaien in de CI, bij elke wijziging.'],
      ['Goedkeuring', 'Waar het gevoelig wordt, beslist een mens.'],
    ],
    link: 'AI Product Engineering',
    profile: 'Mijn profiel bij INNOQ',
  },
  labs: {
    title: 'Meten in plaats van geloven.',
    text: 'Kleine experimenten en demo’s over vragen die ik in projecten tegenkom. De broncode is telkens open.',
    items: {
      'grader-lab': 'Welke eval-grader vindt welke fout?',
      'refund-agent': 'Is de juiste tool-call echt gebeurd?',
      'memory-lab': 'Wat blijft er over als iemand de chat wist?',
      'multi-turn-lab': 'Haalt een agent achterhaalde wensen terug?',
      'cefr-loop': 'Wanneer is een tekst eenvoudig genoeg?',
      'plan-from-issue': 'Hoe wordt een issue een plan?',
    },
  },
  stage: { title: 'Op het podium', all: 'Alle talks', with: 'met' },
  written: 'Geschreven bij INNOQ',
  projects: {
    title: 'Eén kaart, vijf projecten.',
    items: {
      'lifeline-hub': 'Leidt de lopende inzet, ook zonder internet.',
      bereitstand: 'Draagt het dagelijks werk van een eenheid, voor en na de inzet.',
      einsatzzeichen: 'Tactische tekens volgens regels, als bibliotheek en bouwdoos.',
      flugmappe: 'Checklists, weer en risico voor dronevluchten.',
      suchlage: 'Brengt het beeld van de drone in het commandovoertuig.',
    },
    beta: 'Bèta',
    trial: 'in test',
    all: 'Alle projecten',
  },
  blog: { title: 'Laatst geschreven', all: 'Naar de blog' },
  contact: {
    title: 'Schrijf me.',
    text: 'Over AI in producten, over software voor vrijwilligers, of als je iets hiervan wilt proberen.',
    about: 'Meer over mij',
  },
};
