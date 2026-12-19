const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 const p=await b.newPage({viewport:{width:1366,height:840},deviceScaleFactor:.65})
 await p.goto('http://127.0.0.1:4174/')
 await p.waitForSelector('.destination')
 await p.waitForTimeout(1400)
 for(const [index,selector] of ['#approach-distributed','#energy-3','#approach-bank','#approach-energy','.entry','#haut'].entries()){
 await p.locator(selector).evaluate(e=>e.scrollIntoView({behavior:'instant',block:'center'}))
 await p.waitForTimeout(1200)
 const box=await p.locator(selector).boundingBox()
 assert.ok(box.y<840&&box.y+box.height>0)
 console.log(selector,await p.evaluate(()=>[scrollY,document.querySelector('.reading')?.id,document.querySelector('.lit')?.parentNode.parentNode.id]))
 await p.screenshot({path:'travel-'+index+'.png'})
 }
 await p.click('.intro .cta')
 await p.waitForTimeout(1700)
 await p.locator('#approach-distributed .destination a').click({timeout:5000})
 await p.waitForURL('**/#distributed-story')
 await p.locator('#distributed-story nav a').click()
 await p.locator('#distributed-city .inspector a').click()
 await p.waitForSelector('#distributed-0.reading',{timeout:6500})
 assert.equal(await p.locator('.reading').getAttribute('id'),'distributed-0')
 console.log('Navigation OK')
 }finally{await b.close()}
})()
