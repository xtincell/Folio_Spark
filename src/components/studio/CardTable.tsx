'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLang } from '@/lib/i18n';
import { Arrow } from './Studio';
import s from '@/styles/cardTable.module.css';

const deck = [
  ['04', 'L’as à table', 'The ace at the table'],
  ['05', 'Le valet en cuisine', 'The jack in the kitchen'],
  ['06', 'Le roi au restaurant', 'The king at a restaurant'],
] as const;

export function CardTable() {
  const { lang } = useLang();
  const fr = lang === 'fr';
  const [face, setFace] = useState(0);
  const deal = () => setFace((f) => (f + 1) % deck.length);
  const label = fr ? 'Tirer une carte' : 'Draw a card';
  return (
    <section id="puissance-lactee" className={s.table} aria-labelledby="deck-title">
      <div className={s.copy}>
        <span>Bonnet Rouge　/　MATANGA　/　2025</span>
        <h2 id="deck-title">
          {fr ? 'À toi' : 'Your'} <em>{fr ? 'de jouer.' : 'turn.'}</em>
        </h2>
        <p>
          {fr
            ? 'Où placer la boîte de lait sur une carte à jouer ? Dans Puissance Lactée, l’as la pose à table, le valet s’en sert pour un gâteau et le roi la retrouve au restaurant.'
            : 'Where does a milk tin go on a playing card? In Puissance Lactée, the ace puts it on the table, the jack uses it for a cake and the king finds it at a restaurant.'}
        </p>
        <Link href="/work/tcg-bonnet-rouge">
          {fr ? 'Découvrir Puissance Lactée' : 'Explore Puissance Lactée'} <Arrow diagonal />
        </Link>
      </div>
      <div className={s.stage}>
        <button className={s.hand} type="button" onClick={deal} aria-label={label}>
          {deck.map(([id, first, second], i) => (
            <Image
              key={id}
              data-slot={(i + 3 - face) % 3}
              src={'/work/cases/tcg-bonnet-rouge/' + id + '.webp'}
              alt={fr ? first : second}
              width={645}
              height={954}
              unoptimized
            />
          ))}
        </button>
        <div className={s.label}>
          <span aria-live="polite">
            0{face + 1}　{deck[face]![fr ? 1 : 2]}
          </span>
          <button type="button" onClick={deal}>
            {label}{' '}
            <svg viewBox="0 0 20 20" width="18" fill="none" aria-hidden="true">
              <path d="M3 11a7 7 0 1 0 2-6L3 7m0-5v5h5" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
