const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 await Promise.all([320,390,1366].map(async width=>{
 const page=await b.newPage({viewport:{width,height:width===320?680:845},deviceScaleFactor:width>900?.6:1,reducedMotion:width===320?'reduce':'no-preference'})
 const errors=[]
 page.setDefaultTimeout(5000)
 page.on('pageerror',err=>{errors.push(err.message);console.log(err.message)})
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 await page.goto('http://127.0.0.1:4174/'+(width===390?'':'fr/'))
 await page.waitForSelector('.destination')
 assert.deepEqual(await page.locator('.chapter h2').allTextContents(),['Pluxee','RTE','HSBC · BELLE','AFJ','MDB Production'])
 assert.equal(await page.locator('.layers').count(),5)
 assert.equal(await page.locator('.demo').count(),7)
 assert.equal(await page.locator('.network').count(),17)
 const beats=page.locator('.beat')
 for(let i=0;i<17;i++){
   await beats.nth(i).evaluate(e=>e.scrollIntoView({block:'start',behavior:'instant'}))
   await page.waitForTimeout(800)
   const frame=page.locator('.frame.show')
   await frame.waitFor()
   const name=await page.locator('.reading').getAttribute('id')
   assert.equal(name,await beats.nth(i).getAttribute('id'),width+' step '+i)
   assert.equal(await page.evaluate(()=>document.body.scrollWidth),width)
   if([0,3,6,9,12,13,16].includes(i)){
    await page.waitForTimeout(800)
    await page.screenshot({path:'story-'+width+'-'+i+'.png'})
   }
   if(width>=930){
    const rect=await frame.boundingBox()
    assert.ok(rect.y>=50&&rect.y+rect.height<=846,name+' '+JSON.stringify(rect))
   }
   const node=frame.locator('[data-node][aria-pressed=false]').first()
   if(await node.count()){
    await node.press('Enter')
    assert.ok((await frame.locator('output').first().textContent()).includes('→'),width+' '+name)
   }
   if(await frame.locator('.demo').count()){
    await page.waitForTimeout(300)
    await frame.locator('.playback button').last().click()
    await frame.locator('.variants button').last().count()&&await frame.locator('.variants button').last().click()
   }
 }
 assert.deepEqual(errors,[])
 console.log(width,'OK')
 }))
 }finally{await b.close()}
})()
