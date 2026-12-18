'use client';

import { PageIndex } from '@/components/studio/PageIndex';
import { Arrow, CvDownload, StudioFooter } from '@/components/studio/Studio';

import Link from 'next/link';
import styles from '@/styles/cv.module.css';
import { CONTACT } from '@/components/folio/data/contact';
import { FolioTopbar } from '@/components/folio/FolioTopbar';
import Image from 'next/image';
import { useT, useLang, pick, type Bi } from '@/lib/i18n';

type TLEntry = {
  when: string;
  org: Bi;
  rolePrefix?: Bi;
  roleEm?: Bi;
  roleSuffix?: Bi;
  desc: Bi;
  tags?: string[];
};

const PARCOURS: TLEntry[] = [
  {
    when: '2025 — …',
    org: { fr: 'MATANGA Agency · Douala', en: 'MATANGA Agency · Douala' },
    rolePrefix: { fr: 'Directeur ', en: 'Creative & ' },
    roleEm: { fr: 'Créatif & Artistique', en: 'Art Director' },
    desc: {
      fr: 'Je dirige l’équipe créative sur les campagnes de Bonnet Rouge et Peak, les 40 ans d’Ecobank et les marques du groupe Cadyst. Je valide les pistes, les prises de vue et les déclinaisons en affichage, en magasin et sur les réseaux.',
      en: 'I lead the creative team on campaigns for Bonnet Rouge and Peak, Ecobank’s 40th anniversary and Cadyst brands. I review concepts, shoots and adaptations across outdoor, retail and social media.',
    },
    tags: ['Creative direction', 'Brand narrative', 'Agency'],
  },
  {
    when: '2017 — …',
    org: { fr: 'UPgraders · Co-fondateur', en: 'UPgraders · Co-founder' },
    rolePrefix: { fr: 'Creative Group Head — ', en: 'Creative Group Head — ' },
    roleEm: { fr: 'CEO', en: 'CEO' },
    desc: {
      fr: 'Direction du programme Shinkiro, qui articule méthode ADVE, outils métier et exécution. Conception de La Barre : poste de travail du directeur de la création, revue par pièce, décisions versionnées et suivi des retours. Conseil et production pour les marques d’Afrique centrale.',
      en: 'Leading Shinkiro, connecting the ADVE method, professional tools and execution. Conceiving La Barre: a creative director’s workspace for asset review, versioned decisions and feedback tracking. Consulting and production for Central-African brands.',
    },
    tags: ['Strategy', 'Product design', 'Shinkiro'],
  },
  {
    when: '2020 — …',
    org: { fr: 'Friends Photography Studio · Douala', en: 'Friends Photography Studio · Douala' },
    rolePrefix: { fr: 'Responsable ', en: 'Head of ' },
    roleEm: { fr: "du développement d'activité", en: 'business development' },
    desc: {
      fr: 'Studio co-animé avec le photographe Stéphane Nounamo depuis 2020. Pilotage commercial et créatif : direction artistique, partenariats, prises de vue corporate et événementielles.',
      en: 'Studio co-run with photographer Stéphane Nounamo since 2020. Commercial and creative steering: art direction, partnerships, corporate and event shoots.',
    },
    tags: ['Photo', 'Studio', 'Business dev'],
  },
  {
    when: '2025 — 2026',
    org: { fr: 'Orange Cameroun — via McCann', en: 'Orange Cameroon — via McCann' },
    rolePrefix: { fr: "Couverture d'événements — ", en: 'Event coverage — ' },
    roleEm: { fr: 'Friends Photography Studio', en: 'Friends Photography Studio' },
    desc: {
      fr: "Avec Stéphane Nounamo. Couverture photo et vidéo d'événements de l'opérateur télécom.",
      en: "With Stéphane Nounamo. Photo and video coverage of the telecom operator's events.",
    },
    tags: ['Photo', 'Telco', 'Agency'],
  },
  {
    when: '2021 — 2023',
    org: { fr: 'Motion19', en: 'Motion19' },
    rolePrefix: { fr: 'Brand Manager — ', en: 'Brand Manager — ' },
    roleEm: { fr: 'architecture branding', en: 'branding architecture' },
    desc: {
      fr: "Identification des besoins branding / comm / marketing, recrutement de l'équipe digitale (designer, community manager, social media, webdev), management de la production de contenu, suivi performance, respect planning et budget.",
      en: 'Identifying branding / comms / marketing needs, recruiting the digital team (designer, community manager, social media, web dev), managing content production, tracking performance, respecting schedule and budget.',
    },
    tags: ['Brand build', 'Go-to-market', 'E-commerce'],
  },
  {
    when: '2019 — 2021',
    org: { fr: 'Bimstr · Bimstr Agency', en: 'Bimstr · Bimstr Agency' },
    rolePrefix: { fr: 'Directeur artistique assistant puis ', en: 'Assistant art director then ' },
    roleEm: { fr: 'lead designer', en: 'lead designer' },
    desc: {
      fr: "Photographe événementiel, designer (visuels d'agence + identités clients : logo, charte, web), motion designer (vidéos pub, lyrics videos). Clients notables : IFC, Cible RH, SABC, Chococam (Tartina).",
      en: 'Event photographer, designer (agency visuals + client identities: logo, guidelines, web), motion designer (ad videos, lyric videos). Notable clients: IFC, Cible RH, SABC, Chococam (Tartina).',
    },
    tags: ['DA', 'Photo', 'Motion'],
  },
  {
    when: '2021 — 2022',
    org: {
      fr: 'Universal Music Africa · via Imperial',
      en: 'Universal Music Africa · via Imperial',
    },
    rolePrefix: { fr: 'Direction artistique & ', en: 'Art direction & ' },
    roleEm: { fr: "image d'artistes", en: 'artist imagery' },
    desc: {
      fr: 'DA & photo pour Locko, Mimie, Charlotte Dipanda, Singuila, Cysoul. Covers, campagnes de sortie, contenus tournée.',
      en: 'Art direction & photography for Locko, Mimie, Charlotte Dipanda, Singuila, Cysoul. Covers, release campaigns, tour content.',
    },
    tags: ['Music DA', 'Photo', 'Campaign'],
  },
  {
    when: '2020 — 2023',
    org: {
      fr: 'Chococam (Tiger Brands) · via Bimstr puis UPgraders',
      en: 'Chococam (Tiger Brands) · via Bimstr then UPgraders',
    },
    rolePrefix: { fr: 'Production & ', en: 'Production & ' },
    roleEm: { fr: 'image de marque', en: 'brand imagery' },
    roleSuffix: { fr: ' — multi-références', en: ' — multi-reference' },
    desc: {
      fr: "Benny, Big Gum, Tartina, Matinal, Mambo. Photo produit, KV campagnes, gestion d'agence créative côté annonceur.",
      en: 'Benny, Big Gum, Tartina, Matinal, Mambo. Product photography, campaign key visuals, creative-agency management on the advertiser side.',
    },
    tags: ['FMCG', 'Photo produit', 'Campaign'],
  },
  {
    when: '2018',
    org: {
      fr: 'Studio Graphique 44 · Will & Brothers',
      en: 'Studio Graphique 44 · Will & Brothers',
    },
    rolePrefix: { fr: 'Brand Strategist + ', en: 'Brand Strategist + ' },
    roleEm: { fr: 'Business Developer', en: 'Business Developer' },
    desc: {
      fr: 'Implémentation Studio44 (identité graphique, plan comptable, templates juridiques). Chez W&B : prospection, visuels de communication, contenus vidéo.',
      en: 'Standing up Studio44 (visual identity, chart of accounts, legal templates). At W&B: prospecting, communication visuals, video content.',
    },
    tags: ['Identity', 'Consulting', 'BD'],
  },
  {
    when: '2011 — 2016',
    org: { fr: 'Freelance · Graphiste / Webdesigner', en: 'Freelance · Graphic / Web designer' },
    rolePrefix: { fr: 'Graphiste & ', en: 'Graphic & ' },
    roleEm: { fr: 'webdesigner indépendant', en: 'freelance web designer' },
    desc: {
      fr: "Graphisme et webdesign en indépendant, pendant les études puis à côté d'un poste d'agent conseiller technique en centre d'appels (Intelcia, compte SFR). Blog Geek de brousse, premières vidéos YouTube. À l'été 2016 : Lead Designer chez Sellkako.",
      en: 'Freelance graphic and web design, during studies and then alongside a technical support agent role in a call centre (Intelcia, SFR account). Geek de brousse blog, first YouTube videos. Summer 2016: Lead Designer at Sellkako.',
    },
    tags: ['DA', 'Web', 'Freelance'],
  },
  {
    when: '2008 — 2013',
    org: { fr: 'Iftic-Sup · Yaoundé', en: 'Iftic-Sup · Yaoundé' },
    rolePrefix: { fr: 'Études — ', en: 'Studies — ' },
    roleEm: { fr: 'télécommunications & réseaux', en: 'telecommunications & networks' },
    desc: {
      fr: "Formation initiale qui informe encore aujourd'hui ma manière de modéliser une marque comme un système d'information. Bac D — Sciences (Collège Saint-Michel, 2008).",
      en: 'The foundational training that still shapes how I model a brand as an information system. Science baccalaureate (Collège Saint-Michel, 2008).',
    },
  },
];

type SkillRow = { label: Bi; meta: Bi };
type SkillBlock = { title: Bi; rows: SkillRow[] };

const yrs = (n: string): Bi => ({ fr: `${n} ans`, en: `${n} yrs` });

const SKILLS: SkillBlock[] = [
  {
    title: { fr: 'Stratégie & Marque', en: 'Strategy & Brand' },
    rows: [
      { label: { fr: 'Brand systems', en: 'Brand systems' }, meta: yrs('15') },
      {
        label: { fr: 'Méthode ADVE/RTIS', en: 'ADVE/RTIS method' },
        meta: { fr: 'propriétaire', en: 'proprietary' },
      },
      { label: { fr: 'Go-to-market FMCG / DTC', en: 'Go-to-market FMCG / DTC' }, meta: yrs('6') },
      { label: { fr: 'Storytelling éditorial', en: 'Editorial storytelling' }, meta: yrs('8') },
    ],
  },
  {
    title: { fr: 'Direction artistique', en: 'Art direction' },
    rows: [
      { label: { fr: 'Direction photo & vidéo', en: 'Photo & video direction' }, meta: yrs('7') },
      { label: { fr: 'Identités visuelles', en: 'Visual identities' }, meta: yrs('15') },
      {
        label: { fr: "Direction d'image (musique)", en: 'Image direction (music)' },
        meta: yrs('7'),
      },
      { label: { fr: 'Scenography & events', en: 'Scenography & events' }, meta: yrs('6') },
    ],
  },
  {
    title: { fr: 'Exécution', en: 'Execution' },
    rows: [
      { label: { fr: 'Photographie', en: 'Photography' }, meta: { fr: 'natif', en: 'native' } },
      { label: { fr: 'Vidéo / motion', en: 'Video / motion' }, meta: yrs('12') },
      {
        label: { fr: 'Suite Adobe + Figma', en: 'Adobe Suite + Figma' },
        meta: { fr: 'quotidien', en: 'daily' },
      },
      {
        label: { fr: "Direction d'équipe créa", en: 'Creative team leadership' },
        meta: { fr: '7+ pers', en: '7+ people' },
      },
    ],
  },
  {
    title: { fr: 'Tech & IA', en: 'Tech & AI' },
    rows: [
      {
        label: { fr: 'Conception UX/UI métier', en: 'Professional UX/UI design' },
        meta: { fr: 'La Barre', en: 'La Barre' },
      },
      {
        label: { fr: 'Pipelines IA gouvernés', en: 'Governed AI pipelines' },
        meta: { fr: 'UPgraders', en: 'UPgraders' },
      },
      {
        label: { fr: 'Shopify · Quanta Hive', en: 'Shopify · Quanta Hive' },
        meta: { fr: 'opérationnel', en: 'operational' },
      },
      {
        label: { fr: 'Prompts-systèmes versionnés', en: 'Versioned system prompts' },
        meta: { fr: 'signature', en: 'signature' },
      },
      {
        label: { fr: 'Notion · Linear · Git', en: 'Notion · Linear · Git' },
        meta: { fr: 'quotidien', en: 'daily' },
      },
    ],
  },
];

const CLIENTS = [
  'Universal Music Africa',
  'Chococam · Tiger Brands',
  'Orange (via McCann)',
  'CIMENCAM',
  'IFC',
  'SABC',
  'Cible RH',
  'Her Media · Maison Moët',
  'Sellkako',
  'Will & Brothers',
  'KOF Festival',
  'Motion19',
  'KEMCARE',
  'Studio Graphique 44',
  'Bimstr',
  'Organiz Agency',
  'OmenKart',
];

export function CvClient() {
  const t = useT();
  const { lang } = useLang();
  const fr = lang === 'fr';

  return (
    <div className={styles.folioRoot} lang={lang}>
      <FolioTopbar active="cv" />

      <main id="contenu" className={styles.page}>
        <section className={styles.cvHead} id="profil">
          <div>
            <div className={styles.cvEyebrow}>{t.cv.eyebrow}</div>
            <h1 className={styles.cvName}>
              Alexandre <em>Djengue</em>
            </h1>
            <p className={styles.cvTag}>{fr ? 'Directeur de la création' : 'Creative Director'}</p>
            <p className={styles.summary}>
              {fr
                ? 'Je dirige le département création de MATANGA Agency à Douala. Chez UPgraders, que j’ai cofondée, je conçois aussi les outils qui accompagnent les équipes du brief à la production.'
                : 'I lead the creative department at MATANGA Agency in Douala. At UPgraders, the agency I co-founded, I also design the tools teams use from brief to production.'}
            </p>
            <div className={styles.cvDownloads} data-print-hide="true">
              <CvDownload placement="resume" />
              <a
                className={styles.portfolio}
                href="/folio.pdf"
                download="Alexandre-Djengue-Portfolio.pdf"
              >
                {fr ? 'Télécharger le portfolio' : 'Download portfolio'} <small>PDF</small> ↓
              </a>
            </div>
            <div className={styles.versions}>
              <a href="/cv.pptx" download="Alexandre-Djengue-CV.pptx">
                {fr ? 'Archive CV · PPTX' : 'Archived CV · PPTX'} ↓
              </a>
              <Link href="/tech">
                {fr ? 'Outils et expériences' : 'Tools and experiments'} <Arrow diagonal />
              </Link>
            </div>
          </div>
          <figure className={styles.portrait}>
            <Image
              src="/portrait-p2.jpg"
              width={1333}
              height={2000}
              sizes="(max-width: 760px) 82vw, 36vw"
              alt="Alexandre Djengue"
              priority
            />
            <figcaption>
              Xtincell <span>Douala, Cameroun</span>
            </figcaption>
          </figure>
        </section>
        <dl className={styles.cvMeta}>
          <div>
            <dt>{t.cv.born}</dt>
            <dd>{t.cv.bornV}</dd>
          </div>
          <div>
            <dt>{t.cv.base}</dt>
            <dd>{t.cv.baseV}</dd>
          </div>
          <div>
            <dt>WhatsApp {CONTACT.whatsappLabel}</dt>
            <dd>
              <a href={CONTACT.whatsappLink} target="_blank" rel="noreferrer">
                {CONTACT.whatsappDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt>WhatsApp {CONTACT.whatsappSecondaryLabel}</dt>
            <dd>
              <a href={CONTACT.whatsappSecondaryLink} target="_blank" rel="noreferrer">
                {CONTACT.whatsappSecondaryDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </dd>
          </div>
          <div>
            <dt>LinkedIn</dt>
            <dd>
              <a href={CONTACT.linkedinLink} target="_blank" rel="noreferrer">
                {CONTACT.linkedinDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt>{t.cv.igweb}</dt>
            <dd>{t.cv.igwebV}</dd>
          </div>
        </dl>
        <PageIndex
          items={[
            { id: 'profil', fr: 'Profil', en: 'Profile' },
            { id: 'produit', fr: 'Projets', en: 'Projects' },
            { id: 'parcours', fr: 'Parcours', en: 'Experience' },
            { id: 'competences', fr: 'Compétences', en: 'Skills' },
            { id: 'references', fr: 'Références', en: 'References' },
            { id: 'langues', fr: 'Langues', en: 'Languages' },
          ]}
        />

        <section className={styles.section} id="approche">
          <h2 className={styles.sectionHead}>
            <span className="num">{t.cv.s1num}</span>
            {t.cv.s1a}
            <span className="title">{t.cv.s1b}</span>
          </h2>
          <div className={styles.sectionBody}>
            <p className={styles.lede} dangerouslySetInnerHTML={{ __html: t.cv.s1lede }} />
            <ul className={styles.pillars}>
              <li>
                <span className="k">T-SHAPED</span>
                <span>
                  <span className="t">{t.cv.tShaped}</span>
                  <span className="d">{t.cv.tShapedD}</span>
                </span>
              </li>
              <li>
                <span className="k">{t.cv.sectorsK}</span>
                <span>
                  <span className="t">{t.cv.sectors}</span>
                  <span className="d">{t.cv.sectorsD}</span>
                </span>
              </li>
              <li>
                <span className="k">{t.cv.founderK}</span>
                <span>
                  <span className="t">{t.cv.founder}</span>
                  <span className="d">{t.cv.founderD}</span>
                </span>
              </li>
            </ul>
          </div>
        </section>

        <section
          className={styles.productCase}
          id="produit"
          aria-label={fr ? 'Projets choisis' : 'Selected projects'}
        >
          {(
            [
              [
                'shinkiro',
                'Shinkiro',
                '/work/cases/shinkiro/atelier.webp',
                fr ? 'Direction du programme' : 'Programme lead',
              ],
              [
                'la-barre',
                'La Barre',
                '/scenes/la-barre-02.webp',
                fr ? 'Conception produit et UX/UI' : 'Product and UX/UI design',
              ],
              [
                'neo-kinara',
                'NEO-KINARA',
                '/medias-wiki/projets/neo-kinara/03.webp',
                fr ? 'Création d’univers' : 'Worldbuilding',
              ],
            ] as const
          ).map(([slug, name, image, role]) => (
            <Link key={slug} href={'/work/' + slug}>
              <Image src={image} alt="" width={800} height={550} unoptimized />
              <div>
                <span>{role}</span>
                <strong>
                  {name} <Arrow diagonal />
                </strong>
              </div>
            </Link>
          ))}
        </section>

        <section className={styles.section} id="parcours">
          <h2 className={styles.sectionHead}>
            <span className="num">{t.cv.s2num}</span>
            {t.cv.s2a}
            <span className="title">{t.cv.s2b}</span>
          </h2>
          <div className={styles.sectionBody}>
            <ul className={styles.tl}>
              {PARCOURS.map((entry) => (
                <li key={`${entry.when}-${pick(entry.org, lang)}`}>
                  <div className="when">
                    {entry.when.endsWith('…')
                      ? (fr ? 'Depuis ' : 'Since ') + entry.when.slice(0, 4)
                      : entry.when}
                  </div>
                  <div className="what">
                    <span className="org">{pick(entry.org, lang)}</span>
                    <span className="role">
                      {entry.rolePrefix ? pick(entry.rolePrefix, lang) : null}
                      {entry.roleEm ? <em>{pick(entry.roleEm, lang)}</em> : null}
                      {entry.roleSuffix ? pick(entry.roleSuffix, lang) : null}
                    </span>
                    <span className="desc">{pick(entry.desc, lang)}</span>
                    {entry.tags && entry.tags.length > 0 ? (
                      <div className="tags">
                        {entry.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.section} id="competences">
          <h2 className={styles.sectionHead}>
            <span className="num">{t.cv.s3num}</span>
            {t.cv.s3a}
            <span className="title">{t.cv.s3b}</span>
          </h2>
          <div className={styles.sectionBody}>
            <div className={styles.skills}>
              {SKILLS.map((block) => (
                <div className={styles.skillBlock} key={pick(block.title, lang)}>
                  <h3>{pick(block.title, lang)}</h3>
                  <ul>
                    {block.rows.map((row) => (
                      <li key={pick(row.label, lang)}>
                        <b>{pick(row.label, lang)}</b>
                        <span>{pick(row.meta, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} id="references">
          <h2 className={styles.sectionHead}>
            <span className="num">{t.cv.s4num}</span>
            {t.cv.s4a}
            <span className="title">{t.cv.s4b}</span>
          </h2>
          <div className={styles.sectionBody}>
            <div className={styles.clients}>
              {CLIENTS.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} id="langues">
          <h2 className={styles.sectionHead}>
            <span className="num">{t.cv.s5num}</span>
            {t.cv.s5a}
            <span className="title">{t.cv.s5b}</span>
          </h2>
          <div className={styles.sectionBody}>
            <ul className={styles.pillars}>
              <li>
                <span className="k">FR</span>
                <span>
                  <span className="t">{t.cv.langFr}</span>
                </span>
              </li>
              <li>
                <span className="k">EN</span>
                <span>
                  <span className="t">{t.cv.langEn}</span>
                  <span className="d">{t.cv.langEnD}</span>
                </span>
              </li>
              <li>
                <span className="k">JA</span>
                <span>
                  <span className="t">{t.cv.langJa}</span>
                </span>
              </li>
              <li>
                <span className="k">GEO</span>
                <span>
                  <span className="t">{t.cv.geo}</span>
                  <span className="d">{t.cv.geoD}</span>
                </span>
              </li>
            </ul>
          </div>
        </section>

        <div className={styles.socialRow}>
          <span className={styles.slLabel}>{t.social.everywhere}</span>
          <a className={styles.sbtn} href={CONTACT.instagram} target="_blank" rel="noreferrer">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              width="16"
              height="16"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            <span>Instagram</span>
          </a>
          <a className={styles.sbtn} href={CONTACT.twitter} target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M17.6 3h3.2l-7 8 8.2 10h-6.4l-5-6.4L4.8 21H1.6l7.5-8.5L1.2 3h6.6l4.5 5.9L17.6 3Zm-1.1 16h1.8L7.6 5H5.7l10.8 14Z" />
            </svg>
            <span>X</span>
          </a>
          <a className={styles.sbtn} href={CONTACT.facebook} target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V10.5H7.5v3h2.8V21h3.2Z" />
            </svg>
            <span>Facebook</span>
          </a>
          <a className={styles.sbtn} href={CONTACT.behance} target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M2 5h6.4c1.4 0 2.5.3 3.2.9.7.6 1 1.5 1 2.5 0 .7-.2 1.3-.5 1.7-.3.5-.8.8-1.4 1.1.8.2 1.5.6 1.9 1.2.4.6.7 1.3.7 2.2 0 1.3-.5 2.4-1.4 3.1-.9.7-2.1 1.1-3.7 1.1H2V5Zm2.5 5.6h3.2c.7 0 1.2-.1 1.6-.4.3-.3.5-.7.5-1.2 0-.6-.2-1-.5-1.2-.3-.3-.9-.4-1.6-.4H4.5v3.2Zm0 6.1h3.6c.7 0 1.3-.1 1.7-.4.4-.3.6-.8.6-1.4 0-.6-.2-1.1-.6-1.4-.4-.3-1-.5-1.7-.5H4.5v3.7ZM18.3 17c.5 0 .9-.1 1.2-.4.3-.2.6-.6.7-1h2.3c-.2 1-.7 1.8-1.5 2.4-.8.6-1.7.9-2.8.9-1.4 0-2.5-.5-3.4-1.4-.9-.9-1.3-2.1-1.3-3.5 0-1.5.4-2.6 1.3-3.5.9-.9 2-1.4 3.4-1.4 1.4 0 2.5.5 3.3 1.4.8.9 1.2 2.1 1.2 3.6v.6h-6.6c.1.7.3 1.2.7 1.6.4.4.9.7 1.5.7Zm1.6-4.7c-.4-.4-.9-.6-1.5-.6-.6 0-1.1.2-1.4.6-.4.4-.6.9-.7 1.5h4.2c-.1-.6-.3-1.1-.6-1.5ZM15 6.5h5.4v1.7H15V6.5Z" />
            </svg>
            <span>Behance</span>
          </a>
        </div>
      </main>
      <StudioFooter />
    </div>
  );
}
