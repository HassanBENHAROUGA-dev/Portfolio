const {chromium}=require('playwright')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 for(const lang of ['FR','EN']){
 const p=await b.newPage({viewport:{width:1366,height:840},reducedMotion:'reduce'})
 const fr=lang==='FR', t=(a,b)=>fr?a:b
 await p.goto('http://127.0.0.1:4173/'+t('fr/',''))
 await p.locator('#profil img').evaluate(img=>{img.loading='eager';return img.decode()})
 await p.evaluate(()=>document.fonts.ready)
 await p.screenshot({path:'demo-'+lang+'.png',fullPage:true})
 if(fr){
 await p.locator('#profil').screenshot({path:'portrait.png'})
 await p.setViewportSize({width:390,height:844})
 await p.screenshot({path:'mobile.png',fullPage:true})
 }
 await p.close()
 }
 }finally{await b.close()}
})()
