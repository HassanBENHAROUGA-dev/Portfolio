const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 for(const width of [1366,390,320]){
 const p=await b.newPage({viewport:{width,height:width===1366?820:844},deviceScaleFactor:width>900?.72:1,reducedMotion:width===320?'reduce':'no-preference'})
 const errors=[]
 p.on('pageerror',err=>errors.push(err.message))
 p.on('console',m=>{if(['warning','error'].includes(m.type()))console.log(m.text().slice(0,120))})
 await p.goto('http://127.0.0.1:4174/'+(width===390?'fr/':''))
 await p.waitForTimeout(1700)
 console.log(width,await p.locator('.singularity').getAttribute('class'),errors)
 await p.screenshot({path:'cinema'+width+'.png'})
 assert.equal(await p.evaluate(()=>document.body.scrollWidth),width)
 await p.click('.controls button',{timeout:4000})
 await p.evaluate(()=>document.getElementById('energy').scrollIntoView({behavior:'instant'}))
 await p.waitForTimeout(1100)
 await p.screenshot({path:'energy'+width+'.png'})
 assert.deepEqual(errors,[])
 await p.close()
 }
 }finally{await b.close()}
})()
