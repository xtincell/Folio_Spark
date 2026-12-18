// Dates cross-checked against wiki/personnes/alexandre-djengue.md and the online CV.
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';
import { CONTACT as c } from '../src/components/folio/data/contact.ts';
import { SITE_URL } from '../src/lib/page-meta.ts';
const file = (path) => fileURLToPath(new URL('../' + path, import.meta.url));
const d = new PDFDocument({
  autoFirstPage: false,
  margin: 0,
  size: 'A4',
  lang: 'fr',
  displayTitle: true,
  info: { Title: 'Alexandre Djengue · Directeur de la création', Author: 'Alexandre Djengue' },
});
const chunks = [];
d.on('data', (b) => chunks.push(b));
const done = new Promise((ok, no) => {
  d.on('end', ok);
  d.on('error', no);
});
d.registerFont('Serif', file('scripts/fonts/InstrumentSerif-Regular.ttf'));
const ink = '#171613',
  paper = '#faf5e9',
  red = '#a53612',
  orange = '#ff723f',
  soft = '#504d45';
const site = (path) => new URL(path, SITE_URL).href;
function txt(str, x, y, w, size = 10.5, font = 'Helvetica', color = ink, opts = {}) {
  d.font(font)
    .fillColor(color)
    .fontSize(size)
    .text(str, x, y, { width: w, lineGap: 2, ...opts });
  return d.y;
}
const title = (s, x, y, w, size, color) => txt(s, x, y, w, size, 'Serif', color);
const tag = (s, x, y, w, color = red, opts = {}) =>
  txt(s, x, y, w, 8.6, 'Helvetica-Bold', color, { characterSpacing: 0.45, ...opts });
const line = (y) => d.rect(31, y, 533, 0.55).fill('#c6bcac');
function page(n) {
  d.addPage();
  d.rect(0, 0, 596, 842).fill(paper);
  d.outline.addItem(n === 1 ? 'Profil et expérience' : 'Missions, compétences et formation');
  line(795);
  tag('XTINCELL    /    ALEXANDRE DJENGUE', 31, 811, 195, ink);
  txt(c.email, 232, 810, 143, 9, 'Helvetica', soft, { link: 'mailto:' + c.email });
  txt('Portfolio en ligne', 387, 810, 129, 9, 'Helvetica-Bold', red, {
    underline: true,
    link: site('/work'),
  });
  tag('0' + n + '   /   02', 512, 811, 52, ink, { align: 'right' });
}
function row(y, next, period, org, role, body, link) {
  line(y);
  tag(period, 31, y + 14, 115);
  const bottom = txt(org, 31, y + 31, 115, 11.3, 'Helvetica-Bold');
  const heading = txt(role, 161, y + 12, 403, 12.7, 'Helvetica-Bold');
  const end = txt(body, 161, heading + 4, 399, 10.6, 'Helvetica', soft, { lineGap: 2.2 });
  if (link)
    txt(link[0], 161, end + 4, 395, 9.3, 'Helvetica-Bold', red, {
      underline: true,
      link: site(link[1]),
    });
  if (Math.max(d.y, bottom) > next - 4) throw Error(org + ' exceeds row ' + d.y + ' / ' + next);
}
page(1);
d.rect(0, 0, 596, 247).fill('#0b0a09');
d.save().rect(397, 0, 199, 247).clip();
d.image(file('public/portrait-p2.jpg'), 397, 0, {
  cover: [199, 247],
  align: 'center',
  valign: 'top',
});
d.restore();
tag('CURRICULUM VITAE     /     DOUALA, CAMEROUN', 31, 28, 357, orange);
title('Alexandre Djengue', 29, 47, 365, 52, paper);
title('Directeur de la création', 31, 113, 364, 30, orange);
txt('MATANGA Agency    /    Cofondateur d’UPgraders', 32, 157, 350, 11, 'Helvetica', paper);
txt(c.email, 32, 191, 142, 10.2, 'Helvetica-Bold', paper, { link: 'mailto:' + c.email });
txt('linkedin.com/in/dmalexandre', 184, 191, 204, 10.2, 'Helvetica', paper, {
  link: c.linkedinLink,
});
txt('Douala   ' + c.whatsappDisplay, 32, 211, 155, 9.5, 'Helvetica', paper, {
  link: c.whatsappLink,
});
txt('Abidjan   ' + c.whatsappSecondaryDisplay, 184, 211, 215, 9.5, 'Helvetica', paper, {
  link: c.whatsappSecondaryLink,
});
tag('PROFIL    /    15 ANS DE PRATIQUE', 31, 271, 510);
txt(
  'Je dirige des campagnes, des équipes et des prises de vue. Mon parcours de photographe et ma formation en télécommunications nourrissent aussi la conception des outils que j’utilise pour décider, avec les équipes, quelle création envoyer en production.',
  31,
  292,
  531,
  12,
  'Helvetica',
  ink,
  { lineGap: 3 },
);
title('Expérience professionnelle', 30, 363, 540, 30, ink);
row(
  411,
  519,
  'DEPUIS 2025',
  'MATANGA Agency',
  'Directeur créatif et artistique · Douala',
  'Je coordonne l’équipe créative et valide les campagnes, du concept aux déclinaisons en affichage, en rayon et sur les réseaux. Parmi les comptes suivis, FrieslandCampina, Ecobank, Cadyst et NSIA.',
  ['Bonnet Rouge et Peak · Voir la campagne', '/work/friesland-campina'],
);
row(
  519,
  627,
  'DEPUIS 2017',
  'UPgraders',
  'Cofondateur · Direction générale et créative',
  'Conseil de marque, direction d’équipes pluridisciplinaires et production. J’ai dirigé Shinkiro pour relier la méthode ADVE aux outils des équipes, dont La Barre, le poste de revue du directeur de la création.',
  ['Shinkiro · Découvrir les quatre volets du programme', '/work/shinkiro'],
);
row(
  627,
  710,
  'DEPUIS 2020',
  'Friends Photography Studio',
  'Développement et direction artistique',
  'Avec Stéphane Nounamo, je pilote les partenariats et les productions photo et vidéo. Portraits, reportages d’entreprise et couverture d’événements pour Orange Cameroun via McCann en 2025 et 2026.',
);
row(
  710,
  795,
  '2021 – 2023',
  'Motion19',
  'Brand Manager · Équipement audiovisuel',
  'Lancement de la marque avec UPgraders, recrutement de l’équipe digitale, pilotage des contenus, du budget et du calendrier. Développement de la boutique Shopify et du programme communautaire Aventurier.',
);
page(2);
tag('ALEXANDRE DJENGUE   /   DIRECTION DE LA CRÉATION', 31, 29, 535);
title('Missions et collaborations', 30, 49, 530, 35, ink);
row(
  100,
  189,
  '2021 – 2022',
  'Universal Music Africa',
  'Direction artistique et photographie · via Imperial',
  'Pochettes, campagnes de sortie et contenus de tournée pour Locko, Mimie, Charlotte Dipanda, Singuila et Cysoul.',
  ['Voir les pochettes', '/work/cover-musical'],
);
row(
  189,
  259,
  '2020 – 2023',
  'Chococam',
  'Image de marque · Bimstr puis UPgraders',
  'Photographie produit, visuels de campagne et suivi de production pour Benny, Big Gum, Tartina, Matinal et Mambo.',
);
row(
  259,
  330,
  '2019 – 2021',
  'Bimstr Agency',
  'Directeur artistique assistant puis lead designer',
  'Identités visuelles, photographie événementielle, création de sites et motion design. Missions pour IFC, Cible RH, SABC et Chococam.',
);
row(
  330,
  410,
  '2011 – 2018',
  'Premières expériences',
  'Graphisme, webdesign et développement commercial',
  'Freelance dès 2011. Lead designer chez Sellkako en 2016. Studio Graphique 44 et développement commercial chez Will & Brothers en 2018.',
);
line(410);
title('Autres engagements', 30, 417, 530, 26, ink);
txt(
  'Kamer Otaku Festival · Photographe de la première édition puis directeur artistique dès la deuxième. Direction de l’image pour des projets de Maison Moët via Her Media, de CIMENCAM et de Diaspoassur via Omenkart. Auteur du blog Geek de brousse.',
  31,
  452,
  531,
  10.6,
  'Helvetica',
  soft,
);
line(512);
title('Compétences', 30, 522, 255, 26, ink);
title('Formation', 310, 522, 252, 26, ink);
const blocks = [
  [
    31,
    566,
    'MARQUE ET CRÉATION',
    'Positionnement, méthode ADVE/RTIS, identité, campagnes, packaging et lancement de marque.',
  ],
  [
    31,
    640,
    'DIRECTION ET PRODUCTION',
    'Encadrement d’équipes, direction photo et vidéo, scénographie, motion design et contenus éditoriaux.',
  ],
  [
    31,
    715,
    'OUTILS ET PRODUIT',
    'Adobe, Figma, Shopify, conception UX/UI, développement assisté par IA, Notion et Git.',
  ],
  [
    310,
    566,
    'IFTIC-SUP   /   YAOUNDÉ   /   2008 – 2013',
    'Ingénieur des travaux en télécommunications et réseaux. Bac D, Collège Saint-Michel, 2008.',
  ],
  [
    310,
    640,
    'LANGUES',
    'Français natif, anglais professionnel intermédiaire et notions de japonais.',
  ],
  [
    310,
    715,
    'MOBILITÉ',
    'Basé à Douala. Mobilité en Afrique centrale et de l’Ouest. Collaboration à distance avec la France et l’Europe.',
  ],
];
for (const [x, y, key, body] of blocks) {
  tag(key, x, y, 255);
  if (txt(body, x, y + 17, 249, 10.4, 'Helvetica', soft) > y + 72) throw Error('Overflow ' + key);
}
d.end();
await done;
await writeFile(file('public/cv.pdf'), Buffer.concat(chunks));
