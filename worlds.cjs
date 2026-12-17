// Seamless equirectangular albedo maps built from 3D fractal noise.
const sharp=require('sharp')
let seed=5721
const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const table=Float32Array.from({length:65536},random)
const mix=(a,b,t)=>a+(b-a)*t
const ease=x=>x*x*(3-2*x)
function noise(x,y,z){
 const a=Math.floor(x),b=Math.floor(y),c=Math.floor(z),i=a+b*157+c*11333
 const l=ease(x-a),m=ease(y-b),n=ease(z-c)
 const line=j=>mix(table[j&65535],table[(j+1)&65535],l)
 return mix(mix(line(i),line(i+157),m),mix(line(i+11333),line(i+11490),m),n)
}
function fb(x,y,z,scale){
 let h=0,a=.48
 for(let k=0;k<8;k++,scale*=2.04,a*=.53)h+=(noise(x*scale+11,y*scale,z*scale)-.5)*a
 return h
}
const clamp=v=>Math.min(1,Math.max(0,v))
const tint=(a,b,t)=>a.map((v,i)=>mix(v,b[i],clamp(t)))
function albedo(i,x,y,z){
 const u=x+i*19,warp=fb(u,y,z,3.8),fine=fb(u,y,z,36)
 const h=fb(u+warp*.45,y+fine*.03,z,5)+fine*.13
 let rgb
 if(i===0){
  rgb=tint([4,27,64],[18,148,174],(h+.085)*11)
  if(h>.025)rgb=tint([125,153,124],[49,73,71],h*12)
  const cloud=fb(x+warp*.45,y*2.7,z+.25*warp,6)
  return tint(rgb,[247,251,255],Math.max((cloud-.025)*6, (Math.abs(y)+h*.36-.84)*11))
 }
 if(i===1){
  const fracture=Math.abs(h+.02)
  rgb=tint([24,21,24],[133,102,84],.25+h*1.7+fine*2)
  return tint(rgb,[255,95+120*clamp(1-fracture*150),16],Math.exp(-fracture*80)*clamp(.65+warp*5))
 }
 if(i===2){
  const v=y+warp*.066+fine*.011
  const bands=.5+.15*Math.sin(47*v)+.21*Math.sin(16*v)+.09*Math.sin(166*v)+fine*.4
  return tint([54,45,63],[255,210,149],bands)
 }
 if(i===3){
  rgb=tint([5,24,39],[92,191,169],.35+h*2+fine)
  const a=Math.abs(y-.57-.13*Math.sin(6*x+z*2)-warp*.25)
  rgb=tint(rgb,[72,255,158],Math.exp(-a*27)*clamp(.6+fine*4))
  return tint(rgb,[201,248,238],(Math.abs(y)+h*.6-.69)*7)
 }
 return tint([87,34,32],[255,195,131],.6+h*1.4+fine+.07*Math.sin((y+h*.2)*100))
}
;(async()=>{
 const width=1536,height=768
 for(let i=0;i<5;i++){
 const data=Buffer.alloc(width*height*3)
 for(let row=0;row<height;row++){
  const lat=(row/height-.5)*Math.PI
  for(let col=0;col<width;col++){
   const lon=col/width*Math.PI*2
   const c=albedo(i,Math.cos(lon)*Math.cos(lat),Math.sin(lat),Math.sin(lon)*Math.cos(lat))
   for(let j=0;j<3;j++)data[(row*width+col)*3+j]=Math.round(c[j])
  }
 }
 await sharp(data,{raw:{width,height,channels:3}}).webp({quality:91}).toFile('public/surface'+i+'.webp')
 }
})()
