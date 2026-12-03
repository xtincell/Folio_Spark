// Project each master onto its own photographic support, then assemble the magazine plate.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { imprintPlate } from './imprint.mjs';

export const mounts = JSON.parse(await readFile(new URL('./mounts.json', import.meta.url), 'utf8'));
const printedFaces = new Set(['outdoor', 'pos', 'event', 'editorial', 'print']);

async function renderPanel(root, source, frame, [width, height]) {
  const { mount, at, crop } = source.panel;
  const [left, top, w, h] = at;
  if (
    !at.every(Number.isInteger) ||
    Math.min(left, top) < 0 ||
    Math.min(w, h) < 1 ||
    left + w > width ||
    top + h > height
  ) {
    throw new Error('Panneau hors de la planche : ' + source.file);
  }

  let image = sharp(frame);
  let scaleX = 1;
  if (mount) {
    let surface = mounts[mount];
    if (printedFaces.has(source.usage)) {
      const art = await image.metadata();
      const ratio = art.width / art.height;
      scaleX = ratio / (surface.face[0] / surface.face[1]);
      surface = { ...surface, face: [Math.round(1000 * ratio), 1000] };
    }
    image = await imprintPlate(
      join(root, 'scripts/folio/assets/mounts', mount + '.webp'),
      [surface],
      [frame],
    );
  }
  if (crop) {
    const [x, y, w, h] = crop;
    image = image.extract({ left: x, top: y, width: w, height: h });
  }
  // A narrow magazine cover or a banner retains its own aspect ratio, including the printed edges.
  if (Math.abs(scaleX - 1) > 0.01) {
    const { data, info } = await image.png().toBuffer({ resolveWithObject: true });
    const resized = await sharp(data)
      .resize(Math.round(info.width * scaleX), info.height, { fit: 'fill' })
      .png()
      .toBuffer();
    image = sharp(resized);
  }
  const input = await image
    .resize(w, h, { fit: 'contain', background: '#fff' })
    .flatten({ background: '#fff' })
    .png()
    .toBuffer();
  return { input, left, top };
}

export async function renderPanels(root, sources, frames, dimensions) {
  const layers = await Promise.all(
    sources.map((source, index) => renderPanel(root, source, frames[index], dimensions)),
  );
  const [width, height] = dimensions;
  return sharp({ create: { width, height, channels: 3, background: '#fff' } })
    .composite(layers)
    .webp({ quality: 93, smartSubsample: true, effort: 5 })
    .toBuffer();
}
