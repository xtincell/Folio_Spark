import assert from 'node:assert/strict';
import puppeteer from 'puppeteer';

const base = process.env.STUDIO_BASE_URL || 'http://127.0.0.1:1009';
const browser = await puppeteer.launch({
  executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || '/usr/bin/chromium',
  headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'],
});
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844 });
await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
const go = path => page.goto(base + path, { waitUntil: 'networkidle2', timeout: 90000 });
try {
  await go('/');
  const portfolio = 'a[href="/folio.pdf"][download="Alexandre-Djengue-Portfolio.pdf"]';
  await page.waitForSelector('#profil ' + portfolio, {visible: true});
  const cv = 'a[href="/cv.pdf"][download="Alexandre-Djengue-CV.pdf"]';
  for (const section of ['header', '#profil']) {
    const link = await page.waitForSelector(section + ' ' + cv, {visible: true});
    assert.ok((await link.boundingBox()).height >= 44);
    if (section === 'header') assert.ok(await link.isIntersectingViewport());
  }
  const pdf = await page.evaluate(async () => {
    const res = await fetch('/cv.pdf');
    return new TextDecoder().decode((await res.arrayBuffer()).slice(0, 5));
  });
  assert.equal(pdf, '%PDF-');
  console.log('PASS direct CV download in the header and profile, PDF available');
  const menu = await page.$('button[aria-controls="studio-menu"]');
  await menu.click();
  await page.waitForSelector('#studio-menu');
  await page.keyboard.press('Escape');
  await page.waitForSelector('#studio-menu', { hidden: true });
  assert.equal(await page.evaluate(button => document.activeElement === button, menu), true);
  console.log('PASS mobile menu: Escape closes and restores focus');

  await page.click('button[aria-label="Projection suivante"]')
  await page.waitForSelector('#top a[href="/work/shinkiro"]')
  await page.click('button[aria-label="Projection précédente"]')
  await page.waitForSelector('button[aria-label="Portrait d’Alexandre"][aria-pressed=true]')
  await page.click('#puissance-lactee button[aria-label]')
  await page.waitForFunction(()=>document.querySelector('#puissance-lactee [data-slot="0"]')?.src.endsWith('05.webp'))
  console.log('PASS cover controls and interactive deck')

  await page.waitForSelector('[data-study]');
  assert.equal(await page.$$eval('[data-study]', rows => rows.length), 6);
  for (const story of await page.$$('[data-study]')) {
    const [previous, next] = await story.$$('button');
    const image = () => story.$eval('img', img => img.alt);
    const start = await image();
    await next.click();
    assert.notEqual(await image(), start);
    await previous.click();
    assert.equal(await image(), start);
  }
  console.log('PASS selected project frames move in both directions');

  for (const id of ['regard', 'direction', 'fabrique']) {
    await page.click('a[href="#' + id + '"]');
    await page.waitForFunction(id => document.querySelector('a[aria-current="location"]')?.hash === '#' + id, {}, id);
  }
  const notes = await page.$$('button[aria-controls="personal-note"]');
  assert.equal(notes.length,3);
  const titles = new Set();
  for (const note of notes) {
    await note.click();
    await page.waitForFunction(node => node.getAttribute('aria-pressed') === 'true', {}, note);
    titles.add(await page.$eval('#personal-note h3', h => h.textContent));
  }
  assert.equal(titles.size, 3);
  console.log('PASS three chapters and all personal notes');

  await page.click('button[aria-label="Switch to English"]');
  await page.waitForFunction(() => document.documentElement.lang === 'en');
  await go('/work');
  await page.waitForSelector('main ' + portfolio, {visible: true});
  await page.waitForFunction(() => document.documentElement.lang === 'en');
  assert.match(await page.$eval('h1', h => h.textContent), /The idea/);
  await page.waitForSelector('section[aria-label="Selected work"]');
  assert.equal(await page.$$eval('section[aria-label="Selected work"] a[href^="/work/"]', links => links.length), 13);
  await page.click('nav[aria-label="Choose a way to explore"] button:nth-of-type(2)');
  await page.waitForSelector('input[type="search"]');
  const total = await page.$eval('[role="status"]', el => Number.parseInt(el.textContent));
  await page.type('input[type="search"]', 'definitely-no-project-93489');
  await page.waitForFunction(() => document.querySelector('[role="status"]').textContent.startsWith('0 '));
  await page.click('section button');
  await page.waitForFunction(total => document.querySelector('[role="status"]').textContent.startsWith(`${total} `), {}, total);
  const filters = await page.$$('[role="group"][aria-label="Filter projects"] button');
  await filters[1].click();
  await page.waitForFunction(total => Number.parseInt(document.querySelector('[role="status"]').textContent) < total, {}, total);
  assert.ok(await page.$eval('[role="status"]', el => Number.parseInt(el.textContent)) > 0);
  console.log('PASS English persists, selected work/full index, search reset and discipline filtering');

  await go('/work/friesland-campina');
  await page.waitForSelector('button[aria-label^="Enlarge"]');
  const image = await page.$('button[aria-label^="Enlarge"]');
  await image.click();
  await page.waitForSelector('dialog[open]');
  assert.equal(await page.evaluate(() => document.activeElement?.tagName), 'BUTTON');
  const original = await page.$eval('dialog[open] img', el => el.src);
  await page.keyboard.press('ArrowRight');
  await page.waitForFunction(src => document.querySelector('dialog[open] img')?.src !== src, {}, original);
  await page.keyboard.press('ArrowLeft');
  await page.waitForFunction(src => document.querySelector('dialog[open] img')?.src === src, {}, original);
  await page.keyboard.press('Escape');
  await page.waitForSelector('dialog[open]', { hidden: true });
  assert.equal(await page.evaluate(button => document.activeElement === button, image), true);
  console.log('PASS image viewer: opens, focuses close, Escape restores focus');

  await page.click('#sequence button[aria-label="A different market."]')
  await page.waitForFunction(()=>document.querySelector('#sequence img[aria-hidden=false]')?.src.endsWith('/scenes/friesland-campina-hero.webp'))
  await page.click('#sequence button[class*="mode"]')
  await page.waitForFunction(()=>document.querySelector('#sequence img[aria-hidden=false]')?.src.endsWith('/work/cases/friesland-campina/hero.webp'))
  await page.click('#sequence button[aria-label^="Enlarge"]')
  await page.waitForSelector('dialog[open]')
  assert.ok(await page.$eval('dialog[open] img',img=>img.src.endsWith('/work/cases/friesland-campina/hero.webp')))
  await page.keyboard.press('Escape')
  console.log('PASS case study sequence, original artwork and zoom')

  await go('/');
  await page.waitForSelector('video');
  assert.equal(await page.$eval('video', v => v.paused), true);
  await page.click('button[aria-label="Play showreel"]');
  await page.waitForFunction(() => document.querySelector('video').currentTime > .2);
  const video = await page.$eval('video', v => ({ width: v.videoWidth, muted: v.muted, duration: v.duration }));
  assert.equal(video.width, 1920);
  assert.equal(video.muted, true);
  assert.ok(Math.abs(video.duration - 48) < .1);
  assert.equal(await page.$eval('video', v => v.controls), true);
  await page.$eval('video', v => v.pause());
  await page.waitForFunction(() => document.querySelector('video').paused);
  await page.$eval('video', v => v.play());
  await page.keyboard.press('Escape');
  await page.waitForSelector('dialog[open]', { hidden: true });
  await page.waitForFunction(() => document.querySelector('video').paused);
  assert.equal(await page.evaluate(() => document.activeElement?.id), 'play-reel');
  console.log('PASS manual video play/pause, Escape pauses the reel and restores focus');

  await go('/tarifs');
  await page.type('#brief-challenge', 'A campaign direction to clarify.');
  await page.click('form button[type="submit"]');
  await page.waitForSelector('#draft-heading');
  assert.ok((await page.$eval('a[href^="https://wa.me/"][href*="text="]', link => link.href)).includes('A%20campaign%20direction%20to%20clarify.'));
  console.log('PASS collaboration brief prepares a draft without sending it');

  await page.click('button[aria-label="Passer en français"]');
  await page.waitForFunction(() => document.documentElement.lang === 'fr');
  console.log('PASS switch back to French');
  await go('/cv');
  await page.waitForSelector('main ' + portfolio, {visible: true});
  await page.waitForSelector('main ' + cv, {visible: true});
  await go('/tech');
  await page.click('#shinkiro button[aria-label="Volet suivant"]');
  await page.waitForSelector('#layer-1:not([hidden])');
  await page.click('#shinkiro button[aria-controls="layer-3"]');
  await page.waitForSelector('#layer-3:not([hidden]) a[href="/work/la-barre"]');
  await page.waitForSelector('#shinkiro a[href="/work/shinkiro"]');
  await page.waitForSelector('#neo-kinara a[href="/work/neo-kinara"]');
  await page.click('#spawt figure > button');
  await page.waitForSelector('#spawt dialog[open]');
  await page.keyboard.press('Escape');
  await page.waitForSelector('#spawt dialog[open]', { hidden: true });
  console.log('PASS Shinkiro chapters, NEO-KINARA link and SPAWT gallery');
} finally {
  await browser.close();
}
