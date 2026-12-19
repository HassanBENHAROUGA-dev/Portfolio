import {effect} from './audio.js'
﻿import {missions,t} from './missions.js'
import {projectPanel} from './project-panel.js'
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const still=()=>reduced.matches||document.body.classList.contains('still')
export const lightMode=!!(navigator.connection?.saveData||navigator.deviceMemory<=2||navigator.hardwareConcurrency<=2)
export const colors=['#51ed94','#56baff','#ff717b','#c5a0ff','#b2baff']

// Project a seeded spiral disk into the sky once. No particle loop while reading.
function spiral(canvas){
 const ctx=canvas.getContext('2d')
 canvas.width=1600
 canvas.height=910
 ctx.translate(800,455)
 ctx.rotate(-.27)
 ctx.scale(1,.51)
 ctx.globalCompositeOperation='lighter'
 let seed=1057
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<58000;i++){
  const r=rnd()**1.25*810
  const a=i%4*1.571+Math.log(1+r/55)*3+(rnd()+rnd()-1)*.92
  const x=r*Math.cos(a)+(rnd()+rnd()-1)*78
  const y=r*Math.sin(a)+(rnd()+rnd()-1)*112
  const fog=i%11===0
  ctx.globalAlpha=(1-r/820)*(fog?.009:.18+rnd()*.55)
  ctx.fillStyle=r<145?'#ffcd90':i%3?'#689bd2':'#eedfff'
  const size=fog?23+rnd()*40:.5+rnd()**4*2.7
  ctx.beginPath()
  ctx.arc(x,y,size,0,Math.PI*2)
  ctx.fill()
 }
 const core=ctx.createRadialGradient(0,0,0,0,0,300)
 core.addColorStop(0,'#ffecce')
 core.addColorStop(.2,'#eeab6570')
 core.addColorStop(1,'#ff985000')
 ctx.fillStyle=core
 ctx.fillRect(-300,-300,600,600)
}
export function atlas(root){
 const map=document.createElement('section')
 map.id='galaxy'
 map.innerHTML=`<div class="atlas-heading"><small>01 — 05　 /　 ${t('MISSIONS','MISSIONS')}</small>
 <h2 tabindex="-1">${t('Choose a planet','Choisis une planète')}</h2></div>
 <div class="system"><canvas aria-hidden="true"></canvas>
 ${missions.map((m,i)=>`<a href="#approach-${m.key}" style="--tone:${colors[i]}" class="orbit-link">
 <img src="/orb${i}.webp" width="420" height="420" alt="">
 <b>${m.name}</b><small>${m.company}</small></a>`).join('')}</div>`
 root.before(map)
 const panel=projectPanel(map,colors)
 map.querySelectorAll('.orbit-link small').forEach((el,i)=>{if(i<4)el.prepend('via ')})
 spiral(map.querySelector('canvas'))
 // A click moves directly to the chosen orbit without racing past intervening chapters.
 let cancel
 function navigate(e){
  const a=e.target.closest('a')
  if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return
  if(a.origin!==location.origin||a.pathname!==location.pathname)return
  const dest=document.getElementById(a.hash.slice(1))
  if(!dest||!(dest===map||dest.matches('.approach')))return
  e.preventDefault()
  cancel?.()
  const img=a.matches('.project-launch')?panel.querySelector('.preview-world'):null
  const r=img?.getBoundingClientRect()
  if(img)panel.close()
  const instant=still()||!img
  const controller=new AbortController()
  const fly=instant?null:img.cloneNode()
  let raf
  cancel=()=>{
   cancelAnimationFrame(raf)
   controller.abort()
   fly?.remove()
  }
  for(const name of ['wheel','touchstart','keydown','pointerdown'])window.addEventListener(name,cancel,{once:true,signal:controller.signal,passive:true})
  const arrive=()=>{
   const arrival=instant&&img?document.getElementById(dest.id.slice(9)+'-story'):dest
   history.pushState(null,'','#'+arrival.id)
   arrival.scrollIntoView({behavior:'instant'})
   arrival.querySelector('h2')?.focus({preventScroll:true})
   if(instant){cancel();return}
   fly.animate([{opacity:1},{opacity:0}],{duration:420}).onfinish=()=>fly.remove()
   const start=performance.now(),from=scrollY
   const target=document.getElementById(dest.id.slice(9)+'-story')
   function enter(now){
    const u=Math.min(1,Math.max(0,(now-start-1050)/1900))
    const descent=target.classList.contains('spatial')?Math.max(0,target.offsetHeight-innerHeight+56)*.115:0
    const end=target.getBoundingClientRect().top+scrollY-56+descent
    scrollTo({top:from+(end-from)*u*u*(3-2*u),behavior:'instant'})
    if(u<1)raf=requestAnimationFrame(enter)
    else{target.querySelector('h2').focus({preventScroll:true});cancel()}
   }
   raf=requestAnimationFrame(enter)
  }
  if(instant)return arrive()

  effect('travel')
  fly.className='launch'
  Object.assign(fly.style,{top:r.top+'px',left:r.left+'px',width:r.width+'px',height:r.height+'px'})
  document.body.append(fly)
  const dx=innerWidth*.5-r.left-r.width/2,dy=innerHeight*.5-r.top-r.height/2
  const scale=3.6*Math.max(innerWidth,innerHeight)/r.width
  const flight=fly.animate([{transform:'none'},{transform:'translate('+dx+'px,'+dy+'px) scale('+scale+')'}],{duration:930,easing:'cubic-bezier(.78,0,.4,1)',fill:'forwards'})
  flight.onfinish=()=>{if(!controller.signal.aborted)arrive()}
 }
 document.addEventListener('click',navigate)
 return map
}
