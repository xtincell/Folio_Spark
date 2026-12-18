// Each plate is a fictional staging. Project the original files without regenerated type.
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { mkdir } from 'node:fs/promises';
const root = fileURLToPath(new URL('../../../public/', import.meta.url));
const output = root + 'scenes/';
await mkdir(output, { recursive: true });
const scenes = [
  [
    'bonnet',
    [471, 89, 1251, 132, 1252, 617, 465, 606],
    'friesland-campina',
    ['02', 'hero', '03', '06'],
  ],
  ['bonnet', [471, 89, 1251, 132, 1252, 617, 465, 606], 'nsia', ['02', '04']],
  ['kof', [473, 98, 1211, 22, 1209, 911, 460, 834], 'kof-festival', ['hero']],
  ['motion', [397, 115, 1155, 26, 1256, 786, 486, 878], 'motion19-store', ['03', '04', '02']],
  [
    'spawt',
    [752, 17, 1114, 88, 943, 897, 580, 824],
    'spawt',
    ['android-entree', 'android-le-cha', 'android-menu', 'android-avis'],
  ],
  ['barre', [385, 121, 1295, 121, 1295, 642, 385, 642], 'la-barre', ['hero', '02', '03']],
];
function inverse(q) {
  // Eight equations for a perspective mapping from photographed corners to unit square.
  const matrix = [];
  for (let i = 0; i < 4; i++) {
    const x = q[i * 2],
      y = q[i * 2 + 1],
      u = Number(i === 1 || i === 2),
      v = Number(i >= 2);
    matrix.push([x, y, 1, 0, 0, 0, -x * u, -y * u, u], [0, 0, 0, x, y, 1, -x * v, -y * v, v]);
  }
  for (let j = 0; j < 8; j++) {
    const p = matrix.findIndex((r, k) => k >= j && Math.abs(r[j]) > 1e-8);
    [matrix[j], matrix[p]] = [matrix[p], matrix[j]];
    const z = matrix[j][j];
    matrix[j] = matrix[j].map((value) => value / z);
    for (let k = 0; k < 8; k++)
      if (k !== j) {
        const t = matrix[k][j];
        matrix[k] = matrix[k].map((value, i) => value - matrix[j][i] * t);
      }
  }
  return matrix.map((row) => row[8]);
}
for (const [name, q, slug, files] of scenes) {
  const { data, info } = await sharp(new URL(name + '.webp', import.meta.url).pathname)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const [a, b, c, d, e, f, g, h] = inverse(q);
  for (const file of files) {
    const raw = Buffer.from(data);
    const {
      data: pixels,
      info: { width: w, height: H },
    } = await sharp(root + 'work/cases/' + slug + '/' + file + '.webp')
      .resize(name === 'spawt' ? 386 : name === 'barre' ? 920 : 860)
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    for (let y = 0; y < info.height; y++)
      for (let x = 0; x < info.width; x++) {
        const den = g * x + h * y + 1,
          u = (a * x + b * y + c) / den,
          v = (d * x + e * y + f) / den;
        if (u < 0 || u >= 1 || v < 0 || v >= 1) continue;
        if (
          name === 'spawt' &&
          Math.hypot(
            Math.max(0, Math.abs(u - 0.5) * 370 - 149),
            Math.max(0, Math.abs(v - 0.5) * 820 - 374),
          ) > 36
        )
          continue;
        const o = (y * info.width + x) * 3;
        const X = u * (w - 1),
          Y = v * (H - 1),
          j = Math.floor(X),
          k = Math.floor(Y),
          dx = X - j,
          dy = Y - k;
        const grain = (data[o] + data[o + 1] + data[o + 2]) / 3;
        const light =
          name === 'kof'
            ? 0.67 + 0.33 * (grain / 219) ** 4
            : name === 'bonnet'
              ? 0.36 + (0.62 * grain) / 219
              : name === 'motion'
                ? grain / 250
                : 0.96;
        for (let ch = 0; ch < 3; ch++) {
          const idx = (w * k + j) * 3 + ch,
            below = idx + 3 * w;
          const value =
            (pixels[idx] * (1 - dx) + pixels[idx + 3] * dx) * (1 - dy) +
            (pixels[below] * (1 - dx) + pixels[below + 3] * dx) * dy;
          raw[o + ch] = Math.min(
            255,
            Math.max(
              0,
              Math.round(
                value * light + (name === 'kof' ? grain * 0.052 : name === 'bonnet' ? 6 : 3),
              ),
            ),
          );
        }
      }
    const image = sharp(raw, { raw: info });
    await image
      .webp({ quality: 91, smartSubsample: true })
      .toFile(output + slug + '-' + file + '.webp');
  }
}
