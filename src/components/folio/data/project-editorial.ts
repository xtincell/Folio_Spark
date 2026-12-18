import type { Bi } from '@/lib/i18n';

/** Editorial layer, separate from the generated project catalogue.
 * The notes describe decisions visible in the supplied artwork, not campaign performance.
 */
export type ProjectReading = {
  slug: string;
  reason: Bi;
  title?: Bi;
  challenge?: Bi;
  choice?: Bi;
  evidence?: { src: string; caption: Bi }[];
};

export const SELECTED_PROJECTS: ProjectReading[] = [
  {
    slug: 'shinkiro',
    reason: {
      fr: 'Relier les décisions de toute une agence à l’intention de départ.',
      en: 'Connecting decisions across an agency to the original intent.',
    },
    title: { fr: 'Qu’est-ce que je valide, au juste ?', en: 'What exactly am I approving?' },
    challenge: {
      fr: 'Un client fait deux remarques sur la même affiche. La première concerne le visuel de toute la campagne. La seconde, un prix sur une seule déclinaison. Si on les range dans une liste de corrections, comment savoir quelles pièces reprendre ?',
      en: 'A client makes two comments on one poster. The first concerns the image used across the campaign. The second is about a price on one version. In a list of corrections, how do you tell which assets need reworking?',
    },
    choice: {
      fr: 'Dans La Barre, j’ai choisi de garder les mots du client et de rattacher chaque remarque aux pièces concernées. Au moment de trancher, j’ai la version sous les yeux, le brief à droite et un nom en face du projet.',
      en: 'In La Barre I kept the client’s exact words and tied each comment to the affected assets. When it’s time to decide, the version is in front of me, the brief is on the right and the person responsible is identified.',
    },
    evidence: [
      {
        src: '/work/cases/shinkiro/portail-la-barre.webp',
        caption: {
          fr: 'Portail Shinkiro · Le passage du diagnostic à la revue, puis à la production.',
          en: 'Shinkiro portal · Moving from diagnosis to review and then to production.',
        },
      },
      {
        src: '/work/cases/la-barre/02.webp',
        caption: {
          fr: 'La Barre · Revue de la piste « Le produit roi » pour Beignet Paradise.',
          en: 'La Barre · Reviewing the “Le produit roi” direction for Beignet Paradise.',
        },
      },
    ],
  },
  {
    slug: 'neo-kinara',
    reason: { fr: 'Faire de la parole un geste de jeu.', en: 'Making speech a playable action.' },
    title: {
      fr: 'Le joueur improvise. Le griot se souvient.',
      en: 'The player improvises. The griot remembers.',
    },
    challenge: {
      fr: 'Comment écrire une histoire dont je ne connais pas la prochaine réplique ? Si le joueur préfère demander justice à un ancien plutôt que défier son adversaire, le récit doit savoir quoi faire de cette parole.',
      en: 'How do you write a story when you don’t know the next line? If a player asks an elder for justice instead of challenging an opponent, the story has to respond to that choice.',
    },
    choice: {
      fr: 'Je donne au griot une structure en quinze temps et je laisse au joueur le choix des mots. Le griot peut ainsi faire revenir une promesse au moment du dénouement. Le système Ngoma intervient quand le succès d’une action reste incertain.',
      en: 'I give the griot a fifteen-beat structure and leave the words to the player. That way a promise can resurface in the final scene. The Ngoma system comes into play when the outcome of an action is uncertain.',
    },
    evidence: [
      {
        src: '/medias-wiki/projets/neo-kinara/02.webp',
        caption: {
          fr: 'Référence de travail · Les quinze battements du modèle narratif Save the Cat.',
          en: 'Working reference · The fifteen beats of the Save the Cat narrative model.',
        },
      },
    ],
  },
  {
    slug: 'friesland-campina',
    reason: {
      fr: 'Tenir une marque à travers des moments de vie différents.',
      en: 'Keeping a brand recognisable across different moments in life.',
    },
    title: { fr: 'Changer de scène. Garder la marque.', en: 'A different scene. The same brand.' },
    challenge: {
      fr: 'Le partage en famille et la rentrée scolaire ne racontent pas la même chose. Les deux visuels doivent pourtant se lire comme du Bonnet Rouge.',
      en: 'Family time and going back to school tell different stories. Both visuals still need to read as Bonnet Rouge.',
    },
    choice: {
      fr: 'La scène et l’accroche changent. Le logo en haut à gauche, les boîtes mises en avant et la vague rouge et jaune en pied gardent leur place. Ces repères relient les créations sans répéter la même image.',
      en: 'The scene and headline change. The logo at the top left, the prominent tins and the red-and-yellow wave at the bottom keep their place. These cues connect the pieces without repeating the same image.',
    },
    evidence: [
      {
        src: '/work/cases/friesland-campina/03.webp',
        caption: {
          fr: 'Journée mondiale du lait : la famille et le lait occupent la scène.',
          en: 'World Milk Day: family and milk take centre stage.',
        },
      },
      {
        src: '/work/cases/friesland-campina/04.webp',
        caption: {
          fr: 'Rentrée scolaire : les mêmes repères de marque dans un autre contexte.',
          en: 'Back to school: the same brand cues in a different setting.',
        },
      },
    ],
  },
  {
    slug: 'kof-festival',
    reason: {
      fr: 'Passer du regard de photographe à la direction d’un festival.',
      en: 'Moving from photographing a festival to directing its visual identity.',
    },
    title: {
      fr: 'Une identité qui sert aussi à se repérer.',
      en: 'An identity that also helps people find their way.',
    },
    challenge: {
      fr: 'Le festival rassemble plusieurs activités et plusieurs niveaux de pass. L’identité doit aussi porter ces informations pratiques.',
      en: 'The festival brings together several activities and pass tiers. The identity also has to carry practical information.',
    },
    choice: {
      fr: 'Sur cette planche de pass, le logo et la structure du billet se répètent. Les couleurs et les illustrations distinguent les versions, tandis que les informations d’accès gardent leur propre zone.',
      en: 'On this pass presentation, the logo and ticket structure repeat. Colours and illustrations distinguish the versions, while access information has its own area.',
    },
    evidence: [
      {
        src: '/work/cases/kof-festival/05.webp',
        caption: {
          fr: 'Présentation des pass du cinquième anniversaire : un cadre commun, plusieurs versions.',
          en: 'Fifth-anniversary pass presentation: a shared structure with several versions.',
        },
      },
    ],
  },
  {
    slug: 'motion19-store',
    reason: {
      fr: 'Rendre une offre technique lisible dans les contenus retail.',
      en: 'Making a technical offer legible in retail content.',
    },
    title: {
      fr: 'Le produit et son prix, dans le même regard.',
      en: 'Product and price, seen together.',
    },
    challenge: {
      fr: 'Dans une publication commerciale, le matériel doit être identifiable et l’offre consultable sans chercher ailleurs dans le visuel.',
      en: 'In a retail post, the equipment needs to be identifiable and the offer readable without searching elsewhere in the image.',
    },
    choice: {
      fr: 'Chaque appareil est associé à son nom et à son prix. Le bleu isole l’information tarifaire ; la marque et les coordonnées restent sur les bords du visuel. La composition fait tenir plusieurs références sans les séparer de leur offre.',
      en: 'Each camera is paired with its name and price. Blue separates pricing from the rest; the brand and contact information stay at the edges. Several models share one composition without losing their offers.',
    },
    evidence: [
      {
        src: '/work/cases/motion19-store/03.webp',
        caption: {
          fr: 'Black Friday 2025 : quatre appareils, chacun avec sa référence et son prix.',
          en: 'Black Friday 2025: four cameras, each with its model and price.',
        },
      },
    ],
  },
  {
    slug: 'spawt',
    reason: {
      fr: 'Relier la découverte culinaire à une adresse concrète à Abidjan.',
      en: 'Connect food discovery to a real place in Abidjan.',
    },
    title: { fr: 'Du quartier à la table.', en: 'From the neighbourhood to the table.' },
    challenge: {
      fr: 'Aider à choisir une table en quelques gestes sur téléphone.',
      en: 'Help people choose a table in a few taps on their phone.',
    },
    choice: {
      fr: 'La fiche donne d’abord le quartier et le budget. Le menu permet de regarder les plats et leurs prix, puis le détail d’un avis éclaire la cuisine, le cadre et le service.',
      en: 'The profile starts with location and budget. The menu lists dishes and prices, while individual reviews cover the food, atmosphere and service.',
    },
    evidence: [
      {
        src: '/work/cases/spawt/android-menu.webp',
        caption: {
          fr: 'Dans l’application Android, le menu de Le Cha affiche les plats et leurs prix en F CFA.',
          en: 'In the Android app, Le Cha’s menu shows dishes and their prices in CFA francs.',
        },
      },
      {
        src: '/work/cases/spawt/kaiten.webp',
        caption: {
          fr: 'Sur la vitrine web mobile, la fiche de Kaiten est accessible depuis un navigateur.',
          en: 'On the mobile website, the Kaiten profile is accessible from a browser.',
        },
      },
    ],
  },
  {
    slug: 'la-barre',
    title: {
      fr: 'Que faut-il avoir sous les yeux pour trancher ?',
      en: 'What do you need in front of you to make a call?',
    },
    challenge: {
      fr: 'Quand je relis une création, j’ai besoin de la pièce et du brief. Quand je fais le point sur les engagements, j’ai besoin de voir plusieurs projets à la fois.',
      en: 'To review a piece of work I need the asset and the brief. To check commitments I need a view across projects.',
    },
    choice: {
      fr: 'J’ai séparé ces deux moments. Le bureau de revue garde le visuel au centre et les retours à portée de main. La liste des projets rend la vue d’ensemble accessible sans encombrer l’espace de revue.',
      en: 'I split these two moments. The review desk keeps the artwork in the centre with feedback close at hand. A separate project list gives an overview without crowding out the work.',
    },
    evidence: [
      {
        src: '/work/cases/la-barre/02.webp',
        caption: {
          fr: 'Le bureau de revue réunit la création, son brief et les retours.',
          en: 'The review desk brings the artwork, brief and feedback together.',
        },
      },
      {
        src: '/work/cases/la-barre/03.webp',
        caption: {
          fr: 'La liste permet de passer d’un projet à l’autre et de suivre les engagements.',
          en: 'The list lets you move between projects and monitor commitments.',
        },
      },
    ],
    reason: {
      fr: 'Transformer les gestes du directeur créatif en outil de travail.',
      en: 'Turning the creative director’s workflow into a working tool.',
    },
  },
];

const additionalReadings: ProjectReading[] = [
  {
    slug: 'goodlocs',
    reason: {
      fr: 'On reconnaît ife au premier regard. Et le soin au premier geste.',
      en: 'The lettering says ife. The gesture says which product.',
    },
    title: {
      fr: 'On reconnaît ife au premier regard. Et le soin au premier geste.',
      en: 'The lettering says ife. The gesture says which product.',
    },
    challenge: {
      fr: 'Sur le présentoir, les flacons forment une famille. Sur une publication, l’huile peut se retrouver seule, réduite à quelques centimètres. Que reste-t-il de la gamme à cette taille ?',
      en: 'The bottles sit together on display. In a social post the oil might appear alone, just a few centimetres tall. What still identifies it as part of the range?',
    },
    choice: {
      fr: 'Le nom reste en clair sur fond noir. Pour différencier les soins, la photo laisse voir le flacon en entier, jusqu’à l’embout. Même en petit, on distingue le produit qui se pulvérise de celui qui se dose goutte à goutte.',
      en: 'The name stays light against a black label. The shot includes each bottle right up to the tip. Even in a small image you can tell which product sprays and which you apply drop by drop.',
    },
    evidence: [
      {
        src: '/work/cases/goodlocs/04.webp',
        caption: {
          fr: 'Les silhouettes se détachent sur les socles blancs.',
          en: 'White plinths set off the silhouettes.',
        },
      },
      {
        src: '/work/cases/goodlocs/03.webp',
        caption: {
          fr: 'Dans l’offre promotionnelle, le flacon tient dans un seul des deux cadres.',
          en: 'In the promotional offer, the bottle fills just one of the two frames.',
        },
      },
    ],
  },
  {
    slug: 'robuste-packaging',
    reason: { fr: 'Un lapin, trois formules.', en: 'One rabbit, three formulas.' },
    title: { fr: 'Un lapin, trois formules.', en: 'One rabbit, three formulas.' },
    challenge: {
      fr: 'Une fois le sac pour lapin repéré, le choix continue. Un éleveur qui cherche la formule « Croissance » doit encore la distinguer de « Démarrage ».',
      en: 'Finding rabbit feed is only the first step. A breeder looking for the grower feed still has to distinguish it from the starter formula.',
    },
    choice: {
      fr: 'Le haut du sac répond à la première question avec la silhouette de l’animal. La seconde se joue plus bas, sous le mot « Lapin », où le nom de la formule reprend la couleur du bandeau. Le lapin garde sa place, même quand la recette change.',
      en: 'The animal at the top answers the first question. Farther down, the formula name below “Lapin” matches the colour of the band. The rabbit stays in the same place as the recipe changes.',
    },
    evidence: [
      {
        src: '/work/cases/robuste-packaging/01.webp',
        caption: {
          fr: 'Simulation des trois références pour lapin, alignées à la même échelle.',
          en: 'Mockup of all three rabbit feed options shown at the same scale.',
        },
      },
    ],
  },
  {
    slug: 'cap-esterias',
    reason: {
      fr: 'Le soleil donne sa couleur au verre.',
      en: 'The sun lends its colour to the glass.',
    },
    title: {
      fr: 'Le soleil donne sa couleur au verre.',
      en: 'The sun lends its colour to the glass.',
    },
    challenge: {
      fr: 'Sur l’affiche, les trois amies attirent le regard. Comment donner envie de goûter le rosé et permettre de retrouver la bouteille en rayon ?',
      en: 'The three friends catch your eye on the poster. How can it make you want to taste the rosé and recognise the bottle on the shelf?',
    },
    choice: {
      fr: 'La lumière du soir passe à travers les verres et reprend la teinte du vin. Le goulot rejoint le cercle des mains. Sur le packshot, la lumière devient neutre pour qu’on puisse comparer les robes et les étiquettes.',
      en: 'The evening light passes through the glasses, echoing the wine’s colour. The neck of the bottle reaches into the circle of hands. A neutral pack shot lets us compare the wines and their labels.',
    },
    evidence: [
      {
        src: '/work/cases/cap-esterias/01.webp',
        caption: {
          fr: 'L’affiche réunit le geste, le produit et la signature.',
          en: 'The toast, the product and the campaign line share the poster.',
        },
      },
      {
        src: '/work/cases/cap-esterias/04.webp',
        caption: { fr: 'Les trois bouteilles sur fond blanc.', en: 'The three bottles on white.' },
      },
    ],
  },
  {
    slug: 'ecobank',
    reason: {
      fr: 'Ce qui reste fixe quand le sujet change.',
      en: 'What stays put when the subject changes.',
    },
    title: {
      fr: 'Ce qui reste fixe quand le sujet change.',
      en: 'What stays put when the subject changes.',
    },
    challenge: {
      fr: 'Comment faire cohabiter un message aux familles, un quiz sur les retraits et la signature des quarante ans d’Ecobank Centrafrique ?',
      en: 'How can a message to families, a cash withdrawal quiz and Ecobank Central African Republic’s fortieth anniversary belong together?',
    },
    choice: {
      fr: 'Le haut de l’image porte la banque et son anniversaire. Le bas signe la prise de parole. Entre les deux, la composition se plie au message. L’écran se partage pour montrer la distance entre un parent et son enfant. Le ciel au-dessus de l’agence laisse la place à la question du quiz.',
      en: 'The bank and its anniversary sit at the top, with the signature below. In between, the layout adapts. A split screen shows the distance between a parent and a child. The sky above the branch leaves room for a quiz question.',
    },
    evidence: [
      {
        src: '/work/cases/ecobank/06.webp',
        caption: {
          fr: 'Une conversation à distance en deux plans.',
          en: 'A long-distance conversation in two shots.',
        },
      },
      {
        src: '/work/cases/ecobank/07.webp',
        caption: {
          fr: 'La question se lit dans le ciel au-dessus de l’agence.',
          en: 'The question sits in the sky above the branch.',
        },
      },
    ],
  },
  {
    slug: 'tcg-bonnet-rouge',
    reason: {
      fr: 'Les coins appartiennent aux joueurs.',
      en: 'The corners belong to the players.',
    },
    title: { fr: 'Les coins appartiennent aux joueurs.', en: 'The corners belong to the players.' },
    challenge: {
      fr: 'Quand les cartes se chevauchent, le joueur ne voit parfois qu’un coin. Où raconter l’histoire de Bonnet Rouge sans gêner la lecture de sa main ?',
      en: 'When the cards overlap, a player may see only a corner. Where can Bonnet Rouge tell its story while keeping the hand easy to read?',
    },
    choice: {
      fr: 'Deux réserves blanches laissent les valeurs à découvert. Le pagne rouge encadre les scènes de vie camerounaises. Sur le roi, l’illustration change même de sens pour accueillir les deux côtés de la table.',
      en: 'Two white corners keep the values clear. Red fabric frames scenes of everyday life in Cameroon. The king even turns the illustration sideways to fit both sides of the table.',
    },
    evidence: [
      {
        src: '/work/cases/tcg-bonnet-rouge/06.webp',
        caption: {
          fr: 'Le roi, avec ses deux indices tête-bêche.',
          en: 'The king, with its values at opposite corners.',
        },
      },
      {
        src: '/work/cases/tcg-bonnet-rouge/01.webp',
        caption: {
          fr: 'Simulation de la partie avec le paquet, la pioche et les règles.',
          en: 'Mockup of a game with the pack, draw pile and rules.',
        },
      },
    ],
  },
  {
    slug: 'nsia',
    reason: {
      fr: 'Parler aux membres d’une tontine depuis un panneau de rue.',
      en: 'Reaching savings circle members on a billboard.',
    },
    title: {
      fr: 'Le métier se lit avant le premier mot.',
      en: 'Recognise the trade before reading the headline.',
    },
    challenge: {
      fr: 'Comment faire comprendre aux membres d’une tontine que cette assurance les concerne, le temps d’un passage devant l’affiche ?',
      en: 'How can people in savings circles recognise that this insurance is for them in the time it takes to pass a billboard?',
    },
    choice: {
      fr: 'J’ai gardé les outils de travail dans le champ. Les étals puis l’atelier situent la personne. Le texte et l’appel WhatsApp occupent le même bandeau marine dans les deux langues.',
      en: 'I kept the tools of each trade in the frame. The market stalls and workshop tell us about the person. The copy and WhatsApp prompt appear on the same navy band in both languages.',
    },
    evidence: [
      {
        src: '/work/cases/nsia/02.webp',
        caption: {
          fr: 'Au marché, la commerçante se détache sur son étal.',
          en: 'At the market, a trader stands out against her stall.',
        },
      },
      {
        src: '/work/cases/nsia/04.webp',
        caption: {
          fr: 'À l’atelier, le geste de l’artisan reste visible au-dessus du bandeau.',
          en: 'In the workshop, the craftsman’s hands stay visible above the banner.',
        },
      },
    ],
  },
];
export const readingForProject = (slug: string) =>
  SELECTED_PROJECTS.find((project) => project.slug === slug) ??
  additionalReadings.find((project) => project.slug === slug);
