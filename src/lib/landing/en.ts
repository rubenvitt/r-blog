import type { LandingCopy } from './de';

export const en: LandingCopy = {
  title: 'Ruben Vitt: dependable AI systems and software for volunteers',
  description:
    'I’m Ruben, a consultant at INNOQ and a civil protection volunteer. This is about AI in products, about Lifeline Hub, Bereitstand and einsatzzeichen, and about when you can rely on software.',
  aiNote:
    'The text of this page was created with generative AI and translated from the German original.',
  search: {
    title: 'Someone is missing. It is slowly getting dark.',
    lead: 'Imagine a search for a missing person. A drone hovers above the woods. In the command vehicle, the incident commander wants to see what the drone sees.',
    jump: 'Go straight to',
    work: ['Work', 'AI you can rely on'],
    projects: ['Projects', 'Lifeline Hub, Bereitstand, einsatzzeichen'],
    blog: ['Blog', 'What went well and what didn’t'],
  },
  intro: {
    title: 'I’m Ruben.',
    text: [
      'I’m a software developer and a civil protection volunteer. To get the drone’s view into the command vehicle, I’m building Suchlage in my spare time. It is still being tested.',
      'At work, I advise teams at INNOQ that bring AI into their products. That sounds far away from the woods. The question behind it is the same: can you rely on it?',
    ],
    link: 'See Suchlage',
  },
  paper: {
    title: 'Paper doesn’t fly.',
    text: [
      'Every drone flight starts with paperwork: weather, risk, checklists. The folder stayed in the vehicle while the flying often happened dozens of metres away. And paper can’t work out how strong the wind is at 120 metres.',
      'That became Flugmappe. It lives on your phone, does the maths and works without a network.',
    ],
    link: 'Open Flugmappe',
    read: 'The story behind it',
  },
  evenings: {
    title: 'Three evenings, three tools.',
    text: [
      'Flugmappe, anonymous feedback after training evenings, file sharing. AI wrote the code, I described what should come out at the end. All three went into use.',
    ],
    read: 'Read Three evenings, three tools',
  },
  building: {
    title: 'Building was the easy part.',
    text: [
      'Half a year later there were nine small apps. Each with its own database, its own pipeline and its own backup. Or none at all.',
      'Then downloads started to hang, and the health check stayed green the whole time. It checked whether the app answered. Nobody had asked it whether the app could do what people opened it for.',
    ],
    read: 'What running it taught me',
  },
  bereitstand: {
    title: 'Nine became one.',
    text: [
      'Bereitstand is a web suite for the everyday work of a volunteer unit: supplies, vehicles, equipment, training evenings. One login and one interface for the time before and after an operation.',
    ],
    link: 'Go to Bereitstand',
    shot: 'The Bereitstand interface',
  },
  offline: {
    title: 'And when the network is gone?',
    text: [
      'During an operation, nothing may depend on having a signal. Lifeline Hub is incident command support in a single file. Situation, units and the incident log run in the command vehicle, without internet.',
      'A first beta for briefed testers has been available since December 2026.',
    ],
    link: 'Go to Lifeline Hub',
    shot: 'The Lifeline Hub interface',
  },
  signs: {
    title: 'Signs everyone reads the same way.',
    text: [
      'On a situation map, every sign stands for something: who is there, with what and what for. einsatzzeichen composes the German tactical signs from rules instead of collecting pictures. Build one and it lands on the map.',
    ],
    link: 'Go to einsatzzeichen',
    who: 'Who',
    what: 'What',
    task: 'Task',
    organizations: {
      hilfsorganisation: 'Relief organisation',
      feuerwehr: 'Fire service',
      thw: 'THW',
      polizei: 'Police',
      'fuehrung-leitung': 'Command',
    },
    kinds: { formation: 'Unit', 'vehicle-land': 'Vehicle', person: 'Person', post: 'Post' },
    tasks: {
      none: 'none',
      reconnaissance: 'Reconnaissance',
      'biological-location': 'Search with dogs',
      'medical-service': 'Medical service',
      care: 'Welfare',
      'fire-fighting': 'Firefighting',
      recovery: 'Rescue',
    },
  },
  work: {
    title: 'The same question at work.',
    text: [
      'An AI feature can report green everywhere and still do the wrong thing. At INNOQ, Michael Seel and I built up the topic of AI Product Engineering: AI leaves the chat window and becomes part of the product logic.',
    ],
    steps: [
      [
        'Contract',
        'Prompt, schema, model, tools and eval set belong together and share one version.',
      ],
      ['Model', 'It makes suggestions. The code keeps control of the flow.'],
      ['Tools', 'They may only do what the code allows.'],
      ['Evals', 'They run in CI, on every change.'],
      ['Approval', 'Where it gets delicate, a human decides.'],
    ],
    link: 'AI Product Engineering',
    profile: 'My INNOQ profile',
  },
  labs: {
    title: 'Measure it, don’t assume it.',
    text: 'Small experiments and demos on questions I run into in projects. The source is open every time.',
    items: {
      'grader-lab': 'Which eval grader finds which mistake?',
      'refund-agent': 'Did the right tool call really happen?',
      'memory-lab': 'What remains when someone deletes the chat?',
      'multi-turn-lab': 'Does an agent bring back outdated wishes?',
      'cefr-loop': 'When is a text simple enough?',
      'plan-from-issue': 'How does an issue become a plan?',
    },
  },
  stage: { title: 'On stage', all: 'All talks', with: 'with' },
  written: 'Written at INNOQ',
  projects: {
    title: 'One map, five projects.',
    items: {
      'lifeline-hub': 'Runs the operation while it lasts, even without internet.',
      bereitstand: 'Carries a unit’s everyday work, before and after an operation.',
      einsatzzeichen: 'Tactical signs from rules, as a library and a builder.',
      flugmappe: 'Checklists, weather and risk for drone flights.',
      suchlage: 'Brings the drone’s view into the command vehicle.',
    },
    beta: 'Beta',
    trial: 'being tested',
    all: 'All projects',
  },
  blog: { title: 'Recently written', all: 'Go to the blog' },
  contact: {
    title: 'Write to me.',
    text: 'About AI in products, about software for volunteers, or if you want to try any of this.',
    about: 'More about me',
  },
};
