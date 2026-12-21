// Run after build.mjs with Playwright available on NODE_PATH.
const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { pathToFileURL } = require('node:url')

async function check(browser) {
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('requestfailed', request => errors.push(request.url()))
  await page.goto(pathToFileURL(__dirname+'/book/index.html').href)
  const pages = await page.locator('.gallery').first().locator('article a').evaluateAll(links => links.map(a=>a.href))
  assert.equal(pages.length,20)
  for(const url of pages) {
    await page.goto(url)
    await page.evaluate(()=>document.fonts.ready)
    for(const width of [320,390,768,832,1024,1440,1280]) {
      await page.setViewportSize({width,height:800})
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,url)
    }
    if(url.endsWith('-guide.html')) continue
    assert.equal(await page.locator('.keyboard button').count(),13)
    assert.equal(await page.locator('h1').count(),1)
    for(const choice of await page.locator('[data-view]').all()) {
      await choice.press('Enter')
      assert.equal(await choice.getAttribute('aria-pressed'),'true')
      if(await page.locator('[data-panel]').count()) {
        assert.equal(await page.locator('[data-panel]:visible').getAttribute('data-panel'),await choice.getAttribute('data-view'))
      }
      if(await page.locator('.queue').count()) {
        const count=await page.locator('.field i:not(.dim)').count()
        assert.equal(await page.locator('output').textContent(),count+' of 400')
      }
    }
    if(await page.locator('#separate').count()){
      await page.locator('#separate').press('Home')
      assert.equal(await page.locator('.layer').first().getAttribute('transform'),'translate(0 109)')
    }
    if(await page.locator('#listen').count()){
      await page.evaluate(()=>{
        window.played=[]
        document.querySelector('.keyboard').addEventListener('click',e=>window.played.push(e.target.title))
      })
      await page.locator('#listen').click()
      await page.waitForFunction(()=>!document.querySelector('#listen').disabled)
      assert.equal(await page.evaluate(()=>window.played.length),4)
      assert.equal(await page.locator('#audio-error').textContent(),'')
    }
    await page.emulateMedia({media:'print'})
    assert.equal(await page.locator('#experience').isVisible(),true)
    await page.emulateMedia({media:'screen'})
  }
  assert.deepEqual(errors,[])
}
chromium.launch().then(async browser=>{
  try { await check(browser) } finally { await browser.close() }
})
