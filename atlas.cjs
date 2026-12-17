// Bake small versions of the same spherical surfaces for the overview.
const {chromium}=require('playwright')
const sharp=require('sharp')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 const p=await b.newPage({reducedMotion:'reduce'})
 await p.goto('http://127.0.0.1:4174/')
 const images=await p.evaluate(async()=>{
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=420
  const {createPlanet}=await import('/planet.js')
  const render=createPlanet(canvas)
  const data=[]
  for(let i=0;i<5;i++){
   const img=new Image()
   img.src='/surface'+i+'.webp'
   await img.decode()
   render(i,img,.36,i===2?4.85:2.91,new Image())
   data.push(canvas.toDataURL())
  }
  return data
 })
 for(const [i,s] of images.entries())await sharp(Buffer.from(s.split(',')[1],'base64')).webp({quality:90}).toFile('public/orb'+i+'.webp')
 }finally{await b.close()}
})()
