const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const base=process.argv[2] || 'http://localhost/'
;(async()=>{
  const browser=await chromium.launch({channel:'msedge'})
  try {
    for (const width of [320,390,1280]){
      const page=await browser.newPage({viewport:{width,height:820},locale:'fr-FR'})
      page.setDefaultTimeout(5000)
      if(!process.argv[2]) await page.route(base+'**',route=>{
        const path=new URL(route.request().url()).pathname
        return route.fulfill({path:'public'+path+(path.endsWith('/')?'index.html':'')})
      })
      async function check(lang){
        await page.waitForSelector('html[lang='+lang+']')
        await page.evaluate(()=>document.fonts.ready)
        assert.equal(await page.locator('[aria-current]').innerText(),lang.toUpperCase())
        assert.equal(await page.evaluate(()=>document.body.scrollWidth),width)
        await page.click('.controls button')
        assert.equal(await page.locator('.controls button').getAttribute('aria-label'),lang==='fr'?'Lancer l’animation':'Play animation')
        await page.evaluate(()=>document.querySelector('#profil').scrollIntoView({behavior:'instant'}))
        const portrait=page.locator('#profil img')
        await portrait.scrollIntoViewIfNeeded()
        await portrait.evaluate(img=>img.decode())
        assert.equal(await portrait.evaluate(img=>img.naturalWidth),720)
        assert.equal(await page.locator('#experience article').count(),5)
        assert.equal(await page.locator('article h3').first().textContent(),'Onepoint')
        await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}))
      }
      await page.goto(base)
      await check('en')
      await page.click('.langs [lang=fr]')
      await check('fr')
      await page.reload()
      await check('fr')
      await page.goto(base)
      await check('en')
      await page.click('.langs [lang=fr]')
      await page.click('.langs [lang=en]')
      await check('en')
      await page.reload()
      await check('en')
      console.log(width,'OK')
      await page.close()
    }
  } finally {await browser.close()}
})()
