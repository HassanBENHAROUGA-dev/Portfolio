import {installAudio} from './audio.js'
import {roleSection} from './contributions.js'
﻿import {missions,t} from './missions.js'
import {graph,stack} from './graphs.js'
import {task} from './tasks.js'
import {atlas,colors} from './atlas.js'
import {story} from './stories.js'
import {city} from './city.js'

const root=document.querySelector('#projets')
const wide=matchMedia('(min-width: 930px) and (min-height: 700px)')
const menu=document.createElement('div')
menu.className='mission-menu'
menu.setAttribute('role','navigation')
menu.setAttribute('aria-label',t('Jump to an assignment','Choisir une mission'))
const navigation=document.createElement('div')
navigation.className='mission-navigation'
navigation.append(menu)
root.append(navigation)
const all=[]
const cinematic=document.body.classList.contains('pulse')
if(cinematic){
 atlas(root)
 const back=document.createElement('a')
 back.className='back-atlas'
 back.href='#galaxy'
 back.textContent='✦ '+t('Galaxy','Galaxie')
 navigation.prepend(back)
}
const phaseName=t('Technical stack','Stack technique')
missions.forEach((m,i)=>{
 const link=document.createElement('a')
 link.href=cinematic?'#approach-'+m.key:'#'+m.key
 link.textContent='0'+(i+1)+' '+m.name
 menu.append(link)
 const chapter=document.createElement('div')
 chapter.className='chapter'
 chapter.id=m.key
 chapter.innerHTML=`<div class="chapters-copy"></div><div class="theatre"></div>`
 if(cinematic){
   const stop=document.createElement('div')
   stop.id='approach-'+m.key
   stop.className='approach'
   const district=city(m,i)
   const business=story(m,i,['#49f5dd','#ffb04e',...colors.slice(2)][i])
   const back=document.createElement('a')
   back.href='#'+business.id
   back.className='story-back'
   back.textContent=t('Story','Métier')
   district.querySelector('.map-tabs').prepend(back)
   root.append(stop,business,district)
   chapter.style.setProperty('--city',colors[i])
   district.querySelector('.skyline').id='panorama-'+i
   const scene=document.createElement('div')
   scene.className='city-backdrop'
   scene.setAttribute('aria-hidden','true')
   scene.innerHTML='<svg viewBox="0 0 960 720"><use href="#panorama-'+i+'"/></svg>'
   chapter.prepend(scene)
 }
 root.append(chapter)
 const copy=chapter.querySelector('.chapters-copy'),stage=chapter.querySelector('.theatre')
 const scenes=[
  [m.name,m.intro,graph(m.key)],
  [phaseName,m.stack,{el:stack(m.layers)}],
  ...m.demos.map(([kind,title,body])=>[title,body,task(kind)])
 ]
 const sections=scenes.map(([title,text,visual],j)=>{
   const panel=document.createElement('div')
   panel.className='beat'
   panel.id=m.key+'-'+j
   const heading=j===0?'h2':'h3'
   const next=missions[i+1]?(cinematic?'approach-':'')+missions[i+1].key:'profil'
   const shortcuts=j===0?'<nav class="project-links">'+[
    [m.key+'-0','Architecture'],[m.key+'-1',t('Technologies','Technologies')],
    [m.key+'-2',t('Flows','Flux')],...(cinematic?[[m.key+'-story',t('Story','Métier')]]:[])
   ].map(([id,label])=>'<a href="#'+id+'">'+label+'</a>').join('')+'</nav>'+roleSection(m):''
   panel.innerHTML=`<div class="copy">
   <small>0${i+1} / 05　${m.company} · ${m.date}</small>
   <${heading} tabindex="-1">${title}</${heading}>
   ${j===0?'<strong>'+m.role+'</strong>':'<strong>'+m.name+'</strong>'}
   <p>${text}</p>${j===0?'<p class="explain">'+m.architecture+'</p>':''}
   ${shortcuts}</div><div class="mount"></div><div class="step-nav">
   <a href="#${j+1<scenes.length?m.key+'-'+(j+1):next}">${scenes[j+1]?.[0]||missions[i+1]?.name||t('About me','À propos')} ↓</a>
   <span>${j+1} / ${scenes.length}</span></div>`
   const frame=document.createElement('div')
   frame.className='frame'
   frame.append(visual.el)
   panel.querySelector('.mount').append(frame)
   copy.append(panel)
   const item={link,panel,visual,frame,stage,chapter,phase:j}
   all.push(item)
   return item
 })
 function layout(){
   for(const s of sections){
     const mount=s.panel.querySelector('.mount')
     if(wide.matches)stage.append(s.frame)
     else mount.append(s.frame)
   }
 }
 wide.addEventListener('change',layout)
 layout()
})
if(cinematic)installAudio(missions)
const progress=document.createElement('progress')
progress.className='mission-progress'
progress.max=all.length
progress.value=0
progress.setAttribute('aria-label',t('Case study progress','Progression des études de cas'))
navigation.append(progress)
const counter=document.createElement('span')
counter.className='mission-counter'
counter.setAttribute('aria-hidden','true')
navigation.append(counter)
let current,raf
function update(){
 raf=0
 const center=innerHeight*.51
 let chosen,minimum=Infinity
 for(const item of all){
  const r=item.panel.getBoundingClientRect()
  if(r.bottom<70||r.top>innerHeight-60)continue
  const d=Math.abs((r.top+r.bottom)/2-center)
  if(d<minimum){chosen=item;minimum=d}
 }
 if(chosen===current)return
 if(current){
  current.visual.stop?.()
  current.frame.classList.remove('show')
  current.panel.classList.remove('reading')
  current.link.removeAttribute('aria-current')
 }
 current=chosen
 if(!chosen)return
 progress.value=all.indexOf(chosen)+1
 counter.textContent=String(progress.value).padStart(2,'0')+' / '+all.length
 chosen.link.setAttribute('aria-current','location')
 chosen.chapter.style.setProperty('--phase',chosen.phase)
 chosen.frame.classList.add('show')
 chosen.panel.classList.add('reading')
 chosen.visual.start?.()
 const a=chosen.link.getBoundingClientRect()
 if(a.left<0||a.right>menu.clientWidth)menu.scrollLeft=chosen.link.offsetLeft-16
}
function schedule(){if(!raf)raf=requestAnimationFrame(update)}
addEventListener('scroll',schedule,{passive:true})
addEventListener('resize',schedule)
root.addEventListener('click',e=>{
 const anchor=e.target.closest('a')
 if(!anchor||anchor.hash==='#galaxy'||anchor.hash.startsWith('#approach-'))return
 const dest=document.querySelector(anchor.hash)
 const heading=dest?.querySelector('h2,h3')
 if(heading)heading.focus({preventScroll:true})
})
document.querySelector('.controls button').addEventListener('click',()=>current?.visual.stop?.())
document.addEventListener('visibilitychange',()=>{if(document.hidden)current?.visual.stop?.()})
let interacted=false
for(const name of ['pointerdown','wheel','keydown'])window.addEventListener(name,()=>{interacted=true},{once:true,passive:true})
function ready(){
 window.dispatchEvent(new Event('resize'))
 update()
 if(location.hash&&!interacted)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
}
if(cinematic)import('./journey.js').then(({journey})=>{
 window.addEventListener('flight',e=>journey(e.detail.entry,e.detail.still))
 ready()
})
else ready()
const visibility=new IntersectionObserver(entries=>{
 for(const item of entries)item.target.classList.toggle('offscreen',!item.isIntersecting)
})
root.querySelectorAll('.district,.chapter').forEach(el=>visibility.observe(el))
