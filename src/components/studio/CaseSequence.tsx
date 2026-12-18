'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Dossier } from './dossiers';
import { useLang } from '@/lib/i18n';
import s from '@/styles/sequence.module.css';

export function CaseOpening({
  book,
  year,
  open,
}: {
  book: Dossier;
  year: string;
  open: () => void;
}) {
  const { lang } = useLang();
  const i = lang === 'fr' ? 0 : 1;
  return (
    <section className={s.opening} style={{ '--tone': book.accent } as CSSProperties}>
      <button
        aria-label={(i ? 'Enlarge' : 'Agrandir') + ' · ' + book.name}
        onClick={open}
        type="button"
      >
        <Image
          src={book.cover}
          style={book.slug === 'neo-kinara' ? { objectPosition: '50% 25%' } : undefined}
          alt={book.name}
          priority
          unoptimized
          fill
        />
      </button>
      <Link href="/work" className={s.back}>
        ← {i ? 'Case studies' : 'Études de cas'}
      </Link>
      <div className={s.legend}>
        <span>
          {book.field[i]}　 /　{year}
        </span>
        <h1>{book.name}</h1>
        <a href="#sequence">{i ? 'See the process' : 'Voir la démarche'} ↓</a>
      </div>
      <small>{book.coverLabel[i]}</small>
    </section>
  );
}

export function CaseSequence({ book, open }: { book: Dossier; open: (src: string) => void }) {
  const { lang } = useLang();
  const i = lang === 'fr' ? 0 : 1;
  const [active, setActive] = useState(0);
  const [raw, showRaw] = useState(false);
  const activeFrame = book.frames[active]!;
  const scroller = useRef<HTMLDivElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const refs = useRef<(HTMLElement | null)[]>([]);
  const master = activeFrame.src.startsWith('/scenes/')
    ? activeFrame.src.replace('/scenes/' + book.slug + '-', '/work/cases/' + book.slug + '/')
    : undefined;
  const current = raw && master ? master : activeFrame.src;
  useEffect(() => {
    let tick = 0;
    function sync() {
      tick = 0;
      const anchor = board.current!.getBoundingClientRect();
      const line =
        window.innerWidth <= 780
          ? anchor.bottom + (innerHeight - anchor.bottom) * 0.39
          : innerHeight * 0.52;
      let nearest = 0,
        dist = Infinity;
      refs.current.forEach((el, n) => {
        if (!el) return;
        const box = el.getBoundingClientRect();
        const diff = Math.abs(box.top + box.height * 0.5 - line);
        if (diff < dist) {
          dist = diff;
          nearest = n;
        }
      });
      setActive(nearest);
    }
    function listen() {
      if (!tick) tick = requestAnimationFrame(sync);
    }
    const ob = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) {
        listen();
        window.addEventListener('scroll', listen, { passive: true });
      } else window.removeEventListener('scroll', listen);
    });
    ob.observe(scroller.current!);
    window.addEventListener('resize', listen);
    return () => {
      ob.disconnect();
      cancelAnimationFrame(tick);
      window.removeEventListener('scroll', listen);
      window.removeEventListener('resize', listen);
    };
  }, []);
  function go(n: number) {
    const rect = refs.current[n]!.getBoundingClientRect();
    const height = board.current!.offsetHeight;
    const line =
      innerWidth <= 780
        ? 56 + height + Math.max(0, innerHeight - height - 56) * 0.39
        : innerHeight * 0.52;
    window.scrollBy({
      top: rect.top + rect.height / 2 - line,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }
  return (
    <section id="sequence" className={s.section} style={{ '--tone': book.accent } as CSSProperties}>
      <div className={s.title}>
        <span>{i ? 'Director’s notes' : 'Notes de direction'}</span>
        <h2>{book.question[i]}</h2>
      </div>
      <div ref={scroller} className={s.flow}>
        <div ref={board} className={s.pinned}>
          <div className={s.visual}>
            <button
              type="button"
              onClick={() => open(current)}
              aria-label={(i ? 'Enlarge' : 'Agrandir') + ' · ' + activeFrame.title[i]}
            >
              {book.frames.map((f) => (
                <Image
                  key={f.src}
                  width={1672}
                  height={941}
                  unoptimized
                  src={f.src}
                  aria-hidden={current !== f.src}
                  alt={f.title[i]}
                />
              ))}
              {master && raw && (
                <Image
                  key={master}
                  width={1672}
                  height={941}
                  unoptimized
                  src={master}
                  aria-hidden={false}
                  alt={activeFrame.title[i]}
                />
              )}
              <span>＋</span>
            </button>
          </div>
          <div className={s.caption}>
            <div>
              {book.frames.map((f, n) => (
                <button
                  type="button"
                  key={f.src}
                  onClick={() => go(n)}
                  aria-label={f.title[i]}
                  aria-current={active === n ? 'step' : undefined}
                >
                  0{n + 1}
                </button>
              ))}
            </div>
            {master ? (
              <button type="button" className={s.mode} onClick={() => showRaw(!raw)}>
                {raw
                  ? i
                    ? 'View mockup'
                    : 'Voir le mockup'
                  : i
                    ? 'View original'
                    : 'Voir l’original'}{' '}
                ⇄
              </button>
            ) : (
              <span>
                {activeFrame.simulated ? (i ? 'Mockup' : 'Simulation') : book.sourceLabel[i]}
              </span>
            )}
          </div>
        </div>
        <div className={s.text}>
          {book.frames.map((f, n) => (
            <article
              key={f.src}
              ref={(el) => {
                refs.current[n] = el;
              }}
              data-current={active === n}
            >
              <span>
                0{n + 1}　/　0{book.frames.length}{' '}
                {f.simulated &&
                  !(active === n && raw && master) &&
                  ' · ' + (i ? 'Mockup' : 'Simulation')}
              </span>
              <h3>{f.title[i]}</h3>
              <p>{f.note[i]}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
