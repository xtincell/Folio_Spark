import { join } from 'node:path';
import sharp from 'sharp';

export const features = ['shinkiro', 'neo-kinara'];

export async function opening({ doc, text, rule, root, contact, site, total, projects }) {
  const paper = '#f6efdf',
    orange = '#ff733c',
    black = '#151514';
  const width = 595.28,
    height = 841.89,
    m = 30,
    inner = width - 2 * m;
  const url = (path) => new URL(path, site).href;
  const page = (title, color) => {
    doc.addPage();
    doc.outline.addItem(title);
    doc.rect(0, 0, width, height).fill(color);
  };
  const label = (value, x, y, w, color = paper, options = {}) =>
    text(value, x, y, w, 9, { font: 'Helvetica-Bold', characterSpacing: 0.45, color, ...options });
  const serif = (value, x, y, w, size, color = paper) =>
    text(value, x, y, w, size, { font: 'Serif', color, lineGap: 0 });
  const image = async (src, x, y, w, h, position = 'centre') => {
    const buffer = await sharp(join(root, 'public', src))
      .resize(Math.ceil(w * 2.25), Math.ceil(h * 2.25), { fit: 'cover', position })
      .jpeg({ quality: 89 })
      .toBuffer();
    doc.image(buffer, x, y, { width: w, height: h });
  };
  const foot = (n) => {
    rule(m, 788, inner, '#857f75');
    label('Alexandre Djengue', m, 805, 132);
    text(contact.email, 171, 805, 166, 9, { color: paper, link: 'mailto:' + contact.email });
    text('Voir le folio en ligne', 346, 805, 135, 9, {
      color: paper,
      underline: true,
      link: url('/'),
    });
    label(n + '  /  ' + total, 490, 805, 75, paper, { align: 'right' });
  };

  page('Portfolio · Alexandre Djengue', black);
  await image('studio/xtincell.jpg', 247, 173, width - 247, 365, 'east');
  serif('Xtincell', m, 20, 155, 37);
  label('DOUALA    /    CAMEROUN                                     2026', 210, 40, 355, paper, {
    align: 'right',
  });
  rule(m, 75, inner, '#857f75');
  serif('Portfolio', m - 1, 86, inner, 108);
  serif('Alexandre', m, 263, 217, 51);
  serif('Djengue', m, 320, 215, 51);
  serif('Directeur de la création', m, 402, 215, 24, orange);
  text(
    'Stratégie de marque, direction artistique, photographie et conception d’outils.',
    m,
    465,
    180,
    12.5,
    { color: paper, lineGap: 3 },
  );
  label('DANS CETTE ÉDITION', m, 575, 220, orange);
  label('40 PROJETS', 385, 575, 180, paper, { align: 'right' });
  for (const [i, name, scope, to] of [
    [0, 'Shinkiro', 'Direction du programme', 2],
    [1, 'NEO-KINARA', 'Création d’un univers de jeu', 3],
    [2, 'Campagnes et réalisations', '38 projets en images', 4],
  ]) {
    const y = 601 + i * 54;
    rule(m, y, inner, '#857f75');
    serif(name, m, y + 10, 295, 24);
    text(scope, 330, y + 21, 180, 10, { color: paper });
    label('0' + to, 522, y + 20, 43, orange, { align: 'right' });
    doc.goTo(m, y, inner, 53, 'page-' + to);
  }
  foot(1);

  for (const [index, slug] of features.entries()) {
    const sh = slug === 'shinkiro',
      n = index + 2;
    const project = projects.find((item) => item.slug === slug);
    const color = sh ? '#171713' : '#241c25',
      gold = sh ? '#ff7658' : '#ffca86';
    const title = sh ? 'Shinkiro' : 'NEO-KINARA';
    const folder = sh ? 'work/cases/shinkiro/' : 'medias-wiki/projets/neo-kinara/';
    page(title, color);
    doc.addNamedDestination('page-' + n);
    label(
      sh ? 'DIRECTION DU PROGRAMME   /   UPGRADERS' : 'DIRECTION ARTISTIQUE   /   JEU DE RÔLE',
      m,
      28,
      410,
      gold,
    );
    label(project.year, 470, 28, 95, paper, { align: 'right' });
    serif(title, m, 44, inner, 64);
    serif(
      sh ? 'Diriger une campagne de Douala à Dakar' : 'Le Tambour des Égun',
      m,
      124,
      inner,
      24,
      gold,
    );
    if (sh) {
      await image(folder + 'atelier.webp', m, 173, 334, 240);
      await image('shinkiro/visuels/eclate.webp', m + 340, 173, inner - 340, 240);
    } else {
      await image(folder + '03.webp', m, 173, inner * 0.53, 240);
      await image(folder + '05.webp', m + inner * 0.53 + 5, 173, inner * 0.47 - 5, 240);
    }
    text(
      sh
        ? 'À la planche à dessin et dans l’index des outils, le robot représente les pièces de Shinkiro.'
        : 'Recherches de personnages. La ville de NEO-KINARA, entre magie ancestrale et néons.',
      m,
      422,
      inner,
      9,
      { color: gold },
    );
    const cols = sh
      ? [
          [
            'LE BRIEF',
            'Comment garder le cap quand une campagne change de pays et d’équipe ? J’ai réuni la stratégie de marque, les agents de production et les outils de revue d’UPgraders dans un même atelier.',
          ],
          [
            'LA DÉCISION',
            'Dans la démo Orvelle, la marque doit se lire à trois mètres. La première version échoue. La Barre garde le motif du refus avec le visuel, puis distingue la correction du bon à tirer de chaque pays.',
          ],
        ]
      : [
          [
            'LA RÈGLE DU JEU',
            'J’ai imaginé un jeu de rôle où l’on peut finir une partie sans se battre. Le joueur écrit librement ce qu’il tente. Un griot interprète ses mots et garde la mémoire des décisions prises.',
          ],
          [
            'LE RÉCIT',
            'Quinze battements structurent chaque histoire. Quand une action a une issue incertaine, le système Ngoma oppose les dés des Ancêtres et du Tumulte. Quatre voix intérieures orientent le dénouement.',
          ],
        ];
    for (const [i, [heading, body]] of cols.entries()) {
      const x = m + i * 279;
      label(heading, x, 457, 254, gold);
      if (text(body, x, 476, 254, 11.8, { color: paper, lineGap: 2.8 }) > (sh ? 566 : 582))
        throw Error('Texte trop long ' + slug);
    }
    if (sh) {
      await image(folder + 'bureau.webp', m, 568, inner - 222, 150, 'north');
      await image(folder + 'mobile.webp', m + inner - 216, 568, 216, 150);
    } else {
      await image(folder + '06.webp', m, 585, 239, 133);
      await image(folder + '02.webp', m + 245, 585, inner - 245, 133);
    }
    text(
      sh
        ? 'Accueil et revue de la campagne fictive Orvelle. Mises en situation à partir des captures du portail.'
        : 'Concept d’interface et référence de travail pour la narration, le modèle Save the Cat.',
      m,
      728,
      inner,
      9,
      { color: gold },
    );
    text('Lire l’étude de cas en ligne', m, 755, 270, 11, {
      color: paper,
      font: 'Helvetica-Bold',
      underline: true,
      link: url('/work/' + slug),
    });
    if (sh) {
      text('Comparer les versions dans La Barre', 302, 755, 263, 11, {
        color: paper,
        font: 'Helvetica-Bold',
        align: 'right',
        underline: true,
        link: url('/shinkiro/la-barre.html'),
      });
    }
    foot(n);
  }
}
