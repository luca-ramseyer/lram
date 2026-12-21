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
  console.log('Workspace filters and mobile navigation passed.');
} finally {
  await browser.close();
}
