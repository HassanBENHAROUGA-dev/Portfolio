const {chromium}=require('playwright'),assert=require('node:assert')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 for(const width of [1366,390]){
 const p=await b.newPage({viewport:{width,height:820},deviceScaleFactor:width>500?.6:1})
 p.setDefaultTimeout(6000)
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
 p.on('console',m=>{if(['warning','error'].includes(m.type()))console.log(m.text().slice(0,200))})
 await p.goto('http://127.0.0.1:4174/')
 await p.waitForSelector('.destination')
 for(const i of process.argv.slice(2).map(Number)){
 const zone=p.locator('.district').nth(i)
 await zone.evaluate(el=>el.scrollIntoView({behavior:'instant'}))
 await zone.locator('.metropolis').waitFor()
 const jump=async x=>{
 await zone.evaluate((el,x)=>scrollTo({top:scrollY+el.getBoundingClientRect().top-56+(el.offsetHeight-innerHeight+56)*x,behavior:'instant'}),x)
 await p.waitForTimeout(600)
 await p.screenshot({path:'fly'+width+'-'+i+'-'+x+'.png'})
 }
 for(const x of [0,.28,.48,.95])await jump(x)
 const tabs=zone.locator('.map-tabs button')
 assert.equal(await tabs.last().getAttribute('aria-pressed'),'true')
 await zone.locator('[data-node]').first().click()
 const name=await zone.locator('.facts h3').textContent()
 await jump(.28)
 const y=await p.evaluate(()=>scrollY)
 for(const n of [1,0]){
 await tabs.nth(n).click()
 await p.waitForTimeout(950)
 assert.equal(await tabs.nth(n).getAttribute('aria-pressed'),'true')
 assert.equal(await p.evaluate(()=>scrollY),y)
 assert.equal(await zone.locator('.facts h3').textContent(),name)
 }
 if(i===1){
 const box=await zone.locator('canvas.metropolis').boundingBox()
 await p.mouse.click(box.x+box.width*(width>500?.19:.13),box.y+.47*box.height)
 assert.equal(await zone.locator('.facts h3').textContent(),'BOSS Energy')
 }
 console.log(width,i,'OK')
 }
 assert.deepEqual(errors,[])
 await p.close()
 }
 }finally{await b.close()}
})()
