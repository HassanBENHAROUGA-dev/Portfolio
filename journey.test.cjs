const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 for(const width of [1366,390,320]){
 const p=await b.newPage({viewport:{width,height:width===320?660:820},deviceScaleFactor:width>900?.6:1,reducedMotion:width===320?'reduce':'no-preference'})
 const errors=[]
 p.on('pageerror',err=>{errors.push(err.message);console.log(err.message)})
 p.on('console',m=>{if(['warning','error'].includes(m.type()))console.log(m.text().slice(0,200))})
 await p.goto('http://127.0.0.1:4174/'+(width===390?'fr/':''))
 await p.waitForSelector('.approach',{timeout:5000})
 await p.waitForTimeout(1400)
 if(width!==320){
 await p.evaluate(()=>scrollTo({top:innerHeight*.54,behavior:'instant'}))
 await p.waitForTimeout(450)
 await p.screenshot({path:'dive'+width+'.png'})
 }
 for(let i=0;i<5;i++){
 await p.locator('.approach').nth(i).evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}))
 await p.waitForTimeout(500)
 await p.screenshot({path:'flight'+width+'-'+i+'.png'})
 assert.equal(await p.evaluate(()=>document.body.scrollWidth),width)
 }
 console.log(width,await p.locator('.lit').count(),errors)
 assert.deepEqual(errors,[])
 await p.close()
 }
 }finally{await b.close()}
})()
