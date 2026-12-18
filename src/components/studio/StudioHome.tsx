'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLang, pick } from '@/lib/i18n';
import { PRESS } from '@/components/folio/data/press';
import { Arrow, StudioShell } from './Studio';
import { Cover } from './Cover';
import s from '@/styles/portrait.module.css';

const stories = [
  {
    slug: 'friesland-campina',
    name: 'Bonnet Rouge',
    scope: ['Campagne Ramadan', 'Ramadan campaign'],
    credit: 'MATANGA Agency',
    note: [
      'Deux mains versent le lait, l’une à l’aube, l’autre au coucher du soleil. J’ai animé les séances de création et arbitré les pistes autour de cette idée de présence, du sahur à l’iftar.',
      'Two hands pour milk, one at daybreak, the other at sunset. I led the creative sessions and chose a direction built around the brand’s presence from sahur to iftar.',
    ],
    frames: [
      ['02', 'Affiche Ramadan', 'Ramadan poster'],
      ['12', 'Adaptation verticale', 'Vertical format'],
      ['13', 'Présentoir en magasin', 'In-store display'],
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
] as const;

function Story({ story }: { story: (typeof stories)[number] }) {
  const { lang } = useLang();
  const fr = lang === 'fr';
  const [index, setIndex] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const move = (delta: number) =>
    setIndex((current) => (current + delta + story.frames.length) % story.frames.length);
  const frame = story.frames[index]!;
  const caption = frame[fr ? 1 : 2];
  const product = story.slug === 'spawt';
  const href = '/work/' + story.slug;
  return (
    <article className={s.story} aria-label={story.name}>
      <Link
        className={s.artwork}
        href={href}
        aria-label={story.name}
        data-project={story.slug}
        onTouchStart={(event) => {
          const finger = event.touches[0];
          touch.current =
            event.touches.length === 1 && finger ? { x: finger.clientX, y: finger.clientY } : null;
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
          key={frame[0]}
          src={'/work/cases/' + story.slug + '/' + frame[0] + '.webp'}
          alt={caption}
          fill
          sizes="(max-width:760px) 95vw, 55vw"
          style={{ objectFit: product || index !== 0 ? 'contain' : 'cover' }}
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
          0{index + 1} / 0{story.frames.length}　{caption}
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
      <h3>
        <Link href={href}>
          {story.name} <Arrow diagonal />
        </Link>
      </h3>
      <small>
        {story.scope[fr ? 0 : 1]} · {story.credit}
      </small>
      <p>{story.note[fr ? 0 : 1]}</p>
    </article>
  );
}

export function StudioHome() {
  const { lang } = useLang();
  const L = (fr: string, en: string) => (lang === 'fr' ? fr : en);
  const [noteIndex, setNoteIndex] = useState(0);
  const notes = [
    {
      label: L('Le jeu', 'Play'),
      title: L('Au départ, je voulais faire un jeu.', 'It started with a game.'),
      body: L(
        'Il y a presque vingt ans, je voulais créer un jeu avec un ami. Il fallait coder, dessiner, composer, écrire. Alors j’ai commencé à apprendre. Le jeu reste un fil dans ce que je fais : essayer, comprendre les règles, voir ce qu’on peut inventer avec.',
        'Almost twenty years ago, I wanted to make a game with a friend. We needed code, drawings, music and writing. So I started learning. Play still runs through what I do: trying things, understanding the rules and seeing what we can invent with them.'
      ),
      aside: L(
        'Une idée de jeu m’a donné beaucoup de choses à apprendre.',
        'One game idea gave me a lot to learn.'
      ),
    },
    {
      label: L('Le joker', 'Behind the scenes'),
      title: L('J’aime trouver la pièce qui manque.', 'I like finding the missing piece.'),
      body: L(
        'Parfois, c’est une idée ; parfois, une image, une question ou un outil. Je me reconnais dans Q, MacGyver, Géo Trouvetou : ceux qui équipent les autres. Le travail devient intéressant quand quelqu’un peut s’en saisir et avancer à son tour. C’est ce que j’aime dans le rôle du joker.',
        'Sometimes it’s an idea; sometimes an image, a question or a tool. I relate to Q, MacGyver and Gyro Gearloose: the people who equip others. The work becomes interesting when someone else can pick it up and move forward. That is the role I like to play.'
      ),
      aside: L(
        'L’étincelle, je l’ai reçue aussi. J’aimerais en transmettre.',
        'I received that spark from others, too. I’d like to pass it on.'
      ),
    },
    {
      label: L('Hors commande', 'Off the clock'),
      title: L('Tout ne finit pas en projet.', 'Some things stay just for the joy of it.'),
      body: L(
        'J’aime les jeux, les animés, la musique, les idées absurdes et cuisiner pour les autres. Je peux prendre une recette aussi au sérieux qu’une image. Il me faut cette place pour essayer quelque chose, rire, apprendre — sans qu’un livrable m’attende au bout.',
        'I enjoy games, anime, music, absurd ideas and cooking for other people. I can take a recipe as seriously as an image. I need room to try something, laugh and learn, with no deliverable waiting at the end.'
      ),
      aside: L(
        'Le porc au four ne figure pas dans les prestations.',
        'The roast pork is not on the services list.'
      ),
    },
  ] as const;
  const currentNote = notes[noteIndex] ?? notes[0];
  return (
    <StudioShell cover={<Cover />}>
      <section id="direction" className={s.selection}>
        <div className={s.head}>
          <h2>{L('Projets choisis', 'Selected work')}</h2>
          <Link href="/work?vue=index">
            {L('Tous les projets', 'All projects')} <Arrow diagonal />
          </Link>
        </div>
        <div className={s.stories}>
          {stories.map((story) => (
            <Story key={story.slug} story={story} />
          ))}
        </div>
        <div className={s.actions}>
          <Link href="/work">
            {L('Explorer le portfolio', 'Explore the portfolio')} <Arrow />
          </Link>
          <a href="/folio.pdf" download>
            {L('Télécharger le folio', 'Download portfolio')} (PDF) ↓
          </a>
        </div>
      </section>
      <section id="profil" className={s.profile}>
        <Image
          src="/portrait.jpg"
          width={610}
          height={610}
          sizes="(max-width:760px) 92vw, 40vw"
          alt="Alexandre Djengue"
        />
        <div>
          <h2>{L('À propos', 'About me')}</h2>
          <p>
            {L(
              'Je m’appelle Alexandre Djengue. Je signe Xtincell. À Douala, je dirige le département création de MATANGA Agency. Je suis aussi cofondateur d’UPgraders.',
              'I’m Alexandre Djengue. I sign my work Xtincell. I lead the creative department at MATANGA Agency in Douala and co-founded UPgraders.'
            )}
          </p>
          <p>
            {L(
              'Pour Bonnet Rouge, le travail commence avant le shooting. Avec l’équipe, je prépare les gestes et les expressions dont on aura besoin pour les prochaines campagnes. Je dirige ensuite la séance et je sélectionne les images que les directeurs artistiques pourront réutiliser.',
              'For Bonnet Rouge, the work starts before the shoot. My team and I plan the gestures and expressions we’ll need for the next campaigns. I then direct the shoot and select the images the art directors will be able to reuse.'
            )}
          </p>
          <div className={s.links}>
            <Link href="/cv">
              {L('Parcours & CV', 'Experience & résumé')} <Arrow diagonal />
            </Link>
            <Link href="/tarifs">
              {L('Travailler ensemble', 'Work with me')} <Arrow diagonal />
            </Link>
          </div>
        </div>
      </section>
      <div className={s.more}>
        <Link href="/galerie" id="regard">
          <Image
            src="/work/galerie-pixieset/03-lydol-portrait.jpg"
            alt="Lydol"
            width={640}
            height={399}
          />
          <span>
            {L('Photographie', 'Photography')}
            <Arrow diagonal />
          </span>
        </Link>
        <Link href="/tech" id="fabrique">
          <Image src="/work/cases/la-barre/02.webp" alt="La Barre" width={1200} height={800} />
          <span>
            {L('Outils & expériences', 'Tools & experiments')}
            <Arrow diagonal />
          </span>
        </Link>
      </div>
      <div className={s.read}>
        <section id="carnet">
          <h2>{L('Carnet personnel', 'Notebook')}</h2>
          <div className={s.choices}>
            {notes.map((note, i) => (
              <button
                key={i}
                type="button"
                aria-pressed={i === noteIndex}
                onClick={() => setNoteIndex(i)}
              >
                {note.label}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <h3>{currentNote.title}</h3>
            <p>{currentNote.body}</p>
            <small>{currentNote.aside}</small>
          </div>
        </section>
        <section id="presse">
          <h2>{L('Publications', 'In print & on air')}</h2>
          {PRESS.map((item) => (
            <a key={item.url} href={item.url} target="_blank" rel="noreferrer">
              <span>
                <small>
                  {item.outlet} · {pick(item.date, lang)}
                </small>
                {pick(item.title, lang)}
              </span>
              <Arrow diagonal />
            </a>
          ))}
        </section>
      </div>
    </StudioShell>
  );
}
