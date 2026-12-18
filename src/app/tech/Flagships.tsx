'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLang } from '@/lib/i18n';
import { Arrow } from '@/components/studio/Studio';
import { findDossier } from '@/components/studio/dossiers';
import s from '@/styles/tech.module.css';

const shinkiro = findDossier('shinkiro')!;
const kinara = findDossier('neo-kinara')!;
const links = [
  ['#lafusee', 'La Fusée'],
  ['/upgraders', 'UPgraders'],
  ['#galahad', 'Galahad'],
  ['/work/la-barre', 'La Barre'],
] as const;

export function Flagships() {
  const { lang } = useLang(),
    i = lang === 'fr' ? 0 : 1;
  const [index, select] = useState(0);
  const frame = shinkiro.frames[index]!;
  return (
    <>
      <section className={s.programme} id="shinkiro" aria-labelledby="shinkiro-heading">
        <div className={s.programmeIntro}>
          <div>
            <span className={s.label}>
              {i ? 'Programme lead · UPgraders' : 'Direction du programme · UPgraders'}　/　2026
            </span>
            <h2 id="shinkiro-heading">Shinkiro</h2>
          </div>
          <p>
            {i
              ? 'How do you make sure the work that gets made still answers the original brief? At UPgraders, I led Shinkiro to connect brand strategy, the agency, production and the tools we use to make creative decisions.'
              : 'Comment garder l’intention du brief jusqu’à la dernière version livrée ? Chez UPgraders, j’ai dirigé Shinkiro pour relier la stratégie de marque, le travail de l’agence, la production et les outils de la décision créative.'}
          </p>
        </div>
        <div className={s.atlas}>
          <div>
            <div className={s.engraving}>
              <Image
                key={frame.src}
                src={frame.src}
                alt={frame.title[i]}
                unoptimized
                width={640}
                height={427}
              />
            </div>
            <div className={s.legend}>
              <span>{i ? 'Shinkiro · Portal artwork' : 'Shinkiro · Gravures du portail'}</span>
              <div>
                {[-1, 1].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => select((index + n + 4) % 4)}
                    aria-label={
                      n === 1
                        ? i
                          ? 'Next chapter'
                          : 'Volet suivant'
                        : i
                          ? 'Previous chapter'
                          : 'Volet précédent'
                    }
                  >
                    <Arrow />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className={s.layers}>
            {shinkiro.frames.map((f, n) => (
              <div key={f.src} data-selected={n === index}>
                <button
                  type="button"
                  aria-expanded={index === n}
                  aria-controls={'layer-' + n}
                  onClick={() => select(n)}
                >
                  <span>0{n + 1}</span>
                  {f.title[i]}
                  <Arrow diagonal />
                </button>
                <div id={'layer-' + n} hidden={index !== n}>
                  <p>{f.note[i]}</p>
                  <Link href={links[n]![0]}>
                    {links[n]![1]} <Arrow diagonal />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className={s.programmeFoot}>
          <Link href="/work/shinkiro">
            {i ? 'Read the Shinkiro case study' : 'Lire l’étude Shinkiro'}
            <Arrow diagonal />
          </Link>
          <span>{i ? '4 areas of work　/　17 components' : '4 volets　/　17 composants'}</span>
        </div>
      </section>
      <section className={s.kinara} id="neo-kinara" aria-labelledby="kinara-heading">
        <div>
          <span className={s.label}>
            {i ? 'Personal project · Art direction' : 'Projet personnel · Direction artistique'}
          </span>
          <h2 id="kinara-heading">NEO-KINARA</h2>
          <em>Le Tambour des Égun</em>
          <p>
            {i
              ? 'What if you could finish an RPG without a single fight? In my afrofuturist city, players write their own actions. A griot remembers their words and weaves a story in fifteen beats.'
              : 'Et si on pouvait finir un jeu de rôle sans se battre ? Dans ma ville afrofuturiste, le joueur écrit ses propres gestes. Un griot se souvient de ses paroles et tisse le récit en quinze battements.'}
          </p>
          <Link href="/work/neo-kinara">
            {i ? 'Explore the universe' : 'Entrer dans l’univers'}
            <Arrow diagonal />
          </Link>
        </div>
        <Link className={s.artbook} href="/work/neo-kinara#sequence">
          <Image src={kinara.frames[1]!.src} alt="" width={1024} height={1024} unoptimized />
          <Image src={kinara.cover} alt="" width={1024} height={1024} unoptimized />
          <span>
            {i ? 'Character studies' : 'Recherches de personnages'} <Arrow diagonal />
          </span>
        </Link>
      </section>
    </>
  );
}
