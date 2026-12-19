import {componentText} from './contributions.js'
import {projection,kinds,certainty,relation} from './topology.js'
import {t} from './missions.js'

// Coordinates include the actual button bounds in the SVG coordinate system.
function pathFor({a,b,type},boxes,index){
 const {x,y,w}=boxes[a],{x:u,y:v,w:r}=boxes[b]
 const side=Math.sign(u-x),dir=Math.sign(v-y)
 const shift=type==='response'?10:type==='http'?-10:0
 if(!dir)return 'M'+(x+side*w)+' '+(y+shift)+'H'+(u-side*r)
 const start=x+shift+(u-x)*.14,end=u+shift+(x-u)*.14
 const lane=(y+v)/2+(index%4-1.5)*3+shift*.65
 return 'M'+start+' '+(y+dir*29)+'V' +lane+'H'+end+'V'+(v-dir*29)
}
export function graph(key){
 const model=projection(key),{rows,nodes,edges,hosting}=model
 const el=document.createElement('div')
 el.className='scheme'
 const boxes={},h=rows.length*100
 const bounds=hosting?'<div class="host-frame" style="top:'+(100*rows.findIndex(row=>nodes[row[0]].hosted)/rows.length)+'%"></div>':''
 const parts=rows.map((row,i)=>row.map((id,j)=>{
  const x=(j+.5)*600/row.length,y=i*100+50,w=Math.min(128,260/row.length)
  boxes[id]={x,y,w}
  return `<button data-node="${id}" style="left:${x/6}%;top:${100*y/h}%;width:${w/3}%;height:${5800/h}%;--i:${i};font-size:clamp(10px,1.42vw,15px);line-height:1.04;padding:1px;overflow-wrap:anywhere" title="${nodes[id].tech} · ${nodes[id].duty} · ${componentText(nodes[id].work)}" aria-pressed="false">${nodes[id].name}</button>`
 }).join('')).join('')
 const paths=edges.map((edge,j)=>{
  const {a,b,type,color,dotted,approx}=edge
  const path=pathFor(edge,boxes,j)
  return `<g data-from="${a}" data-to="${b}" data-type="${type}" class="${approx?'provisional':''}">
   <title>${relation(model,edge)}</title>
   <path style="stroke:${color};stroke-width:${type==='response'?1.5:3};stroke-dasharray:${type==='discovery'?'2 5':dotted?'6 5':'none'}" d="${path}"/>
   <path class="packet" style="stroke:${color};stroke-dasharray:3 125" d="${path}"/></g>`
 }).join('')
 const legend=[...new Set(edges.map(e=>e.type))].map(k=>{
  const label=(k==='discovery'?'┈ ':'→ ')+kinds[k][1]
  return '<span style="color:'+kinds[k][0]+'">'+label+'</span>'
 }).join('　')
 el.innerHTML=`<div class="network" style="--rows:${rows.length};height:clamp(${rows.length*52}px,${Math.min(56,rows.length*11)}svh,570px);" >${bounds}<svg aria-hidden="true" viewBox="0 0 600 ${h}" preserveAspectRatio="none">${paths}</svg>${parts}</div>
 <div class="keyline" style="line-height:1.45;white-space:normal">${hosting?'▢ '+hosting+'　':''}${legend}${edges.some(e=>e.approx)?'　┄ '+t('Illustrative','Illustratif'):''}</div>
 <output></output>`
 for(const path of el.querySelectorAll('g path:first-of-type')){
  const length=path.getTotalLength()
  const a=path.getPointAtLength(length-7),b=path.getPointAtLength(length)
  const angle=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI
  const arrow=document.createElementNS('http://www.w3.org/2000/svg','polygon')
  arrow.setAttribute('points','-6,-6 7,0 -6,6')
  arrow.setAttribute('transform','translate('+a.x+' '+a.y+') rotate('+angle+')')
  arrow.setAttribute('fill',path.style.stroke)
  path.parentNode.append(arrow)
 }
 const buttons=el.querySelectorAll('button')
 const output=el.querySelector('output')
 function focus(ids){
  buttons.forEach(b=>{
   const hit=ids.includes(b.dataset.node)
   b.setAttribute('aria-pressed',String(hit))
   b.style.opacity=!ids.length||hit?'1':'.72'
  })
  el.querySelectorAll('g').forEach(g=>{
   const hit=ids.length===1?ids.includes(g.dataset.from)||ids.includes(g.dataset.to):ids.includes(g.dataset.from)&&ids.includes(g.dataset.to)
   g.classList.toggle('highlight',hit)
   g.classList.toggle('muted',ids.length>0&&!hit)
  })
 }
 buttons.forEach(btn=>btn.onclick=()=>{
  const id=btn.dataset.node,n=nodes[id]
  const clear=btn.getAttribute('aria-pressed')==='true'&&!!output.dataset.selected
  focus(clear?[]:[id])
  output.dataset.selected=clear?'':id
  output.textContent=clear?'':[n.tech,certainty(n.certainty),n.duty,componentText(n.work),...edges.filter(e=>n.connections.includes(e)).map(e=>relation(model,e))].join(' · ')
 })
 return {el,focus,output}
}
export function stack(layers){
 const wrap=document.createElement('div')
 wrap.className='layers'
 wrap.innerHTML=layers.map((layer,i)=>`<div style="--i:${i}">${layer.split(' · ').map(s=>'<span>'+s+'</span>').join('')}</div>`).join('')
 return wrap
}
