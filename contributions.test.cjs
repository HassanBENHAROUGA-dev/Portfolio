const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 for(const width of [1366,390,320]){
  const p=await b.newPage({viewport:{width,height:width===320?660:820},reducedMotion:'reduce'})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(9000)
  await p.goto('http://127.0.0.1:4174/'+(width===1366?'':'fr/'))
  await p.waitForSelector('.destination')
  assert.equal(await p.locator('.role-section').count(),15)
  assert.equal(await p.locator('.delivery.solo').count(),0)
  const zones=await p.locator('.district').all()
  for(const [i,z] of zones.entries()){
   await z.evaluate(el=>el.scrollIntoView({behavior:'instant'}))
   await z.locator('.metropolis').waitFor()
   const toggle=z.locator('.scope-switch button')
   await toggle.click()
   assert.equal(await toggle.getAttribute('aria-pressed'),'true')
   assert.equal(await z.locator('.role-section[open]').count(),1)
   assert.equal(await z.locator('.role-section li').count(),[0,7,4,6,8][i])
   assert.equal(await z.locator('.role-section .team').count(),Number(i===2))
   const lit=await z.locator('[data-place][data-work=true]').evaluateAll(list=>list.map(n=>n.dataset.place).sort())
   assert.deepEqual(lit,[[],['C','DB','G','H','J','M','Q','UI'],['B'],['ADM','API','MG','RB','UI'],['E','F','G','P','R','SEC']][i])
   await p.waitForTimeout(300)
   if(i===1)await p.screenshot({path:'scope-'+width+'.png'})
   await z.locator('.map-tabs button').last().click()
   const id=['F2','G','B','RB','R'][i]
   const node=z.locator('[data-node="'+id+'"]')
   await node.click()
   assert.equal(await z.locator('.facts .pending').count(),Number(i===0))
   assert.equal(await z.locator('.facts .team').count(),Number(i===2))
   assert.match(await node.getAttribute('title'),/contributions/i)
   assert.match(await z.getAttribute('class'),/show-work/)
   assert.equal(await z.locator('.component-work').count(),1)
   if(i===2)await p.screenshot({path:'scope-bank-'+width+'.png'})
   await toggle.click()
   assert.equal(await toggle.getAttribute('aria-pressed'),'false')
  }
  assert.equal(await p.evaluate(()=>document.body.scrollWidth),width)
  assert.deepEqual(errors,[])
  console.log(width,'OK')
  await p.close()
 }
 }finally{await b.close()}
})()
