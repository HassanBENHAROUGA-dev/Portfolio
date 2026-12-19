const {chromium}=require('playwright'),assert=require('node:assert')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 for(const width of [1366,390,320]){
 const p=await b.newPage({viewport:{width,height:width===320?660:820},deviceScaleFactor:width>500?.6:1,reducedMotion:width===320?'reduce':'no-preference'})
 p.setDefaultTimeout(4500)
 const errs=[]
 p.on('pageerror',e=>{console.log(e.message);errs.push(e.message)})
 await p.goto('http://127.0.0.1:4174/'+(width===1366?'':'fr/'))
 await p.waitForSelector('.destination')
 for(let i=0;i<5;i++){
 const zone=p.locator('.business').nth(i)
 await zone.evaluate(e=>e.scrollIntoView({behavior:'instant'}))
 await zone.locator('canvas').waitFor()
 const next=zone.locator('.stepper button').last()
 const count=[8,5,6,5,6][i]
 for(let n=0;n<count;n++){
 if(n)await next.click()
 await p.waitForTimeout(360)
 assert.equal(await zone.locator('.stepper span').textContent(),'0'+(n+1)+' / 0'+count)
 if((i===0&&n===2)||(i===3&&n===3)||(i===4&&n===0))await zone.locator('.choices button').nth(1).click()
 if([1,2,4].includes(n))await p.screenshot({path:'biz'+width+'-'+i+'-'+n+'.png'})
 }
 console.log(width,i,await zone.locator('.readout').textContent())
 await zone.locator('.stepper button').first().click()
 await p.waitForTimeout(180)
 assert.equal(await zone.locator('.stepper span').textContent(),'0'+(count-1)+' / 0'+count)
 await zone.locator('nav a').click()
 await p.locator('.district').nth(i).locator('.metropolis').waitFor()
 }
 assert.deepEqual(errs,[])
 await p.close()
 }
 }finally{await b.close()}
})()
