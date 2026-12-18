'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { type CaseStudy, type CaseHat, HAT_LABEL } from '@/components/folio/data/cases';
import { useLang, pick, type Bi } from '@/lib/i18n';
import { agencyForCase } from '@/components/folio/agencyCredit';
import { StudioShell, Arrow, SectionHeading, ProjectCard } from '@/components/studio/Studio';
import s from '@/styles/studio.module.css';
import { findDossier } from '@/components/studio/dossiers';
import { CaseOpening, CaseSequence } from '@/components/studio/CaseSequence';
import { PageIndex } from '@/components/studio/PageIndex';
import { PROJECT_PRESENTATIONS } from '@/lib/project-presentations';
import { readingForProject } from '@/components/folio/data/project-editorial';
import e from '@/styles/project-editorial.module.css';
export type CaseLite = {
  slug: string;
  name: Bi;
  client: Bi;
  year: string;
  hero: string;
  hat: CaseHat;
};
export function CaseStudyClient({
  caseStudy: c,
  prev,
  next,
  related = [],
  wiki,
}: {
  caseStudy: CaseStudy;
  prev?: CaseLite;
  next?: CaseLite;
  related?: CaseLite[];
  /** Fiche du projet dans le wiki (historique complet, sources). */
  wiki?: string;
}) {
  const { lang } = useLang();
  const L = (fr: string, en: string) => (lang === 'fr' ? fr : en);
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState<{ src: string; alt: string } | null>(null);
  const title = pick(c.name, lang);
  const book = findDossier(c.slug);
  const reading = readingForProject(c.slug);
  const evidence = reading?.evidence ?? [];
  const gallery = c.gallery.filter(
    (img) => img.src !== c.hero && !evidence.some((item) => item.src === img.src),
  );
  const agency = agencyForCase(c.slug);
  const mockup = PROJECT_PRESENTATIONS[c.slug];

  const narrative = [
    { key: 'process', title: L('La démarche', 'The process'), body: c.process },
    { key: 'result', title: L('Le résultat', 'The result'), body: c.result },
  ].filter((block) => block.body);
  const shots = [
    ...(mockup
      ? [
          {
            src: mockup,
            alt: {
              fr: (c.heroMockup?.caption.fr || c.name.fr) + ' · Mise en situation avec ImageGen.',
              en: (c.heroMockup?.caption.en || c.name.en) + ' · ImageGen presentation mockup.',
            },
            span: 'full' as const,
          },
        ]
      : []),
    ...(c.slug === 'friesland-campina'
      ? ['03', '06'].map((id) => ({
          src: '/scenes/friesland-campina-' + id + '.webp',
          alt: { fr: 'Affichage en rue · simulation ' + id, en: 'Street billboard · mockup ' + id },
          span: 'full' as const,
        }))
      : []),
    ...gallery,
  ];
  const heroAlt = c.heroAlt ? pick(c.heroAlt, lang) : title;
  const images = [
    { src: c.hero, alt: heroAlt },
    ...evidence.map((item) => ({ src: item.src, alt: pick(item.caption, lang) })),
    ...shots.map((item, i) => ({
      src: item.src,
      alt: item.alt ? pick(item.alt, lang) : title + ' · ' + (i + 1),
    })),
  ];
  if (book) {
    const scenes = [
      { src: book.cover, alt: book.name + ' · ' + book.coverLabel[lang === 'fr' ? 0 : 1] },
      ...book.frames.map((f) => ({
        src: f.src,
        alt: f.title[lang === 'fr' ? 0 : 1] + (f.simulated ? L(' · Simulation', ' · Mockup') : ''),
      })),
    ];
    for (const scene of scenes)
      if (!images.some((item) => item.src === scene.src)) images.push(scene);
  }
  function openScene(src: string) {
    setZoom(images.find((item) => item.src === src) ?? { src, alt: title });
    dialog.current?.showModal();
  }
  const current = zoom ? images.findIndex((item) => item.src === zoom.src) : -1;
  function advance(delta: number) {
    setZoom(images[(current + images.length + delta) % images.length]!);
  }
  const steps = [
    { id: 'projet', fr: 'Le projet', en: 'Project' },
    ...(book ? [{ id: 'sequence', fr: 'En images', en: 'In pictures' }] : []),
    ...(reading?.title ? [{ id: 'parti-pris', fr: 'Le parti pris', en: 'Approach' }] : []),
    ...(narrative.length
      ? [
          {
            id: 'suite',
            fr: c.result ? 'Résultat' : 'Démarche',
            en: c.result ? 'Outcome' : 'Process',
          },
        ]
      : []),
    ...(shots.length ? [{ id: 'pieces', fr: 'Les pièces', en: 'Artwork' }] : []),
    ...(c.proofs?.length ? [{ id: 'sources', fr: 'Liens', en: 'Links' }] : []),
  ];
  return (
    <StudioShell>
      {book && <CaseOpening book={book} year={c.year} open={() => openScene(book.cover)} />}
      <header className={s.caseHeader}>
        {!book && (
          <nav className={s.breadcrumb} aria-label={L('Fil d’Ariane', 'Breadcrumb')}>
            <Link href="/work">← {L('Retour aux projets', 'Back to projects')}</Link>
            <span>/</span>
            <span>
              {L('Étude de cas', 'Case study')} · {pick(HAT_LABEL[c.hat], lang)}
            </span>
          </nav>
        )}
        <div className={s.caseSpread}>
          <div className={s.caseHeading}>
            <span>
              {c.year}
              {agency && ' · ' + agency}
            </span>
            {book ? (
              title.split(' — ')[0]!.toLowerCase() !== book.name.toLowerCase() && (
                <h2 className={e.originalTitle}>{title.split(' — ')[0]}</h2>
              )
            ) : (
              <h1>{title.split(' — ')[0]}</h1>
            )}
            {title.includes(' — ') && <p>{title.split(' — ').slice(1).join(' — ')}</p>}
            {(c.role || book) && (
              <div>
                <strong>{L('Mon rôle', 'My role')}</strong>
                <p>{pick(c.role ?? HAT_LABEL[c.hat], lang)}</p>
                {c.slug === 'shinkiro' && (
                  <a className={e.portalLink} href="/shinkiro/index.html">
                    {L('Explorer le portail Shinkiro', 'Explore the Shinkiro portal')} <Arrow diagonal />
                  </a>
                )}
              </div>
            )}
          </div>
          <div className={e.casePrint}>
            <button
              type="button"
              className={s.caseHero}
              aria-label={L('Agrandir', 'Enlarge') + ' · ' + heroAlt}
              onClick={() => {
                setZoom(images[0]!);
                dialog.current?.showModal();
              }}
            >
              <Image
                src={c.hero}
                width={1800}
                height={1100}
                priority
                sizes="(max-width: 800px) 92vw, 52vw"
                quality={88}
                alt={heroAlt}
              />
            </button>
          </div>
        </div>
      </header>
      <PageIndex items={steps} />
      <section className={s.caseIntro} id="projet">
        <div>
          <h2>{L('Le projet', 'The project')}</h2>
          <p>{pick(c.context, lang)}</p>
        </div>
        <dl className={s.caseMeta}>
          <div>
            <dt>Client</dt>
            <dd>{pick(c.client, lang)}</dd>
          </div>
          <div>
            <dt>{L('Année', 'Year')}</dt>
            <dd>{c.year}</dd>
          </div>
          <div>
            <dt>{L('Pratique', 'Practice')}</dt>
            <dd>{pick(HAT_LABEL[c.hat], lang)}</dd>
          </div>
          <div>
            <dt>{L('Périmètre', 'Scope')}</dt>
            <dd>{c.tags.join(' · ')}</dd>
          </div>
          {wiki && (
            <div>
              <dt>Wiki</dt>
              <dd>
                <Link href={wiki} lang="fr">
                  {L('Fiche complète du projet', 'Full project record (FR)')} →
                </Link>
              </dd>
            </div>
          )}
          <div>
            <dt>{L('Crédits', 'Credits')}</dt>
            <dd>
              Alexandre Djengue · Xtincell
              {agency && (
                <>
                  <br />
                  {agency}
                </>
              )}
            </dd>
          </div>
        </dl>
      </section>
      {book && <CaseSequence book={book} open={openScene} />}
      {reading?.title && (
        <section id="parti-pris" className={e.decision} aria-labelledby="decision-title">
          <header className={e.decisionHead}>
            <span className={s.eyebrow}>
              {L('Un choix, dans les images', 'A decision, shown in the work')}
            </span>
            <h2 id="decision-title">{pick(reading.title, lang)}</h2>
          </header>
          <div className={e.decisionText}>
            <div>
              <h3>{L('L’enjeu', 'The challenge')}</h3>
              <p>{pick(reading.challenge!, lang)}</p>
            </div>
            <div>
              <h3>{L('Le parti pris', 'The approach')}</h3>
              <p>{pick(reading.choice!, lang)}</p>
            </div>
          </div>
          <div className={`${e.evidence} ${evidence.length === 1 ? e.evidenceSingle : ''}`}>
            {evidence.map((item) => {
              const caption = pick(item.caption, lang);
              return (
                <figure key={item.src}>
                  <button
                    type="button"
                    aria-label={`${L('Agrandir', 'Enlarge')} : ${caption}`}
                    onClick={() => {
                      setZoom({ src: item.src, alt: caption });
                      dialog.current?.showModal();
                    }}
                  >
                    <Image
                      src={item.src}
                      alt={caption}
                      width={1600}
                      height={1200}
                      sizes={evidence.length === 1 ? '90vw' : '(max-width:560px) 90vw, 45vw'}
                      loading="lazy"
                    />
                    <span aria-hidden="true">+</span>
                  </button>
                  <figcaption>{caption}</figcaption>
                </figure>
              );
            })}
          </div>
        </section>
      )}
      {!!narrative.length && (
        <section className={s.caseNarrative} id="suite">
          {narrative.map((block) => (
            <article key={block.key}>
              <h2>{block.title}</h2>
              <p>{pick(block.body!, lang)}</p>
            </article>
          ))}
        </section>
      )}
      <section
        id="pieces"
        className={s.caseGallery}
        aria-label={L('Visuels du projet', 'Project visuals')}
      >
        {shots.map((img, i) => {
          const alt = 'alt' in img && img.alt ? pick(img.alt, lang) : `${title} — ${i + 1}`;
          return (
            <figure
              key={`${img.src}-${i}`}
              className={`${s.caseShot} ${img.span === 'full' ? s.caseShotFull : ''}`}
            >
              <button
                type="button"
                onClick={() => {
                  setZoom({ src: img.src, alt });
                  dialog.current?.showModal();
                }}
                aria-label={`${L('Agrandir', 'Enlarge')} : ${alt}`}
              >
                <Image
                  src={img.src}
                  alt={alt}
                  width={1600}
                  height={1100}
                  sizes={img.span === 'full' ? '92vw' : '(max-width:430px) 90vw, 46vw'}
                  quality={85}
                  loading="lazy"
                />
                <span aria-hidden="true">+</span>
              </button>
              <figcaption>
                {img.alt ? alt : `${String(i + 1).padStart(2, '0')} / ${title}`}
              </figcaption>
            </figure>
          );
        })}
      </section>
      {c.proofs && c.proofs.length > 0 && (
        <section className={s.caseProofs} id="sources">
          <h2>{L('Le projet, en situation.', 'The project, out in the world.')}</h2>
          <div>
            {c.proofs.map((proof) => (
              <a
                key={proof.url}
                className={s.pillLink}
                href={proof.url}
                target="_blank"
                rel="noreferrer"
              >
                {pick(proof.label, lang)}
                <Arrow diagonal />
              </a>
            ))}
          </div>
        </section>
      )}
      {(prev || next) && (
        <nav
          className={s.caseNavigation}
          aria-label={L('Parcourir les études de cas', 'Browse case studies')}
        >
          {prev ? (
            <Link href={`/work/${prev.slug}`} rel="prev">
              <span>← {L('Projet précédent', 'Previous project')}</span>
              <h2>{pick(prev.name, lang)}</h2>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/work/${next.slug}`} rel="next">
              <span>{L('Projet suivant', 'Next project')} →</span>
              <h2>{pick(next.name, lang)}</h2>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
      {!!related.length && (
        <section className={s.section}>
          <SectionHeading number="+" title={L('Autres projets', 'More work')} />
          <div className={s.relatedGrid}>
            {related.slice(0, 3).map((r, i) => (
              <ProjectCard
                key={r.slug}
                project={{
                  ...r,
                  kind: 'case',
                  context: { fr: '', en: '' },
                  tags: [],
                  gallery: [],
                }}
                index={i}
              />
            ))}
          </div>
        </section>
      )}
      <dialog
        ref={dialog}
        className={s.lightbox}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') advance(1);
          if (event.key === 'ArrowLeft') advance(-1);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        aria-label={L('Visuel agrandi', 'Enlarged image')}
      >
        <button type="button" onClick={() => dialog.current?.close()} autoFocus>
          {L('Fermer', 'Close')} ×
        </button>
        {zoom && (
          <>
            <img src={zoom.src} alt={zoom.alt} />
            <div className={e.viewerNav}>
              <button
                type="button"
                aria-label={L('Image précédente', 'Previous image')}
                onClick={() => advance(-1)}
              >
                ←
              </button>
              <span aria-live="polite">
                {current + 1} / {images.length}　{zoom.alt}
              </span>
              <button
                type="button"
                aria-label={L('Image suivante', 'Next image')}
                onClick={() => advance(1)}
              >
                →
              </button>
            </div>
          </>
        )}
      </dialog>
    </StudioShell>
  );
}
