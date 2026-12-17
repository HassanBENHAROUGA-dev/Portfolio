const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 await Promise.all([390,1366].map(async width=>{
 const p=await b.newPage({viewport:{width,height:840},deviceScaleFactor:.5,locale:'fr-FR'})
 const root='http://127.0.0.1:4173/'
 p.on('pageerror',console.error)
 await p.goto(root+'fr/')
 await p.evaluate(()=>localStorage.language='fr')
 for(const name of ['knot','studio','wave']){
 await p.goto(root+'?view='+name)
 await p.waitForTimeout(1700)
 await p.screenshot({path:name+width+'.png'})
 assert.equal(await p.locator('html').getAttribute('lang'),'en')
 assert.equal(await p.evaluate(()=>document.body.scrollWidth),width)
 await p.click('button')
 assert.equal(await p.locator('button').getAttribute('aria-label'),'Play animation')
 await p.click('.langs [lang=fr]')
 await p.waitForSelector('body.'+name)
 assert.equal(await p.locator('html').getAttribute('lang'),'fr')
 console.log(width,name,'OK')
 }
 }))
 }finally{await b.close()}
})()
