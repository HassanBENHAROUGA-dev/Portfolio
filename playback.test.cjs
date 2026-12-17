const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 await Promise.all(['distributed-2','energy-3','commerce-2'].map(async id=>{
  const p=await b.newPage({viewport:{width:1280,height:800}})
  await p.goto('http://127.0.0.1:4174/fr/#'+id)
  const scene=p.locator('.frame.show')
  await p.waitForTimeout(1200)
  assert.equal(await p.locator('.reading').getAttribute('id'),id)
  if(id==='energy-3'){
    await scene.locator('.variants button').last().click()
    assert.match(await scene.locator('.sample').innerText(),/\+4/)
    await p.waitForTimeout(5200)
    await p.screenshot({path:'Billing.png'})
  }
  await scene.locator('.playback button').first().getByText('Lire').count()
  await p.waitForFunction(()=>document.querySelector('.show .playback button')?.textContent.includes('Lire'),null,{timeout:16000})
  const text=await scene.locator('output').first().innerText()
  assert.match(text,/^(3 \/ 3|4 \/ 4|5 \/ 5)/)
  console.log(id,text)
 }))
 }finally{await b.close()}
})()
