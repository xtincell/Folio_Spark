import type { Bi } from '@/lib/i18n';
type BiOrStr = Bi | string;

const T = {
  eyebrowB: { fr: 'Alexandre Djengue · Xtincell', en: 'Alexandre Djengue · Xtincell' },
  tag: {
    fr: 'Avec Shinkiro, j’ai repensé la façon dont une agence fabrique une campagne. Avec NEO-KINARA, j’ai inventé une ville où chaque parole peut changer l’histoire.',
    en: 'With Shinkiro, I rethought how an agency makes a campaign. With NEO-KINARA, I invented a city where every word can change the story.',
  },
  role: { fr: 'Pratique', en: 'Practice' },
  roleV: {
    fr: 'Conception produit · UX/UI · Développement assisté par IA',
    en: 'Product conception · UX/UI · AI-assisted development',
  },
  base: { fr: 'Base', en: 'Based in' },
  baseV: { fr: 'Douala · à distance', en: 'Douala · remote' },
  scope: { fr: 'Terrain', en: 'Scope' },
  scopeV: { fr: 'Sites, produits & outils de travail', en: 'Websites, products & working tools' },
} satisfies Record<string, Bi>;

type Pillar = { k: BiOrStr; t: Bi; d: Bi };
const PILLARS: Pillar[] = [
  {
    k: { fr: 'LE BESOIN', en: 'THE NEED' },
    t: { fr: 'Un problème que je peux nommer', en: 'A problem I can name' },
    d: {
      fr: 'Briefs dispersés, versions à comparer, décisions à retrouver : La Barre part de situations rencontrées dans le travail créatif. Le besoin doit rester lisible derrière l’outil.',
      en: 'Scattered briefs, versions to compare, decisions to find: La Barre starts from situations encountered in creative work. The need should remain visible behind the tool.',
    },
  },
  {
    k: { fr: 'LE PÉRIMÈTRE', en: 'THE SCOPE' },
    t: {
      fr: 'Comprendre la chaîne, partager le travail',
      en: 'Understand the chain, share the work',
    },
    d: {
      fr: 'Je peux relier conception, interface et réalisation. Selon le projet, mon rôle est de concevoir, d’intégrer ou de superviser ; les parties qui demandent une expertise complémentaire se construisent avec des spécialistes.',
      en: 'I can connect conception, interface and implementation. Depending on the project, I design, integrate or supervise; parts that need complementary expertise are built with specialists.',
    },
  },
  {
    k: { fr: 'LA SUITE', en: 'WHAT FOLLOWS' },
    t: { fr: 'Compter aussi l’entretien', en: 'Account for maintenance too' },
    d: {
      fr: 'Une interface qui fonctionne demande encore des vérifications, du suivi et parfois une reprise. Je distingue ce qui est en ligne, ce qui est interne et ce qui reste en construction.',
      en: 'A functioning interface still needs checks, follow-up and sometimes rework. I distinguish what is online, what is internal and what remains under construction.',
    },
  },
];

type Decision = { k: Bi; t: Bi; d: Bi; href?: string; linkLabel?: Bi };
const DECISIONS: Decision[] = [
  {
    k: { fr: 'USAGE', en: 'USE' },
    t: { fr: 'Quel geste doit devenir plus simple ?', en: 'What should become easier to do?' },
    d: {
      fr: 'Dans La Barre, le point de départ est la revue d’une création avec son brief, sa version et ses retours. C’est ce geste que l’interface doit rendre plus lisible.',
      en: 'For La Barre, the starting point is reviewing an asset with its brief, version and feedback. That is the action the interface needs to make clearer.',
    },
    href: '/work/la-barre',
    linkLabel: { fr: 'Le cas La Barre', en: 'The La Barre case study' },
  },
  {
    k: { fr: 'CHOIX', en: 'CHOICE' },
    t: { fr: 'Faut-il vraiment créer un nouvel outil ?', en: 'Does this need a new tool?' },
    d: {
      fr: 'Un outil existant, une règle de travail ou une petite automatisation peuvent suffire. Un produit supplémentaire a un coût de fabrication et d’entretien ; il doit répondre à un besoin assez précis pour le justifier.',
      en: 'An existing tool, a working rule or a small automation may be enough. Another product adds building and maintenance work; the need should be specific enough to justify it.',
    },
  },
  {
    k: { fr: 'RÔLE', en: 'ROLE' },
    t: { fr: 'Quelle partie du travail est la mienne ?', en: 'Which part of the work is mine?' },
    d: {
      fr: 'Superviser une plateforme, concevoir une interface et développer un produit sont des responsabilités différentes. Les fiches des projets précisent mon intervention, notamment la supervision du e-commerce Motion19 et de Shakazz.',
      en: 'Supervising a platform, designing an interface and developing a product are different responsibilities. The project notes state my contribution, including supervision of the Motion19 e-commerce platform and Shakazz.',
    },
    href: '#projets',
    linkLabel: { fr: 'Voir les périmètres', en: 'See the contributions' },
  },
  {
    k: { fr: 'CONTINUITÉ', en: 'CONTINUITY' },
    t: {
      fr: 'Que reste-t-il à faire fonctionner ensemble ?',
      en: 'What still needs to work together?',
    },
    d: {
      fr: 'La Barre reprend le contexte de la marque dans le brief. Radar a consulté le registre des décisions en production alors qu’il était encore vide. À la clôture de Shinkiro, il restait à intégrer automatiquement le bilan de campagne au brief suivant.',
      en: 'La Barre brings the brand context into the brief. Radar first read the decision log in production while it was still empty. When Shinkiro closed, the team still needed to automate the transfer of campaign reviews into the next brief.',
    },
  },
];

type BuildGroup = 'ongoing' | 'online' | 'internal';
type Frame = { src: string; caption: Bi };
const view = (src: string, fr: string, en: string): Frame => ({ src, caption: { fr, en } });
type Build = {
  id: string;
  name: BiOrStr;
  group: BuildGroup;
  status: Bi;
  role: Bi;
  desc: Bi;
  stack: string[];
  href?: string;
  linkLabel: Bi;
  study?: string;
} & (
  | { frames: Frame[]; art?: never }
  | { art: 'helmet' | 'rocket' | 'folder' | 'calculator'; frames?: never }
);
const BUILDS: Build[] = [
  {
    id: 'la-barre',
    frames: [
      view(
        '/scenes/la-barre-02.webp',
        'Mise en situation · La revue',
        'Mockup · Reviewing an asset',
      ),
      view('/work/cases/la-barre/02.webp', 'Capture · La revue', 'Screen · Reviewing an asset'),
      view(
        '/work/cases/la-barre/hero.webp',
        'Capture · Galerie des campagnes',
        'Screen · Campaign gallery',
      ),
      view(
        '/work/cases/la-barre/03.webp',
        'Capture · Suivi des projets',
        'Screen · Project tracking',
      ),
    ],
    name: 'La Barre',
    group: 'ongoing',
    status: { fr: 'Refonte UX/UI · 2026', en: 'UX/UI redesign · 2026' },
    role: {
      fr: 'Conception produit · UX/UI · Développement assisté par IA',
      en: 'Product conception · UX/UI · AI-assisted development',
    },
    desc: {
      fr: 'Un outil conçu à partir du suivi des briefs, des versions et des retours dans mon travail de directeur créatif. La refonte organise la revue par pièce. Au sein de Shinkiro, La Barre met la décision du directeur de la création au centre de la revue.',
      en: 'A tool built around briefs, versions and feedback in my creative-direction work. The redesign organises asset-by-asset review. Within Shinkiro, La Barre centres review on the creative director’s decision.',
    },
    stack: ['Product design', 'UX/UI', 'JavaScript', 'CSS', 'Local-first'],
    href: '/work/la-barre',
    linkLabel: { fr: 'Lire l’étude de cas', en: 'Read the case study' },
  },
  {
    id: 'galahad',
    art: 'helmet',
    name: 'Galahad',
    group: 'online',
    status: { fr: 'En ligne · 2026', en: 'Live · 2026' },
    role: {
      fr: 'Framework multi-agent IA · Architecture & dev',
      en: 'Multi-agent AI framework · Architecture & build',
    },
    desc: {
      fr: 'Framework multi-agent IA auto-hébergé. Quatre rôles — orchestration, protection, recherche et développement — partagent une mémoire et délèguent du code via un bridge Claude. Le projet comprend une configuration Docker Compose, un script d’installation et une interface Telegram.',
      en: 'A self-hosted multi-agent AI framework. Four roles — orchestration, protection, research and development — share memory and delegate code through a Claude bridge. The project includes a Docker Compose configuration, an installation script and a Telegram interface.',
    },
    stack: ['AI Agents', 'Multi-agent', 'Self-hosted', 'Docker', 'Framework'],
    href: 'https://galahad.powerupgraders.com',
    linkLabel: { fr: 'galahad.powerupgraders.com', en: 'galahad.powerupgraders.com' },
  },
  {
    id: 'banahealth',
    study: '/work/banahealth',
    frames: [
      view('/tech/banahealth.jpg', 'Site · Accueil', 'Website · Home'),
      view('/work/cases/banahealth/02.webp', 'Communication · Noël', 'Campaign · Christmas'),
      view('/work/cases/banahealth/hero.webp', 'Communication · Vœux', 'Campaign · New year'),
    ],
    name: 'BanaHealth',
    group: 'online',
    status: { fr: 'En ligne', en: 'Live' },
    role: {
      fr: 'Site web · Direction artistique · Visuels',
      en: 'Website · Art direction · Visuals',
    },
    desc: {
      fr: "Conception et développement du site de l'entreprise sud-africaine BanaHealth, avec la direction artistique et les visuels pour leur communication.",
      en: 'Design and development of the website for South-African company BanaHealth, plus the art direction and visuals for their communications.',
    },
    stack: ['Web', 'Design', 'DA', 'Healthcare'],
    href: 'https://banahealth.care',
    linkLabel: { fr: 'banahealth.care', en: 'banahealth.care' },
  },
  {
    id: 'motion19',
    study: '/work/motion19-store',
    frames: [
      view('/tech/motion19.jpg', 'Boutique · Accueil', 'Store · Home'),
      view('/work/cases/motion19-store/hero.webp', 'Campagne · Sony', 'Campaign · Sony'),
      view('/work/cases/motion19-store/02.webp', 'Campagne · DJI', 'Campaign · DJI'),
    ],
    name: 'Motion19',
    group: 'online',
    status: { fr: 'En ligne · suivi', en: 'Live · ongoing' },
    role: {
      fr: 'E-commerce · Identité de marque · Consultant',
      en: 'E-commerce · Brand identity · Consultant',
    },
    desc: {
      fr: "Supervision de la création de la plateforme e-commerce, création de toute l'identité de marque et pilotage de la vie de la marque pendant plusieurs années. Toujours consultant technique aujourd'hui.",
      en: 'Supervised the build of the e-commerce platform, created the entire brand identity and steered the brand for several years. Still acting as technical consultant today.',
    },
    stack: ['E-commerce', 'Branding', 'Consulting'],
    href: 'https://motion19.com',
    linkLabel: { fr: 'motion19.com', en: 'motion19.com' },
  },
  {
    id: 'spawt',
    study: '/work/spawt',
    frames: [
      view('/scenes/spawt-android-le-cha.webp', 'Mise en situation · Android', 'Mockup · Android'),
      view('/work/cases/spawt/android-entree.webp', 'Android · Accueil', 'Android · Welcome'),
      view('/work/cases/spawt/android-le-cha.webp', 'Android · Le Cha', 'Android · Le Cha'),
      view('/work/cases/spawt/android-menu.webp', 'Android · Menu', 'Android · Menu'),
      view('/work/cases/spawt/android-avis.webp', 'Android · Avis', 'Android · Review'),
      view('/tech/spawt.jpg', 'Site · Quiz de lancement', 'Website · Launch quiz'),
    ],
    name: 'SPAWT',
    group: 'ongoing',
    status: { fr: 'En cours · Android', en: 'WIP · Android' },
    role: { fr: 'Application mobile · Conception & dev', en: 'Mobile app · Design & build' },
    desc: {
      fr: 'Où manger à Abidjan et pour quel budget ? Je travaille sur le parcours Android, de la fiche du restaurant au menu et aux avis. Le quiz de lancement vit sur un site à part.',
      en: 'Where should you eat in Abidjan, and on what budget? I’m building the Android journey from a restaurant profile to the menu and reviews. The launch quiz lives on its own site.',
    },
    stack: ['Mobile', 'Android', 'Product', 'Landing'],
    href: 'https://spawt-meute-quiz.pages.dev',
    linkLabel: { fr: 'Quiz de lancement', en: 'Launch quiz' },
  },
  {
    id: 'shakazz',
    frames: [view('/tech/shakazz.jpg', 'Plateforme · Accueil', 'Platform · Home')],
    name: 'Shakazz',
    group: 'ongoing',
    status: { fr: 'Preview', en: 'Preview' },
    role: {
      fr: 'Plateforme web · Supervision technique',
      en: 'Web platform · Technical supervision',
    },
    desc: {
      fr: 'Supervision du développement de la plateforme web Shakazz, de la conception au déploiement.',
      en: 'Supervised the development of the Shakazz web platform, from design through to deployment.',
    },
    stack: ['Web app', 'Platform', 'Supervision'],
    href: 'https://shakazz-web-app.vercel.app',
    linkLabel: { fr: 'shakazz-web-app.vercel.app', en: 'shakazz-web-app.vercel.app' },
  },
  {
    id: 'lafusee',
    art: 'rocket',
    name: 'La Fusée',
    group: 'ongoing',
    status: { fr: 'Beta', en: 'Beta' },
    role: { fr: 'SaaS · Agences & freelances', en: 'SaaS · Agencies & freelancers' },
    desc: {
      fr: 'Chez UPgraders, la méthode ADVE/RTIS guide le travail de stratégie de marque. La Fusée en reprend les étapes dans un produit pour agences et indépendants, de l’audit aux recommandations.',
      en: 'At UPgraders we use ADVE/RTIS to develop brand strategy. La Fusée brings its steps, from audit to recommendations, into a product for agencies and freelancers.',
    },
    stack: ['SaaS', 'Product', 'Automation'],
    href: 'https://lafusee-app.vercel.app',
    linkLabel: { fr: 'lafusee-app.vercel.app', en: 'lafusee-app.vercel.app' },
  },
  {
    id: 'matanga',
    art: 'folder',
    name: 'MATANGA',
    group: 'internal',
    status: { fr: 'Interne', en: 'Internal' },
    role: { fr: 'Suivi de projet · Outil sur-mesure', en: 'Project tracking · Bespoke tool' },
    desc: {
      fr: "Création d'une plateforme de suivi de projet pour MATANGA Agency (siège Cameroun), conçue pour les besoins de mon rôle de directeur créatif.",
      en: 'Built a project-tracking platform for MATANGA Agency (HQ Cameroon), tailored to the needs of my creative-director role.',
    },
    stack: ['Internal tool', 'Project mgmt', 'Agency'],
    linkLabel: { fr: 'Outil interne', en: 'Internal tool' },
  },
  {
    id: 'micro',
    art: 'calculator',
    name: { fr: 'Outils digitaux', en: 'Digital tools' },
    group: 'internal',
    status: { fr: 'Divers', en: 'Various' },
    role: { fr: 'Petits outils sur-mesure', en: 'Bespoke micro-tools' },
    desc: {
      fr: 'Des petits outils digitaux en tout genre, conçus au fil des besoins de mes activités — automatisations, calculateurs, micro-apps.',
      en: 'All kinds of small digital tools, built as my work demanded them — automations, calculators, micro-apps.',
    },
    stack: ['Tooling', 'Automation', 'Micro-apps'],
    linkLabel: { fr: 'Sur demande', en: 'On request' },
  },
];

type SkillRow = { label: Bi; meta: Bi };
type SkillBlock = { title: Bi; rows: SkillRow[] };
const STACK: SkillBlock[] = [
  {
    title: { fr: 'Conception', en: 'Design' },
    rows: [
      {
        label: { fr: 'Cahier des charges', en: 'Specs & scoping' },
        meta: { fr: 'périmètre', en: 'scope' },
      },
      {
        label: { fr: 'Design systems', en: 'Design systems' },
        meta: { fr: 'cohérence', en: 'consistency' },
      },
      {
        label: { fr: 'UI / UX & webdesign', en: 'UI / UX & web design' },
        meta: { fr: 'quotidien', en: 'daily' },
      },
      {
        label: { fr: 'Figma · Suite Adobe', en: 'Figma · Adobe Suite' },
        meta: { fr: 'quotidien', en: 'daily' },
      },
    ],
  },
  {
    title: { fr: 'Build & web', en: 'Build & web' },
    rows: [
      {
        label: { fr: 'Sites & web apps', en: 'Sites & web apps' },
        meta: { fr: 'livré', en: 'shipped' },
      },
      { label: { fr: 'E-commerce', en: 'E-commerce' }, meta: { fr: 'Motion19', en: 'Motion19' } },
      { label: { fr: 'Apps mobiles', en: 'Mobile apps' }, meta: { fr: 'Android', en: 'Android' } },
      {
        label: { fr: 'Landing & micro-apps', en: 'Landing & micro-apps' },
        meta: { fr: 'selon le besoin', en: 'as needed' },
      },
    ],
  },
  {
    title: { fr: 'Infra & ops', en: 'Infra & ops' },
    rows: [
      {
        label: { fr: 'Vercel · Cloudflare Pages', en: 'Vercel · Cloudflare Pages' },
        meta: { fr: 'déploiement', en: 'deploy' },
      },
      {
        label: { fr: 'Télécom & réseaux', en: 'Telecom & networks' },
        meta: { fr: 'formation', en: 'trained' },
      },
      {
        label: { fr: 'Sécurité & maintenance', en: 'Security & maintenance' },
        meta: { fr: 'socle', en: 'foundation' },
      },
      {
        label: { fr: 'Git · suivi de projet', en: 'Git · project tracking' },
        meta: { fr: 'quotidien', en: 'daily' },
      },
    ],
  },
  {
    title: { fr: 'Méthode & IA', en: 'Method & AI' },
    rows: [
      { label: { fr: 'ADVE/RTIS', en: 'ADVE/RTIS' }, meta: { fr: 'UPgraders', en: 'UPgraders' } },
      {
        label: { fr: 'Développement assisté par IA', en: 'AI-assisted development' },
        meta: { fr: 'UPgraders', en: 'UPgraders' },
      },
      {
        label: { fr: 'Direction → exécution', en: 'Direction → execution' },
        meta: { fr: 'continuité', en: 'continuity' },
      },
      {
        label: { fr: 'Consulting technique', en: 'Technical consulting' },
        meta: { fr: 'continu', en: 'ongoing' },
      },
    ],
  },
];

export { T, PILLARS, DECISIONS, BUILDS, STACK };
export type { Build, BuildGroup };
