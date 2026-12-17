const {chromium}=require('playwright')
const sharp=require('sharp')
;(async()=>{
 const b=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']})
 try{
 const p=await b.newPage()
 await p.goto('http://127.0.0.1:4174/')
 const png=await p.evaluate(async()=>{
  const {createDisk}=await import('/gravity.js')
  const c=document.createElement('canvas')
  c.width=2048;c.height=1260
  createDisk(c)(1)
  return c.toDataURL()
 })
 const data=sharp(Buffer.from(png.split(',')[1],'base64'))
 await data.clone().webp({quality:93}).toFile('public/disk.webp')
 await data.resize(820).flatten({background:'#05070b'}).toFile('hole.png')
 }finally{await b.close()}
})()
