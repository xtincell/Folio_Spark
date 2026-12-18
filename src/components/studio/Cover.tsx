'use client';

import { Projection } from './Projection';
import Image from 'next/image';
import Link from 'next/link';
import { useLang } from '@/lib/i18n';
import { Arrow } from './Studio';
import { Showreel } from './Showreel';
import s from '@/styles/portrait.module.css';

function Collage() {
  return (
    <div className={s.scene} aria-hidden="true">
      <Image
        className={s.sun}
        src="/atelier/soleil.webp"
        width={1254}
        height={1254}
        unoptimized
        priority
        alt=""
      />
      <div className={s.negative}>
        <Image src="/atelier/film.webp" width={606} height={282} alt="" unoptimized priority />
        <i />
        <i />
        <i />
      </div>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="232 103 363 520" className={s.face}>
        <defs>
          <path
            id="cut"
            d="M293 627L294 604 290 571 292 543 295 539 292 509 294 483 289 470 291 459 288 447 290 415Q293 378 317 373L321 367 333 364 342 352 338 316 328 316 330 312 317 309 320 306 310 304 313 300 305 294 312 294 308 287 313 285 310 277 315 276 312 263 317 249 319 226 316 210 322 199 307 219 301 219 297 225 301 216 306 215 326 189 343 176 349 165 361 160 367 155 391 153 409 151 414 145 417 128 428 119 421 132 419 154 431 148 437 130 440 132 438 145 470 143 469 147 460 147 469 152 452 164 462 164 476 172 480 182 470 176 481 190 474 191 483 199 475 199 482 209 488 213 480 220 471 214 473 230 467 221 456 235 470 232 463 238 454 239 459 249 452 244 445 252Q446 277 431 283L425 290 428 308 432 323 443 330 450 343 485 360Q532 389 534 425L547 467 559 496 569 501 568 517 578 551 580 600 577 607 582 628Z"
          />
        </defs>
        <clipPath id="out">
          <use href="#cut" />
        </clipPath>
        <use href="#cut" stroke="#eee2ce" strokeWidth="7" strokeLinejoin="round" />
        <image href="/portrait.jpg" width="800" height="800" clipPath="url(#out)" />
      </svg>

      <Image
        className={s.camera}
        src="/atelier/camera.webp"
        width={658}
        height={565}
        alt=""
        unoptimized
        priority
      />
      <Image
        className={s.joker}
        src="/atelier/joker.webp"
        width={501}
        height={649}
        alt=""
        unoptimized
        priority
      />
      <svg viewBox="0 0 720 660" fill="none" className={s.lines}>
        <path
          stroke="#f8eede"
          strokeWidth="4"
          strokeLinecap="round"
          d="M177 132l-36 -17m46 -3 -21 -36m44 33 2 -30M476 281q28 28 80 -7l-3 2 -22 1m25 -3 -14 20"
        />
        <path stroke="#ff5e1b" strokeWidth="5" d="M625 372l48 -72m-33 83 57 -27m-62 42 39 -3" />
        <path
          stroke="#ff6019"
          strokeLinecap="round"
          strokeWidth="4"
          d="M296 565 Q553 529 538 548 Q524 563 431 579"
        />
      </svg>
      <span className={s.signature}>Alexandre Djengue</span>
    </div>
  );
}

export function Cover() {
  const { lang } = useLang();
  const fr = lang === 'fr';
  return (
    <Projection coverClass={s.cover!}>
      <div className={s.intro}>
        <p className={s.kicker}>
          {fr ? 'Directeur de la création' : 'Creative director'}
          <span />
          Douala, {fr ? 'Cameroun' : 'Cameroon'}
        </p>
        <h1>
          {fr ? 'Parce qu’il' : 'Because'}
          <br />
          {fr ? 'y a toujours' : 'there’s always'}
          <br />
          <em>{fr ? 'un moyen.' : 'a way.'}</em>
        </h1>
        <p>
          {fr
            ? 'J’aime comprendre ce qui bloque, trouver une direction et fabriquer, avec d’autres, de quoi avancer. Une image, une idée, ou parfois l’outil qui manque.'
            : 'I like understanding what stands in the way, finding a direction and working with others to make the next step possible. An image, an idea, or sometimes the missing tool.'}
        </p>
        <div className={s.go}>
          <Link href="/work">
            {fr ? 'Études de cas' : 'Case studies'} <Arrow diagonal />
          </Link>
          <Showreel />
        </div>
      </div>
      <Collage />
      <span className={s.srOnly}>Alexandre « Xtincell » Djengue</span>
    </Projection>
  );
}
