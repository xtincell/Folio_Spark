'use client';
import { useRef, useState, type TouchEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Arrow } from '@/components/studio/Studio';
import { useLang, pick } from '@/lib/i18n';
import type { Build } from './content';
import s from '@/styles/tech.module.css';

function Print({ art }: { art: NonNullable<Build['art']> }) {
  return (
    <div className={s.print} data-art={art} aria-hidden="true">
      <div className={s.graph} />
      <svg viewBox="0 0 600 337" fill="none" stroke="currentColor">
        <ellipse cx="300" cy="168" rx="258" ry="83" transform="rotate(-16 300 168)" />
        <ellipse
          cx="300"
          cy="168"
          rx="202"
          ry="128"
          strokeDasharray="5 9"
          transform="rotate(29 300 168)"
        />
        <path d="M86 118h52m-26-26v52m383 93h36m-18-18v36M468 60h24m-12-12v24" strokeWidth="3" />
        <circle cx="105" cy="268" r="6" fill="currentColor" />
        <circle cx="453" cy="65" r="5" fill="currentColor" />
      </svg>
      <div className={s.stamp}>
        <Image unoptimized src="/tech/instruments.webp" width="1254" height="1254" alt="" />
      </div>
    </div>
  );
}
function Gallery({ book }: { book: Build }) {
  const { lang } = useLang(),
    fr = lang === 'fr';
  const modal = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const name = pick(book.name, lang);
  if (!book.frames)
    return (
      <figure>
        <Print art={book.art} />
        <figcaption className={s.legend}>
          <span>Illustration · {name}</span>
        </figcaption>
      </figure>
    );
  const frames = book.frames,
    frame = frames[index]!,
    caption = pick(frame.caption, lang),
    alt = name + ' · ' + caption;
  const step = (by: number) => setIndex((n) => (n + by + frames.length) % frames.length);
  const start = (e: TouchEvent) => {
    const t = e.touches[0];
    touch.current = t && e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
  };
  const end = (e: TouchEvent) => {
    const from = touch.current,
      t = e.changedTouches[0];
    touch.current = null;
    if (!from || !t) return;
    const dx = t.clientX - from.x;
    if (Math.abs(dx) > Math.max(48, Math.abs(t.clientY - from.y) * 1.5)) step(dx < 0 ? 1 : -1);
  };
  const controls = (
    <div className={s.legend}>
      <span aria-live="polite">
        {frames.length > 1 && (
          <b>
            0{index + 1} / 0{frames.length}
          </b>
        )}
        {caption}
      </span>
      {frames.length > 1 && (
        <div>
          {[-1, 1].map((d) => (
            <button
              type="button"
              key={d}
              onClick={() => step(d)}
              aria-label={
                name +
                ' · ' +
                (d === 1
                  ? fr
                    ? 'Image suivante'
                    : 'Next image'
                  : fr
                    ? 'Image précédente'
                    : 'Previous image')
              }
            >
              <Arrow />
            </button>
          ))}
        </div>
      )}
    </div>
  );
  const asset = (
    <Image key={frame.src} unoptimized src={frame.src} width={1600} height={1000} alt={alt} />
  );
  return (
    <figure>
      <button
        type="button"
        className={s.mount}
        onTouchStart={start}
        onTouchEnd={end}
        onClick={() => modal.current?.showModal()}
        aria-label={(fr ? 'Agrandir' : 'Enlarge') + ' · ' + alt}
      >
        {asset}
        <span aria-hidden="true">+</span>
      </button>
      <figcaption>{controls}</figcaption>
      <dialog
        ref={modal}
        className={s.viewer}
        aria-label={name}
        onClick={(e) => {
          if (e.currentTarget === e.target) modal.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1);
          if (e.key === 'ArrowRight') step(1);
        }}
      >
        <div className={s.top}>
          <strong>{name}</strong>
          <button type="button" onClick={() => modal.current?.close()}>
            {fr ? 'Fermer' : 'Close'} ×
          </button>
        </div>
        <div className={s.large} onTouchStart={start} onTouchEnd={end}>
          {asset}
        </div>
        {controls}
      </dialog>
    </figure>
  );
}

export function ProjectPlate({ book }: { book: Build }) {
  const { lang } = useLang();
  const internal = book.href?.startsWith('/');
  return (
    <article id={book.id} className={s.project} aria-labelledby={'title-' + book.id}>
      <Gallery book={book} />
      <div className={s.heading}>
        <h3 id={'title-' + book.id}>{pick(book.name, lang)}</h3>
        <span>{pick(book.status, lang)}</span>
      </div>
      <strong className={s.role}>{pick(book.role, lang)}</strong>
      <p>{pick(book.desc, lang)}</p>
      <div className={s.bottom}>
        <span>{book.stack.join(' · ')}</span>
        <div>
          {book.study && (
            <Link href={book.study}>
              {lang === 'fr' ? 'Lire l’étude de cas' : 'Read the case study'} <Arrow diagonal />
            </Link>
          )}
          {book.href ? (
            <a
              href={book.href}
              target={internal ? undefined : '_blank'}
              rel={internal ? undefined : 'noreferrer'}
            >
              {pick(book.linkLabel, lang)} <Arrow diagonal />
            </a>
          ) : (
            <em>{pick(book.linkLabel, lang)}</em>
          )}
        </div>
      </div>
    </article>
  );
}
