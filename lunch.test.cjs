const {chromium}=require('playwright'),assert=require('node:assert')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 for(const width of [1366,390,320]){
 const p=await b.newPage({viewport:{width,height:width===320?660:820},deviceScaleFactor:width>500?.6:1,reducedMotion:width===320?'reduce':'no-preference'})
 p.setDefaultTimeout(4500)
 const errs=[]
 p.on('pageerror',e=>{console.log(e.message);errs.push(e.message)})
 await p.goto('http://127.0.0.1:4174/'+(width===1366?'':'fr/')+'#distributed-story')
 const zone=p.locator('.lunch')
 await zone.locator('canvas').waitFor()
 await p.waitForSelector(".destination")
 const next=zone.locator('.stepper button').last()
 for(let n=0;n<8;n++){
 if(n)await next.click()
 await p.waitForTimeout(330)
 assert.equal(await zone.locator('.stepper span').textContent(),'0'+(n+1)+' / 08')
 if(n===2)await zone.locator('.choices button').last().click()
 if(n===6){
 const value=zone.locator('.readout')
 assert.match(await value.textContent(),/26 €/)
 await zone.locator('.choices button').last().click()
 assert.match(await value.textContent(),/8 € → 8 €/)
 await p.waitForTimeout(400)
 }
 await p.screenshot({path:'meal'+width+'-'+n+'.png'})
 }
 for(const btn of await zone.locator('[data-node]').all()){
 await btn.click()
 assert((await zone.locator('.component-role').textContent()).length>15)
 }
 await zone.locator('.stepper button').first().click()
 await p.waitForTimeout(200)
 assert.match(await zone.locator('.readout').textContent(),/8 € → 8 €/)
 await zone.locator('nav a').click()
 await p.locator('.district').first().locator('.metropolis').waitFor()
 assert.deepEqual(errs,[])
 console.log(width,'OK')
 await p.close()
 }
 }finally{await b.close()}
})()
