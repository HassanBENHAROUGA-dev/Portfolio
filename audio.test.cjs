const {chromium}=require('playwright')
const assert=require('node:assert/strict')
require('node:fs').mkdirSync('.build',{recursive:true})
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 for(const width of [1366,390,320]){
 const p=await b.newPage({viewport:{width,height:820},hasTouch:width<500,isMobile:width<500,reducedMotion:width===320?'reduce':'no-preference'})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(7500)
 await p.addInitScript(()=>{
  window.contexts=[]
  window.AudioContext=class extends AudioContext{
   constructor(){
    super()
    contexts.push(this)
    this.oscs=[]
    this.meter=this.createAnalyser()
    const master=this.createGain.bind(this)
    this.createGain=()=>{
     const g=master()
     if(!this.master){this.master=g;g.connect(this.meter)}
     return g
    }
   }
   createOscillator(){
    const node=super.createOscillator()
    this.oscs.push(node)
    return node
   }
   peak(){
    const wave=new Float32Array(this.meter.fftSize)
    this.meter.getFloatTimeDomainData(wave)
    return Math.max(...wave.map(Math.abs))
   }
  }
 })
 await p.goto('http://127.0.0.1:4174/'+(width===1366?'':'fr/'))
 const btn=p.locator('.sound-control button')
 await btn.waitFor()
 assert.equal(await p.evaluate(()=>contexts.length),0)
 assert.equal(await btn.getAttribute('aria-pressed'),'false')
 await p.screenshot({path:'.build/audio-'+width+'.png'})
 await btn.click()
 await p.waitForFunction(()=>contexts[0]?.peak()>.0001)
 const slider=p.locator('.sound-control input')
 await slider.fill('45')
 await p.waitForTimeout(330)
 assert.ok(await p.evaluate(()=>Math.abs(contexts[0].master.gain.value-.45)<.01))
 await p.mouse.move(10,300)
 await p.evaluate(()=>document.activeElement.blur())
 const jump=async (id,f=0)=>{
  await p.evaluate(([id,f])=>{
   const el=document.getElementById(id)
   scrollTo({top:scrollY+el.getBoundingClientRect().top-56+f*(el.offsetHeight-innerHeight+56),behavior:'instant'})
  },[id,f])
  await p.waitForTimeout(500)
 }
 const count=()=>p.evaluate(()=>contexts[0].oscs.length)
 if(width===1366){
  const dive=progress=>p.evaluate(progress=>{
   const hero=document.querySelector('.hero')
   const distance=hero.parentElement.offsetHeight-hero.offsetHeight
   scrollTo({top:Math.max(0,hero.offsetHeight-innerHeight)+distance*progress,behavior:'instant'})
  },progress)
  await dive(.74)
  await p.waitForTimeout(410)
  assert.ok(await p.evaluate(()=>contexts[0].oscs[5].detune.value>300))
  await dive(1)
  await p.waitForTimeout(700)
  assert.ok(await p.evaluate(()=>contexts[0].oscs[5].detune.value<20))
  await dive(.74)
  await p.waitForTimeout(500)
  assert.ok(await p.evaluate(()=>contexts[0].oscs[5].detune.value>300))
  await dive(0)
  await p.waitForTimeout(700)
  assert.ok(await p.evaluate(()=>contexts[0].oscs[5].detune.value<20))
 }
 await p.locator('.intro .cta').click()
 await p.waitForTimeout(450)
 const quiet=await count()
 await p.locator('.orbit-link').first().press('Enter')
 await p.waitForTimeout(250)
 assert.ok(await count()>quiet)
 await p.keyboard.press('Escape')
 const keys=['distributed','energy','bank','access','commerce']
 for(const key of keys){
  const story='#'+key+'-story'
  await jump(key+'-story')
  const n=await count()
  await p.locator(story+' .stepper button').last().click()
  await p.waitForTimeout(480)
  assert.ok(await count()>n,key+' step sound')
  const after=await count()
  await p.waitForTimeout(360)
  assert.equal(await count(),after)
  await p.locator(story+' .stepper button').first().click()
  await p.waitForTimeout(480)
  if(key!=='commerce')assert.ok(await count()>after,key+' reverse')
  if(key==='distributed'&&width===1366){
   const initial=await count()
   await p.evaluate(()=>{
    const zone=document.querySelector('#distributed-story')
    const y=scrollY+zone.getBoundingClientRect().top-56
    for(const k of [3,5,1,7,2,6]){
     scrollTo({top:y+(k+.5)/8*(zone.offsetHeight-zone.querySelector('.episode').offsetHeight),behavior:'instant'})
     dispatchEvent(new Event('scroll'))
    }
   })
   await p.waitForTimeout(600)
   assert.equal(await p.locator(story).getAttribute('data-audio-step'),'paid')
   assert.equal(await count()-initial,3)
   await p.locator(story+' .choices button').last().click()
   await p.waitForTimeout(400)
   assert.equal(await p.locator(story).getAttribute('data-audio-step'),'deny')
   assert.equal(await count()-initial,5)
  }
  await jump(key+'-city')
  assert.equal(await btn.getAttribute('aria-pressed'),'true')
 }
 const before=await count()
 await p.evaluate(async()=>{
  const sound=await import('/audio.js')
  for(let n=0;n<100;n++)sound.effect(n%2?'tap':'deny')
 })
 assert.ok((await count())-before<=2)
 await p.evaluate(()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))})
 await p.waitForFunction(()=>contexts[0].state==='suspended')
 await p.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))})
 await p.waitForFunction(()=>contexts[0].state==='running')
 await btn.click()
 await p.waitForFunction(()=>contexts[0].state==='closed')
 await p.reload()
 await btn.waitFor()
 assert.equal(await slider.inputValue(),'45')
 assert.equal(await p.evaluate(()=>contexts.length),0)
 await p.evaluate(()=>{window.AudioContext=class{constructor(){throw Error('disabled')}}})
 await btn.click()
 assert.equal(await btn.getAttribute('aria-pressed'),'false')
 await jump('bank-story')
 await p.locator('#bank-story .stepper button').last().click()
 assert.deepEqual(errors,[])
 console.log(width,'OK')
 await p.close()
 }
 }finally{await b.close()}
})()
