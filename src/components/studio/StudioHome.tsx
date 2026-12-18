'use client';

import { useEffect, useState, useRef, type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLang, pick } from '@/lib/i18n';
import { PRESS } from '@/components/folio/data/press';
import { StudioShell, Arrow, CvDownload } from './Studio';
import { Showreel } from './Showreel';
import { findDossier } from './dossiers';
import { Cover } from './Cover';
import { CardTable } from './CardTable';

import s from '@/styles/portrait.module.css';

const stories = [
  {
    slug: 'friesland-campina',
    name: 'Peak & Bonnet Rouge',
    scope: ['Campagne Ramadan', 'Ramadan campaign'],
    credit: 'MATANGA Agency',
    note: [
      'Deux mains versent le lait, l’une à l’aube, l’autre au coucher du soleil. J’ai animé les séances de création et arbitré les pistes autour de cette idée de présence, du sahur à l’iftar.',
      'Two hands pour milk, one at daybreak, the other at sunset. I led the creative sessions and chose a direction built around the brand’s presence from sahur to iftar.',
    ],
    frames: [
      ['02', 'Bonnet Rouge · Ramadan', 'Bonnet Rouge · Ramadan'],
      ['hero', 'Peak · Ramadan', 'Peak · Ramadan'],
      ['12', 'Adaptation verticale', 'Vertical format'],
      ['13', 'Présentoir · maquette', 'Display · mockup'],
    ],
  },
  {
    slug: 'kof-festival',
    name: 'Kamer Otaku Festival',
    scope: ['Direction artistique', 'Art direction'],
    credit: 'UPgraders',
    note: [
      'J’ai photographié la première édition. Dès la deuxième, j’ai pris la direction artistique. Pour les cinq ans du festival, le torii marque aussi bien l’entrée du site que les pass du public.',
      'I photographed the first edition and took on art direction from the second. For the fifth anniversary, the torii marks both the entrance and the festival passes.',
    ],
    frames: [
      ['01', 'Miss & Master', 'Miss & Master'],
      ['03', 'Entrée du festival · simulation', 'Festival entrance · mockup'],
      ['05', 'Pass du festival · simulation', 'Festival passes · mockup'],
    ],
  },
  {
    slug: 'nsia',
    name: 'NSIA Tontines',
    scope: ['Direction artistique', 'Art direction'],
    credit: 'MATANGA Agency',
    note: [
      'Comment parler d’assurance aux membres d’une tontine depuis un panneau de rue ? J’ai mis chaque personne en scène avec son outil de travail. Le métier se lit avant le premier mot.',
      'How do you explain insurance to members of a savings circle from a billboard? I showed each person with the tools of their trade. You see the job before you read a word.',
    ],
    frames: [
      ['02', 'Affichage · commerce', 'Outdoor · market trader'],
      ['04', 'Affichage · artisanat', 'Outdoor · craftsman'],
      ['01', 'Affichage · transport', 'Outdoor · taxi driver'],
    ],
  },
  {
    slug: 'spawt',
    name: 'SPAWT',
    scope: ['Identité & direction produit', 'Identity & product direction'],
    credit: 'Abidjan',
    note: [
      'À Abidjan, le choix du restaurant commence souvent par deux questions. Dans quel quartier ? Pour quel budget ? J’ai construit la fiche autour de ces deux repères, puis du menu et des avis.',
      'In Abidjan, picking a restaurant often starts with two questions. Which neighbourhood? What budget? I built each listing around those details, then the menu and reviews.',
    ],
    frames: [
      ['android-le-cha', 'Fiche de restaurant', 'Restaurant profile'],
      ['android-menu', 'Menu de Le Cha', 'Le Cha menu'],
      ['android-avis', 'Avis détaillé', 'Review details'],
    ],
  },
  {
    slug: 'motion19-store',
    name: 'Motion19',
    scope: ['Créations retail · 2025', 'Retail artwork · 2025'],
    credit: 'Motion19',
    note: [
      'Quatre appareils dans un seul post. Pour savoir lequel est à sa portée, le lecteur doit pouvoir associer chaque prix à la bonne référence. Le bleu guide son œil de l’un à l’autre.',
      'Four cameras in one post. To see which fits their budget, readers have to connect each price to the right model. Blue leads the eye from one to the other.',
    ],
    frames: [
      ['03', 'Black Friday · boîtiers', 'Black Friday · camera bodies'],
      ['04', 'Black Friday · gamme', 'Black Friday · line-up'],
      ['02', 'DJI Mini 5 Pro', 'DJI Mini 5 Pro'],
    ],
  },
  {
    slug: 'la-barre',
    name: 'La Barre',
    scope: ['Conception produit & UX/UI', 'Product design & UX/UI'],
    credit: 'Shinkiro / UPgraders',
    note: [
      'Un brief, plusieurs versions, des retours et une décision à prendre. La Barre part de ce quotidien de directeur créatif. Je conçois l’outil pour réunir les pièces du travail et rendre la revue plus lisible.',
      'A brief, several versions, feedback and a decision to make. La Barre starts with the everyday reality of creative direction. I am building the tool to bring the work together and make reviews easier to follow.',
    ],
    frames: [
      ['02', 'La revue d’une création', 'Reviewing an asset'],
      ['hero', 'La galerie', 'Gallery'],
      ['03', 'La liste des projets', 'Project list'],
    ],
  },
] as const;

function Story({ n, children }: { n: number; children?: ReactNode }) {
  const story = stories[n]!;
  const { lang } = useLang();
  const fr = lang === 'fr';
  const [index, setIndex] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const book = findDossier(story.slug)!;
  const count = story.frames.length + 1;
  const move = (delta: number) => setIndex((current) => (current + delta + count) % count);
  const frame = story.frames[index - 1];
  const caption = frame ? frame[fr ? 1 : 2] : fr ? 'Mise en situation' : 'Presentation mockup';
  const product = frame && story.slug === 'spawt';
  const href = '/work/' + story.slug;
  return (
    <article className={s.study} data-study={story.slug} aria-label={story.name}>
      <div className={s.media}>
        <Link
          className={s.artwork}
          href={href}
          aria-label={story.name}
          data-project={frame ? story.slug : 'mockup'}
          onTouchStart={(event) => {
            const finger = event.touches[0];
            touch.current =
              event.touches.length === 1 && finger
                ? { x: finger.clientX, y: finger.clientY }
                : null;
          }}
          onTouchEnd={(event) => {
            const start = touch.current;
            const end = event.changedTouches[0];
            touch.current = null;
            if (!start || !end) return;
            const dx = end.clientX - start.x;
            if (Math.abs(dx) > Math.max(50, Math.abs(end.clientY - start.y) * 1.5))
              move(dx < 0 ? 1 : -1);
          }}
        >
          <Image
            key={index}
            unoptimized={!frame}
            src={frame ? '/work/cases/' + story.slug + '/' + frame[0] + '.webp' : book.cover}
            alt={story.name + ' · ' + caption}
            fill
            sizes="(max-width:760px) 95vw, 55vw"
            style={{ objectFit: 'contain' }}
          />
          {product && (
            <Image
              className={s.app}
              src="/work/cases/spawt/android-entree.webp"
              alt=""
              fill
              sizes="25vw"
            />
          )}
          <span>
            <Arrow diagonal />
          </span>
        </Link>
        <div className={s.frames}>
          <span aria-live="polite">
            0{index + 1} / 0{count}　{caption}
          </span>
          <div>
            {[-1, 1].map((delta) => (
              <button
                key={delta}
                type="button"
                aria-label={
                  story.name +
                  (delta === 1
                    ? fr
                      ? ' — Image suivante'
                      : ' — Next image'
                    : fr
                      ? ' — Image précédente'
                      : ' — Previous image')
                }
                onClick={() => move(delta)}
              >
                <Arrow />
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className={s.studyBody}>
        <small>
          {fr ? 'Étude de cas' : 'Case study'} · {story.scope[fr ? 0 : 1]} · {story.credit}
        </small>
        <h3>
          <Link href={href}>
            {story.name} <Arrow diagonal />
          </Link>
        </h3>

        <p>{story.note[fr ? 0 : 1]}</p>
        {children}
        <Link className={s.textLink} href={href}>
          {fr ? 'Lire l’étude de cas' : 'Read the case study'} <Arrow diagonal />
        </Link>
      </div>
    </article>
  );
}

const chapterIds = ['regard', 'direction', 'fabrique'];

export function StudioHome() {
  const { lang } = useLang();
  const L = (fr: string, en: string) => (lang === 'fr' ? fr : en);
  const [active, setActive] = useState('regard');
  const [noteIndex, setNoteIndex] = useState(0);
  const notes = [
    {
      label: L('Le jeu', 'Play'),
      title: L('Au départ, je voulais faire un jeu.', 'It started with a game.'),
      body: L(
        'Il y a presque vingt ans, je voulais créer un jeu avec un ami. Il fallait coder, dessiner, composer, écrire. Alors j’ai commencé à apprendre. Le jeu reste un fil dans ce que je fais : essayer, comprendre les règles, voir ce qu’on peut inventer avec.',
        'Almost twenty years ago, I wanted to make a game with a friend. We needed code, drawings, music and writing. So I started learning. Play still runs through what I do: trying things, understanding the rules and seeing what we can invent with them.',
      ),
      aside: L(
        'Une idée de jeu m’a donné beaucoup de choses à apprendre.',
        'One game idea gave me a lot to learn.',
      ),
    },
    {
      label: L('Le joker', 'Behind the scenes'),
      title: L('J’aime trouver la pièce qui manque.', 'I like finding the missing piece.'),
      body: L(
        'Parfois, c’est une idée ; parfois, une image, une question ou un outil. Je me reconnais dans Q, MacGyver, Géo Trouvetou : ceux qui équipent les autres. Le travail devient intéressant quand quelqu’un peut s’en saisir et avancer à son tour. C’est ce que j’aime dans le rôle du joker.',
        'Sometimes it’s an idea; sometimes an image, a question or a tool. I relate to Q, MacGyver and Gyro Gearloose: the people who equip others. The work becomes interesting when someone else can pick it up and move forward. That is the role I like to play.',
      ),
      aside: L(
        'L’étincelle, je l’ai reçue aussi. J’aimerais en transmettre.',
        'I received that spark from others, too. I’d like to pass it on.',
      ),
    },
    {
      label: L('Hors commande', 'Off the clock'),
      title: L('Tout ne finit pas en projet.', 'Some things stay just for the joy of it.'),
      body: L(
        'J’aime les jeux, les animés, la musique, les idées absurdes et cuisiner pour les autres. Je peux prendre une recette aussi au sérieux qu’une image. Il me faut cette place pour essayer quelque chose, rire, apprendre — sans qu’un livrable m’attende au bout.',
        'I enjoy games, anime, music, absurd ideas and cooking for other people. I can take a recipe as seriously as an image. I need room to try something, laugh and learn, with no deliverable waiting at the end.',
      ),
      aside: L(
        'Le porc au four ne figure pas dans les prestations.',
        'The roast pork is not on the services list.',
      ),
    },
  ] as const;
  const currentNote = notes[noteIndex] ?? notes[0];
  useEffect(() => {
    const sections = chapterIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = Math.min(window.innerHeight * 0.4, 350);
      const current = sections
        .filter((section) => section.getBoundingClientRect().top <= line)
        .at(-1);
      setActive(current?.id ?? 'regard');
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const chapterLabels = [
    L('Le regard', 'The eye'),
    L('La direction', 'The direction'),
    L('La fabrique', 'The making'),
  ];
  return (
    <StudioShell cover={<Cover />}>
      <div className={s.story} lang={lang}>
        <aside className={s.storyRail}>
          <span className={s.overline}>{L('Le fil', 'The thread')}</span>
          <nav aria-label={L('Chapitres du parcours', 'Portfolio chapters')}>
            {chapterIds.map((id, i) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
                <span>0{i + 1}</span>
                {chapterLabels[i]}
                <Arrow />
              </a>
            ))}
          </nav>
          <Link href="/work?vue=index">{L('Les 41 projets', 'All 41 projects')} ↗</Link>
        </aside>
        <div className={s.chapters}>
          <section className={s.chapter} id="regard">
            <div className={s.chapterHeading}>
              <span className={s.chapterNumber}>01</span>
              <Image
                className={s.stamp}
                alt=""
                width={540}
                height={480}
                unoptimized
                src="/atelier/camera.webp"
              />
              <div>
                <p className={s.overline}>
                  {L('Le regard / ce qui m’a formé', 'The eye / what shaped me')}
                </p>
                <h2>
                  {L('Avant de diriger,', 'Before directing,')}
                  <br />
                  <em>{L('regarder.', 'look.')}</em>
                </h2>
              </div>
            </div>
            <div className={s.photoPair}>
              <Link href="/galerie" className={s.livePhoto}>
                <Image
                  src="/work/galerie-pixieset/03-lydol-portrait.jpg"
                  alt={L(
                    'Lydol en concert, au micro, photographiée par Xtincell',
                    'Lydol performing on stage, photographed by Xtincell',
                  )}
                  width={640}
                  height={399}
                  sizes="(max-width: 680px) 92vw, 48vw"
                />
                <span>
                  {L('Lydol · Photographie de scène', 'Lydol · Stage photography')}
                  <Arrow diagonal />
                </span>
              </Link>
              <Link href="/work/kof-festival" className={s.kofPhoto}>
                <Image
                  src="/work/galerie-pixieset/01-kof-festival-2024.jpg"
                  alt={L(
                    'Participants du Kamer Otaku Festival, photographie de reportage par Xtincell',
                    'Kamer Otaku Festival attendees, documentary photograph by Xtincell',
                  )}
                  width={640}
                  height={427}
                  sizes="(max-width: 680px) 60vw, 22vw"
                />
                <span>
                  KOF · {L('Photographie', 'Photography')}
                  <Arrow diagonal />
                </span>
              </Link>
            </div>
            <Story n={1}>
              <p>
                {L(
                  'Sur les pass, la couleur indique le niveau d’accès. Le signe de l’événement reste au même endroit pour qu’on reconnaisse d’abord le festival.',
                  'On the passes, colour identifies the access level. The event mark stays in the same place so you recognise the festival first.',
                )}
              </p>
            </Story>
            <div className={s.marginNote}>
              <span>↳</span>
              <p>
                {L(
                  'Et je photographie toujours. Les personnes, la scène, les instants qu’on ne peut pas recommencer.',
                  'And I still take photographs. People, performances, moments you cannot repeat.',
                )}{' '}
                <Link href="/galerie">{L('Les collections', 'The collections')} ↗</Link>
              </p>
            </div>
          </section>

          <section className={s.chapter} id="direction">
            <div className={s.chapterHeading}>
              <span className={s.chapterNumber}>02</span>
              <Image
                className={s.stamp}
                alt=""
                width={540}
                height={480}
                unoptimized
                src="/atelier/crayon.webp"
              />
              <div>
                <p className={s.overline}>
                  {L('La direction / mon travail aujourd’hui', 'The direction / my work today')}
                </p>
                <h2>
                  {L('Faire tenir', 'Hold the whole')}
                  <br />
                  <em>{L('l’ensemble.', 'thing together.')}</em>
                </h2>
              </div>
            </div>
            <p className={s.chapterIntro}>
              {L(
                'Une idée, plusieurs formats, des personnes qui la fabriquent. Mon travail de direction consiste à garder une intention lisible à travers tout cela.',
                'One idea, several formats, people bringing it to life. My role in creative direction is to keep that intention clear throughout.',
              )}
            </p>
            <Story n={0}>
              <details className={s.scope}>
                <summary>{L('Mon rôle dans ces images', 'My role in these images')}</summary>
                <p>
                  {L(
                    'Ramadan, Noël, sport… Le contexte change et la marque doit rester reconnaissable. Chez MATANGA, je travaille à la direction artistique de ces campagnes, du visuel principal à ses déclinaisons.',
                    'Ramadan, Christmas, sport… The context changes and the brand needs to remain recognisable. At MATANGA, I work on the art direction of these campaigns, from key visuals to their variations.',
                  )}
                </p>
              </details>
            </Story>
            <Story n={2} />
            <div className={s.motionNote}>
              <div>
                <span className={s.overline}>
                  {L('Un passage important / Motion19', 'A turning point / Motion19')}
                </span>
                <h3>
                  {L('La marque continue', 'The brand continues')}
                  <br />
                  <em>{L('derrière l’image.', 'behind the image.')}</em>
                </h3>
              </div>
              <div>
                <p>
                  {L(
                    'Chez Motion19, mon rôle de Brand Manager a touché au branding, au commerce en ligne, à l’équipe digitale et à la production de contenus. J’y ai appris à regarder la marque dans son fonctionnement quotidien.',
                    'As Brand Manager at Motion19, my role spanned branding, e-commerce, the digital team and content production. I learned to look at how a brand works day to day.',
                  )}
                </p>
                <Link href="/cv" className={s.textLink}>
                  {L('Le parcours et les responsabilités', 'Background and responsibilities')}
                  <Arrow diagonal />
                </Link>
                <Link href="/work/motion19-store" className={s.archiveLink}>
                  {L('Voir aussi : créations retail de 2025', 'Also: retail artwork from 2025')} ↗
                </Link>
              </div>
            </div>
            <Story n={4} />
          </section>

          <section className={s.chapter} id="fabrique">
            <div className={s.chapterHeading}>
              <span className={s.chapterNumber}>03</span>
              <Image
                className={s.stamp}
                alt=""
                width={540}
                height={480}
                unoptimized
                src="/atelier/manette.webp"
              />
              <div>
                <p className={s.overline}>
                  {L('La fabrique / ce que je construis', 'The making / what I am building')}
                </p>
                <h2>
                  {L('Fabriquer ce', 'Build what')}
                  <br />
                  <em>{L('qui manque.', 'is missing.')}</em>
                </h2>
              </div>
            </div>
            <p className={s.chapterIntro}>
              {L(
                'Je viens des télécoms et des réseaux. Quand un problème revient dans le travail, j’ai envie de comprendre ce qui le crée. Parfois, la réponse est un outil. Sa place se vérifie ensuite dans l’usage.',
                'My background is in telecommunications and networks. When a problem keeps coming up at work, I want to understand what causes it. Sometimes, a tool is the answer. Its place in the work still has to be tested through use.',
              )}
            </p>
            <div className={s.features}>
              <Link href="/work/shinkiro">
                <Image
                  src="/work/cases/shinkiro/atelier.webp"
                  width={1200}
                  height={800}
                  alt=""
                  unoptimized
                />
                <span>
                  <small>
                    {L('Direction du programme · UPgraders', 'Programme lead · UPgraders')}
                  </small>
                  Shinkiro <Arrow diagonal />
                </span>
              </Link>
              <Link href="/work/neo-kinara">
                <Image
                  src="/medias-wiki/projets/neo-kinara/03.webp"
                  width={1024}
                  height={1024}
                  alt=""
                  unoptimized
                />
                <span>
                  <small>
                    {L('Création d’univers · Jeu de rôle', 'Worldbuilding · Role-playing game')}
                  </small>
                  NEO-KINARA <Arrow diagonal />
                </span>
              </Link>
            </div>
            <Story n={3}>
              <p>
                {L(
                  'J’y travaille sur l’identité, les contenus et le produit. Le dossier distingue les premières explorations de marque de l’application Android.',
                  'I work on identity, content and product. The case distinguishes early brand studies from the Android application.',
                )}
              </p>
            </Story>
            <Story n={5}>
              <p className={s.credit}>
                {L(
                  'Développement assisté par IA · Captures de l’outil',
                  'AI-assisted development · Product screenshots',
                )}
              </p>
              <details className={s.scope}>
                <summary>
                  {L('Un choix de conception', 'One design decision')}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  {L(
                    'Examiner une création et suivre les engagements sont deux activités différentes. La refonte les sépare. La revue rassemble la pièce, sa version, son responsable et le brief. Les retours client restent attachés aux livrables concernés.',
                    'Reviewing creative work and tracking commitments are different activities. The redesign separates them. The review brings together the asset, its version, owner and brief; client feedback stays attached to the relevant deliverables.',
                  )}
                </p>
              </details>
            </Story>
            <Link href="/tech" className={s.allTools}>
              {L('Outils, prototypes et expériences', 'Tools, prototypes and experiments')}
              <Arrow diagonal />
            </Link>
          </section>
        </div>
      </div>

      <CardTable />
      <section className={s.notebook} id="carnet" lang={lang} aria-labelledby="carnet-title">
        <div className={s.notebookIndex}>
          <span className={s.overline}>
            {L('Quelques notes personnelles', 'A few personal notes')}
          </span>
          <h2 id="carnet-title">
            {L('Ce qui me met', 'What sets me')}
            <br />
            <em>{L('en mouvement.', 'in motion.')}</em>
          </h2>
          <div className={s.noteChoices} aria-label={L('Choisir une note', 'Choose a note')}>
            {notes.map((note, i) => (
              <button
                key={i}
                type="button"
                aria-pressed={noteIndex === i}
                aria-controls="personal-note"
                onClick={() => setNoteIndex(i)}
              >
                <span>0{i + 1}</span>
                {note.label}
                <Arrow />
              </button>
            ))}
          </div>
        </div>
        <div id="personal-note" className={s.notePage} aria-live="polite" aria-atomic="true">
          <Image
            key={noteIndex}
            alt=""
            unoptimized
            className={s.token}
            width={240}
            height={220}
            src={'/atelier/' + ['manette', 'joker', 'camera'][noteIndex] + '.webp'}
          />
          <h3>{currentNote.title}</h3>
          <p>{currentNote.body}</p>
          <p className={s.noteAside}>{currentNote.aside}</p>
          <span className={s.noteSignature}>Alexandre « Xtincell » Djengue</span>
        </div>
      </section>

      <div id="profil">
        <section className={s.nextChapter} id="la-suite" lang={lang}>
          <figure>
            <Image
              src="/portrait-p2.jpg"
              width={1333}
              height={2000}
              alt="Alexandre Djengue"
              sizes="(max-width:720px) 93vw, 44vw"
            />
            <figcaption>Alexandre « Xtincell » Djengue · Douala</figcaption>
          </figure>
          <div>
            <span className={s.overline}>
              {L(
                'Le prochain chapitre · Vers des horizons plus grands',
                'The next chapter · Towards wider horizons',
              )}
            </span>
            <h2>
              {L('Diriger', 'Lead,')}
              <br />
              <em>{L('sans perdre la main.', 'and stay close to the craft.')}</em>
            </h2>
            <p>
              {L(
                'Je m’appelle Alexandre Djengue. Je signe Xtincell. À Douala, je dirige le département création de MATANGA Agency. Je suis aussi cofondateur d’UPgraders.',
                'I’m Alexandre Djengue. I sign my work Xtincell. I lead the creative department at MATANGA Agency in Douala and co-founded UPgraders.',
              )}
            </p>
            <div className={s.profileActions}>
              <CvDownload placement="profile" />
              <a href="/folio.pdf" download="Alexandre-Djengue-Portfolio.pdf">
                {L('Télécharger le portfolio', 'Download portfolio')} · PDF ↓
              </a>
            </div>
            <Link href="/cv">
              {L('Voir le parcours', 'View résumé')} <Arrow diagonal />
            </Link>
            <p>
              {L(
                'Pour Bonnet Rouge, le travail commence avant le shooting. Avec l’équipe, je prépare les gestes et les expressions dont on aura besoin pour les prochaines campagnes. Je dirige ensuite la séance et je sélectionne les images que les directeurs artistiques pourront réutiliser.',
                'For Bonnet Rouge, the work starts before the shoot. My team and I plan the gestures and expressions we’ll need for the next campaigns. I then direct the shoot and select the images the art directors will be able to reuse.',
              )}
            </p>
            <p>
              {L('Chez UPgraders, j’ai dirigé ', 'At UPgraders I led ')}
              <Link href="/work/shinkiro">Shinkiro</Link>
              {L(
                ' pour qu’on puisse retrouver, jusque dans le fichier livré, la raison d’un choix créatif. Dans mon jeu de rôle ',
                ' so we could trace a creative decision all the way to the delivered file. In my role-playing game ',
              )}
              <Link href="/work/neo-kinara">NEO-KINARA</Link>
              {L(
                ', c’est le griot qui garde la mémoire des choix du joueur.',
                ', the griot remembers the choices each player makes.',
              )}
            </p>
            <p>
              {L(
                'Je veux rester assez proche de la fabrication pour comprendre ce que je demande aux autres. Donner une direction, rendre mes choix compréhensibles et laisser à chacun la place de faire son métier. Ma polyvalence m’aide à relier les pièces ; le travail se construit à plusieurs.',
                'I want to stay close enough to the making to understand what I ask of other people. Set a direction, make my choices clear and give people room to practise their craft. My range helps me connect the pieces; the work is built together.',
              )}
            </p>
            <p className={s.nextSignature}>
              {L(
                'Choisir les engagements que je peux tenir. Garder de la place pour créer, apprendre et vivre.',
                'Choose commitments I can keep. Leave room to create, learn and live.',
              )}
            </p>
            <Link href="/tarifs">
              {L('Travailler ensemble', 'Working together')}
              <Arrow diagonal />
            </Link>
          </div>
        </section>
      </div>
      <section className={s.reel} id="showreel" lang={lang}>
        <div className={s.reelText}>
          <span className={s.overline}>{L('Les pièces en mouvement', 'The work in motion')}</span>
          <h2>
            {L('48 secondes', '48 seconds')}
            <br />
            <em>{L('dans mon univers.', 'inside my world.')}</em>
          </h2>
          <p>
            {L(
              'Campagnes, images et systèmes. Le film rassemble quelques-unes des pièces de ce parcours.',
              'Campaigns, images and systems. The film brings together a few pieces from this practice.',
            )}
          </p>
        </div>
        <Showreel poster />
      </section>
      <section className={s.more} lang={lang}>
        <div>
          <span className={s.overline}>{L('Il reste à explorer', 'More to explore')}</span>
          <Link href="/work" className={s.archiveTitle}>
            {L('Tout le travail.', 'All the work.')}
            <Arrow diagonal />
          </Link>
          <p>
            {L(
              'Les projets, leurs contextes, leurs crédits. Et les archives qui racontent aussi le chemin.',
              'Projects, context, credits. And the archives that tell the rest of the story.',
            )}
          </p>
          <a className={s.textLink} href="/folio.pdf" download="Alexandre-Djengue-Portfolio.pdf">
            {L('Télécharger le folio', 'Download portfolio')} (PDF) ↓
          </a>
        </div>
        <div className={s.conversations} id="presse">
          <h2>{L('Publications & conversations', 'Publications & conversations')}</h2>
          {PRESS.map((item) => (
            <a key={item.url} href={item.url} target="_blank" rel="noreferrer">
              <span>
                {item.outlet} · {pick(item.date, lang)}
              </span>
              <strong>{pick(item.title, lang)}</strong>
              <Arrow diagonal />
            </a>
          ))}
        </div>
      </section>
    </StudioShell>
  );
}
