#!/usr/bin/env node
/**
 * gen-cases.mjs — génère src/components/folio/data/cases.ts ET MOCKUPS-HERO.md
 * à partir de scripts/cases.spec.json + public/work/cases/_manifest.json.
 *
 * - hero = manifest.hero (visuel de référence)
 * - gallery = manifest.gallery en sautant 01.webp (doublon du hero)
 * - heroMockup = brief ImageGen de l’édition publiée
 */
import { promises as fs } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SPEC = path.join(ROOT, 'scripts/cases.spec.json');
const MANIFEST = path.join(ROOT, 'public/work/cases/_manifest.json');
const OUT_TS = path.join(ROOT, 'src/components/folio/data/cases.ts');
const OUT_MD = path.join(ROOT, 'MOCKUPS-HERO.md');

const J = (v) => JSON.stringify(v);
const bi = (fr, en) => `{ fr: ${J(fr)}, en: ${J(en)} }`;

async function main() {
  const spec = JSON.parse(await fs.readFile(SPEC, 'utf8'));
  const manifest = JSON.parse(await fs.readFile(MANIFEST, 'utf8'));
  const mById = new Map(manifest.map((m) => [m.slug, m]));

  const spreads = JSON.parse(await fs.readFile(path.join(ROOT, 'scripts/folio/edition.fr.json'), 'utf8'));
  const edition = new Map(spreads.flatMap(page => page.projects.map(project => [project.slug, project])));
  const entries = [];
  const mdBlocks = [];

  for (const s of spec) {
    const m = mById.get(s.slug);
    if (!m || !m.hero) {
      console.warn(`⚠ pas de manifeste/hero pour ${s.slug} — ignoré`);
      continue;
    }
    const design = edition.get(s.slug);
    if (design && (!design.caption || !design.captionEn)) throw new Error('Légende manquante : ' + s.slug);
    const dimensions = design?.format === '3:4' ? '1080×1440' : '1440×1080';
    const prompt = design && [
      design.artwork.brief,
      ...design.artwork.sources.map(source => source.presentation + '.'),
      'Conserver le cadrage, les textes, les couleurs et les signatures des masters.',
    ].join(' ');
    // galerie = tout sauf 01.webp (doublon du hero)
    const gallery = (m.gallery || []).filter((g) => !/\/01\.(webp|jpg)$/.test(g));
    const refs = design?.artwork.sources.map(source => source.file) ?? [];

    const captions = s.imageCaptions ?? {};
    const galleryTs = gallery.map((src, index) => {
      const alt = captions[src] ? `, alt: ${J(captions[src])}` : '';
      const span = index === 0 && s.galleryLeadSpan !== 'half' ? ", span: 'full' as const" : '';
      return `    { src: ${J(src)}${alt}${span} },`;
    }).join('\n');

    const hiddenLine = s.hidden ? `\n    hidden: true,` : '';

    entries.push(
      `  {
    slug: ${J(s.slug)},
    kind: ${J(s.kind)},${hiddenLine}
    name: ${bi(s.name_fr, s.name_en)},
    client: ${bi(s.client_fr, s.client_en)},
    year: ${J(s.year)},
    hat: ${J(s.hat)},
    tags: ${J(s.medium || [])},
    hero: ${J(m.hero)},${captions[m.hero] ? `\n    heroAlt: ${J(captions[m.hero])},` : ''}
    ${s.galleryLeadSpan ? `galleryLeadSpan: ${J(s.galleryLeadSpan)},\n    ` : ''}context: ${bi(s.context_fr, s.context_en)},${['role', 'process', 'result'].filter(k => s[k + '_fr']).map(k => `
    ${k}: ${bi(s[k + '_fr'], s[k + '_en'])},`).join('')}${s.proofs ? `
    proofs: ${J(s.proofs)},` : ''}
    gallery: [
${galleryTs}
    ],
    ${!design ? '' : `heroMockup: {
      type: ${J('Mise en situation ImageGen')},
      dimensions: ${J(dimensions)},
      caption: ${bi(design.caption, design.captionEn)},
      prompt: ${J(prompt)},
      references: ${J(refs)},
    },`}
  },`
    );

    if (design) mdBlocks.push([
      `## ${s.name_fr}`,
      `${design.caption} Format ${design.format} (${dimensions}).`,
      `Planche publiée dans \`public/folio-planches/${s.slug}.webp\`.`,
      'Références finales',
      refs.map(ref => `- \`${ref}\``).join('\n'),
      'Brief ImageGen',
      prompt,
    ].join('\n\n'));
  }

  const ts =
    `import type { Bi } from '@/lib/i18n';\n\n` +
    `// ⚠ Généré par scripts/gen-cases.mjs depuis cases.spec.json + _manifest.json.\n` +
    `// Éditer la spec/le script puis régénérer plutôt que ce fichier à la main.\n\n` +
    `export type CaseHat = 'strategy' | 'art' | 'execution';\n\n` +
    `export type CaseProof = { label: Bi; host: string; url: string };\n\n` +
    `export type CaseImage = { src: string; alt?: Bi; span?: 'full' | 'half' };\n\n` +
    `export type HeroMockupSpec = {\n  type: string;\n  dimensions: string;\n  caption: Bi;\n  prompt: string;\n  references: string[];\n};\n\n` +
    `export type CaseStudy = {\n  slug: string;\n  kind: 'case' | 'collection';\n  hidden?: boolean;\n  name: Bi;\n  client: Bi;\n  year: string;\n  hat: CaseHat;\n  tags: string[];\n  hero: string;\n  heroAlt?: Bi;\n  galleryLeadSpan?: 'half' | 'full';\n  context: Bi;\n  role?: Bi;\n  process?: Bi;\n  result?: Bi;\n  gallery: CaseImage[];\n  proofs?: CaseProof[];\n  heroMockup?: HeroMockupSpec;\n};\n\n` +
    `export const HAT_LABEL: Record<CaseHat, Bi> = {\n  strategy: { fr: 'Stratégie', en: 'Strategy' },\n  art: { fr: 'Direction Artistique', en: 'Art Direction' },\n  execution: { fr: 'Exécution', en: 'Execution' },\n};\n\n` +
    `export const HAT_CODE: Record<CaseHat, string> = {\n  strategy: 'P · 01',\n  art: 'P · 02',\n  execution: 'P · 03',\n};\n\n` +
    `export const CASE_STUDIES: CaseStudy[] = [\n${entries.join('\n')}\n];\n\n` +
    `export const getCase = (slug: string): CaseStudy | undefined =>\n  CASE_STUDIES.find((c) => c.slug === slug);\n`;

  await fs.writeFile(OUT_TS, ts.replace(/^ +$/gm, ''));
  console.log(`✓ ${path.relative(ROOT, OUT_TS)} — ${entries.length} cases`);

  const md = '# Planches ImageGen du portfolio\n\n' +
    'Les supports photographiques et les références validées servent au site et au PDF. ' +
    'Les surfaces calibrées reprennent les pixels des masters lors de la génération.\n\n' +
    mdBlocks.join('\n\n') + '\n';
  await fs.writeFile(OUT_MD, md);
  console.log(`✓ ${path.relative(ROOT, OUT_MD)} — ${mdBlocks.length} blocs`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
