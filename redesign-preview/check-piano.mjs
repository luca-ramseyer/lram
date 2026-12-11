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
  await page.evaluateOnNewDocument(() => {
    window.played = [];
    const start = OscillatorNode.prototype.start;
    OscillatorNode.prototype.start = function (...args) {
      window.played.push(this.frequency.value);
      return start.apply(this, args);
    };
  });
  await page.goto('http://127.0.0.1:4173/');
  await page.click('a[href="#music"]');
  assert.equal(await page.evaluate(() => window.played.length), 0);

  const keys = await page.$$('.keyboard button');
  assert.equal(keys.length, 13);
  for (const key of keys) {
    assert(await key.evaluate(button => button.getAttribute('aria-label').includes(button.textContent)));
    const box = await key.boundingBox();
    assert(box.width >= 24);
    await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height * .8);
  }
  await keys[0].focus();
  await page.keyboard.type('awsedftgyhujk');
  await page.keyboard.press('Space');
  await page.focus('a[href="#experience"]');
  await page.keyboard.press('a');

  const notes = await page.evaluate(() => window.played);
  assert.equal(notes.length, 27);
  for (const [i, frequency] of notes.entries()) {
    const expected = 440 * 2 ** ((i % 13 - 9) / 12);
    assert(Math.abs(frequency - expected) < .02);
  }
  console.log('All 13 notes passed touch and keyboard checks. Shortcuts stayed inside the piano.');
} finally {
  await browser.close();
}
