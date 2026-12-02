// Run via tsx to read the same typed catalogue, selection and credits as /work.
import { writeFile, rename, unlink } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';
import sharp from 'sharp';
import { CASE_STUDIES, HAT_LABEL } from '../src/components/folio/data/cases.ts';
import { SELECTED_PROJECTS } from '../src/components/folio/data/project-editorial.ts';
import { agencyForCase } from '../src/components/folio/agencyCredit.ts';
import { CONTACT } from '../src/components/folio/data/contact.ts';
import { SITE_URL } from '../src/lib/page-meta.ts';

const root = fileURLToPath(new URL('../', import.meta.url));
const projects = CASE_STUDIES.filter(project => !project.hidden);
const selection = SELECTED_PROJECTS.flatMap(reading => {
  const project = projects.find(item => item.slug === reading.slug);
  return project ? [{ project, reading }] : [];
});
const catalogue = projects.filter(project => !selection.some(item => item.project === project));
const total = 1 + selection.length + Math.ceil(catalogue.length / 2);
const pdf = new PDFDocument({
  autoFirstPage: false, size: 'A4', layout: 'landscape', margin: 0,
  displayTitle: true, lang: 'fr',
  info: { Title: 'Xtincell · Portfolio', Author: 'Alexandre Djengue', Subject: 'Direction créative, photographie et outils' },
});
pdf.registerFont('Display', join(root, 'scripts/fonts/InstrumentSerif-Regular.ttf'));
const chunks = [];
pdf.on('data', chunk => chunks.push(chunk));
const finished = new Promise((resolve, reject) => { pdf.once('end', resolve); pdf.once('error', reject); });

const ink = '#191915', paper = '#F8F6EF', grey = '#58584F', orange = '#FF7542';
const margin = 34;
let pageNumber = 0;
function box(x, y, width, height, color) {
  pdf.rect(x, y, width, height).fill(color);
}
function copy(value, x, y, width, { font = 'Helvetica', size = 12, color = ink, ...options } = {}) {
  pdf.font(font).fontSize(size).fillColor(color).text(value, x, y, { width, lineGap: 2, ...options });
  return pdf.y;
}
function label(value, x, y, width, color = grey) {
  return copy(value, x, y, width, { font: 'Helvetica-Bold', size: 9, color, characterSpacing: 0.8 });
}
function projectUrl(project) {
  return new URL('/work/' + project.slug, SITE_URL).href;
}
function footerLink(value, x, y, width, link) {
  copy(value, x, y, width, { font: 'Helvetica-Bold', size: 10, link, underline: true });
}
function page(section, cover = false) {
  pdf.addPage();
  pageNumber++;
  const { width, height } = pdf.page;
  box(0, 0, width, height, cover ? ink : paper);
  if (!cover) {
    label('XTINCELL   /   PORTFOLIO', margin, 23, 300);
    copy(section, width - margin - 190, 22, 190, { size: 10, align: 'right' });
    box(margin, 42, width - 2 * margin, 0.6, '#BFBEB4');
    box(margin, height - 36, width - 2 * margin, 0.6, '#BFBEB4');
    copy('Alexandre Djengue', margin, height - 26, 200, { size: 9, color: grey });
    copy(pageNumber + ' / ' + total, width - margin - 70, height - 26, 70, { size: 9, align: 'right', color: grey });
  }
}
async function art(src, x, y, width, height, cover = false) {
  // Resize for the physical image box. Contain preserves all copy and logos.
  const data = await sharp(join(root, 'public', src)).rotate()
    .resize({ width: Math.round(width * 2.8), height: Math.round(height * 2.8),
      fit: cover ? 'cover' : 'inside', withoutEnlargement: !cover })
    .flatten({ background: '#ffffff' }).jpeg({ quality: 85 }).toBuffer();
  pdf.image(data, x, y, { fit: [width, height], align: 'center', valign: 'center' });
}
function byline(project) {
  return [project.client.fr, agencyForCase(project.slug)].filter(Boolean).join('  ·  ');
}
function checkEnd(y, bottom, project) {
  if (y > bottom) throw new Error('Le texte déborde dans la fiche ' + project.slug);
}

page('Couverture', true);
await art('/portrait-p2.jpg', 452, 0, pdf.page.width - 452, pdf.page.height, true);
label('PORTFOLIO   /   DOUALA', 38, 36, 340, orange);
copy('Xtincell', 32, 80, 420, { font: 'Display', size: 110, color: paper });
copy('Alexandre Djengue', 39, 211, 370, { size: 22, color: paper });
box(39, 258, 42, 3, orange);
copy('Direction créative,\nphotographie et outils.', 38, 282, 399, { font: 'Display', size: 41, color: paper });
copy(projects.length + ' projets', 39, 458, 380, { size: 14, color: paper });
copy(CONTACT.email, 39, 500, 360, { size: 12, color: paper, link: 'mailto:' + CONTACT.email });
copy(new URL(SITE_URL).host, 39, 523, 370, { size: 12, color: paper, link: new URL('/work', SITE_URL).href });

for (const { project, reading } of selection) {
  page('La sélection');
  label(HAT_LABEL[project.hat].fr.toUpperCase() + '   /   ' + project.year, margin, 70, 270);
  let y = copy(project.name.fr, margin, 98, 255, { font: 'Display', size: 36, lineGap: 0 });
  y = copy(byline(project), margin, y + 8, 253, { font: 'Helvetica-Bold', size: 10, color: grey });
  box(margin, y + 16, 34, 2, orange);
  y = copy(reading.reason.fr, margin, y + 32, 249, { font: 'Display', size: 21 });
  y = copy(reading.choice?.fr || project.context.fr, margin, y + 12, 249, { size: 12, lineGap: 3 });
  checkEnd(y, 515, project);
  footerLink('Voir l’étude de cas', margin, 533, 242, projectUrl(project));
  const pieces = reading.evidence?.length ? reading.evidence : [{ src: project.hero }];
  const x = 315, width = pdf.page.width - margin - x;
  const slot = (width - (pieces.length - 1) * 12) / pieces.length;
  for (const [i, piece] of pieces.entries()) {
    const left = x + i * (slot + 12);
    box(left, 78, slot, 386, '#EDEAE1');
    await art(piece.src, left + 5, 84, slot - 10, 374);
    if (piece.caption) {
      checkEnd(copy(piece.caption.fr, left, 477, slot, { size: 10.5, color: grey }), 544, project);
    }
  }
}

for (let offset = 0; offset < catalogue.length; offset += 2) {
  page('Les projets');
  const gutter = 26, width = (pdf.page.width - 2 * margin - gutter) / 2;
  for (const [i, project] of catalogue.slice(offset, offset + 2).entries()) {
    const x = margin + i * (width + gutter);
    label(HAT_LABEL[project.hat].fr.toUpperCase() + '   /   ' + project.year, x, 61, width);
    box(x, 84, width, 225, '#EDEAE1');
    await art(project.hero, x + 3, 87, width - 6, 219);
    let y = copy(project.name.fr, x, 324, width, { font: 'Display', size: 27, lineGap: 0 });
    y = copy(byline(project), x, y + 4, width, { font: 'Helvetica-Bold', size: 10, color: grey });
    y = copy(project.context.fr, x, y + 12, width, { size: 11.5 });
    checkEnd(y, 520, project);
    footerLink('Voir l’étude de cas', x, 533, width, projectUrl(project));
  }
}
pdf.end();
await finished;
const target = join(root, 'public/folio.pdf');
const temporary = target + '.' + randomUUID() + '.tmp';
try {
  await writeFile(temporary, Buffer.concat(chunks));
  await rename(temporary, target);
} finally {
  await unlink(temporary).catch(error => { if (error.code !== 'ENOENT') throw error; });
}
console.log('Portfolio PDF · ' + projects.length + ' projets · ' + total + ' pages');
