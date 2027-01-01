import type { LandingCopy } from './de';

export const fr: LandingCopy = {
  title: 'Ruben Vitt : de l’IA dans les produits et des logiciels pour les bénévoles',
  description:
    'Je suis Ruben, consultant chez INNOQ et bénévole dans la protection civile. Tu trouveras ici mon travail avec l’IA dans les produits, mes projets et mon blog.',
  aiNote:
    'Le texte de cette page a été créé avec une IA générative et traduit de l’original allemand.',
  me: {
    title: 'Salut, moi c’est Ruben.',
    lead: 'Je suis consultant chez INNOQ et je conseille des équipes qui veulent intégrer l’IA à leurs logiciels de façon à ce qu’on puisse compter dessus. Sur mon temps libre, je suis bénévole dans la protection civile et je développe les logiciels qui nous y manquaient.',
    jump: 'Aller directement à',
    work: ['Métier', 'Conseil en IA, ateliers, conférences'],
    projects: ['Projets', 'Lifeline Hub, Bereitstand, einsatzzeichen et d’autres'],
    blog: ['Blog', 'Ce que j’apprends des deux côtés'],
  },
  work: {
    title: 'Au travail, je conseille des clients sur l’IA et le logiciel.',
    text: [
      'Avant de recommander quoi que ce soit, je regarde ce qui existe déjà et ce qui coince. Ensuite, on voit ensemble où l’IA aide vraiment et ce que cela change pour l’architecture. Si un logiciel classique suffit, je le dis aussi.',
      'Quand on passe à la réalisation, j’aide à faire de la démo quelque chose qui fonctionne au quotidien. Avec Michael Seel, j’ai développé pour cela le sujet AI Product Engineering chez INNOQ. Nous animons aussi des ateliers.',
      'En interne, je cherche comment l’IA peut nous aider à entretenir nos connaissances et à les retrouver.',
    ],
    link: 'AI Product Engineering',
    profile: 'Mon profil chez INNOQ',
  },
  talks: {
    title: 'Où me rencontrer',
    all: 'Toutes les conférences',
    with: 'avec',
  },
  run: {
    title: 'Voilà comment je m’y prends.',
    text: [
      'Le modèle peut proposer la suite. C’est le code autour qui décide si elle a vraiment lieu, et une personne quand c’est délicat. Pour moi, ces cinq éléments en font partie :',
    ],
    steps: [
      ['Contrat', 'Prompt, schéma, modèle, outils et évals reçoivent ensemble une version.'],
      ['Modèle', 'Il fait des propositions. Le code pilote le déroulement.'],
      ['Outils', 'Ce qu’un outil a le droit de faire est écrit dans le code, pas dans le prompt.'],
      ['Évals', 'Elles tournent dans la CI à chaque modification.'],
      ['Validation', 'Pour les actions délicates, le système attend une personne.'],
    ],
    read: 'Ce que contient un tel contrat',
  },
  volunteer: {
    title: 'Après le travail, je suis dans la protection civile.',
    text: [
      'J’y suis bénévole dans le groupe Information et communication. Pour beaucoup de nos besoins, rien ne convenait ou c’était trop cher. Alors j’ai commencé à le développer moi-même le soir, avec l’IA.',
      'À un moment, neuf petites applis tournaient, et je devais m’occuper des neuf. Dans l’une d’elles, les téléchargements s’interrompaient pendant que la surveillance restait tranquillement au vert. J’ai compris qu’il fallait que je m’y prenne autrement.',
    ],
    first: 'Trois soirées, trois outils',
    later: 'Ce que l’exploitation m’a appris',
  },
  bereitstand: {
    title: 'Les neuf applis sont devenues Bereitstand.',
    text: [
      'Matériel, véhicules, appareils et soirées de formation se trouvent maintenant dans une seule application, et on ne se connecte qu’une fois. Bereitstand est fait pour tout ce qu’une unité de bénévoles a à faire avant et après une intervention.',
    ],
    link: 'Vers Bereitstand',
    shot: 'Interface de Bereitstand',
  },
  offline: {
    title: 'Pendant l’intervention, il y a Lifeline Hub.',
    text: [
      'Dans le véhicule de commandement, je ne peux pas compter sur internet. C’est pourquoi Lifeline Hub est un seul fichier qu’on copie sur l’ordinateur et qu’on lance. La carte, l’aperçu des moyens et le journal d’intervention fonctionnent alors aussi sans réseau.',
      'Depuis décembre 2026, il existe une bêta pour des personnes formées à son utilisation.',
    ],
    link: 'Vers Lifeline Hub',
    shot: 'Interface de Lifeline Hub',
  },
  signs: {
    title: 'Ici, tu peux composer tes propres signes tactiques.',
    text: [
      'Les secours allemands s’en servent sur leurs cartes. On les trouve surtout sous forme de collections d’images toutes faites, et il manque alors la combinaison dont on a besoin. einsatzzeichen les compose à partir d’une description. Essaie, ton signe apparaît sur la carte.',
    ],
    link: 'Vers einsatzzeichen',
    who: 'Qui',
    what: 'Quoi',
    task: 'Mission',
    organizations: {
      hilfsorganisation: 'Organisation de secours',
      feuerwehr: 'Pompiers',
      thw: 'THW',
      polizei: 'Police',
      'fuehrung-leitung': 'Commandement',
    },
    kinds: { formation: 'Unité', 'vehicle-land': 'Véhicule', person: 'Personne', post: 'Poste' },
    tasks: {
      none: 'aucune',
      reconnaissance: 'Reconnaissance',
      'biological-location': 'Recherche avec chiens',
      'medical-service': 'Service sanitaire',
      care: 'Prise en charge',
      'fire-fighting': 'Lutte contre l’incendie',
      recovery: 'Sauvetage',
    },
  },
  drones: {
    title: 'Et puis il y a les drones.',
    text: [
      'Avant chaque vol, il y a de la paperasse : météo, risques, listes de contrôle. Nos documents étaient dans le véhicule, et le pilote se trouvait souvent bien plus loin. Avec Flugmappe, ça se fait sur le téléphone, même sans réseau.',
      'Suchlage est déjà utilisé sur le terrain, lui aussi. Lors de la recherche d’une personne disparue, le véhicule de commandement voit ce que voit le drone.',
    ],
    link: 'Vers Flugmappe',
    read: 'Pourquoi le papier ne vole pas',
    suchlage: 'Suchlage sur GitHub',
  },
  labs: {
    title: 'À essayer',
    text: 'Quand une question rencontrée en projet ne me lâche pas, je construis quelque chose de petit autour. Tu peux regarder le code de chacun.',
    items: {
      'grader-lab': 'Quel évaluateur trouve quelle erreur ?',
      'refund-agent': 'L’agent a-t-il vraiment appelé le bon outil ?',
      'memory-lab': 'Que reste-t-il quand on supprime le chat ?',
      'multi-turn-lab': 'Un agent ressort-il d’anciens souhaits ?',
      'cefr-loop': 'Quand un texte est-il assez simple ?',
      'plan-from-issue': 'Comment une issue devient-elle un plan ?',
    },
  },
  projects: {
    title: 'Mes projets',
    items: {
      'lifeline-hub': 'Pour le commandement, pendant l’intervention. Même sans internet.',
      bereitstand: 'Pour tout ce qu’une unité a à faire avant et après l’intervention.',
      einsatzzeichen: 'Des signes tactiques à composer, aussi sous forme de bibliothèque.',
      flugmappe: 'Listes de contrôle, météo et évaluation des risques pour les vols de drone.',
      suchlage: 'L’image du drone dans le véhicule de commandement.',
    },
    beta: 'Bêta',
    all: 'Tous les projets',
  },
  blog: {
    title: 'Écrit récemment',
    all: 'Vers le blog',
  },
  contact: {
    title: 'N’hésite pas à m’écrire.',
    text: 'Que tu veuilles intégrer de l’IA dans ton produit, que tu cherches un logiciel pour des bénévoles ou que tu aies simplement une question.',
    about: 'En savoir plus sur moi',
  },
};
