import {flightAudio} from './audio.js'
﻿import {createPlanet} from './planet.js'
import {relief} from './relief.js'
import {missions,t} from './missions.js'
import {colors,lightMode} from './atlas.js'
import {projectDetails} from './project-panel.js'
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const names=[
 t('Floating city','Cité flottante'),t('Energy grid','Réseau électrique'),
 t('Banking metropolis','Métropole bancaire'),t('Sanctuary','Sanctuaire'),t('Trading station','Station commerciale')
]
const tones=colors
const canvas=document.createElement('canvas')
canvas.className='globe'
canvas.setAttribute('aria-hidden','true')
let render,active=-1,phase=0,frame,last=0,clock=0
try{render=createPlanet(canvas)}catch(err){console.warn('Planet fallback',err)}
canvas.addEventListener('webglcontextlost',()=>{render=null;canvas.remove()})
const measureFlyby=new ResizeObserver(entries=>{
 for(const entry of entries){
  const el=entry.target
  const height=el.offsetHeight
  el.style.setProperty('--fly-height',height+'px')
  el.parentElement.style.minHeight=height+'px'
 }
})
const stops=missions.map((m,i)=>{
 const zone=document.getElementById('approach-'+m.key)
 zone.style.setProperty('--tone',tones[i])
 document.querySelectorAll('.mission-menu a')[i].style.setProperty('--t',tones[i])
 zone.style.setProperty('--surface','url("/orb'+i+'.webp")')
 const details=projectDetails(i)
 const logoMark=window.previewNames&&i<4?'<img alt="" src="/__mark-'+i+'">':''
 zone.innerHTML=`<div class="flyby"><div class="world"><div class="sphere"></div></div>
 <div class="destination"><div class="project-id">${logoMark}<small>0${i+1} / 05　 ·　 ${names[i]}</small></div>
 <h2 tabindex="-1">${m.name}</h2><div class="assignment">${i<4?"via ":""}${m.company} · ${details.role}</div>
 <p>${details.description}</p><div class="project-tools">${details.stack}</div>
 <a href="#${m.key}-story">${t('Enter Planet','Entrer sur la planète')} ↓</a></div></div>`
 measureFlyby.observe(zone.querySelector('.flyby'))
 const image=new Image()
 const load=()=>{if(!image.src)image.src='/surface'+i+'.webp'}
 const observer=new IntersectionObserver(([entry])=>{
  if(entry.isIntersecting){load();observer.disconnect()}
 },{rootMargin:'70% 0px'})
 observer.observe(zone)
 image.onload=()=>{if(active===i)draw()}
 const crest={mask:null}
 if(window.previewNames&&i<4){
  const logo=new Image()
  logo.onload=()=>{
   crest.mask=relief(logo,i)
   if(active===i)draw()
  }
  logo.src='/__mark-'+i
  const thumbnail=document.querySelectorAll('.orbit-link>img')[i]
  const bake=new IntersectionObserver(async ([entry])=>{
   if(!entry.isIntersecting)return
   bake.disconnect()
   load()
   await Promise.all([image.decode(),logo.decode()])
   if(!render)return
   crest.mask??=relief(logo,i)
   render(i,image,.36,i===2?4.85:2.91,crest.mask)
   thumbnail.src=canvas.toDataURL('image/webp',.94)
   zone.style.setProperty('--surface','url("'+thumbnail.src+'")')
   draw()
  },{rootMargin:'35% 0px'})
  bake.observe(thumbnail)
 }
 return {zone,image,crest,world:zone.querySelector('.world'),title:zone.querySelector('.destination')}
})
const clamp=x=>Math.min(1,Math.max(0,x))
function draw(){
 if(active<0||!render)return
 const {world,image}=stops[active]
 if(!image.complete||!image.naturalWidth)return
 if(canvas.parentElement!==world){
  canvas.parentElement?.classList.remove('lit')
  world.append(canvas)
 }
 const target=active===2?4.85:2.91
 const distance=target+(1-phase)**3*15
 render(active,image,.36-(1-phase)*.08+.035*Math.sin(clock/10),distance,stops[active].crest.mask)
 world.classList.add('lit')
}
function animate(now){
 if(document.hidden||active<0||!render||document.body.classList.contains('still')||reduced.matches)return
 if(now-last>(lightMode?140:65)){
  clock+=Math.min(.1,(now-last)/1000)
  last=now
  draw()
 }
 frame=requestAnimationFrame(animate)
}
const dust=document.createElement('canvas')
dust.className='warp'
dust.setAttribute('aria-hidden','true')
document.body.append(dust)
const ctx=dust.getContext('2d')
let points=[]
function resize(){
 const w=innerWidth,h=innerHeight
 dust.width=w;dust.height=h
 const pixel=Math.min(lightMode?380:innerWidth<761?610:900,Math.round(Math.max(w*.7,h)*devicePixelRatio))
 canvas.width=canvas.height=pixel
 points=Array.from({length:w<761?230:530},(_,i)=>{
  const a=i*2.39996323
  return [Math.cos(a),Math.sin(a),((i*71)%257)/257,(i%11)/11]
 })
}
function warp(progress,intensity){
 const w=dust.width,h=dust.height
 dust.hidden=intensity<=.01
 if(dust.hidden)return
 ctx.clearRect(0,0,w,h)
 const x0=w*(.5+.09*Math.sin(progress*3)),y0=h*.48
 ctx.lineCap='round'
 for(const [x,y,z,lum] of points){
  const k=(z+progress*1.38)%1
  const r=Math.max(w,h)*(.019+.71*k**3)
  const len=1+intensity*r*.19
  ctx.globalAlpha=clamp(intensity*lum*Math.sin(k*Math.PI)*1.3)
  ctx.strokeStyle=lum>.6?'#fff3d4':'#86bdff'
  ctx.lineWidth=.5+lum
  ctx.beginPath()
  ctx.moveTo(x0+x*r,y0+y*r)
  ctx.lineTo(x0+x*(r+len),y0+y*(r+len))
  ctx.stroke()
 }
}
resize()
addEventListener('resize',resize)
export function journey(entry,still){
 const h=innerHeight
 let nearest=-1,distance=Infinity,progress=0
 for(const [i,s] of stops.entries()){
  const rect=s.zone.getBoundingClientRect()
  if(rect.bottom<=0||rect.top>=h)continue
  const d=Math.abs(rect.top+rect.height*.5-h*.5)
  if(d<distance){distance=d;nearest=i;progress=clamp((h-rect.top)/(rect.height+h))}
 }
 const change=nearest!==active
 if(change){
  cancelAnimationFrame(frame)
  active=nearest
  if(active>=0){
   const menu=document.querySelectorAll('.mission-menu a')
   menu.forEach((link,i)=>link.classList.toggle('approaching',i===active))
   const link=menu[active]
   if(link.offsetLeft<link.parentElement.scrollLeft||link.offsetLeft+link.offsetWidth>link.parentElement.scrollLeft+link.parentElement.clientWidth)
    link.parentElement.scrollLeft=link.offsetLeft-16
  }else document.querySelector('.approaching')?.classList.remove('approaching')
 }
 let speed=0
 if(active>=0){
  const {world,title}=stops[active]
  phase=still?1:clamp((progress-.065)/.46)
  const leave=still?0:clamp((progress-.48)/.25)
  const reveal=still?1:clamp(progress*6)
  world.style.opacity=reveal*(1-leave**4)
  world.style.transform='translate3d('+((phase-1)*23-leave*28)+'%,'+((1-phase)*6+leave*14)+'%,0) scale('+(1+leave**2*(lightMode?1:4))+')'
  world.parentElement.style.setProperty('--mist',Math.sin(leave*Math.PI)**2)
  world.style.setProperty('--badge',still?1:reveal*(1-clamp(leave*3)))
  title.style.opacity=reveal*(1-clamp(leave*2))
  title.style.transform='translateY('+((1-reveal)*28)+'px)'
  title.style.pointerEvents=leave>=.5?'none':''
  speed=Math.sin(Math.PI*clamp(progress/.36))*.88
  if(leave>0)speed=Math.sin(leave*Math.PI)*.38
  if(change||still)draw()
 }
 if(!still&&active>=0&&render&&(!frame||change))frame=requestAnimationFrame(animate)
 if(still){cancelAnimationFrame(frame);frame=0}
 flightAudio(entry,still?0:speed)
 const plunge=entry>.46&&entry<1?Math.sin((entry-.46)/.54*Math.PI):0
 warp(entry<1?entry:progress,still?0:Math.max(speed,plunge))
}
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden){cancelAnimationFrame(frame);frame=requestAnimationFrame(animate)}
})

