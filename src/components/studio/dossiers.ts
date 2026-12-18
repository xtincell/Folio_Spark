// Every step is tied to a specific file. Captions distinguish simulated applications from masters.
type Copy = [string, string];
export type Frame = { src: string; title: Copy; note: Copy; simulated: boolean };
export type Dossier = {
  slug: string;
  name: string;
  cover: string;
  coverLabel: Copy;
  sourceLabel: Copy;
  question: Copy;
  field: Copy;
  frames: Frame[];
  accent: string;
};
function dossier(
  slug: string,
  name: string,
  cover: string,
  accent: string,
  field: Copy,
  question: Copy,
  items: [string, Copy, Copy][],
  sourceLabel?: Copy,
): Dossier {
  const asset = (id: string) =>
    id.startsWith('/')
      ? id
      : id.startsWith('@')
        ? '/scenes/' + slug + '-' + id.slice(1) + '.webp'
        : '/work/cases/' + slug + '/' + id + '.webp';
  return {
    slug,
    name,
    cover: asset(cover),
    coverLabel: sourceLabel ?? ['Mise en situation', 'Presentation mockup'],
    sourceLabel: sourceLabel ?? ['Original', 'Source'],
    accent,
    field,
    question,
    frames: items.map(([id, title, note]) => ({
      src: asset(id),
      title,
      note,
      simulated:
        id.startsWith('@') ||
        id === '/shinkiro/visuels/abidjan.webp' ||
        id.startsWith('/studio/') ||
        id.startsWith('/folio-planches/') ||
        (slug === 'friesland-campina' && id === '13') ||
        (slug === 'kof-festival' && ['03', '05'].includes(id)) ||
        (slug === 'tcg-bonnet-rouge' && id === 'hero') ||
        (slug === 'robuste-packaging' && id === 'hero'),
    })),
  };
}
export const shinkiroStudies = dossier(
  'shinkiro',
  'Shinkiro',
  'atelier',
  '#ffbc38',
  ['Direction de la création · UPgraders', 'Creative direction · UPgraders'],
  [
    'Que doit savoir l’équipe avant de décliner une campagne ?',
    'What does the team need to know before adapting a campaign?',
  ],
  [
    [
      'phase-method',
      ['Le brief.', 'The brief.'],
      [
        'Je pars du diagnostic de marque mené avec la méthode ADVE. La Fusée en conserve la trace. Dans le brief, je précise ce qui permettra de juger la création.',
        'I start with a brand assessment using the ADVE method. La Fusée keeps the findings. In the brief, I spell out how we’ll judge the work.',
      ],
    ],
    [
      'phase-company',
      ['Les marchés.', 'The markets.'],
      [
        'Avec l’équipe d’UPgraders, je distingue ce qui doit rester commun à tous les pays et ce qui peut varier dans la langue, le produit, la marque ou les mentions légales.',
        'With the UPgraders team, I define what stays the same across markets and where language, product, branding or legal copy can change.',
      ],
    ],
    [
      'phase-execution',
      ['La production.', 'Production.'],
      [
        'Galahad coordonne les agents qui peuvent prendre en charge des recherches. Je garde la responsabilité de choisir la piste à produire et d’en expliquer les raisons à l’équipe.',
        'Galahad coordinates agents that can take on research. I’m responsible for choosing the creative direction and explaining that choice to the team.',
      ],
    ],
    [
      'phase-tools',
      ['La revue.', 'The review.'],
      [
        'Dans La Barre, je retrouve la version à examiner avec le brief et les retours du client. Si le prix change sur une seule affiche, je peux rattacher la correction à cette affiche.',
        'In La Barre, I see the version under review alongside the brief and client feedback. If a price changes on a single poster, I can attach that correction to just that poster.',
      ],
    ],
  ],
  ['Étude de l’atelier', 'Workshop study'],
);

export const dossiers: Dossier[] = [
  {
    ...dossier(
      'shinkiro',
      'Shinkiro',
      'atelier',
      '#ff724e',
      ['Direction de la création · UPgraders', 'Creative direction · UPgraders'],
      [
        'Comment décliner une même idée dans trois pays ?',
        'How do you adapt one idea for three markets?',
      ],
      [
        [
          '/shinkiro/visuels/abidjan.webp',
          ['Changer de moment.', 'A new occasion.'],
          [
            'Orvelle, marque fictive de notre démonstration, est associée au déjeuner. Le brief déplace la boisson vers le matin. À Abidjan, j’imagine cette première rencontre dans la rue.',
            'Orvelle, the fictional brand in our demo, is a lunchtime drink. The brief moves it to the morning. In Abidjan, I picture that first encounter on the street.',
          ],
        ],
        [
          '/shinkiro/visuels/orvelle/kv-master.jpg',
          ['Garder la lumière.', 'Keep the light.'],
          [
            'Le rayon oblique évoque une fenêtre au réveil. Avec la canette et le citron, il donne aux équipes un point de départ commun pour les affiches et les réseaux sociaux.',
            'A shaft of light suggests a window at daybreak. Together with the can and lime, it gives the teams a common starting point for outdoor and social.',
          ],
        ],
        [
          'marches',
          ['Revenir au brief.', 'Back to the brief.'],
          [
            'Au Ghana, seule la référence produit devait changer. L’équipe a aussi traduit le titre. Dans La Barre, je peux isoler cet écart et demander une décision.',
            'Only the product line was meant to change in Ghana. The team translated the headline too. La Barre lets me flag that change for a decision.',
          ],
        ],
        [
          'bat',
          ['Autoriser l’impression.', 'Sign off on print.'],
          [
            'Les deux affiches ont le même visuel. La Côte d’Ivoire a signé son bon à tirer. Le Sénégal doit encore signer le sien. Les deux dossiers restent distincts.',
            'Both posters use the same artwork. Côte d’Ivoire has signed off on print. Senegal still needs to sign. The two approvals stay separate.',
          ],
        ],
      ],
      ['Démonstration Orvelle', 'Orvelle demo'],
    ),
    coverLabel: ['Étude de l’atelier', 'Workshop study'],
  },
  dossier(
    'neo-kinara',
    'NEO-KINARA',
    '/medias-wiki/projets/neo-kinara/03.webp',
    '#ffcf87',
    ['Le Tambour des Égun · Jeu de rôle', 'Le Tambour des Égun · Role-playing game'],
    [
      'Comment donner autant de poids à la parole qu’à un combat ?',
      'How can words carry as much weight as a fight?',
    ],
    [
      [
        '/medias-wiki/projets/neo-kinara/03.webp',
        ['Habiter la ville.', 'Living in the city.'],
        [
          'Dans cette recherche, la capuche blanche et la broderie dorée prennent la lumière de la rue. Le personnage porte l’histoire du monde avant que le griot en dise un mot.',
          'In this study, a white hood and golden embroidery catch the street light. The character carries the history of the world before the griot speaks.',
        ],
      ],
      [
        '/medias-wiki/projets/neo-kinara/05.webp',
        ['Écrire son geste.', 'Write an action.'],
        [
          'Dans la rue, on peut négocier, interroger un témoin ou choisir de repartir. Le joueur formule lui-même ce qu’il tente. Le griot interprète le geste à partir de ce que le monde sait déjà.',
          'In the street you can negotiate, question a witness or leave. Players describe what they want to try. The griot interprets the action in light of what the world already knows.',
        ],
      ],
      [
        '/medias-wiki/projets/neo-kinara/06.webp',
        ['Garder la mémoire.', 'Keeping memories.'],
        [
          'Au centre de cette maquette, la scène en cours. Autour, les liens, les quêtes et la progression du récit. Ce sont les traces que je veux laisser au joueur pour qu’il retrouve le fil de sa partie.',
          'This concept places the scene at the centre, surrounded by relationships, quests and narrative progress. Those are the traces I want players to find when they return to their story.',
        ],
      ],
    ],
    ['Recherche visuelle', 'Concept art'],
  ),
  dossier(
    'friesland-campina',
    'Bonnet Rouge & Peak',
    '@02',
    '#ff6541',
    ['Campagnes · MATANGA', 'Campaigns · MATANGA'],
    [
      'Comment raconter une journée de jeûne en une seule image ?',
      'How do you tell the story of a day of fasting in a single image?',
    ],
    [
      [
        '@02',
        ['Une table, deux heures.', 'One table, two times.'],
        [
          'À gauche, le café du sahur. À droite, le bol de l’iftar. La lumière change au milieu de la table. Le même geste, verser le lait, fait tenir les deux repas dans une seule scène.',
          'On the left, coffee at sahur. On the right, a bowl at iftar. The light shifts halfway across the table. Pouring milk brings both meals into the same scene.',
        ],
      ],
      [
        '@hero',
        ['Changer de marché.', 'A different market.'],
        [
          'Pour Peak au Somaliland, les mains gardent leur place. La boîte, la langue et les couleurs changent. On peut comparer les deux affiches sans perdre le fil du geste.',
          'For Peak in Somaliland, the hands stay in place. The tin, language and colours change. The same gesture carries the idea between markets.',
        ],
      ],
      [
        '12',
        ['Se rapprocher.', 'Move closer.'],
        [
          'Sur l’affiche verticale de l’offre en Côte d’Ivoire, le regard de l’enfant et le geste de présentation prennent le relais. La boîte se retrouve à hauteur du visage.',
          'On the vertical promotion in Côte d’Ivoire, the child’s gaze and the act of presenting the product take over. The tin sits at face level.',
        ],
      ],
      [
        '13',
        ['Passer en rayon.', 'On the shop floor.'],
        [
          'La tête de gondole reprend le portrait sur ses deux côtés. De face, la place centrale revient aux produits. Le support impose sa propre hiérarchie.',
          'The endcap repeats the portrait on both sides. Seen from the front, the products take centre stage. The fixture sets the hierarchy.',
        ],
      ],
    ],
  ),
  dossier(
    'kof-festival',
    'Kamer Otaku Festival',
    '@hero',
    '#b5df83',
    ['Identité · UPgraders', 'Identity · UPgraders'],
    [
      'Comment passer de la photo d’un festival à la direction de son univers ?',
      'What changes when the festival photographer becomes its art director?',
    ],
    [
      [
        '/work/galerie-pixieset/01-kof-festival-2024.jpg',
        ['Au milieu du public.', 'Inside the crowd.'],
        [
          'J’ai photographié la première édition du KOF. À partir de la deuxième, j’en ai pris la direction artistique. Ici, un instant du reportage de 2024.',
          'I photographed the first KOF and took on art direction from the second edition. This photograph is from the 2024 festival.',
        ],
      ],
      [
        '@hero',
        ['Faire entrer dans la fiction.', 'Step into fiction.'],
        [
          'Sur l’affiche Miss & Master de 2025, deux silhouettes se découpent devant un signe lumineux. À l’échelle de la rue, cette lumière attire l’œil avant qu’on distingue les tenues.',
          'In the 2025 Miss & Master poster, two figures stand against a glowing sign. At street scale the light catches your eye before you notice the clothes.',
        ],
      ],
      [
        '03',
        ['Franchir le seuil.', 'Walk through the gate.'],
        [
          'À l’entrée imaginée pour les cinq ans, la porte devient un repère physique. Le nom du festival se lit au-dessus du public.',
          'In this entrance concept for the fifth anniversary, the gate becomes a physical landmark, with the festival name above the crowd.',
        ],
      ],
      [
        '05',
        ['Tenir dans la poche.', 'Pocket size.'],
        [
          'Sur les pass, c’est la couleur qui doit permettre de trier rapidement les accès. Le talon garde une zone distincte pour le contrôle.',
          'On the passes, colour helps people distinguish access tiers quickly. The stub keeps a dedicated area for checks.',
        ],
      ],
    ],
  ),
  dossier(
    'spawt',
    'SPAWT',
    '@android-le-cha',
    '#ffbf3b',
    ['Identité & produit · Abidjan', 'Identity & product · Abidjan'],
    [
      'Qu’est-ce qu’on regarde juste avant de choisir où manger ?',
      'What do you look for just before choosing where to eat?',
    ],
    [
      [
        '@android-entree',
        ['Entrer dans la Bande.', 'Join the Bande.'],
        [
          'Le chat accueille le visiteur avec une promesse très locale, « Plus jamais goumin d’un spot ». C’est la voix de SPAWT avant le premier écran de recherche.',
          'The cat greets visitors with an Ivorian promise, “Plus jamais goumin d’un spot” — no more heartbreak over a disappointing spot. The brand speaks before search begins.',
        ],
      ],
      [
        '@android-le-cha',
        ['Est-ce dans mes moyens ?', 'Can I afford it?'],
        [
          'Sur la fiche de Le Cha, le quartier et le budget sont visibles dès l’arrivée. On peut écarter une adresse avant de parcourir tous les plats.',
          'Location and budget are visible as soon as Le Cha’s profile opens. You can rule a place out before reading all the dishes.',
        ],
      ],
      [
        '@android-menu',
        ['Regarder la carte.', 'Check the menu.'],
        [
          'Le budget est une indication. Le menu donne ensuite un prix en F CFA pour chaque plat. La fiche du restaurant reste accessible en haut.',
          'A budget is an estimate. The menu shows the price of each dish in CFA francs, with the restaurant still accessible at the top.',
        ],
      ],
      [
        '@android-avis',
        ['À qui se fier ?', 'Whose advice matters?'],
        [
          'Le détail d’un avis sépare la cuisine, le cadre et le service. Un même restaurant peut convenir pour son assiette et moins pour un rendez-vous.',
          'Each review separates food, setting and service. A place with a great dish might be the wrong pick for a date.',
        ],
      ],
    ],
  ),
  dossier(
    'goodlocs',
    'Goodlocs',
    '/studio/goodlocs-still-life.webp',
    '#edbb65',
    ['Soin · Packaging', 'Haircare · Packaging'],
    [
      'Comment distinguer trois gestes de soin dans une gamme presque noire ?',
      'How do you distinguish three routines within an almost all-black range?',
    ],
    [
      [
        '/folio-masters/ife-huile.webp',
        ['Doser.', 'Measure.'],
        [
          'Sur l’huile ife, le petit embout annonce un geste précis. La signature claire reste lisible sur le flacon noir.',
          'On the ife oil the narrow tip suggests precise application. A light signature remains visible on the black bottle.',
        ],
      ],
      [
        '/folio-masters/ife-shampoing.webp',
        ['Verser.', 'Pour.'],
        [
          'Le shampoing reprend l’écriture de l’huile. Le changement de volume et de bouchon donne une première indication sur son usage.',
          'The shampoo carries over the oil’s script. The volume and cap are the first clues to how it is used.',
        ],
      ],
      [
        '/folio-masters/ife-spray.webp',
        ['Vaporiser.', 'Spray.'],
        [
          'Le pulvérisateur modifie la silhouette de toute la gamme. Même de loin, le geste de la main est facile à imaginer.',
          'The trigger changes the outline of the range. Even from a distance it is easy to picture the gesture.',
        ],
      ],
    ],
  ),
  dossier(
    'nsia',
    'NSIA Tontines',
    '/studio/nsia-billboard.webp',
    '#ffcc45',
    ['Affichage · MATANGA', 'Outdoor · MATANGA'],
    [
      'Qui doit se reconnaître en passant devant le panneau ?',
      'Who should recognise themselves on the billboard?',
    ],
    [
      [
        '@02',
        ['Le marché.', 'The market.'],
        [
          'Le sourire, le panier et les étals situent la scène. Le fond foisonne de détails. La promesse d’assurance garde un aplat à elle.',
          'A smile, a basket and market stalls establish the scene. The background is busy, so the insurance promise has a solid field of its own.',
        ],
      ],
      [
        '@04',
        ['L’atelier.', 'The workshop.'],
        [
          'En anglais, les mots occupent différemment le cadre. Le bleu marine et le numéro de contact restent en bas du panneau.',
          'The English copy occupies a different amount of space. The navy panel and contact number stay at the bottom.',
        ],
      ],
      [
        '01',
        ['Le taxi.', 'The taxi.'],
        [
          'La vitre ouverte découpe un portrait dans l’habitacle. Cette fois, le texte se déplace sur le côté pour laisser le visage au centre de la fenêtre.',
          'The open window frames a portrait inside the car. This time the copy moves to the side so the face stays in the window.',
        ],
      ],
    ],
  ),
  dossier(
    'motion19-store',
    'Motion19',
    '@03',
    '#78c8ff',
    ['Commerce · 2025', 'Retail · 2025'],
    [
      'Un appareil, une référence, un prix. Et quand il y en a quatre ?',
      'One camera, one model, one price. What happens with four?',
    ],
    [
      [
        '@02',
        ['Une seule promesse.', 'A single promise.'],
        [
          'Pour le drone, une photo suffit à faire comprendre le point de vue. L’accroche en bas de l’image invite à lever les yeux.',
          'For the drone, one picture establishes the point of view. The headline at the bottom invites the reader to look up.',
        ],
      ],
      [
        '@03',
        ['Comparer quatre boîtiers.', 'Compare four cameras.'],
        [
          'Pendant le Black Friday, il faut comparer. Chaque référence est posée immédiatement sous le boîtier correspondant, suivie d’un prix sur fond bleu.',
          'Black Friday calls for comparison. Each model sits directly below its camera, followed by a price in blue.',
        ],
      ],
      [
        '@04',
        ['Passer de quatre à trois.', 'From four to three.'],
        [
          'Quand le nombre de références change, le dernier modèle revient au centre. La relation entre le produit, son nom et son prix ne bouge pas.',
          'With three models, the last one moves to the centre. The relationship between product, name and price stays intact.',
        ],
      ],
    ],
  ),
  dossier(
    'la-barre',
    'La Barre',
    '@02',
    '#ff9951',
    ['Produit · Shinkiro / UPgraders', 'Product · Shinkiro / UPgraders'],
    [
      'Qu’est-ce qui me manque au moment de valider une création ?',
      'What do I need when it’s time to approve a piece of work?',
    ],
    [
      [
        '@hero',
        ['Retrouver la pièce.', 'Find the asset.'],
        [
          'Le retour terrain portait sur l’effort pour atteindre la décision. Dans la galerie, je reconnais d’abord une campagne à son visuel.',
          'The feedback was about how much effort it took to reach a decision. In the gallery I recognise a campaign by its artwork first.',
        ],
      ],
      [
        '@02',
        ['Décider dans le contexte.', 'Decide in context.'],
        [
          'Dans le bureau, la pièce reste à côté du brief et des retours. Beignet Paradise, la marque fictive, permet de montrer cette revue sans exposer un échange client.',
          'At the desk, the work sits next to its brief and feedback. Beignet Paradise is a fictional brand used to show the review without exposing client conversations.',
        ],
      ],
      [
        '@03',
        ['Changer d’échelle.', 'Zoom out.'],
        [
          'Je reviens à la liste des projets pour voir ce qui reste à livrer. J’ouvre ensuite le dossier concerné pour retrouver la pièce et son historique.',
          'I return to the project list to see what’s left to deliver. From there I can open a project and find the asset and its history.',
        ],
      ],
    ],
  ),
  dossier(
    'ecobank',
    'Ecobank',
    '/studio/ecobank-window.webp',
    '#64d7ff',
    ['Prise de parole · MATANGA', 'Brand communications · MATANGA'],
    [
      'Comment garder une voix de marque quand le sujet change chaque semaine ?',
      'How do you keep a consistent voice as the subject changes every week?',
    ],
    [
      [
        'hero',
        ['Expliquer la carte.', 'Explain the card.'],
        [
          'La carte est dans la main de la cliente. Les informations se répartissent de part et d’autre de son portrait, sur fond blanc.',
          'The card is in the customer’s hand. Information sits on either side of her portrait against white.',
        ],
      ],
      [
        '02',
        ['Parler aux familles.', 'Address families.'],
        [
          'Pour la rentrée, le duo parent-enfant prend toute la largeur. Le bloc bleu accueille l’accroche dans le bas de la composition.',
          'For back-to-school, the parent and child fill the frame. A blue block holds the headline below.',
        ],
      ],
      [
        '05',
        ['Remercier.', 'Say thank you.'],
        [
          'La mosaïque de portraits permet de passer du singulier au collectif. La signature des quarante ans reste en haut.',
          'The mosaic of faces moves from an individual to a collective message. The fortieth anniversary mark stays at the top.',
        ],
      ],
    ],
  ),
  dossier(
    'cap-esterias',
    'Cap Esterias',
    '/studio/cap-esterias-editorial.webp',
    '#f6b9a5',
    ['Campagne · MATANGA', 'Campaign · MATANGA'],
    [
      'Comment photographier une boisson à travers le moment qu’elle accompagne ?',
      'How can a drink be pictured through the moment it accompanies?',
    ],
    [
      [
        'hero',
        ['L’instant.', 'The moment.'],
        [
          'Les verres qui se rejoignent donnent un centre à la scène. La lumière du soir traverse le rosé.',
          'The glasses meet at the centre of the scene. Evening light passes through the rosé.',
        ],
      ],
      [
        '02',
        ['Le cercle.', 'The circle.'],
        [
          'Un cadrage plus proche laisse la place aux regards. Le bord de mer demeure visible dans l’espace entre les visages.',
          'A closer composition brings the glances forward. The coastline is still visible between the faces.',
        ],
      ],
      [
        '03',
        ['La gamme.', 'The range.'],
        [
          'Le format panoramique ouvre un deuxième espace à droite pour aligner les bouteilles en gardant la conversation à gauche.',
          'The panoramic format gives the bottles space on the right while keeping the conversation on the left.',
        ],
      ],
    ],
  ),
  dossier(
    'robuste-packaging',
    'Robuste',
    '/studio/robuste-packaging.webp',
    '#ffd542',
    ['Packaging · MATANGA', 'Packaging · MATANGA'],
    [
      'Comment reconnaître le bon sac avant de lire l’étiquette ?',
      'How can a buyer recognise the right sack before reading the label?',
    ],
    [
      [
        '03',
        ['La silhouette.', 'The silhouette.'],
        [
          'Un lapin noir se détache du jaune. Une seule forme suffit à identifier la destination de l’aliment.',
          'A black rabbit stands out against yellow. One shape identifies the animal the feed is meant for.',
        ],
      ],
      [
        '04',
        ['Le repère.', 'The cue.'],
        [
          'Pour la volaille, le coq prend la même place. Le nom de l’espèce arrive juste après dans l’ordre de lecture.',
          'For poultry, the rooster takes the same position. The species name comes next in the reading order.',
        ],
      ],
      [
        '05',
        ['La série.', 'The series.'],
        [
          'Rose, jaune, vert. Les variantes sont plus faciles à séparer, et le bandeau Robuste reste au pied de chaque sac.',
          'Pink, yellow, green. The variants separate visually and the Robuste band stays at the foot of every sack.',
        ],
      ],
    ],
  ),
  dossier(
    'tcg-bonnet-rouge',
    'Puissance Lactée',
    'hero',
    '#ff8354',
    ['Jeu de cartes · MATANGA', 'Card game · MATANGA'],
    ['Et si la boîte de lait entrait dans le jeu ?', 'What if a tin of milk joined the game?'],
    [
      [
        '04',
        ['À table.', 'At the table.'],
        [
          'Sur l’as, la boîte de Bonnet Rouge est à portée de main. Les bords en pagne encadrent la scène comme une fenêtre.',
          'On the ace, the Bonnet Rouge tin sits within reach. The fabric border frames the scene like a window.',
        ],
      ],
      [
        '05',
        ['En cuisine.', 'In the kitchen.'],
        [
          'Sur le valet, la préparation prend le dessus. On retrouve la boîte sur le plan de travail. Les angles gardent la valeur lisible.',
          'On the jack, cooking takes over. The tin is on the counter and the card value stays clear at the corners.',
        ],
      ],
      [
        '02',
        ['Dans la main.', 'In the hand.'],
        [
          'À l’échelle du paquet, le cadre rouge relie les scènes. La planche permet de vérifier comment se distinguent les personnages et les valeurs.',
          'Across the deck, a red frame connects the scenes. The sheet shows how characters and card values differ.',
        ],
      ],
    ],
  ),
];
export const findDossier = (slug: string) => dossiers.find((d) => d.slug === slug);
