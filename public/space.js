import {createDisk} from './gravity.js'
import {lightMode} from './atlas.js'
const hero=document.querySelector('.hero')
const entry=hero.parentElement
const view=document.createElement('div')
view.className='cosmos'
view.setAttribute('aria-hidden','true')
document.body.prepend(view)
const layers=[0,1,2].map(depth=>{
 const field=document.createElement('canvas')
 field.className='stars'
 view.append(field)
 const ctx=field.getContext('2d')
 field.width=1800;field.height=1200
 let seed=814+depth
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<[3900,950,125][depth];i++){
  const x=rand()*1800,y=rand()*1200,r=(.3+rand()*.65)*(depth+1)*.71
  ctx.globalAlpha=.18+rand()*.75
  ctx.fillStyle=['#ffe9c9','#f8fbff','#c6d9fc'][i%3]
  if(depth===2){ctx.shadowBlur=6;ctx.shadowColor=ctx.fillStyle}
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
 }
 return field
})
const shell=hero.querySelector('.singularity')
const canvas=document.createElement('canvas')
canvas.className='accretion'
shell.append(canvas)

const motion=matchMedia('(prefers-reduced-motion: reduce)')
let visible=true,paused=false,frame=0,last=0,elapsed=0,rate=30,render,slowFrames=0
let depth=0
let ready=false,attempted=false
function resize(){
 const w=Math.min(Math.round(shell.clientWidth*Math.min(devicePixelRatio,1.5)),lightMode||canvas.classList.contains('software')?420:innerWidth<761?700:1152)
 const h=Math.round(w*shell.clientHeight/shell.clientWidth)
 if(!w||!h)return
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 render?.(elapsed,depth)
}
function tick(now){
 if(now-last>=1000/rate-1){
  const delta=now-last
  elapsed+=Math.min(delta,100)*.001
  last=now
  render(elapsed,depth)
  slowFrames=delta>75?slowFrames+1:0
  if(slowFrames>3&&canvas.width>560){
   slowFrames=0
   canvas.width=Math.round(canvas.width*.8)
   canvas.height=Math.round(canvas.width*.615)
   rate=20
   render(elapsed,depth)
  }
 }
 frame=requestAnimationFrame(tick)
}
function sync(){
 cancelAnimationFrame(frame)
 paused=motion.matches||document.body.classList.contains('still')
 if(ready&&!attempted&&!paused&&visible&&!document.hidden)return setup()
 if(!paused&&visible&&!document.hidden&&render)frame=requestAnimationFrame(tick)
 position()
}
function fallback(){
 render=null
 canvas.hidden=true
 shell.classList.remove('rendered')
 sync()
}
function setup(){
 attempted=true
 try{
  render=createDisk(canvas)
  if(!render)return fallback()
  if(lightMode||canvas.classList.contains('software'))rate=15
  canvas.hidden=false
  resize()
  shell.classList.add('rendered')
  sync()
 }catch(err){console.warn('Using still disk',err);fallback()}
}
canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();fallback()})
canvas.addEventListener('webglcontextrestored',setup)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(hero)
new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']})
document.addEventListener('visibilitychange',sync)
motion.addEventListener('change',sync)
let pending=false
function position(){
 pending=false
 const extra=Math.max(0,hero.offsetHeight-innerHeight)
 // Use the entry's actual position in both directions. The galaxy shares
 // the final viewport of the sticky scene so there is no empty exit track.
 const offset=-entry.getBoundingClientRect().top
 const range=entry.offsetHeight-hero.offsetHeight
 const distance=Math.max(0,Math.min(1,(offset-extra)/Math.max(1,range)))
 const p=paused?0:distance
 depth=Math.sin(Math.PI*p)
 const center=Math.min(1,p*2.35)
 const zoom=1+1.3*p+10*p**3
 const left=innerWidth<761?0:-innerWidth*.25*center
 const top=(innerHeight*.47+extra-shell.offsetTop-(innerWidth<761?shell.offsetHeight/2:0))*center
 shell.style.transformOrigin='50% 43%'
 shell.style.transform=p===0||p===1?'none':'translate3d('+left+'px,'+top+'px,0) scale('+zoom+')'
 const reveal=Math.min(1,Math.max(0,(p-.64)/.36))
 const blend=reveal*reveal*(3-2*reveal)
 shell.style.opacity=1-blend
 const galaxy=document.getElementById('galaxy')
 if(galaxy){
  galaxy.style.opacity=paused?'1':String(blend)
  galaxy.style.pointerEvents=paused||blend>.3?'':'none'
 }
 hero.style.setProperty('--intro-alpha',Math.min(1,Math.max(0,(.37-p)/.26)))
 hero.style.setProperty('--scene-alpha',1-blend)
 hero.style.setProperty('--entry-offset',-extra+'px')
 window.dispatchEvent(new CustomEvent('flight',{detail:{entry:distance,still:paused}}))
 if(paused)return
 const travel=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)
 layers.forEach((field,i)=>field.style.transform='translate3d('+(-travel*(i+1)*3)+'%,'+(-travel*(i+1)*6)+'%,0) scale('+(1+depth*(i+1)*.25)+') rotate('+depth*(i+1)*2+'deg)')
}
addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(position)}},{passive:true})
addEventListener('resize',position)
const bounds=new ResizeObserver(()=>{resize();position()})
bounds.observe(shell)
bounds.observe(hero)
addEventListener('pageshow',position)
addEventListener('scrollend',position)
// Let type, controls and the pre-rendered disk paint before GPU setup.
setTimeout(()=>{ready=true;sync()},950)
sync()
position()

