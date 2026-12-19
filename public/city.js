import {componentWork,componentText,modeTitle,roleSection} from './contributions.js'
import {districtPlan} from './districts.js'
import {models,relation,certainty} from './topology.js'
import {t} from './missions.js'
import {colors,lightMode} from './atlas.js'
import {graph} from './graphs.js'

const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const number=n=>String(n+1).padStart(2,'0')
function skyline(index){
 let seed=98+index
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 return repeat(lightMode?25:85,()=>{
  const x=rand()*960,w=5+rand()*25,h=rand()*100+10
  return `<path fill="url(#windows${index})" d="M${x} 180v-${h}h${w}v${h}Z"/>`
 })
}
function structure(index,id,x,y,landmark,scale){
 const main=id===landmark
 const h=main?140:70+(id.charCodeAt(0)%4)*10
 const w=main?72:50
 const pane='url(#windows'+index+')',metal='url(#steel'+index+')'
 const top=String(-h)
 const prism=`<path d="M-${w} 0v-${h}l${w} 19V20Z" fill="${pane}"/>
 <path d="M0 20V${19-h}l${w} -19V0Z" fill="${metal}"/>
 <path d="M-${w} ${top}l${w} -18 ${w} 18 -${w} 19Z" fill="#243648" stroke="currentColor"/>
 <path d="M0 19V${19-h}M${w} 0V${top}" stroke="currentColor" opacity=".8"/>`
 const cylinder=(r,height)=>`<path d="M-${r} 0v-${height}h${r*2}V0Q0 22 -${r} 0" fill="${metal}"/>
 ${repeat(5,j=>`<ellipse cy="-${height*j/5}" rx="${r}" ry="13" fill="none" stroke="currentColor" opacity=".75"/>`)}
 <ellipse cy="-${height}" rx="${r}" ry="15" fill="#132030" stroke="currentColor"/>
 <ellipse cy="-${height}" rx="${r*.77}" ry="9" fill="currentColor" opacity=".78"/>`
 let tower=prism
 if(index===0){
  tower=id.startsWith('D')?cylinder(48,58):`<g transform="translate(0 -14)">${prism}
  ${repeat(4,j=>`<path d="M-${w} ${-j*14}l${w} 20 ${w} -20" stroke="currentColor" fill="none"/>`)}
  <path d="M0 ${18-h}v-33" stroke="white"/></g><ellipse rx="39" ry="7" fill="currentColor"/>`
 }else if(index===1){
  tower=cylinder(w,h-12)+`<path d="M-25 ${12-h}v-26m50 26v-26" stroke="#9bdcff" stroke-width="4"/><ellipse cy="${-h}" rx="${w+9}" ry="22" stroke="currentColor" stroke-width="3" fill="none"/>`
 }else if(index===2){
  tower=prism+`<path d="M-${w} -${h}L0 19 ${w} -${h}M-${w} 0L0 ${19-h} ${w} 0" fill="none" stroke="#e8eaf3" stroke-width="3"/>
  <path d="M0 ${6-h}v-47" stroke="currentColor" stroke-width="3"/>`
 }else if(index===3){
  tower=cylinder(w,h*.55)+`<g transform="translate(0 ${-h*.55})"><path d="M-${w} 0a${w} ${w} 0 0 1 ${w*2} 0Q0 28 -${w} 0" fill="url(#dome)" stroke="currentColor"/>
  <path d="M0 -${w}Q-26 -21 -24 10M0 -${w}Q26 -21 24 10M0 -${w}V13" fill="none" stroke="#fff5dc"/></g>`
 }else{
  tower=cylinder(w*.6,h)+`<g transform="translate(0 ${-h*.52}) rotate(-16)">
  ${repeat(3,j=>`<ellipse rx="${w+15+j*6}" ry="${19+j*3}" stroke="currentColor" stroke-width="${j===1?6:1}" fill="none"/>`)}
  <path d="M-84 0H84" stroke="#c2dbff" stroke-width="4"/></g>`
 }
 const logo=main&&index<4&&window.previewNames?`<g transform="translate(0 ${-h*.52}) skewY(${index===0||index===2?-9:0})"><path d="M-59 -34L0 -43 59 -34V34L0 43 -59 34Z" fill="#0a1828" stroke="currentColor"/><image data-crest="${index}" x="-48" y="-48" width="96" height="96"/></g>`:''
 return `<g transform="translate(${x} ${y}) scale(${scale})" class="building" data-building="${id}">
 <ellipse rx="94" ry="28" fill="#030911" stroke="currentColor" stroke-opacity=".38"/>
 <path d="M-86 0L0 -29L86 0L0 29Z" fill="#142334" stroke="currentColor"/>
 <path d="M-86 7L0 36L86 7" fill="none" stroke="currentColor"/>
 ${tower}${logo}</g>`
}
function renderCity(i,plan,model){
 const wires=model.edges.map(({a,b,dotted:dash,color,type},j)=>{
  const [x,y]=plan[a],[u,v]=plan[b]
  const d=Math.hypot(u-x,v-y),dx=(u-x)/d,dy=(v-y)/d,bend=type==='response'?40:0
  const path=`M${x+dx*54} ${y+dy*38}Q${(x+u)/2-dy*bend} ${(y+v)/2+dx*bend} ${u-dx*54} ${v-dy*38}`
  return `<g data-origin="${a}" data-end="${b}" class="cable" style="stroke:${color}">
   <path d="${path}" stroke-width="12" opacity=".12"/>
   <path d="${path}" stroke-width="3" stroke-dasharray="${dash?'7 9':'none'}"/>
   <path d="${path}" class="packet" stroke-width="6" stroke-dasharray="4 124" stroke-linecap="round" style="animation-delay:-${j*.37}s"/></g>`
 }).join('')
 return `<svg class="skyline" aria-hidden="true" viewBox="0 0 960 720">
 <defs>
 <linearGradient id="steel${i}"><stop stop-color="#122235"/><stop offset=".47" stop-color="#4c6477"/><stop offset="1" stop-color="#111626"/></linearGradient>
 <pattern id="windows${i}" width="10" height="13" patternUnits="userSpaceOnUse"><rect width="10" height="13" fill="#132436"/><rect width="4" height="6" x="3" y="3" fill="currentColor" opacity=".74"/></pattern>
 ${i===3?'<radialGradient id="dome" cx=".35" cy=".2"><stop stop-color="#fff3ff"/><stop offset=".6" stop-color="#8165a2"/><stop offset="1" stop-color="#38224d"/></radialGradient>':''}
 </defs>
 <g id="horizon${i}" opacity=".48">${skyline(i)}</g>
 <g stroke="currentColor" opacity=".09">
 ${repeat(34,n=>`<path d="M480 65L${(n-8)*60} 720"/>`)}
 ${repeat(16,n=>`<path d="M0 ${162+n*n*2.4}h960"/>`)}
 </g>
 ${wires}
 ${Object.entries(plan).map(([id,[x,y]])=>structure(i,id,x,y,model.main,model.rows.length>6?.47:model.rows.length===5?.78:1)).join('')}</svg>`
}
export function city(m,i){
 const zone=document.createElement('div')
 zone.id=m.key+'-city'
 zone.className='district awaiting-city'
 zone.style.setProperty('--city',colors[i])
 const model=models[m.key],{nodes,main,hosting}=model
 const plan=districtPlan(model)
 const labels=Object.fromEntries(Object.values(nodes).map(n=>[n.id,n.name]))
 const ids=Object.keys(plan)
 const planar=graph(m.key)
 const cap=t('Explore','Explorer')
 zone.innerHTML=`<div class="city-stage">
 <div class="city-top"><div><small>${number(i)} / 05　 ·　 ${i<4?'via ':''}${m.company}</small><h2 tabindex="-1">${m.name}</h2></div>
 <div class="map-tabs"><button aria-pressed="true">${cap}</button><button aria-pressed="false">${t('Architecture','Architecture')}</button></div></div>
 <div class="city-grid"><div class="city-view">
 <div class="landscape">${renderCity(i,plan,model)}
 ${ids.map(id=>{const [x,y]=plan[id];return `<button style="left:${x/9.6}%;top:${y/7.2}%" data-place="${id}">${labels[id]}</button>`}).join('')}</div>
 </div><aside class="inspector"><div class="scope-switch"><button type="button" aria-pressed="false">${modeTitle}</button></div>
 <div class="scope-key">${Object.values(nodes).some(n=>n.work.length)?t('Lit buildings show where I contributed.','Les bâtiments éclairés indiquent mes contributions.'):t('No components attributed yet.','Aucun composant attribué à ce stade.')}</div>
 <div class="overview"><small>${t('Project context','Contexte du projet')}</small><p>${m.intro}</p></div>
 ${roleSection(m)}
 <div class="facts" aria-live="polite"></div>
 <a href="#${m.key}">${t('Continue to the project','Découvrir la mission')} ↓</a></aside></div>
 <div class="legend">${t('Select a building　 ·　 Solid lines: logical links　 ·　 Dashes: illustrative paths','Choisis un bâtiment　 ·　 Traits pleins : liens logiques　 ·　 Pointillés : flux indicatifs')}</div>
 </div>`
 const view=zone.querySelector('.city-view')
 const landscape=view.firstElementChild
 view.append(planar.el)
 planar.el.hidden=true
 for(const btn of zone.querySelectorAll('[data-place],[data-node]')){
  const id=btn.dataset.place||btn.dataset.node
  btn.title=[nodes[id].tech,nodes[id].duty,componentText(nodes[id].work)].join(' · ')
  btn.dataset.work=String(nodes[id].work.length>0)
 }
 for(const building of landscape.querySelectorAll('[data-building]'))building.dataset.work=String(nodes[building.dataset.building].work.length>0)
 const toggle=zone.querySelector('.scope-switch button')
 const section=zone.querySelector('.role-section')
 toggle.onclick=()=>{
  const enabled=zone.classList.toggle('show-work')
  toggle.setAttribute('aria-pressed',String(enabled))
  const first=Object.values(nodes).find(n=>n.work.length)
  inspect(enabled&&!nodes[selected].work.length&&first?first.id:selected)
  section.open=enabled
 }
 const tabs=zone.querySelectorAll('.map-tabs button')
 let selected=main,switchMode
 const mode=architecture=>tabs.forEach((b,j)=>{
  const pressed=String(architecture===!!j)
  if(b.getAttribute('aria-pressed')!==pressed)b.setAttribute('aria-pressed',pressed)
 })
 function inspect(id){
  selected=id
  section.open=false
  zone.querySelector('.inspector').scrollTop=0
  const {tech,duty,connections,certainty:level}=nodes[id]
  const relationships=connections.map(e=>'<li style="color:'+e.color+'">'+relation(model,e)+'</li>').join('')
  zone.querySelector('.facts').innerHTML=`<h3>${labels[id]}</h3><strong>${tech}</strong><small>${certainty(level)}</small>${hosting?'<p>'+hosting+'</p>':''}<p>${duty}</p>${componentWork(nodes[id].work)}<ul>${relationships}</ul>${i===1&&id==='E'?'<p>'+t('The two reactors illustrate agent activity. Internal exchanges are conceptual.','Les deux réacteurs illustrent les agents. Les échanges internes sont conceptuels.')+'</p>':''}`
  for(const node of landscape.querySelectorAll('[data-place]'))node.setAttribute('aria-pressed',String(node.dataset.place===id))
  for(const node of landscape.querySelectorAll('.building'))node.classList.toggle('chosen',node.dataset.building===id)
  for(const cable of landscape.querySelectorAll('.cable'))cable.classList.toggle('lit-wire',[cable.dataset.origin,cable.dataset.end].includes(id))
  planar.focus([id])
 }
 tabs.forEach((tab,n)=>tab.onclick=()=>{
  if(switchMode)return switchMode(n)
  mode(!!n)
  landscape.hidden=!!n
  planar.el.hidden=!n
  inspect(selected)
  if(!lightMode&&!document.body.classList.contains("still"))view.animate([{opacity:.32,transform:"perspective(900px) rotateX(10deg) scale(.96)"},{opacity:1,transform:"none"}],{duration:480})
 })
 view.addEventListener('click',e=>{
  const node=e.target.closest('[data-node],[data-place],[data-building]')
  if(node){
   inspect(node.dataset.node||node.dataset.place||node.dataset.building)
   if(node.dataset.node)zone.dataset.focus=selected
   else delete zone.dataset.focus
  }
 })
 inspect(selected)
 const tone=['#47dfea','#ffac45',...colors.slice(2)][i]
 const observer=new IntersectionObserver(async ([entry])=>{
  if(!entry.isIntersecting)return
  observer.disconnect()
  try{
   const {mount}=await import('./flight3d.js')
   switchMode=mount({zone,i,choose:inspect,selected:()=>selected,mode,nodes,links:model.edges,main,hosting,tone,lite:lightMode||innerWidth<761})
   if(switchMode){
    tabs[0].textContent=t('Explore 3D','Explorer 3D')
    zone.querySelector('.legend').textContent=t('Scroll to fly · Select a building · Dashed links are illustrative','Défile pour survoler la cité · Sélectionne un bâtiment · Liaisons en pointillés indicatives')
   }
  }catch(error){console.warn('City overview in 2D',error)}
  const bottom=zone.getBoundingClientRect().bottom
  zone.classList.remove('awaiting-city')
  if(!switchMode&&bottom<=65){
   scrollBy({top:zone.getBoundingClientRect().bottom-bottom,behavior:'instant'})
  }
 },{rootMargin:'110% 0px'})
 observer.observe(zone)
 return zone
}
