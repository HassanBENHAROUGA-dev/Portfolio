const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 for(const width of [1366,390,320]){
 const p=await b.newPage({viewport:{width,height:width===320?660:800},deviceScaleFactor:width>500?.55:1})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 let delayed=false
 await p.route('**/pulse.js',async r=>{if(delayed)await new Promise(f=>setTimeout(f,1100));await r.continue()})
 async function check(){
 const stats=await p.evaluate(()=>{
 const intro=document.querySelector('.intro'),role=intro.querySelector('.role')
 return [scrollY,getComputedStyle(intro).opacity,role.textContent, ...[role,intro.querySelector('h1'),intro.querySelector('p')].map(e=>e.getBoundingClientRect().top>=0&&e.getBoundingClientRect().bottom<=innerHeight),document.body.scrollWidth]
 })
 assert.deepEqual(stats,[0,'1','Software Engineer · Full Stack Developer',true,true,true,width])
 }
 const scroll=async y=>{await p.evaluate(top=>scrollTo({top,behavior:'instant'}),y);await p.waitForTimeout(170)}
 await p.goto('http://127.0.0.1:4174/'+(width===390?'fr/':''))
 for(const y of [540,0,520]){
 await p.waitForSelector('.destination')
 await scroll(y)
 delayed=y===540
 await p.reload({waitUntil:'domcontentloaded'})
 await check()
 if(delayed){await p.waitForTimeout(340);await check();await p.screenshot({path:'static'+width+'.png'})}
 await p.waitForSelector('.stack-line a')
 await p.waitForTimeout(1150)
 await check()
 }
 for(const y of [450,750,450,0])await scroll(y)
 await check()
 await p.screenshot({path:'fixed'+width+'.png'})
 await p.evaluate(()=>document.querySelector('.accretion').getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext())
 await p.waitForTimeout(200)
 await check()
 assert.deepEqual(errors,[])
 console.log(width,'OK')
 await p.close()
 }
 }finally{await b.close()}
})()
