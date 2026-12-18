'use client';

import { useRef, useState } from 'react';
import { useLang } from '@/lib/i18n';
import s from '@/styles/portrait.module.css';

export function Showreel({ poster = false }: { poster?: boolean } = {}) {
  const modal = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const { lang } = useLang();
  const fr = lang === 'fr';
  return (
    <>
      <button
        className={poster ? s.screen : s.teaser}
        id={poster ? undefined : 'play-reel'}
        type="button"
        aria-haspopup="dialog"
        aria-label={fr ? 'Lire le showreel' : 'Play showreel'}
        onClick={() => {
          modal.current?.showModal();
          void player.current?.play().catch(() => player.current?.focus());
        }}
      >
        <svg width="37" height="37" viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="22" stroke="currentColor" fill="none" />
          <path fill="currentColor" d="M20 16v16l12-8Z" />
        </svg>
        {!poster && (
          <>
            Showreel <time>00:48</time>
          </>
        )}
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
