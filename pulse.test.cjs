const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 await Promise.all([320,390,1366].map(async width=>{
 const p=await b.newPage({viewport:{width,height:width===1366?1350:844},deviceScaleFactor:.65,reducedMotion:width===320?'reduce':'no-preference'})
 const errors=[]
 p.setDefaultTimeout(12000)
 p.on('pageerror',err=>errors.push(err.message))
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 await p.goto('http://127.0.0.1:4174/'+(width===1366?'':'fr/'))
 await p.waitForSelector('.chapter')
 await p.waitForTimeout(1400)
 await p.screenshot({path:'show'+width+'.png'})
 if(width===1366)await p.screenshot({path:'Pulse-preview.png',clip:{x:0,y:0,width:1366,height:1580},captureBeyondViewport:true})
 assert.equal(await p.evaluate(()=>document.body.scrollWidth),width)
 assert.equal(await p.locator('.chapter').count(),5)
 assert.equal(await p.locator('.planet').count(),5)
 await p.click('.cta')
 await p.waitForTimeout(900)
 if(width===390)await p.screenshot({path:'case-mobile.png'})
 await p.click('.quiz')
 await p.locator('.answer').first().click()
 for(const n of [1,0,2,1,0]){await p.locator('.answer').nth(n).click();await p.click('.next')}
 assert.match(await p.locator('dialog[open] h2').innerText(),/5.5/)
 await p.keyboard.press('Escape')
 const [download]=await Promise.all([p.waitForEvent('download'),p.click('[download]')])
 assert.equal(download.suggestedFilename(),'Hassan-Benharouga-'+(width===1366?'EN':'FR')+'.pdf')
 assert.deepEqual(errors,[])
 console.log(width,'OK')
 }))
 }finally{await b.close()}
})()
