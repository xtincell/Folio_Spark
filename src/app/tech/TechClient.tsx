'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useLang, pick, type Bi } from '@/lib/i18n';
import { CONTACT } from '@/components/folio/data/contact';
import { Arrow, StudioShell } from '@/components/studio/Studio';
import { useRef, useEffect, useState } from 'react';
import navStyle from '@/styles/studioPages.module.css';
import { Flagships } from './Flagships';
import { Arcade } from './Arcade';
import { ProjectPlate } from './ProjectPlate';
import { T, PILLARS, DECISIONS, BUILDS, STACK, type BuildGroup } from './content';
import s from '@/styles/tech.module.css';

const groups: { id: string; type: BuildGroup; fr: string; en: string }[] = [
  { id: 'projets', type: 'ongoing', fr: 'Prototypes', en: 'Prototypes' },
  { id: 'en-ligne', type: 'online', fr: 'En ligne', en: 'Online' },
  { id: 'interne', type: 'internal', fr: 'Outils internes', en: 'Internal tools' },
];
const chapters = [
  { id: 'shinkiro', fr: 'Shinkiro', en: 'Shinkiro' },
  { id: 'neo-kinara', fr: 'NEO-KINARA', en: 'NEO-KINARA' },
  ...groups,
  { id: 'approche', fr: 'Approche', en: 'Approach' },
  { id: 'processus', fr: 'Questions', en: 'Questions' },
  { id: 'stack', fr: 'Moyens', en: 'Toolkit' },
  { id: 'offre', fr: 'Travailler ensemble', en: 'Working together' },
];
function ChapterIndex() {
  const { lang } = useLang();
  const [active, setActive] = useState('shinkiro');
  const strip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sections = chapters.map((c) => document.getElementById(c.id)!);
    let id = 0;
    function sync() {
      id = 0;
      const line = Math.min(innerHeight * 0.32, 240);
      const current = sections.filter((el) => el.getBoundingClientRect().top <= line).at(-1);
      setActive(current?.id ?? 'shinkiro');
    }
    const listen = () => {
      if (!id) id = requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener('scroll', listen, { passive: true });
    window.addEventListener('resize', listen);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('scroll', listen);
      window.removeEventListener('resize', listen);
    };
  }, []);
  useEffect(() => {
    const nav = strip.current!,
      el = nav.querySelector<HTMLElement>('[aria-current]');
    if (el && nav.scrollWidth > nav.clientWidth)
      nav.scrollTo({
        left: el.offsetLeft - (nav.clientWidth - el.offsetWidth) / 2,
        behavior: 'instant',
      });
  }, [active, lang]);
  return (
    <nav className={navStyle.index} aria-label={lang === 'fr' ? 'Dans cette page' : 'On this page'}>
      <span>{lang === 'fr' ? 'Explorer' : 'Explore'} ↓</span>
      <div ref={strip}>
        {chapters.map((c) => (
          <a key={c.id} href={'#' + c.id} aria-current={active === c.id ? 'location' : undefined}>
            {c[lang]}
          </a>
        ))}
      </div>
    </nav>
  );
}
export function TechClient() {
  const { lang } = useLang(),
    fr = lang === 'fr';
  const tr = (v: Bi | string) => pick(v, lang);
  const L = (a: string, b: string) => (fr ? a : b);
  return (
    <StudioShell>
      <div className={s.page} lang={lang}>
        <header className={s.hero} id="profil">
          <div className={s.lead}>
            <span className={s.label}>{tr(T.eyebrowB)}　/　2026</span>
            <h1>
              {L('Outils', 'Tools')} <i>&amp;</i>
              <br />
              <em>{L('expériences.', 'experiments.')}</em>
            </h1>
            <p>{tr(T.tag)}</p>
            <div className={s.links}>
              <a href="#shinkiro">
                {L('Explorer Shinkiro', 'Explore Shinkiro')} <Arrow />
              </a>
              <a href="#neo-kinara">NEO-KINARA ↓</a>
            </div>
          </div>
          <Arcade />
        </header>
        <ChapterIndex />
        <Flagships />
        {groups.map((group, k) => {
          const entries = BUILDS.filter((b) => b.group === group.type);
          return (
            <section className={s.spread} key={group.id} id={group.id} data-group={group.type}>
              <header className={s.head}>
                <span className={s.number}>0{k + 1}</span>
                <h2>
                  {k === 0
                    ? L('Prototypes & travaux en cours', 'Prototypes & work in progress')
                    : k === 1
                      ? L('Sites & outils en ligne', 'Websites & live tools')
                      : L('Outils internes & expériences', 'Internal tools & experiments')}
                </h2>
                <span className={s.rule} />
                <small>
                  0{entries.length} {L('projets', 'projects')}
                </small>
              </header>
              <div className={s.grid}>
                {entries.map((b) => (
                  <ProjectPlate key={b.id} book={b} />
                ))}
              </div>
            </section>
          );
        })}
        <section id="approche" className={s.notes}>
          <div>
            <span className={s.label}>{L('Mon approche', 'My approach')}</span>
            <h2>
              {L('Partir du', 'Start with')} <em>{L('travail réel.', 'the work.')}</em>
            </h2>
            <p>
              {L(
                'Je viens des télécommunications et réseaux. J’en ai gardé le réflexe de suivre les flux pour comprendre ce qui bloque. La conception produit et le développement assisté par IA prolongent aujourd’hui mon travail de directeur de la création. Certains projets répondent à un besoin professionnel. D’autres me servent à explorer une idée.',
                'My background is in telecommunications and networks. I still follow the flow of information to see where it gets stuck. Product design and AI-assisted development extend my work as a creative director. Some projects meet a professional need. Others let me explore an idea.',
              )}
            </p>
            <a href="/tech.pdf" download="Alexandre-Djengue-Tech.pdf">
              {L('Archive PDF', 'PDF archive')} ↓
            </a>
            <Link href="/cv">
              {L('Voir le CV éditorial', 'See the editorial résumé')} <Arrow diagonal />
            </Link>
          </div>
          <div className={s.pillars}>
            {PILLARS.map((p) => (
              <div key={p.t.fr}>
                <span>{tr(p.k)}</span>
                <h3>{tr(p.t)}</h3>
                <p>{tr(p.d)}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="processus" className={s.questions}>
          <div>
            <h2>
              {L('Avant de', 'Before I')} <em>{L('construire.', 'build.')}</em>
            </h2>
            <Image src="/atelier/crayon.webp" width={658} height={565} unoptimized alt="" />
          </div>
          <div>
            {DECISIONS.map((q, i) => (
              <details key={q.t.fr}>
                <summary>
                  <span>0{i + 1}</span>
                  {tr(q.t)}
                  <b aria-hidden="true">+</b>
                </summary>
                <p>{tr(q.d)}</p>
                {q.href && q.linkLabel && (
                  <Link href={q.href}>
                    {tr(q.linkLabel)} <Arrow diagonal />
                  </Link>
                )}
              </details>
            ))}
          </div>
        </section>
        <section id="stack" className={s.tools}>
          <h2>
            {L('Ce que je', 'What I')} <em>{L('mobilise.', 'work with.')}</em>
          </h2>
          <div>
            {STACK.map((block) => (
              <div key={block.title.fr}>
                <h3>{tr(block.title)}</h3>
                <dl>
                  {block.rows.map((row) => (
                    <div key={row.label.fr}>
                      <dt>{tr(row.label)}</dt>
                      <dd>{tr(row.meta)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </section>
        <section id="offre" className={s.offer}>
          <div>
            <h2>
              {L('Travailler', 'Working')} <em>{L('ensemble.', 'together.')}</em>
            </h2>
            <p>
              {L(
                'Un besoin à éclaircir, une interface à reprendre ou un projet à faire avancer ? On précise mon rôle, les personnes à associer, le périmètre de réalisation et le suivi nécessaire.',
                'A need to clarify, an interface to revisit or a project to move forward? We agree on my role, the people to involve, what to build and how to look after it.',
              )}
            </p>
            <Link href="/tarifs">
              {L('Voir les modalités', 'How we work together')} <Arrow diagonal />
            </Link>
          </div>
          <dl>
            <div>
              <dt>{tr(T.role)}</dt>
              <dd>{tr(T.roleV)}</dd>
            </div>
            <div>
              <dt>{tr(T.scope)}</dt>
              <dd>{tr(T.scopeV)}</dd>
            </div>
            <div>
              <dt>{tr(T.base)}</dt>
              <dd>{tr(T.baseV)}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={'mailto:' + CONTACT.email}>{CONTACT.email}</a>
              </dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href={CONTACT.whatsappLink} target="_blank" rel="noreferrer">
                  {CONTACT.whatsappDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt>{CONTACT.handle}</dt>
              <dd>
                <a href={CONTACT.instagram}>Instagram</a> · <a href={CONTACT.behance}>Behance</a> ·{' '}
                <a href={CONTACT.linkedinLink}>LinkedIn</a>
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </StudioShell>
  );
}
