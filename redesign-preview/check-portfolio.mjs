// Optional browser smoke test. It runs outside the deployed site.
import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH,
  args: ['--mute-audio'],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, hasTouch: true });
  await page.goto(new URL('../site/index.html', import.meta.url).href);
  const filters = await page.$$('.query input');
  const total = () => page.$eval('.query output', output => output.value);
  assert.equal(await total(), '23 incidents across 3 workspaces');
  for (const input of filters) {
    await input.focus();
    await page.keyboard.press('Space');
  }
  assert.equal(await total(), 'Select a workspace to see results.');
  await page.keyboard.press('Space');
  assert.equal(await total(), '8 incidents across 1 workspace');
  await page.click('.site-head button');
  await page.keyboard.press('Escape');
  assert.equal(await page.$eval('#chapters', menu => menu.hidden), true);
  await page.click('.site-head button');
  await page.click('a[href="#experience"]');
  assert.equal(await page.$eval('#chapters', menu => menu.hidden), true);
  await page.waitForSelector('#chapters a[href="#experience"][aria-current="location"]');
  await page.setViewport({ width: 1280, height: 880 });
  await page.evaluate(() => window.scrollTo(0, 0));
  const menu = await page.$('#chapters');
  const art = await page.$('.ridge');
  const panorama = await art.boundingBox();
  assert.equal(panorama.width, 1280);
  assert((await menu.boundingBox()).y >= panorama.y + panorama.height);
  await page.click('#chapters a[href="#apps"]');
  await page.waitForSelector('#chapters a[href="#apps"][aria-current="location"]');
  const position = await menu.boundingBox();
  assert(position.y >= 0 && position.y + position.height <= 880);
  assert(position.x > 1280 * .75);
  const background = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const system = value => page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value }]);
  await system('light');
  const light = await background();
  await page.select('.theme select', 'dark');
  const dark = await background();
  assert.notEqual(light, dark);
  await page.reload();
  assert.equal(await background(), dark);
  await page.emulateMediaType('print');
  assert.equal(await background(), light);
  await page.emulateMediaType('screen');
  await system('light');
  await page.select('.theme select', 'system');
  assert.equal(await background(), light);
  await system('dark');
  assert.equal(await background(), dark);
  await page.select('.theme select', 'light');
  assert.equal(await background(), light);
  console.log('Workspace filters, navigation, theme preferences and print colours passed.');
} finally {
  await browser.close();
}
