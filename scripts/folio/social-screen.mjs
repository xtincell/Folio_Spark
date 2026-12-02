// Compose a simulated social screen before it is projected onto an ImageGen phone.
// All post media, including the next item in a feed, comes from the case's own masters.
import sharp from 'sharp';
import { openSync } from 'fontkit';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const fonts = [400, 600].map((weight) =>
  openSync(
    fileURLToPath(
      new URL('../../public/fonts/inter-latin-' + weight + '-normal.woff2', import.meta.url),
    ),
  ),
);
const ink = '#f6f6f7';
const iconPaths = {
  heart:
    'M20.8 4.6c-2.1-2-5.3-1.5-7.1.7L12 7.4l-1.7-2.1C8.3 3 5 2.8 3.1 4.8.7 7.2 1.3 10.6 3.6 13.1L12 21l8.4-8c2.4-2.5 2.9-6 .4-8.4z',
  comment: 'M21.5 11.7a9.3 9.3 0 0 1-13.1 8.5l-6.1 1.4 1.5-5.7a9.4 9.4 0 1 1 17.7-4.2z',
  send: 'M22 2 14 22l-3.7-8.8L2 9.7 22 2zM10.3 13.2 22 2',
  bookmark: 'M5 3h14v18l-7-4.5L5 21z',
  back: 'm15.5 3.5-8.5 8.5 8.5 8.5',
  close: 'M5 5l14 14M19 5 5 19',
  home: 'm2 10 10-8 10 8v11h-7v-7H9v7H2z',
  find: 'M17.4 17.4 22 22M19 10.5A8.5 8.5 0 1 1 2 10.5a8.5 8.5 0 1 1 17 0',
  add: 'M5 2.5h14a2.5 2.5 0 0 1 2.5 2.5v14a2.5 2.5 0 0 1-2.5 2.5H5a2.5 2.5 0 0 1-2.5-2.5V5A2.5 2.5 0 0 1 5 2.5zM7 12h10M12 7v10',
  clip: 'M3 7h18v13H3zM3 7l-1-4 18-3 1 4zM10 10l5 3-5 3z',
  mute: 'M3 9h4l5-5v16l-5-5H3zM16 9l6 6M22 9l-6 6',
  link: 'm10 13 4-4M8.4 15l-1 1a3 3 0 0 1-4.3-4.3l4-4a3 3 0 0 1 4.2 0M15.6 9l1-1a3 3 0 0 1 4.3 4.3l-4 4a3 3 0 0 1-4.2 0',
};
function icon(name, x, y, size, color = ink) {
  return `<g transform="translate(${x} ${y}) scale(${size / 24})"><path d="${iconPaths[name]}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>`;
}
function dots(x, y) {
  return [0, 5, 10].map((k) => `<circle cx="${x + k}" cy="${y}" r="1.5" fill="${ink}"/>`).join('');
}
function label(
  value,
  x,
  y,
  size,
  { bold = false, color = ink, anchor = 'start', maxWidth = Infinity } = {},
) {
  const font = fonts[bold ? 1 : 0],
    run = font.layout(value),
    scale = Math.min(size / font.unitsPerEm, maxWidth / run.advanceWidth);
  const w = run.advanceWidth * scale,
    left = anchor === 'middle' ? x - w / 2 : x;
  let pen = 0;
  const glyphs = run.glyphs
    .map((glyph, i) => {
      const pos = run.positions[i];
      const path = `<path transform="translate(${pen + pos.xOffset} ${pos.yOffset})" d="${glyph.path.toSVG()}"/>`;
      pen += pos.xAdvance;
      return path;
    })
    .join('');
  return `<g fill="${color}" transform="translate(${left} ${y}) scale(${scale} ${-scale})">${glyphs}</g>`;
}
function avatar(social, x, y, r) {
  const words = social.account.split(/\s+/);
  const initials = (
    words.length > 1 ? words[0][0] + words.at(-1)[0] : words[0].slice(0, 2)
  ).toUpperCase();
  return (
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${social.accent}" stroke="#fff" stroke-opacity=".52" stroke-width="1.2"/>` +
    label(initials, x, y + r * 0.34, r * 0.86, { bold: true, anchor: 'middle' })
  );
}
function bitmap(uri, x, y, w, h, fit = 'meet') {
  return `<svg x="${x}" y="${y}" width="${w}" height="${h}" overflow="hidden"><image width="${w}" height="${h}" preserveAspectRatio="xMidYMid ${fit}" xlink:href="${uri}"/></svg>`;
}
async function toUri(bytes) {
  const jpg = await sharp(bytes).flatten({ background: '#fff' }).jpeg({ quality: 93 }).toBuffer();
  return 'data:image/jpeg;base64,' + jpg.toString('base64');
}

function profile(s, y, w) {
  return (
    avatar(s, 31, y + 23, 15) +
    label(s.account, 56, y + 28, 15, { bold: true, maxWidth: w - 110 }) +
    dots(w - 33, y + 23)
  );
}
function feed(media, ratio, next, social, w, h) {
  const top = 70,
    mediaTop = top + 47;
  const mediaHeight = w / ratio,
    end = mediaTop + mediaHeight,
    dock = h - 62;
  const footer =
    icon('heart', 16, end + 14, 26) +
    icon('comment', 57, end + 14, 25) +
    icon('send', 99, end + 14, 25) +
    icon('bookmark', w - 39, end + 14, 23);
  const nextY = end + 109;
  return (
    `<rect width="100%" height="100%" fill="#131417"/>` +
    icon('back', 16, 33, 23) +
    label('Publications', w / 2, 53, 21, { bold: true, anchor: 'middle' }) +
    profile(social, top, w) +
    bitmap(media, 0, mediaTop, w, mediaHeight) +
    footer +
    label(social.account, 16, end + 66, 15, { bold: true }) +
    label(social.label, 16, end + 88, 16, { maxWidth: w - 32 }) +
    (next && nextY < dock
      ? `<path d="M0 ${nextY}h${w}" stroke="#35363a"/>` +
        profile(social, nextY, w) +
        bitmap(next, 0, nextY + 48, w, w, 'slice')
      : '') +
    `<rect y="${dock}" width="${w}" height="62" fill="#121316"/><path d="M0 ${dock}h${w}" stroke="#343537"/>` +
    icon('home', 24, dock + 13, 23) +
    icon('find', 105, dock + 13, 23) +
    icon('add', 195, dock + 13, 23) +
    icon('clip', 281, dock + 13, 23) +
    avatar(social, w - 34, dock + 25, 11) +
    `<rect x="${w / 2 - 47}" y="${h - 9}" width="94" height="3" rx="1.5" fill="#ddd"/>`
  );
}
function story(media, ratio, back, s, w, h) {
  const link = s.format === 'link',
    native = ratio < 0.68 && !link;
  const pictureWidth = Math.min(
    w - (native ? 0 : link ? 58 : 24),
    (h - (link ? 245 : native ? 0 : 162)) * ratio,
  );
  const pictureHeight = pictureWidth / ratio;
  const x = (w - pictureWidth) / 2,
    y = link ? 78 + (h - 245 - pictureHeight) / 2 : (h - pictureHeight) / 2;
  const controls = link
    ? `<rect x="39" y="${h - 141}" width="${w - 78}" height="44" rx="22" fill="#fcfcfd"/>` +
      icon('link', 55, h - 131, 23, '#30353a') +
      label(s.label, w / 2 + 8, h - 113, 17, {
        bold: true,
        anchor: 'middle',
        color: '#1d2229',
        maxWidth: w - 138,
      })
    : '';
  let progress = '';
  for (let k = 0; k < 3; k++) {
    const l = (w - 38) / 3;
    progress += `<rect x="${12 + k * (l + 7)}" y="20" width="${l}" height="3.4" rx="1.7" fill="#fff" opacity="${k < 2 ? 0.97 : 0.43}"/>`;
  }
  return (
    bitmap(back, 0, 0, w, h, 'slice') +
    (native
      ? bitmap(media, x, y, pictureWidth, pictureHeight)
      : `<rect x="${x - 1}" y="${y - 1}" width="${pictureWidth + 2}" height="${pictureHeight + 2}" rx="12" fill="#fff" opacity=".44"/><clipPath id="card"><rect x="${x}" y="${y}" width="${pictureWidth}" height="${pictureHeight}" rx="11"/></clipPath><g clip-path="url(#card)">` +
        bitmap(media, x, y, pictureWidth, pictureHeight) +
        '</g>') +
    `<rect width="${w}" height="106" fill="url(#top)"/><rect y="${h - 108}" width="${w}" height="108" fill="url(#bottom)"/>` +
    progress +
    avatar(s, 32, 57, 16) +
    label(s.account, 58, 63, 17, { bold: true, maxWidth: w - 130 }) +
    icon('close', w - 35, 45, 20) +
    controls +
    `<rect x="15" y="${h - 63}" width="${w - 112}" height="40" rx="20" fill="#121214" fill-opacity=".38" stroke="#fff" stroke-opacity=".8" stroke-width="1.5"/>` +
    label('Répondre…', 34, h - 37, 15) +
    icon('heart', w - 81, h - 55, 25) +
    icon('send', w - 42, h - 55, 24)
  );
}
function player(media, ratio, back, s, w, h) {
  const top = 27,
    bottom = 28,
    available = h - top - bottom;
  const artHeight = Math.min(available, w / ratio),
    artWidth = artHeight * ratio;
  return (
    bitmap(back, 0, 0, w, h, 'slice') +
    bitmap(media, (w - artWidth) / 2, top + (available - artHeight) / 2, artWidth, artHeight) +
    `<rect width="${w}" height="${top}" fill="#111" opacity=".5"/><rect y="${h - bottom}" width="${w}" height="${bottom}" fill="#111" opacity=".58"/>` +
    avatar(s, 18, 14, 8) +
    label(s.account, 32, 18, 11, { bold: true, maxWidth: w - 74 }) +
    icon('mute', w - 24, 7, 14) +
    label(s.label, 12, h - 12, 11, { bold: true, maxWidth: w - 64 }) +
    icon('send', w - 24, h - 23, 14) +
    `<rect x="12" y="${h - 5}" width="${w - 24}" height="2" fill="#ffffff66"/><rect x="12" y="${h - 5}" width="${(w - 24) * 0.32}" height="2" fill="#fff"/>`
  );
}

export async function socialScreen(root, source, social, nextSource, face) {
  const [width, height] = face,
    w = 420,
    h = (w * height) / width;
  const meta = await sharp(source).metadata(),
    ratio = meta.width / meta.height,
    media = await toUri(source);
  if (!['feed', 'story', 'link', 'player'].includes(social.format))
    throw new Error('Format social inconnu : ' + social.format);
  let body;
  if (social.format === 'feed') {
    body = feed(media, ratio, nextSource ? await toUri(nextSource) : null, social, w, h);
  } else {
    const photo = social.backdrop ? join(root, social.backdrop) : source;
    const bg = await sharp(photo)
      .resize(225, Math.round((225 * h) / w), { fit: 'cover' })
      .blur(social.backdrop ? 1 : 9)
      .modulate({ brightness: 0.76 })
      .jpeg()
      .toBuffer();
    const back = 'data:image/jpeg;base64,' + bg.toString('base64');
    body =
      social.format === 'player'
        ? player(media, ratio, back, social, w, h)
        : story(media, ratio, back, social, w, h);
  }
  const def =
    '<defs><linearGradient id="top" x2="0" y2="1"><stop stop-color="#000" stop-opacity=".8"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><linearGradient id="bottom" x2="0" y2="1"><stop stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></linearGradient></defs>';
  return sharp(
    Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${w} ${h}">${def}${body}</svg>`,
    ),
  )
    .png()
    .toBuffer();
}
