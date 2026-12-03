// Project the original artwork onto the photographed surface in an ImageGen plate.
// The three registration colours identify the printable faces in reference order.
import sharp from 'sharp';

function sample(data, width, x, y, channel) {
  return data[(y * width + x) * 3 + channel];
}

async function imprint(photo, surface, source, index) {
  const [faceWidth, faceHeight] = surface.face;
  const artwork = await sharp(source)
    .resize(faceWidth, faceHeight, { fit: 'contain', background: '#ffffff' })
    .flatten({ background: '#ffffff' })
    .toColourspace('srgb')
    .removeAlpha()
    .raw()
    .toBuffer();
  const { width, height } = photo.info;
  const [left, top, boxWidth, boxHeight] = surface.bounds;
  const [a, b, c, d, e, f, g, h] = surface.transform;
  for (let y = Math.max(0, top - 6); y < Math.min(height, top + boxHeight + 6); y++) {
    for (let x = Math.max(0, left - 6); x < Math.min(width, left + boxWidth + 6); x++) {
      const offset = (y * width + x) * 3;
      const red = photo.data[offset],
        green = photo.data[offset + 1],
        blue = photo.data[offset + 2];
      const chroma =
        index === 0
          ? Math.min(red, blue) - green
          : index === 1
            ? Math.min(blue, green) - red
            : green - Math.max(red, blue);
      if (chroma <= 4) continue;
      const divisor = g * x + h * y + 1;
      const u = Math.max(0, Math.min(faceWidth - 1, ((a * x + b * y + c) / divisor) * (faceWidth - 1)));
      const v = Math.max(
        0,
        Math.min(faceHeight - 1, ((d * x + e * y + f) / divisor) * (faceHeight - 1)),
      );
      const x0 = Math.floor(u),
        y0 = Math.floor(v);
      const x1 = Math.min(faceWidth - 1, x0 + 1),
        y1 = Math.min(faceHeight - 1, y0 + 1);
      const dx = u - x0,
        dy = v - y0,
        alpha = Math.min(1, chroma / 60);
      const edge = (red + green + blue) / 3;
      for (let k = 0; k < 3; k++) {
        const upper =
          sample(artwork, faceWidth, x0, y0, k) * (1 - dx) + sample(artwork, faceWidth, x1, y0, k) * dx;
        const lower =
          sample(artwork, faceWidth, x0, y1, k) * (1 - dx) + sample(artwork, faceWidth, x1, y1, k) * dx;
        photo.data[offset + k] = Math.round(
          (upper * (1 - dy) + lower * dy) * alpha + edge * (1 - alpha),
        );
      }
    }
  }
}

export async function imprintPlate(plate, surfaces, originals) {
  if (surfaces.length !== originals.length) throw new Error('Chaque support demande un master.');
  const photo = await sharp(plate)
    .flatten({ background: '#ffffff' })
    .toColourspace('srgb')
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  for (const [index, surface] of surfaces.entries())
    await imprint(photo, surface, originals[index], index);
  return sharp(photo.data, { raw: photo.info });
}

export async function renderImprints(plate, surfaces, originals, dimensions, crop) {
  const [width, height] = dimensions;
  const image = await imprintPlate(plate, surfaces, originals);
  return image
    .extract(crop)
    .resize(width - 24, height - 24, { fit: 'contain', background: '#ffffff' })
    .extend({ left: 12, right: 12, top: 12, bottom: 12, background: '#ffffff' })
    .webp({ quality: 93, smartSubsample: true, effort: 5 })
    .toBuffer();
}
