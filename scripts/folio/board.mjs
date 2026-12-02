// Geometry is expressed in pixels on the final 4:3 or 3:4 board.
import sharp from 'sharp';
import { join } from 'node:path';
import { PROJECT_PRESENTATIONS } from '../../src/lib/project-presentations.ts';

const gap = 10;
const crops = {
  robuste: {
    cropA: [0.05, 0.004, 0.45, 0.238],
    cropB: [0.51, 0.252, 0.44, 0.245],
    cropC: [0.52, 0.755, 0.42, 0.235],
  },
  'hogwarts-short-story': {
    mirror: [0.016, 0.29, 0.39, 0.338],
    laptop: [0.585, 0.636, 0.402, 0.205],
  },
};

async function detail(source, area) {
  const input = sharp(source);
  const { width, height } = await input.metadata();
  const [x, y, w, h] = area;
  return input
    .extract({
      left: Math.round(x * width),
      top: Math.round(y * height),
      width: Math.round(w * width),
      height: Math.round(h * height),
    })
    .png()
    .toBuffer();
}

// The original artwork is a separate, uncropped layer on each display surface.
async function simulation(type, source) {
  const { width: originalWidth, height: originalHeight } = await sharp(source).metadata();
  const ratio = originalWidth / originalHeight;
  let width, height, frame, artwork;
  const layers = [];
  if (type === 'poster') {
    const scale = 900 / Math.max(originalWidth, originalHeight);
    const w = Math.round(originalWidth * scale),
      h = Math.round(originalHeight * scale);
    const x = 74,
      y = 62;
    width = w + 2 * x;
    height = h + 2 * y + 15;
    frame = `<path d="M0 0h${width * 0.74}L0 ${height * 0.54}Z" fill="#fff" opacity=".23"/>
      <rect x="${x + 2}" y="${y + 5}" width="${w + 15}" height="${h + 13}" fill="#655948" opacity=".15"/>
      <rect x="${x - 5}" y="${y - 5}" width="${w + 10}" height="${h + 10}" fill="#554e42"/>
      <rect x="${x - 2}" y="${y - 2}" width="${w + 4}" height="${h + 4}" fill="#fffcf2"/>`;
    artwork = [x, y, w, h];
  } else if (type === 'sleeve') {
    width = 1000;
    height = 820;
    const grooves = Array.from(
      { length: 40 },
      (_, i) =>
        `<circle cx="622" cy="395" r="${107 + i * 4.5}" fill="none" stroke="#77706a" stroke-opacity=".36" stroke-width="1.3"/>`,
    ).join('');
    frame = `<circle cx="622" cy="395" r="294" fill="#211f20"/>${grooves}
      <circle cx="622" cy="395" r="92" fill="#b57d40"/>
      <rect x="95" y="100" width="600" height="600" fill="#2c2622"/>`;
    artwork = [92, 96, 598, 598];
  } else if (type === 'screen') {
    width = 1150;
    const h = Math.round(1000 / ratio);
    height = h + 230;
    frame = `<path d="M528 ${h + 56}h94l13 81h55v12H460v-12h55z" fill="#69716e"/>
      <rect x="56" y="49" width="1038" height="${h + 38}" rx="16" fill="#202322"/>
      <rect x="71" y="64" width="1008" height="${h + 8}" fill="#101211"/>`;
    artwork = [75, 68, 1000, h];
  } else {
    width = 532;
    height = 930;
    const w = 366,
      h = Math.min(711, Math.round(w / ratio));
    frame = `<rect x="72" y="46" width="398" height="839" rx="54" fill="#77756c" opacity=".24"/>
      <rect x="67" y="39" width="398" height="839" rx="54" fill="#41433f"/>
      <rect x="72" y="44" width="388" height="829" rx="49" fill="#181a19"/>
      <rect x="220" y="65" width="92" height="8" rx="4" fill="#393b39"/>
      <rect x="217" y="842" width="98" height="5" rx="2.5" fill="#ccc9c2"/>`;
    const backdrop = await sharp(source)
      .resize(w, 734, { fit: 'cover' })
      .blur(26)
      .modulate({ brightness: 0.64, saturation: 0.7 })
      .png()
      .toBuffer();
    layers.push({ input: backdrop, left: 83, top: 91 });
    artwork = [83, Math.round(458 - h / 2), w, h];
  }
  const [left, top, w, h] = artwork;
  const art = await sharp(source)
    .resize(w, h, { fit: 'contain', background: '#faf9f5' })
    .png()
    .toBuffer();
  layers.push({ input: art, left, top });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <defs><linearGradient id="light" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop stop-color="#f6f3ea"/><stop offset="1" stop-color="#b4ad9f"/>
    </linearGradient></defs><rect width="100%" height="100%" fill="url(#light)"/>${frame}</svg>`;
  return sharp(Buffer.from(svg)).composite(layers).png().toBuffer();
}

async function view(root, project, key) {
  const local = (src) => join(root, 'public', src);
  const hero = local(project.hero);
  if (key === 'hero') return hero;
  if (crops[project.slug]?.[key]) return detail(hero, crops[project.slug][key]);
  const [type, galleryNumber] = key.split(':');
  if (['sleeve', 'screen', 'phone', 'poster'].includes(type)) {
    const source = galleryNumber ? await view(root, project, galleryNumber) : hero;
    return simulation(type, source);
  }
  if (key === 'mockup' && PROJECT_PRESENTATIONS[project.slug])
    return local(PROJECT_PRESENTATIONS[project.slug]);
  if (project.slug === 'cover-musical' && key === 'story')
    return join(root, 'scripts/folio/assets/kwatta-sortie.webp');
  if (project.slug === 'friendsfood' && /^history[12]$/.test(key)) {
    return local('/work/historique/15-friendsfood-restau/15-friendsfood-restau-0' + key.at(-1) + '.jpg');
  }
  const item = project.gallery.find((image) => image.src.endsWith('/' + key + '.webp'));
  if (!item) throw new Error('Visuel absent : ' + project.slug + '/' + key);
  return local(item.src);
}

// Try a horizontal and a vertical lead, fitting the supporting images along
// their natural aspect ratios. Penalise unused space and undersized details.
function compose(width, height, ratios) {
  let best;
  for (const horizontal of [false, true]) {
    const length = horizontal ? width : height,
      cross = horizontal ? height : width;
    const sub = ratios.slice(1).map((r) => (horizontal ? 1 / r : r));
    for (let percent = ratios.length === 2 ? 38 : 44; percent <= 70; percent++) {
      const lead = Math.round(((length - gap) * percent) / 100);
      const rect = (a, b, l, c) => (horizontal ? [a, b, l, c] : [b, a, c, l]);
      const cells = [rect(0, 0, lead, cross)];
      let start = 0;
      for (const [i, weight] of sub.entries()) {
        const share = Math.round(
          ((cross - gap * (sub.length - 1)) * weight) / sub.reduce((a, b) => a + b),
        );
        const size = i === sub.length - 1 ? cross - start : share;
        cells.push(rect(lead + gap, start, length - lead - gap, size));
        start += size + gap;
      }
      const areas = cells.map(
        ([, , w, h], i) => (Math.min(w / h / ratios[i], (ratios[i] * h) / w) * w * h) / (width * height),
      );
      const score =
        areas.reduce((a, b) => a + b, 0) + 0.18 * Math.min(...areas) + 0.07 * Math.min(areas[0], 0.52);
      if (!best || score > best.score) best = { cells, score };
    }
  }
  return best.cells;
}

export async function makeBoard(root, project, design) {
  const [width, height] = design.format === '4:3' ? [1440, 1080] : [1080, 1440];
  if (
    !['4:3', '3:4'].includes(design.format) ||
    design.views.length < 2 ||
    new Set(design.views).size !== design.views.length
  )
    throw new Error('Planche incomplète : ' + project.slug);
  const inputs = await Promise.all(design.views.map((key) => view(root, project, key)));
  const sizes = await Promise.all(inputs.map((input) => sharp(input).metadata()));
  const cells = compose(
    width,
    height,
    sizes.map((m) => m.width / m.height),
  );
  const layers = await Promise.all(
    cells.map(async ([left, top, w, h], i) => {
      // Use the existing alpha channel of isolated products, logos and mascots.
      const tile = await sharp(inputs[i])
        .rotate()
        .resize(w, h, { fit: 'contain', background: '#efece5' })
        .flatten({ background: '#efece5' })
        .png()
        .toBuffer();
      return { input: tile, left, top };
    }),
  );
  return sharp({ create: { width, height, channels: 3, background: '#fbfaf6' } })
    .composite(layers)
    .jpeg({ quality: 85, mozjpeg: true })
    .toBuffer();
}
