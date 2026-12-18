'use client';

import { useEffect, useState } from 'react';
import { useLang } from '@/lib/i18n';
import { Showreel } from './Showreel';
import s from '@/styles/portrait.module.css';

function Douala() {
  const { lang } = useLang();
  const [time, setTime] = useState('');
  useEffect(() => {
    const clock = new Intl.DateTimeFormat('fr-FR', {
      timeZone: 'Africa/Douala',
      hour: '2-digit',
      minute: '2-digit',
    });
    const update = () => setTime(clock.format(new Date()));
    update();
    const interval = setInterval(update, 10000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className={s.location}>
      <svg
        width="18"
        height="18"
        viewBox="0 0 20 20"
        stroke="currentColor"
        fill="none"
        strokeWidth="1.3"
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="9" />
        <ellipse cx="10" cy="10" rx="4.5" ry="9" />
        <path d="M1 10h18M3 5.5Q10 8 17 5.5M3 14.5Q10 12 17 14.5" />
      </svg>
      Douala, {lang === 'fr' ? 'Cameroun' : 'Cameroon'} {time && <time>{time}</time>}
    </div>
  );
}

// Clip in the coordinates of the original 1333 × 2000 studio portrait.
// Keep the marker strokes independent of the print and the photograph.
function Portrait() {
  return (
    <svg className={s.photo} viewBox="0 286 1333 860" role="img" aria-label="Alexandre Djengue">
      <defs>
        <clipPath id="silhouette">
          <path
            d="M276 1152 Q276 1067 295 1002 C335 861 286 839 376 775 L396 764 435 747 452 734 472 729 485 714 500 692
          Q478 697 490 686 L515 684 Q511 670 520 637 Q496 691 492 676 L508 628 Q495 618 524 552 Q513 536 516 497 Q516 488 530 493
          Q527 464 525 441 Q520 433 522 420 Q516 404 523 390 Q534 371 538 360
          Q542 349 570 330 Q595 306 609 300 Q634 292 672 298 Q726 297 740 316
          Q770 341 773 373 Q781 402 770 433 L766 491
          Q804 482 782 549 L771 561 787 612 775 602 769 571 780 626 770 616 782 653 780 671 797 680
          Q843 673 848 700 L873 730 Q895 731 925 764 L948 776 959 791 Q996 823 1004 923 L1025 1032 Q1038 1090 1035 1152Z"
          />
        </clipPath>
      </defs>
      <image href="/portrait-p2.jpg" width="1333" height="2000" clipPath="url(#silhouette)" />
    </svg>
  );
}

export function Cover() {
  const { lang } = useLang();
  return (
    <section className={s.cover} id="top">
      <div className={s.word} aria-hidden="true">
        XTINCELL
      </div>
      <div className={s.figure}>
        <Portrait />
        <svg className={s.ink} viewBox="0 0 1333 860" aria-hidden="true">
          <path d="M429 234C152 455 387 493 700 394C970 309 1157 165 1037 158C992 154 919 172 868 192C933 173 1111 143 1023 222C912 321 556 455 367 443C261 436 330 331 429 234Z" />
          <path d="M393 266Q143 471 428 460Q172 455 393 266Z" />
          <path d="M883 130Q898 75 943 17Q952 10 956 25Q935 60 883 130M912 149Q956 111 1017 87Q1028 87 1024 99Q956 133 912 149Z" />
        </svg>
      </div>
      <div className={s.role}>
        <h1>
          <span className={s.hidden}>Alexandre Djengue · Xtincell — </span>
          {lang === 'fr' ? 'Directeur de' : 'Creative'}
          <br />
          {lang === 'fr' ? 'la création' : 'Director'}
          <b>.</b>
        </h1>
        <Douala />
      </div>
      <a
        href="#direction"
        className={s.scroll}
        aria-label={lang === 'fr' ? 'Voir les projets' : 'Explore projects'}
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M12 2v19M4 13l8 8 8-8" />
        </svg>
      </a>
      <Showreel />
    </section>
  );
}
