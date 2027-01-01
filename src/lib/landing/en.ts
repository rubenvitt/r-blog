import type { LandingCopy } from './de';

export const en: LandingCopy = {
  title: 'Ruben Vitt: AI in products and software for volunteers',
  description:
    'I’m Ruben, a consultant at INNOQ and a civil protection volunteer. Here you’ll find my work with AI in products, my projects and my blog.',
  aiNote:
    'The text of this page was created with generative AI and translated from the German original.',
  me: {
    title: 'Hi, I’m Ruben.',
    lead: 'I’m a consultant at INNOQ and advise teams on building AI into their software in a way people can depend on. In my spare time I volunteer in civil protection and build the software we were missing there.',
    jump: 'Go straight to',
    work: ['Work', 'AI consulting, workshops, talks'],
    projects: ['Projects', 'Lifeline Hub, Bereitstand, einsatzzeichen and more'],
    blog: ['Blog', 'What I learn from both'],
  },
  work: {
    title: 'At work I advise clients on AI and software.',
    text: [
      'Before I recommend anything, I look at what’s already there and where it gets stuck. Then we work out together where AI really helps and what that means for the architecture. If ordinary software will do, I say so.',
      'When it comes to building, I help turn the demo into something that works day to day. Michael Seel and I set up the topic of AI Product Engineering at INNOQ for this. We run workshops on it too.',
      'Internally, I look into how AI can help us maintain our own knowledge and find it again.',
    ],
    link: 'AI Product Engineering',
    profile: 'My INNOQ profile',
  },
  talks: {
    title: 'Where you can meet me',
    all: 'All talks',
    with: 'with',
  },
  run: {
    title: 'This is how I build it.',
    text: [
      'The model may suggest what happens next. Whether it really happens is up to the code around it, and to a person when things get delicate. For me, these five things are part of it:',
    ],
    steps: [
      ['Contract', 'Prompt, schema, model, tools and evals get one version together.'],
      ['Model', 'It makes suggestions. The code runs the process.'],
      ['Tools', 'What a tool may do is written in the code, not in the prompt.'],
      ['Evals', 'They run in CI on every change.'],
      ['Approval', 'For delicate actions, the system waits for a person.'],
    ],
    read: 'What goes into such a contract',
  },
  volunteer: {
    title: 'After work, I volunteer in civil protection.',
    text: [
      'I’m in the unit for information and communication. For a lot of what we needed, there was nothing that fit, or it was too expensive. So I started building it myself in the evenings, with AI.',
      'At some point nine small apps were running, and I got to look after all nine. In one of them downloads kept breaking off while the monitoring happily stayed green. That’s when I knew I had to do this differently.',
    ],
    first: 'Three evenings, three tools',
    later: 'What I learned from running them',
  },
  bereitstand: {
    title: 'The nine apps became Bereitstand.',
    text: [
      'Supplies, vehicles, equipment and training evenings now live in one application, and you only sign in once. Bereitstand is meant for everything a volunteer unit has to do before and after an operation.',
    ],
    link: 'Go to Bereitstand',
    shot: 'The Bereitstand interface',
  },
  offline: {
    title: 'During an operation, there’s Lifeline Hub.',
    text: [
      'In the command vehicle I can’t count on having internet. That’s why Lifeline Hub is a single file you copy to a computer and start. The situation map, the overview of units and the incident log then work without a network, too.',
      'Since December 2026 there has been a beta for briefed testers.',
    ],
    link: 'Go to Lifeline Hub',
    shot: 'The Lifeline Hub interface',
  },
  signs: {
    title: 'You can build your own tactical signs here.',
    text: [
      'Germany’s emergency services use them on situation maps. They usually come as a collection of finished pictures, and the one combination you need is missing. einsatzzeichen puts them together from a description. Try it, your sign lands on the map.',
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
  drones: {
    title: 'And then there are the drones.',
    text: [
      'Every drone flight starts with paperwork: weather, risk, checklists. Our folder was in the vehicle, and the pilot was often standing quite a way off. With Flugmappe you do it on your phone, even without a network.',
      'Suchlage is already in use as well. When we search for a missing person, it lets the command vehicle see what the drone sees.',
    ],
    link: 'Go to Flugmappe',
    read: 'Why paper doesn’t fly',
    suchlage: 'Suchlage on GitHub',
  },
  labs: {
    title: 'Things to try',
    text: 'When a question from a project won’t let go of me, I build something small around it. You can look at the code of all of them.',
    items: {
      'grader-lab': 'Which eval grader finds which mistake?',
      'refund-agent': 'Did the agent really call the right tool?',
      'memory-lab': 'What remains when someone deletes the chat?',
      'multi-turn-lab': 'Does an agent dig up old wishes again?',
      'cefr-loop': 'When is a text simple enough?',
      'plan-from-issue': 'How does an issue become a plan?',
    },
  },
  projects: {
    title: 'My projects',
    items: {
      'lifeline-hub':
        'For incident command while the operation is running. Works without internet.',
      bereitstand: 'For everything a unit has to do before and after an operation.',
      einsatzzeichen: 'Tactical signs to put together yourself, also as a library.',
      flugmappe: 'Checklists, weather and risk assessment for drone flights.',
      suchlage: 'The drone’s view in the command vehicle.',
    },
    beta: 'Beta',
    all: 'All projects',
  },
  blog: {
    title: 'Recently written',
    all: 'Go to the blog',
  },
  contact: {
    title: 'Feel free to write to me.',
    text: 'Whether you want to build AI into your product, need software for volunteers or just have a question.',
    about: 'More about me',
  },
};
