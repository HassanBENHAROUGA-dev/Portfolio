const {chromium}=require('playwright'),assert=require('node:assert')
;(async()=>{
 const b=await chromium.launch({channel:'msedge',args:['--disable-webgl']})
 try{
 for(const width of [1366,390,320]){
 const p=await b.newPage({viewport:{width,height:width===1366?820:810},deviceScaleFactor:width>500?.65:1,reducedMotion:width===1366?'no-preference':'reduce'})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e);console.error(e)})
 await p.goto('http://127.0.0.1:4174/'+(width===390?'fr/':''))
 await p.waitForSelector('.destination',{timeout:8000})
 const jump=loc=>loc.evaluate(el=>el.scrollIntoView({behavior:'instant'}))
 await jump(p.locator('#galaxy'))
 await p.waitForTimeout(500)
 await p.screenshot({path:'atlas'+width+'.png'})
 await p.locator('.orbit-link').nth(1).click({timeout:4000})
 await p.locator('.project-launch').click()
 await p.waitForTimeout(width>500?4700:300)
 console.log(width,await p.evaluate(()=>[location.hash,document.querySelectorAll('.district')[1].getBoundingClientRect().top,document.body.scrollWidth]))
 for(let i=0;i<5;i++){
 const city=p.locator('.district').nth(i)
 await jump(city)
 await p.waitForTimeout(150)
 if(i===1||width===1366)await p.screenshot({path:'district'+width+i+'.png'})
 for(const btn of await city.locator('[data-place]').all()){
 await btn.click({timeout:2300})
 assert.equal(await btn.innerText(),await city.locator('.facts h3').innerText())
 }
 await city.locator('.map-tabs button').last().click()
 assert(await city.locator('.network').isVisible())
 await city.locator('[data-node]').first().click({timeout:3000})
 await city.locator('.map-tabs button').first().click()
 }
 await p.locator('.back-atlas').click({timeout:3000})
 assert(p.url().endsWith('#galaxy'))
 assert.equal(errors.length,0)
 await p.close()
 }
 }finally{await b.close()}
})()
