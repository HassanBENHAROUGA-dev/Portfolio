const {chromium}=require('playwright'),assert=require('node:assert')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 for(const mobile of [false,true]){
 const p=await b.newPage({viewport:mobile?{width:360,height:740}:{width:1400,height:840},hasTouch:mobile,deviceScaleFactor:mobile?1:.6})
 p.setDefaultTimeout(7500)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(m.type()==='warning')console.log(m.text().slice(0,100))})
 await p.goto('http://127.0.0.1:4174/')
 await p.waitForSelector('.destination')
 await p.waitForTimeout(1400)
 await p.screenshot({path:'opening'+mobile+'.png'})
 console.log('surfaces loaded',await p.evaluate(()=>performance.getEntriesByType('resource').filter(e=>e.name.includes('/surface')).length))
 for(const x of [.48,.87,.48,0]){
 await p.evaluate(x=>scrollTo({top:innerHeight*x,behavior:'instant'}),x)
 await p.waitForTimeout(300)
 if(x===.48)await p.screenshot({path:'lens'+mobile+'.png'})
 }
 await p.locator('.intro .cta').click()
 assert(p.url().endsWith('#galaxy'))
 for(let i=0;i<5;i++){
 const a=p.locator('.orbit-link').nth(i)
 if(mobile)await a.tap();else await a.click()
 await p.locator('.project-launch').click()
 await p.waitForTimeout(1520)
 await p.screenshot({path:'orbit'+mobile+i+'.png'})
 await p.waitForFunction(i=>{const el=document.querySelectorAll('.business')[i];return Math.abs(el.getBoundingClientRect().top-56+(el.classList.contains('spatial')?(el.offsetHeight-innerHeight+56)*.115:0))<2},i)
 await p.locator('.back-atlas').click()
 }
 assert.deepEqual(errors,[])
 await p.close()
 }
 }finally{await b.close()}
})()
