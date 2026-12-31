import type { LandingCopy } from './de';

export const fr: LandingCopy = {
  title: 'Ruben Vitt : des systèmes d’IA fiables et des logiciels pour le bénévolat',
  description:
    'Je suis Ruben, consultant chez INNOQ et bénévole dans la protection civile. Ici, il est question d’IA dans les produits, de Lifeline Hub, Bereitstand et einsatzzeichen, et de savoir quand on peut se fier à un logiciel.',
  aiNote:
    'Le texte de cette page a été créé avec une IA générative et traduit de l’original allemand.',
  search: {
    title: 'Une personne a disparu. La nuit tombe peu à peu.',
    lead: 'Imagine la recherche d’une personne disparue. Un drone survole la forêt. Dans le véhicule de commandement, la direction des opérations veut voir ce que voit le drone.',
    jump: 'Aller directement à',
    work: ['Métier', 'Une IA à laquelle on peut se fier'],
    projects: ['Projets', 'Lifeline Hub, Bereitstand, einsatzzeichen'],
    blog: ['Blog', 'Ce qui a marché et ce qui a raté'],
  },
  intro: {
    title: 'Je suis Ruben.',
    text: [
      'Je suis développeur et bénévole dans la protection civile. Pour que l’image du drone arrive jusqu’au véhicule de commandement, je construis Suchlage sur mon temps libre. C’est encore à l’essai.',
      'Chez INNOQ, je conseille des équipes qui intègrent l’IA dans leurs produits. Cela semble loin de la forêt. La question reste la même : peut-on s’y fier ?',
    ],
    link: 'Voir Suchlage',
  },
  paper: {
    title: 'Le papier ne vole pas.',
    text: [
      'Avant chaque vol de drone, il faut documenter : météo, risques, listes de contrôle. Les dossiers restaient dans le véhicule, alors qu’on volait souvent à des dizaines de mètres de là. Et le papier ne calcule pas la force du vent à 120 mètres d’altitude.',
      'C’est devenu Flugmappe. Elle tient dans le téléphone, fait les calculs et marche aussi sans réseau.',
    ],
    link: 'Ouvrir Flugmappe',
    read: 'L’histoire derrière',
  },
  evenings: {
    title: 'Trois soirées, trois outils.',
    text: [
      'Flugmappe, des retours anonymes après les soirées de formation, le partage de fichiers. L’IA a écrit le code, j’ai décrit le résultat attendu. Les trois ont été mis en service.',
    ],
    read: 'Lire Trois soirées, trois outils',
  },
  building: {
    title: 'Construire, c’était la partie facile.',
    text: [
      'Six mois plus tard, neuf petites applications tournaient. Chacune avec sa base de données, son pipeline et sa sauvegarde. Ou pas de sauvegarde du tout.',
      'Puis les téléchargements se sont bloqués, et le health check est resté vert tout du long. Il vérifiait que l’application répondait. Personne ne lui avait demandé si elle faisait ce pour quoi on l’ouvre.',
    ],
    read: 'Ce que l’exploitation m’a appris',
  },
  bereitstand: {
    title: 'De neuf à une seule.',
    text: [
      'Bereitstand est une suite web pour le quotidien d’une unité bénévole : matériel, véhicules, appareils, soirées de formation. Un seul compte et une seule interface pour le temps avant et après l’intervention.',
    ],
    link: 'Vers Bereitstand',
    shot: 'Interface de Bereitstand',
  },
  offline: {
    title: 'Et quand le réseau tombe ?',
    text: [
      'Pendant une intervention, rien ne doit dépendre du réseau. Lifeline Hub est une aide au commandement en un seul fichier. Situation, moyens et main courante tournent dans le véhicule de commandement, sans internet.',
      'Une première bêta existe depuis décembre 2026 pour des testeurs formés.',
    ],
    link: 'Vers Lifeline Hub',
    shot: 'Interface de Lifeline Hub',
  },
  signs: {
    title: 'Des signes que tout le monde lit pareil.',
    text: [
      'Sur une carte de situation, chaque signe veut dire quelque chose : qui est là, avec quoi et pour quoi faire. einsatzzeichen compose les signes tactiques allemands à partir de règles au lieu de collectionner des images. Compose le tien, il se place sur la carte.',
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
  work: {
    title: 'La même question au travail.',
    text: [
      'Une fonction d’IA peut afficher du vert partout et faire quand même ce qu’il ne faut pas. Chez INNOQ, j’ai construit avec Michael Seel le thème AI Product Engineering : l’IA quitte la fenêtre de chat et entre dans la logique du produit.',
    ],
    steps: [
      [
        'Contrat',
        'Prompt, schéma, modèle, outils et jeu d’évals vont ensemble et partagent une version.',
      ],
      ['Modèle', 'Il propose. Le code garde la main sur le déroulement.'],
      ['Outils', 'Ils ne font que ce que le code leur permet.'],
      ['Évals', 'Elles tournent dans la CI, à chaque modification.'],
      ['Validation', 'Quand c’est délicat, un humain décide.'],
    ],
    link: 'AI Product Engineering',
    profile: 'Mon profil chez INNOQ',
  },
  labs: {
    title: 'Mesurer plutôt que croire.',
    text: 'De petites expériences et démos sur des questions que je rencontre en projet. Le code est ouvert à chaque fois.',
    items: {
      'grader-lab': 'Quel évaluateur trouve quelle erreur ?',
      'refund-agent': 'Le bon appel d’outil a-t-il vraiment eu lieu ?',
      'memory-lab': 'Que reste-t-il quand on supprime le chat ?',
      'multi-turn-lab': 'Un agent ressort-il des souhaits dépassés ?',
      'cefr-loop': 'Quand un texte est-il assez simple ?',
      'plan-from-issue': 'Comment une issue devient-elle un plan ?',
    },
  },
  stage: { title: 'Sur scène', all: 'Toutes les conférences', with: 'avec' },
  written: 'Écrit chez INNOQ',
  projects: {
    title: 'Une carte, cinq projets.',
    items: {
      'lifeline-hub': 'Conduit l’intervention en cours, même sans internet.',
      bereitstand: 'Porte le quotidien d’une unité, avant et après l’intervention.',
      einsatzzeichen: 'Des signes tactiques à partir de règles, en bibliothèque et en atelier.',
      flugmappe: 'Listes de contrôle, météo et risques pour les vols de drone.',
      suchlage: 'Amène l’image du drone dans le véhicule de commandement.',
    },
    beta: 'Bêta',
    trial: 'à l’essai',
    all: 'Tous les projets',
  },
  blog: { title: 'Écrit récemment', all: 'Vers le blog' },
  contact: {
    title: 'Écris-moi.',
    text: 'Pour parler d’IA dans les produits, de logiciels pour le bénévolat, ou si tu veux essayer quelque chose.',
    about: 'En savoir plus sur moi',
  },
};
