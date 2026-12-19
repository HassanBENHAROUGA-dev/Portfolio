const {chromium}=require('playwright')
const assert=require('node:assert/strict')
require('./architecture.cjs')
;(async()=>{
 const b=await chromium.launch({channel:'msedge',args:['--disable-webgl']})
 try{
 for(const width of [320,1366]){
  const p=await b.newPage({viewport:{width,height:820},reducedMotion:'reduce'})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(7500)
  await p.goto('http://127.0.0.1:4174/'+(width===320?'fr/':''))
  await p.waitForSelector('.destination')
  await p.evaluate(()=>document.fonts.ready)
  assert.equal(await p.evaluate(()=>document.body.scrollWidth),width)
  for(const zone of await p.locator('.district').all()){
   await zone.evaluate(el=>el.scrollIntoView({behavior:'instant'}))
   await zone.locator('.map-tabs button').last().click()
   const failures=await zone.evaluate(el=>{
    const issues=[]
    const $=q=>el.querySelector(q)
    for(const n of el.querySelectorAll('[data-node]')){
     const id=n.dataset.node,place=$('[data-place="'+id+'"]')
     if(n.scrollWidth>n.clientWidth+1||n.scrollHeight>n.clientHeight+1)issues.push('overflow '+id)
     n.click()
     if(place.getAttribute('aria-pressed')!=='true'||$('.facts h3').textContent!==n.textContent)issues.push(id)
     place.click()
     if(n.getAttribute('aria-pressed')!=='true')issues.push(id)
    }
    for(const g of el.querySelectorAll('.network g')){
     const path=g.querySelector('path'),end=path.getPointAtLength(path.getTotalLength()).matrixTransform(path.getScreenCTM())
     const r=$('[data-node="'+g.dataset.to+'"]').getBoundingClientRect()
     if(!g.querySelector('polygon')||Math.min(Math.abs(end.y-r.top),Math.abs(end.y-r.bottom),Math.abs(end.x-r.left),Math.abs(end.x-r.right))>2)issues.push('arrow '+g.dataset.to)
    }
    return issues
   })
   assert.deepEqual(failures,[])
  }
  const jump=async id=>{
   const zone=p.locator('#'+id+'-story')
   await zone.evaluate(e=>e.scrollIntoView({behavior:'instant'}))
   await zone.locator('.choices button').first().waitFor()
   return zone
  }
  const next=zone=>zone.locator('.stepper button').last().click()
  const access=await jump('access')
  await access.locator('.choices button').nth(1).click()
  await next(access)
  await next(access)
  assert.match(await access.locator('.readout').innerText(),/Denied|Refusé/)
  await next(access)
  await access.locator('.choices button').nth(1).click()
  await access.locator('.choices button').last().click()
  assert.match(await access.locator('.readout').innerText(),/Granted|Autorisé/)
  const shop=await jump('commerce')
  await shop.locator('.choices button').nth(1).click()
  for(let j=0;j<5;j++)await next(shop)
  await shop.locator('.choices button').first().click()
  assert.match(await shop.locator('.readout').innerText(),/✓/)
  await shop.locator('.choices button').last().click()
  assert.doesNotMatch(await shop.locator('.readout').innerText(),/✓/)
  assert.deepEqual(errors,[])
  await p.close()
 }
 }finally{await b.close()}
})()
