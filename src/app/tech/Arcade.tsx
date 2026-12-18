'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useLang } from '@/lib/i18n';
import s from '@/styles/tech.module.css';

type Mode = 'ready' | 'running' | 'paused' | 'over';
const W = 384,
  H = 150,
  floor = 126;
function scenery(c: CanvasRenderingContext2D) {
  // Render the city once at the native pixel resolution of the display.
  let seed = 25;
  const random = (max: number) => {
    seed = (seed * 16807) % 2147483647;
    return Math.floor((max * seed) / 2147483647);
  };
  const block = (x: number, y: number, w: number, h: number, ink: string) => {
    c.fillStyle = ink;
    c.fillRect(x, y, w, h);
  };
  const sky = c.createLinearGradient(0, 0, 0, 110);
  ['#19142f', '#482452', '#ac3f56', '#ff602a', '#ffc369'].forEach((col, i) =>
    sky.addColorStop(i / 4, col),
  );
  c.fillStyle = sky;
  c.fillRect(0, 0, W, H);
  for (let n = 0; n < 66; n++) {
    const x = random(W),
      y = random(54);
    block(x, y, 1, 1, '#f5d29b');
    if (n % 13 === 0) {
      block(x - 1, y, 3, 1, '#fff8ce');
      block(x, y - 2, 1, 5, '#fff8ce');
    }
  }
  for (let y = -43; y <= 43; y++) {
    const dx = Math.round(Math.sqrt(43 ** 2 - y ** 2));
    if (y > 6 && y % 6 === 0) continue;
    block(
      252 - dx,
      65 + y,
      2 * dx,
      1,
      y > 16 ? '#ffa028' : y > 3 ? '#ffb32f' : y > -9 ? '#ffd05b' : '#ffed96',
    );
  }
  for (let n = 0; n < 17; n++) {
    const x = random(W),
      y = 30 + random(54);
    for (let t = 0; t < 6; t++)
      block(x + random(41), y + random(4), 8 + random(40), 1, '#ff995a65');
  }
  for (let k = 0; k < 2; k++) {
    const ink = k ? '#251936' : '#843047';
    for (let x = -2; x < W;) {
      const w = 5 + random(15),
        y = 89 + random(18) - random(16) + k * 9;
      block(x, y, w, 117 - y, ink);
      if (x % 3) block(x + 2, y - 2, w - 5, 3, ink);
      if (!(x % 4)) block(x + 4, y - 11, 1, 11, ink);
      for (let v = y + 3; v < 110; v += 4)
        for (let j = x + 2; j < x + w - 1; j += 4)
          if (random(4) === 1) block(j, v, 2, 1, '#ffbb5d');
      x += w + random(3);
    }
  }
  const dark = '#151225';
  for (const [x, y] of [
    [125, 55],
    [178, 67],
    [325, 41],
  ] as const) {
    block(x, y, 11, 70, dark);
    block(x + 2, y - 4, 7, 5, dark);
    block(x + 4, y - 18, 1, 16, dark);
    block(x + 4, y - 19, 1, 2, '#ff6b40');
    for (let i = y + 4; i < 107; i += 5) block(x + 1, i, 7, 1, '#dc633a');
  }
  block(0, 109, W, 18, '#4c2750');
  for (let i = 0; i < 285; i++)
    block(random(W), 110 + random(15), random(12) + 1, 1, i % 4 ? '#251d42' : '#ea714d');
  for (let j = 0; j < 32; j++) block(236 + random(32), 110 + random(14), random(12), 1, '#f79751');
  for (const [cx, cy] of [
    [19, 39],
    [363, 56],
    [337, 76],
    [87, 85],
  ] as const) {
    for (let y = cy; y < 127; y++)
      block(cx + Math.round((y - cy) ** 2 * 0.0016), y, y > cy + 35 ? 5 : 3, 1, dark);
    for (let n = 0; n < 9; n++) {
      const length = 12 + random(26);
      for (let t = 0; t < length; t++) {
        const x = cx + Math.round(t * Math.cos(n * 2.4)),
          y = cy + Math.round(t * Math.sin(n * 2.4) * 0.62 + t * t * 0.027 - t * 0.28);
        block(x, y, 3, 2 + random(5), dark);
      }
    }
  }
  block(0, 126, W, 24, dark);
  block(0, 126, W, 2, '#ffb954');
  block(0, 130, W, 2, '#a63f4d');
  for (let i = 0; i < 65; i++) block(random(W), 135 + random(16), random(14), 1, '#37203b');
}

const sprite = [
  '              ##      ##',
  '  ###         ###    ###',
  ' ## ##        #o##  ##o#',
  ' ##          ##ooooooo##',
  '  ##         #oooo#oo#o#',
  '   ##  #######oooo#oo#o#',
  '    ###ooooooooooowwwwww#',
  '     #oooo#o#ooooowwwww#',
  '     #oooo#o#ooorrrrrr#',
  '     ##ooooooowwwww##',
  '      ##o########o##',
  '       ##      ###',
];
const inks: Record<string, string> = { '#': '#120e21', o: '#ff8521', w: '#fff9ca', r: '#ec3919' };
function cat(c: CanvasRenderingContext2D, y: number, step: number) {
  sprite.forEach((row, i) =>
    [...row].forEach((key, x) => {
      if (key === ' ') return;
      c.fillStyle = inks[key]!;
      c.fillRect(47 + x * 2, y + 2 * i, 2, 2);
    }),
  );
  c.fillStyle = '#fff8d3';
  c.fillRect(60 + step, y + 23, 7, 3);
  c.fillRect(79 - step, y + 23, 7, 3);
}

export function Arcade() {
  const { lang } = useLang(),
    fr = lang === 'fr';
  const [arcade, showGame] = useState(false);
  const screenButton = useRef<HTMLButtonElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<Mode>('ready');
  const [score, setScore] = useState(0);
  const game = useRef({ y: 0, vy: 0, x: W, speed: 124, passed: false });
  function play() {
    const g = game.current;
    if (mode !== 'running') {
      if (mode !== 'paused') {
        Object.assign(g, { y: 0, vy: 0, x: W, speed: 124, passed: false });
        setScore(0);
      }
      setMode('running');
    } else if (!g.y) g.vy = 269;
  }
  useEffect(() => {
    if (!arcade) return;
    const screen = canvas.current!,
      c = screen.getContext('2d')!;
    const bg = document.createElement('canvas');
    bg.width = W;
    bg.height = H;
    scenery(bg.getContext('2d')!);
    const g = game.current;
    let frame = 0,
      last = 0;
    function render(now: number) {
      const dt = last ? Math.min(0.04, (now - last) / 1000) : 0;
      last = now;
      const running = mode === 'running';
      if (running) {
        g.x -= g.speed * dt;
        g.vy -= 690 * dt;
        g.y = Math.max(0, g.y + g.vy * dt);
        if (!g.y) g.vy = 0;
        if (g.x < 38 && !g.passed) {
          g.passed = true;
          setScore((n) => n + 1);
        }
        if (g.x < -18) {
          g.x = W + Math.random() * 85;
          g.speed = Math.min(g.speed + 11, 240);
          g.passed = false;
        }
      }
      c.drawImage(bg, 0, 0);
      const x = Math.round(g.x);
      if (mode !== 'ready') {
        c.fillStyle = '#130f1c';
        c.fillRect(x - 2, floor - 20, 20, 20);
        c.fillStyle = '#f0551e';
        c.fillRect(x, floor - 18, 16, 16);
        c.fillStyle = '#ffffc4';
        c.fillRect(x, floor - 15, 16, 4);
        c.fillRect(x, floor - 7, 16, 3);
      }
      cat(
        c,
        floor - 26 - Math.round(g.y),
        g.y ? 4 : running ? Math.round(Math.sin(now * 0.025) * 4) : 0,
      );
      if (running) {
        if (g.x < 92 && g.x > 42 && g.y < 17) {
          setMode('over');
          return;
        }
        frame = requestAnimationFrame(render);
      }
    }
    render(performance.now());
    const pause = () => {
      if (mode === 'running') setMode('paused');
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) pause();
    });
    observer.observe(screen);
    window.addEventListener('blur', pause);
    document.addEventListener('keydown', key);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('blur', pause);
      document.removeEventListener('keydown', key);
    };
  }, [mode, arcade]);
  const verb = {
    ready: fr ? 'Jouer' : 'Play',
    running: fr ? 'Sauter' : 'Jump',
    over: fr ? 'Rejouer' : 'Retry',
    paused: fr ? 'Reprendre' : 'Resume',
  }[mode];
  return (
    <div className={s.arcade}>
      <Image
        className={s.sun}
        src="/atelier/soleil.webp"
        width={1254}
        height={1254}
        unoptimized
        priority
        alt=""
      />
      <div className={s.machine}>
        <Image src="/tech/ordinateur.webp" width={1536} height={1024} unoptimized priority alt="" />
        {!arcade && (
          <a className={s.portal} href="#shinkiro">
            <Image
              src="/work/cases/shinkiro/atelier.webp"
              width={1200}
              height={800}
              priority
              unoptimized
              alt=""
            />
            <span>Shinkiro</span>
          </a>
        )}
        <button
          ref={screenButton}
          hidden={!arcade}
          type="button"
          className={s.screen}
          onClick={play}
          onBlur={() => {
            if (mode === 'running') setMode('paused');
          }}
          aria-label={
            verb + ' · ' + (fr ? 'Sauter par-dessus les obstacles' : 'Jump over the obstacles')
          }
          aria-describedby="play-tip"
        >
          <canvas ref={canvas} width={W} height={H} />
          {mode !== 'running' && <span className={s.play}>▶ {verb}</span>}
          {mode !== 'ready' && (
            <span className={s.score} aria-live="polite">
              {String(score).padStart(3, '0')}
            </span>
          )}
        </button>
      </div>
      <button
        type="button"
        className={s.tip}
        onClick={() => {
          showGame(!arcade);
          game.current.y = 0;
          setMode('ready');
          if (!arcade)
            requestAnimationFrame(() => screenButton.current?.focus({ preventScroll: true }));
        }}
      >
        {arcade ? (fr ? 'Retour à Shinkiro' : 'Back to Shinkiro') : fr ? 'Mini-jeu' : 'Mini-game'}
        <svg width="72" height="46" viewBox="0 0 72 46" fill="none" aria-hidden="true">
          <path
            d="M3 40Q77 53 60 4m-9 17L60 3l10 14"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      </button>
      <span id="play-tip" className={s.help} hidden={!arcade}>
        {fr ? 'Clic ou espace pour sauter' : 'Click or space to jump'}
      </span>
    </div>
  );
}
