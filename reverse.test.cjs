const {chromium}=require('playwright'),assert=require('node:assert')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{for(const width of [1366,390]){
 const p=await b.newPage({viewport:{width,height:800},deviceScaleFactor:width>500?.55:1})
 p.on('pageerror',console.error)
 await p.goto('http://127.0.0.1:4174/')
 await p.waitForSelector('.destination')
 await p.waitForTimeout(1250)
 await p.mouse.move(width*.65,400)
 for(const steps of [[2400,2200,-2400,-1200,-280,-300,-290,-300],[3800,-5000]]){
 for(const y of steps){
 await p.mouse.wheel(0,y)
 await p.waitForTimeout(320)
 if(y<0){
 console.log(width,y,await p.evaluate(()=>[scrollY,getComputedStyle(document.querySelector('.intro')).opacity,document.querySelector('.hero').getBoundingClientRect().top]))
 await p.screenshot({path:'reverse'+width+y+'.png'})
 }
 }
 assert(await p.evaluate(()=>scrollY===0&&getComputedStyle(document.querySelector('.intro')).opacity==='1'))
 }
 await p.close()
 }}finally{await b.close()}
})()
