// Executed by predev and prebuild. The live catalogue owns client credits and
// project URLs. The magazine owns the pairings, copy and art direction.
import { readFile, writeFile, rename, unlink } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';
import { CASE_STUDIES, HAT_LABEL } from '../src/components/folio/data/cases.ts';
import { agencyForCase } from '../src/components/folio/agencyCredit.ts';
import { CONTACT } from '../src/components/folio/data/contact.ts';
import { SITE_URL } from '../src/lib/page-meta.ts';
import { PROJECT_PRESENTATIONS } from '../src/lib/project-presentations.ts';
import { opening, features } from './folio/opening.mjs';
import { makeBoard } from './folio/board.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const spreads = JSON.parse(await readFile(new URL('./folio/edition.fr.json', import.meta.url), 'utf8'));
const pageCount = spreads.length + features.length + 1;
const projects = new Map(
  CASE_STUDIES.filter((p) => Object.hasOwn(PROJECT_PRESENTATIONS, p.slug)).map((p) => [p.slug, p]),
);
const included = new Set();
for (const spread of spreads) {
  if (spread.projects.length !== 2)
    throw new Error('Chaque page demande deux projets : ' + spread.section);
  for (const entry of spread.projects) {
    if (!projects.has(entry.slug) || included.has(entry.slug))
      throw new Error('Fiche invalide : ' + entry.slug);
    for (const field of ['headline', 'context', 'challenge', 'solution', 'caption']) {
      if (typeof entry[field] !== 'string' || !entry[field].trim()) {
        throw new Error('Texte manquant : ' + entry.slug + ' / ' + field);
      }
    }
    included.add(entry.slug);
  }
}
for (const slug of projects.keys()) {
  if (!included.has(slug)) throw new Error('Ajouter une demi-page dans edition.fr.json : ' + slug);
}

const doc = new PDFDocument({
  autoFirstPage: false,
  size: 'A4',
  margin: 0,
  displayTitle: true,
  lang: 'fr',
  info: {
    Title: 'Xtincell · Portfolio',
    Author: 'Alexandre Djengue',
    Subject: 'Études de cas en direction créative',
  },
});
doc.registerFont('Serif', join(root, 'scripts/fonts/InstrumentSerif-Regular.ttf'));
const chunks = [];
doc.on('data', (chunk) => chunks.push(chunk));
const finished = new Promise((resolve, reject) => {
  doc.once('end', resolve);
  doc.once('error', reject);
});
const ink = '#20201c',
  muted = '#534f46',
  ember = '#a63c20',
  paper = '#fffdf8';
const margin = 28;

function text(value, x, y, width, size, options = {}) {
  const { font = 'Helvetica', color = ink, ...layout } = options;
  doc
    .font(font)
    .fontSize(size)
    .fillColor(color)
    .text(value, x, y, { width, lineGap: 1, ...layout });
  return doc.y;
}
function rule(x, y, width, color = '#bab5aa', height = 0.6) {
  doc.rect(x, y, width, height).fill(color);
}
function chrome(section, number) {
  doc.addPage();
  doc.addNamedDestination('page-'+number);
  doc.outline.addItem(section);
  const { width, height } = doc.page;
  doc.rect(0, 0, width, height).fill(paper);
  text('Xtincell', margin, 11, 150, 32, { font: 'Serif' });
  text('PORTFOLIO', 124, 28, 95, 8, { font: 'Helvetica-Bold', characterSpacing: 1.25, color: ember });
  text(section, width - 260, 23, 260 - margin, 14, { font: 'Serif', align: 'right' });
  rule(margin, 52, width - 2 * margin, ink, 1.2);
  rule(margin, 794, width - 2 * margin);
  text('Alexandre Djengue', margin, 809, 133, 9, { font: 'Helvetica-Bold' });
  text(CONTACT.email, 167, 809, 200, 9, { color: muted, link: 'mailto:' + CONTACT.email });
  text(number + ' / ' + pageCount, width - 100, 807, 100 - margin, 11, {
    align: 'right',
    font: 'Serif',
  });
}
async function half(entry, top, reverse) {
  const p = projects.get(entry.slug);
  const inner = doc.page.width - 2 * margin,
    gutter = 18;
  const portrait = entry.format === '3:4',
    w = portrait ? 191 : 301,
    h = w * (portrait ? 4 / 3 : 3 / 4);
  const tw = inner - w - gutter,
    artX = reverse ? margin + tw + gutter : margin;
  const textX = reverse ? margin : margin + w + gutter;
  const credit =
    p.client.fr === 'Projet personnel' ? p.name.fr.split(' — ')[0] + ' · Projet personnel' : p.client.fr;
  const client = [credit, agencyForCase(p.slug)].filter(Boolean).join('   /   ');
  const afterCredit = text(client, margin, top, inner - 154, 9.5, { font: 'Helvetica-Bold' });
  text(HAT_LABEL[p.hat].fr + '   ·   ' + p.year, doc.page.width - margin - 154, top, 154, 9, {
    align: 'right',
    color: muted,
  });
  const afterTitle = text(entry.headline, margin, Math.max(top + 19, afterCredit + 4), inner, 30, {
    font: 'Serif',
    lineGap: 0,
  });
  const bodyY = Math.max(top + 63, afterTitle + 7);
  const board = await makeBoard(root, p, entry);
  doc.image(board, artX, bodyY, { width: w, height: h });
  const captionEnd = text(entry.caption, artX, bodyY + h + 6, w, 8.4, { color: muted, lineGap: 0.9 });

  let y = bodyY;
  for (const [heading, body] of [
    ['La marque et le contexte', entry.context],
    ['L’enjeu', entry.challenge],
    ['La réponse créative', entry.solution],
  ]) {
    y = text(heading, textX, y, tw, 9, { font: 'Helvetica-Bold', color: ember });
    y = text(body, textX, y + 3, tw, 11.4, { lineGap: 2.3 }) + 11;
  }
  const link = new URL('/work/' + p.slug, SITE_URL).href;
  y = text('Voir le projet en ligne', textX, y + 1, tw, 9, {
    font: 'Helvetica-Bold',
    underline: true,
    link,
  });
  if (Math.max(captionEnd, y) > top + 349)
    throw new Error('Débordement : ' + entry.slug + ' ' + Math.ceil(Math.max(captionEnd, y) - top));
}
await opening({doc, text, rule, root, contact: CONTACT, site: SITE_URL, total: pageCount, projects: CASE_STUDIES});
for (const [index, spread] of spreads.entries()) {
  chrome(spread.section, index + 2 + features.length);
  await half(spread.projects[0], 66, false);
  rule(margin, 422, doc.page.width - 2 * margin, ink, 0.8);
  await half(spread.projects[1], 437, true);
}
doc.end();
await finished;
const target = join(root, 'public/folio.pdf'),
  temp = target + '.' + randomUUID() + '.tmp';
try {
  await writeFile(temp, Buffer.concat(chunks));
  await rename(temp, target);
} finally {
  await unlink(temp).catch((error) => {
    if (error.code !== 'ENOENT') throw error;
  });
}
console.log('Portfolio PDF · ' + (included.size + features.length) + ' projets · ' + pageCount + ' pages');
