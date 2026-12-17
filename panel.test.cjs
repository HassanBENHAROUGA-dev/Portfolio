const {chromium}=require('playwright'),assert=require('node:assert')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 for(const width of [1366,390,320]){
 const p=await b.newPage({viewport:{width,height:width===320?660:820},deviceScaleFactor:width>500?.6:1,reducedMotion:'reduce'})
 p.setDefaultTimeout(4500)
 await p.goto('http://127.0.0.1:4174/fr/')
 await p.waitForSelector('.destination')
 await p.locator('.intro .cta').click()
 for(let i=0;i<5;i++){
 await p.locator('.orbit-link').nth(i).press('Enter')
 const info=p.locator('.project-info')
 await info.waitFor()
 const a=await p.locator('.preview-world').boundingBox(),r=await info.boundingBox()
 assert(width>760?a.x+a.width<=r.x+1:a.y+a.height<=r.y+1)
 assert(await p.locator('.project-panel').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
 if(i===1)await p.screenshot({path:'project'+width+'.png'})
 if(i<4)await p.keyboard.press('Escape')
 else{
 await p.locator('.project-launch').click()
 assert(p.url().endsWith('#commerce-story'))
 }
 }
 console.log(width,'panels OK')
 await p.close()
 }
 }finally{await b.close()}
})()
