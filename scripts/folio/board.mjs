// ImageGen plates are published alongside the site. The references used for
// each plate are pinned so that replacing a master cannot silently ship old art.
import { createHash } from 'node:crypto';
import { readFile, rename, writeFile, rm } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { join } from 'node:path';
import sharp from 'sharp';
import { renderImprints } from './imprint.mjs';
import { mounts, renderPanels } from './panels.mjs';
import { socialScreen } from './social-screen.mjs';

const supports = JSON.parse(await readFile(new URL('./supports.json', import.meta.url), 'utf8'));

export async function makeBoard(root, project, entry) {
  const dimensions = { '4:3': [1440, 1080], '3:4': [1080, 1440] }[entry.format];
  const sources = entry.artwork?.sources;
  if (!dimensions || !sources?.length) throw new Error('Planche incomplète pour ' + project.slug);
  const originals = [];
  for (const source of sources) {
    if (!source.usage || !source.presentation || (source.social && source.usage !== 'social')) {
      throw new Error('Usage ou support incohérent : ' + source.file);
    }
    if (source.panel?.mount && !mounts[source.panel.mount]?.usages.includes(source.usage)) {
      throw new Error('Support incompatible avec ' + source.usage + ' : ' + source.panel.mount);
    }
    const bytes = await readFile(join(root, source.file));
    originals.push(bytes);
    if (createHash('sha256').update(bytes).digest('hex') !== source.sha256) {
      throw new Error(
        'Actualiser la planche ImageGen de ' + project.slug + ' après modification de ' + source.file,
      );
    }
  }
  const target = join(root, 'public/folio-planches', project.slug + '.webp');
  const support = supports[project.slug];
  const hasPanels = sources.some((source) => source.panel);
  if (hasPanels && !sources.every((source) => source.panel))
    throw new Error('Planche incomplète : ' + project.slug);
  if (hasPanels || support) {
    const frames = await Promise.all(
      sources.map(async ({ social }, index) => {
        if (!social) return originals[index];
        const neighbours = sources.map((_, offset) => (index + offset + 1) % sources.length);
        const next = neighbours.find(
          (i) => i !== index && sources[i].social?.account === social.account,
        );
        return socialScreen(
          root,
          originals[index],
          social,
          next === undefined ? undefined : originals[next],
          hasPanels ? mounts[sources[index].panel.mount].face : support.surfaces[index].face,
        );
      }),
    );
    const board = hasPanels
      ? await renderPanels(root, sources, frames, dimensions)
      : await renderImprints(
          join(root, 'scripts/folio/assets/supports', project.slug + '.webp'),
          support.surfaces,
          frames,
          dimensions,
          support.crop,
        );
    const temporary = target + '.' + randomUUID() + '.tmp';
    try {
      await writeFile(temporary, board);
      await rename(temporary, target);
    } finally {
      await rm(temporary, { force: true });
    }
  }
  const image = sharp(target);
  const { width, height } = await image.metadata();
  if (width !== dimensions[0] || height !== dimensions[1]) {
    throw new Error('Format de la planche incorrect pour ' + project.slug);
  }
  return image.flatten({ background: '#ffffff' }).jpeg({ quality: 88, mozjpeg: true }).toBuffer();
}
