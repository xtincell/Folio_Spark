'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useLang, pick } from '@/lib/i18n';
import { CONTACT } from '@/components/folio/data/contact';
import { type CaseStudy, HAT_LABEL } from '@/components/folio/data/cases';
import { agencyForCase } from '@/components/folio/agencyCredit';
import s from '@/styles/studio.module.css';

export function Arrow({
  diagonal = false,
  className = '',
}: {
  diagonal?: boolean;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={diagonal ? 'M5 19 19 5M5 5h14v14' : 'M4 12h16m-7-7 7 7-7 7'}
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}
export function Spark({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path
        d="M50 0v100M0 50h100M14.6 14.6l70.8 70.8M14.6 85.4l70.8-70.8"
        stroke="currentColor"
        strokeWidth="12"
      />
    </svg>
  );
}
export function CvDownload({ placement }: { placement: 'header' | 'profile' | 'resume' }) {
  const { lang } = useLang();
  const label = lang === 'fr' ? 'Télécharger le CV' : 'Download CV';
  return (
    <a
      className={s.cvDownload}
      data-placement={placement}
      href="/cv.pdf"
      download="Alexandre-Djengue-CV.pdf"
      type="application/pdf"
      aria-label={label + (lang === 'fr' ? ' (PDF)' : ' (PDF in French)')}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <span>{label}</span>
      {placement === 'header' ? <span className={s.cvShort}>CV · PDF</span> : <small>PDF</small>}
    </a>
  );
}

export function StudioHeader({ overlay = false }: { overlay?: boolean }) {
  const { lang, setLang } = useLang();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const L = (fr: string, en: string) => (lang === 'fr' ? fr : en);
  useEffect(() => {
    setOpen(false);
  }, [path]);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const outside = (event: MouseEvent) => {
      if (
        !menuRef.current?.contains(event.target as Node) &&
        !toggleRef.current?.contains(event.target as Node)
      )
        setOpen(false);
    };
    document.addEventListener('keydown', close);
    document.addEventListener('mousedown', outside);
    return () => {
      document.removeEventListener('keydown', close);
      document.removeEventListener('mousedown', outside);
    };
  }, [open]);
  const mainLinks = [
    ['/work', L('Études de cas', 'Case studies')],
    ['/galerie', L('Photographie', 'Photography')],
    ['/tech', L('Outils', 'Tools')],
    ['/#profil', L('À propos', 'About')],
  ] as const;
  const links = [
    ...mainLinks,
    ['/cv', L('Parcours & CV', 'Résumé')],
    ['/tarifs', L('Tarifs & prestations', 'Pricing & services')],
    ['/#carnet', L('Carnet personnel', 'Notebook')],
    ['/wiki', L('Archives', 'Archives (FR)')],
    ['/#contact', 'Contact'],
  ] as const;
  const navLinks = (items: readonly (readonly [string, string])[]) =>
    items.map(([href, label]) => (
      <Link
        key={href}
        href={href}
        onClick={() => setOpen(false)}
        aria-current={path === href || path.startsWith(href + '/') ? 'page' : undefined}
      >
        {label}
      </Link>
    ));
  return (
    <header className={s.header} lang={lang} data-cover={overlay}>
      <Link
        href="/"
        className={s.brand}
        aria-label={L('Alexandre Djengue — accueil', 'Alexandre Djengue — home')}
      >
        <Image src="/logo-spark.png" alt="Xtincell" width={160} height={90} priority />
      </Link>
      <nav className={s.desktopNav} aria-label={L('Navigation principale', 'Main navigation')}>
        {navLinks(mainLinks)}
      </nav>
      <div className={s.headerActions}>
        <button
          className={s.language}
          type="button"
          onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
          aria-label={L('Switch to English', 'Passer en français')}
        >
          <span data-active={lang === 'fr'}>FR</span> / <span data-active={lang === 'en'}>EN</span>
        </button>
        <Link className={s.headerContact} href="#contact" onClick={() => setOpen(false)}>
          Contact <Arrow diagonal />
        </Link>
        {path !== '/cv' && <CvDownload placement="header" />}
        <button
          ref={toggleRef}
          type="button"
          className={s.menuToggle}
          aria-expanded={open}
          aria-controls="studio-menu"
          aria-label={open ? L('Fermer le menu', 'Close menu') : L('Ouvrir le menu', 'Open menu')}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
      {open && (
        <div ref={menuRef} id="studio-menu" className={s.menuPanel}>
          <nav aria-label={L('Toutes les pages', 'All pages')}>{navLinks(links)}</nav>
          <a href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
            <Arrow diagonal />
          </a>
        </div>
      )}
    </header>
  );
}

export function StudioFooter() {
  const { lang } = useLang();
  const L = (fr: string, en: string) => (lang === 'fr' ? fr : en);
  return (
    <footer className={s.footer} id="contact" lang={lang}>
      <div className={s.footerTop}>
        <span>
          {L(
            'Une collaboration commence par une conversation',
            'A collaboration begins with a conversation',
          )}
        </span>
        <a href="#contenu">{L('Retour en haut', 'Back to top')} ↑</a>
      </div>
      <Link className={s.footerHeadline} href="/tarifs#point-de-depart">
        <span>
          {L('Qu’est-ce qu’on', 'What could we')}
          <br />
          <i>{L('pourrait faire ?', 'make possible?')}</i>
        </span>
        <Arrow diagonal />
      </Link>
      <div className={s.footerContact}>
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        <a href={CONTACT.whatsappLink} target="_blank" rel="noreferrer">
          WhatsApp <Arrow diagonal />
        </a>
        <a href={CONTACT.linkedinLink} target="_blank" rel="noreferrer">
          LinkedIn <Arrow diagonal />
        </a>
        <a href={CONTACT.instagram} target="_blank" rel="noreferrer">
          Instagram <Arrow diagonal />
        </a>
      </div>
      <nav className={s.footerBottom} aria-label={L('Autres liens', 'More links')}>
        <span>© 2026 Alexandre « Xtincell » Djengue · Douala</span>
        <Link href="/tarifs">{L('Tarifs & prestations', 'Pricing & services')}</Link>
        <Link href="/cv">CV</Link>
        <Link href="/tech">{L('Outils', 'Tools')}</Link>
        <Link href="/wiki">{L('Archives', 'Archives (FR)')}</Link>
        <Link href="/design">Design (EN)</Link>
        <Link href="/upgraders">UPgraders</Link>
        <Link href="/conditions">{L('Conditions', 'Terms')}</Link>
      </nav>
      <p className={s.colophon}>
        {L('De l’instinct. Et de la méthode.', 'Instinct. With a method.')}
      </p>
    </footer>
  );
}
export function StudioReveal({ children }: { children: ReactNode; delay?: number }) {
  return <div>{children}</div>;
}
export function StudioShell({ children, cover }: { children: ReactNode; cover?: ReactNode }) {
  return (
    <div className={s.root}>
      <StudioHeader overlay={!!cover} />
      <main id="contenu">
        {cover}
        {children}
      </main>
      <StudioFooter />
    </div>
  );
}

// A matte for posters and non-standard ratios keeps logos and copy intact.
const mounts: Record<string, string> = {
  'la-barre': '#c3d5dd',
  ecobank: '#82c8e7',
  'la-vache-qui-rit': '#e82c1d',
  lapasta: '#0e5240',
  'cadyst-grain': '#dfc6ac',
  'cap-esterias': '#d3ada2',
  goodlocs: '#b29972',
  robuste: '#ffcd1c',
  'cosmo-boba': '#f3caa7',
  'brasseries-du-cameroun': '#242427',
  banahealth: '#0c8579',
  'bams-btp': '#a0b5c8',
  amigo: '#dfc8aa',
  spawt: '#eab54d',
  delys: '#3a7095',
  enseigne: '#acbacb',
  'cover-musical': '#582d17',
  'musina-festival': '#192938',
  friendsfood: '#c87231',
  'upgraders-case': '#fff',
  'xtincell-brand': '#152439',
  'motion19-store': '#222c40',
  'friends-studio': '#553a2c',
  'matanga-agency': '#fa5821',
  'kof-festival': '#142d25',
  'tcg-bonnet-rouge': '#791417',
  charadesign: '#cebeac',
  'popcorn-man': '#402e1f',
  stylisme: '#c9baaa',
  'hero-shot': '#98512b',
  'robuste-packaging': '#d8c3ad',
  'hogwarts-short-story': '#d3bca6',
  'villa-corso': '#d2b88e',
  florida: '#ead53e',
};

export function ProjectCard({
  project: p,
  index = 0,
  featured = false,
}: {
  project: CaseStudy;
  index?: number;
  featured?: boolean;
}) {
  const { lang } = useLang();
  const agency = agencyForCase(p.slug);
  const artwork = p.slug === 'friesland-campina' ? '/work/cases/friesland-campina/02.webp' : p.hero;
  const name = pick(p.name, lang);
  const [title, ...rest] = name.split(' — ');
  return (
    <Link
      href={`/work/${p.slug}`}
      className={`${s.projectCard} ${featured ? s.projectFeatured : ''}`}
    >
      <div
        className={s.projectImage}
        data-framed={!!mounts[p.slug]}
        style={{ backgroundColor: mounts[p.slug] }}
      >
        <Image
          src={artwork}
          alt={name}
          fill
          sizes="(max-width: 700px) 95vw, 48vw"
          quality={85}
          priority={index < 2}
        />
        <span className={s.projectOpen}>
          <Arrow diagonal />
        </span>
      </div>
      <div className={s.projectInfo}>
        <div>
          <h3>
            {title} <Arrow diagonal />
          </h3>
          <p>{rest.join(' — ') || pick(p.client, lang)}</p>
        </div>
        <span>
          {p.year}
          <br />
          {pick(HAT_LABEL[p.hat], lang)}
        </span>
      </div>
      {agency && (
        <span className={s.projectCredit}>
          {lang === 'fr' ? 'Avec' : 'With'} {agency}
        </span>
      )}
    </Link>
  );
}
export function SectionHeading({
  title,
  children,
}: {
  number?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className={s.sectionHeading}>
      <div>
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  );
}
