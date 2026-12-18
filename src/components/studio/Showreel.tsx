'use client';

import { useRef, useState } from 'react';
import { useLang } from '@/lib/i18n';
import s from '@/styles/portrait.module.css';

export function Showreel() {
  const modal = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const { lang } = useLang();
  const fr = lang === 'fr';
  return (
    <>
      <button
        className={s.teaser}
        id="showreel"
        type="button"
        aria-haspopup="dialog"
        aria-label={fr ? 'Lire le showreel' : 'Play showreel'}
        onClick={() => {
          modal.current?.showModal();
          void player.current?.play().catch(() => player.current?.focus());
        }}
      >
        <span className={s.preview}>
          <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
            <circle cx="24" cy="24" r="23" stroke="white" fill="#0003" />
            <path fill="white" d="M20 16v16l12-8Z" />
          </svg>
        </span>
        <span>
          Showreel <time>00:48</time>
        </span>
      </button>
      <dialog
        className={s.film}
        ref={modal}
        aria-label="Showreel"
        onClose={() => player.current?.pause()}
        onClick={(event) => {
          if (event.target === event.currentTarget) modal.current?.close();
        }}
      >
        <div>
          <span>Xtincell · 00:48 · {fr ? 'Sans son' : 'No audio'}</span>
          <button type="button" autoFocus onClick={() => modal.current?.close()}>
            {fr ? 'Fermer' : 'Close'} ×
          </button>
        </div>
        <video
          ref={player}
          controls
          muted
          playsInline
          preload="none"
          onError={() => setFailed(true)}
          aria-label={
            fr
              ? 'Campagnes, identités et photographies d’Alexandre Djengue'
              : 'Campaigns, identities and photography by Alexandre Djengue'
          }
          src="/studio/showreel.mp4"
        />
        {failed && (
          <a href="/studio/showreel.mp4" download>
            {fr ? 'Télécharger le film' : 'Download the film'} ↓
          </a>
        )}
      </dialog>
    </>
  );
}
