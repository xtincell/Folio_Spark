'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLang } from '@/lib/i18n';
import { dossiers } from './dossiers';
import s from '@/styles/projection.module.css';

const sequence = [
  'shinkiro',
  'friesland-campina',
  'neo-kinara',
  'kof-festival',
  'spawt',
  'goodlocs',
  'nsia',
  'la-barre',
  'tcg-bonnet-rouge',
].map((slug) => dossiers.find((d) => d.slug === slug)!);
const length = sequence.length + 1;
const duration = 6300;
export function Projection({ children, coverClass }: { children: ReactNode; coverClass: string }) {
  const { lang } = useLang(),
    fr = lang === 'fr';
  const [idx, set] = useState(0);
  const [paused, pause] = useState(false);
  const [hold, stop] = useState(false);
  const [onscreen, show] = useState(false);
  const [reduce, less] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const meter = useRef<HTMLSpanElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const active = sequence[idx - 1];
  const playing = !paused && !hold && onscreen;
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion:reduce)');
    const update = () => {
      less(motion.matches);
      pause(motion.matches);
    };
    update();
    motion.addEventListener('change', update);
    let visible = false;
    const check = () =>
      show(visible && !document.hidden && !document.querySelector('dialog[open]'));
    const ob = new IntersectionObserver(
      (entries) => {
        visible = !!entries[0]?.isIntersecting;
        check();
      },
      { threshold: 0.23 },
    );
    ob.observe(root.current!);
    const dialogWatcher = new MutationObserver(check);
    dialogWatcher.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ['open'],
    });
    document.addEventListener('visibilitychange', check);
    return () => {
      motion.removeEventListener('change', update);
      ob.disconnect();
      dialogWatcher.disconnect();
      document.removeEventListener('visibilitychange', check);
    };
  }, []);
  useEffect(() => {
    const reel = strip.current!;
    const thumb = reel.children[idx] as HTMLElement;
    if (reel.scrollWidth > reel.clientWidth)
      reel.scrollTo({
        left: thumb.offsetLeft - (reel.clientWidth - thumb.offsetWidth) / 2,
        behavior: reduce ? 'instant' : 'smooth',
      });
  }, [idx, reduce]);
  const elapsed = useRef(0);
  useEffect(() => {
    if (!playing) return;
    const start = performance.now() - elapsed.current;
    let frame = 0;
    function progress(now: number) {
      elapsed.current = Math.max(0, now - start);
      if (meter.current)
        meter.current.style.transform = 'scaleX(' + Math.min(1, elapsed.current / duration) + ')';
      if (elapsed.current >= duration) {
        elapsed.current = 0;
        set((idx + 1) % length);
      } else frame = requestAnimationFrame(progress);
    }
    frame = requestAnimationFrame(progress);
    return () => cancelAnimationFrame(frame);
  }, [idx, playing]);
  function choose(n: number) {
    elapsed.current = 0;
    pause(true);
    set((n + length) % length);
    if (meter.current) meter.current.style.transform = 'scaleX(0)';
  }
  return (
    <div
      className={s.projection}
      ref={root}
      data-paused={!playing}
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).closest('video,dialog')) return;
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          choose(idx + (e.key === 'ArrowRight' ? 1 : -1));
        }
      }}
    >
      <section
        id="top"
        className={coverClass}
        lang={lang}
        data-open={!!active}
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse' || reduce) return;
          e.currentTarget.style.setProperty(
            '--mx',
            String((e.clientX / window.innerWidth - 0.5) * 2),
          );
          e.currentTarget.style.setProperty('--my', String(e.clientY / window.innerHeight - 0.5));
        }}
      >
        {children}
        <div
          className={s.window}
          data-open={!!active}
          onMouseEnter={() => {
            if (active) stop(true);
          }}
          onMouseLeave={() => stop(false)}
          onTouchStart={(e) => {
            const p = e.touches[0];
            if (p) touch.current = { x: p.clientX, y: p.clientY };
          }}
          onTouchEnd={(e) => {
            const p = e.changedTouches[0],
              a = touch.current;
            touch.current = null;
            if (p && a && Math.abs(p.clientX - a.x) > Math.max(40, Math.abs(p.clientY - a.y)))
              choose(idx + (p.clientX < a.x ? 1 : -1));
          }}
        >
          {active && (
            <Link
              key={idx}
              href={'/work/' + active.slug}
              className={s.reveal}
              prefetch={false}
              onFocus={() => pause(true)}
            >
              <Image
                src={active.cover}
                width={1672}
                height={941}
                alt=""
                unoptimized
                loading="eager"
              />
              <div className={s.caption}>
                <span>{active.field[fr ? 0 : 1]}</span>
                <strong>{active.name}</strong>
                <span>
                  {fr ? 'Lire l’étude' : 'Read the case'}{' '}
                  <svg
                    viewBox="0 0 16 16"
                    width="14"
                    height="14"
                    fill="none"
                    aria-hidden="true"
                    style={{ display: 'inline' }}
                  >
                    <path d="M2 14L14 2M2 2h12v12" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </span>
              </div>
              <small>{active.coverLabel[fr ? 0 : 1]}</small>
            </Link>
          )}
        </div>
      </section>
      <div
        className={s.controls}
        role="group"
        aria-label={fr ? 'Projections du portfolio' : 'Portfolio screenings'}
      >
        <div className={s.left}>
          <button
            className={s.play}
            onClick={() => {
              stop(false);
              pause(!paused);
            }}
            type="button"
            aria-label={
              paused
                ? fr
                  ? 'Lancer le défilement'
                  : 'Start slideshow'
                : fr
                  ? 'Mettre en pause'
                  : 'Pause slideshow'
            }
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
              {paused ? <path d="M6 4L20 12 6 20Z" /> : <path d="M5 4h5v16H5zm9 0h5v16h-5z" />}
            </svg>
          </button>
          <div aria-live={paused ? 'polite' : 'off'}>
            <small>
              {String(idx + 1).padStart(2, '0')} / {length}
            </small>
            <strong>{active?.name || 'Alexandre Djengue'}</strong>
          </div>
        </div>
        <div className={s.strip} ref={strip}>
          {[null, ...sequence].map((item, n) => (
            <button
              key={n}
              type="button"
              aria-pressed={n === idx}
              onClick={() => choose(n)}
              aria-label={item?.name || (fr ? 'Portrait d’Alexandre' : 'Alexandre’s portrait')}
            >
              <Image
                src={item?.cover || '/portrait.jpg'}
                alt=""
                width={190}
                height={112}
                sizes="120px"
                loading="eager"
              />
            </button>
          ))}
        </div>
        <div className={s.pair}>
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => choose(idx + d)}
              aria-label={
                d > 0
                  ? fr
                    ? 'Projection suivante'
                    : 'Next slide'
                  : fr
                    ? 'Projection précédente'
                    : 'Previous slide'
              }
            >
              <svg width="25" height="20" viewBox="0 0 30 20" fill="none">
                <path d="M1 10H28M19 1L28 10 19 19" strokeWidth="1.7" stroke="currentColor" />
              </svg>
            </button>
          ))}
        </div>
        <span ref={meter} className={s.meter} />
      </div>
    </div>
  );
}
