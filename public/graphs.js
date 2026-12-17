import links from './topology.js'
import {t,maps} from './missions.js'
const words={
 O:t('Consulting employer','Employeur du consultant'),P:t('Client assignment','Client de la mission'),
 F:t('Application interface','Interface applicative'),K:t('Deployment environment','Environnement de déploiement'),
 S1:t('Example backend service','Exemple de service backend'),S2:t('Second example service','Deuxième service illustratif'),
 S3:t('Remaining Spring Boot services','Autres services Spring Boot'),
 D1:t('Storage owned by A','Données propres à A'),D2:t('Storage owned by B','Données propres à B'),D3:t('One database per service','Une base par service'),
 UI:t('Business interface','Interface métier'),G:t('Routes requests','Achemine les requêtes'),
 E:t('Real-time multi-agent calculations','Calculs multi-agents en temps réel'),B:t('Compare billing versions','Comparer les versions de facturation'),
 DB:t('Business data','Données métier'),H:t('Long-term archive','Archivage définitif'),J:t('Event traceability','Traçabilité des événements'),
 X:t('Data transformations','Transformation des données'),API:t('Handles API requests','Traite les appels API'),
 RB:t('Checks assigned permissions','Vérifie les droits attribués'),SEC:t('Authentication and access control','Authentification et contrôle d’accès'),
 V:t('Two versions of the same period','Deux versions de la même période'),Q:t('Quarter-hour comparison','Comparaison au quart d’heure'),
 M:t('Monthly comparison','Comparaison mensuelle')
}
const details={
 energy:{K:t('Asynchronous events','Événements asynchrones')},
 agents:{G:t('Access to results','Accès aux résultats')},
 bank:{B:t('Business rules in Java','Règles métier en Java'),D:t('Data environment','Environnement de données')},
 commerce:{E:t('Service discovery','Découverte de services'),R:t('Collaborative filtering','Filtrage collaboratif'),P:t('Reporting dashboard','Tableau de bord décisionnel')},
 access:{D:t('Application container','Conteneur applicatif')}
}
export function graph(key){
 const el=document.createElement('div')
 el.className='scheme'
 const rows=maps[key],labels=Object.assign({},...rows),coords={}
 const h=rows.length*118
 const parts=rows.map((row,i)=>{
  const ids=Object.keys(row)
  return ids.map((id,j)=>{
   const x=(j+.5)*600/ids.length,y=i*118+59
   coords[id]=[x,y,ids.length]
   return `<button data-node="${id}" style="left:${x/6}%;top:${100*y/h}%;width:${ids.length===3?27:39}%;--i:${i}" aria-pressed="false">${row[id]}</button>`
  }).join('')
 }).join('')
 const paths=links[key].map(([a,b,dash])=>{
   const [x,y,n]=coords[a],[u,v]=coords[b],mid=(y+v)/2
   const gap=(n===3?81:117)*Math.sign(u-x)
   let path
   if(y===v){
    path=Math.abs(u-x)>350?`M${x} ${y}v48H${u}V${v}`:`M${x+gap} ${y}H${u-gap}`
   }else{
    const split=key==='access'&&a==='UI'?(dash?19:-19):0
    const off=(u-x)*.12+split
    path=`M${x+off} ${y}C${x+off} ${mid+12} ${u-off} ${mid-12} ${u-off} ${v}`
   }
   return `<g data-from="${a}" data-to="${b}" class="${dash?'provisional':''}"><path d="${path}"/><path class="packet" d="${path}"/></g>`
 }).join('')
 el.innerHTML=`<div class="network" style="--rows:${rows.length}"><svg aria-hidden="true" viewBox="0 0 600 ${h}" preserveAspectRatio="none">${paths}</svg>${parts}</div>
 <div class="keyline">━ ${t('Logical link','Lien logique')}　┄ ${t('Illustrative','Indicatif')}</div>
 <output>${t('Select a component to inspect its connections.','Sélectionne un composant pour voir ses liaisons.')}</output>`
 for(const path of el.querySelectorAll('g path:first-child')){
   const middle=path.getTotalLength()*.5
   const a=path.getPointAtLength(middle-1),b=path.getPointAtLength(middle+1)
   const angle=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI
   const arrow=document.createElementNS('http://www.w3.org/2000/svg','polygon')
   arrow.setAttribute('points','-6,-6 7,0 -6,6')
   arrow.setAttribute('transform','translate('+a.x+' '+a.y+') rotate('+angle+')')
   arrow.setAttribute('fill','var(--accent)')
   path.parentNode.append(arrow)
 }
 const buttons=el.querySelectorAll('button')
 const output=el.querySelector('output')
 function focus(ids){
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(ids.includes(b.dataset.node))))
  el.querySelectorAll('g').forEach(g=>{
    const hit=ids.length===1?ids.includes(g.dataset.from)||ids.includes(g.dataset.to):ids.includes(g.dataset.from)&&ids.includes(g.dataset.to)
    g.classList.toggle('highlight',hit)
    g.classList.toggle('muted',ids.length>0&&!hit)
  })
 }
 buttons.forEach(btn=>btn.onclick=()=>{
   const id=btn.dataset.node
   const selected=btn.getAttribute('aria-pressed')==='true'&&output.textContent.includes('→')
   focus(selected?[]:[id])
   const list=links[key].filter(([a,b])=>a===id||b===id).map(([a,b,d])=>(d?'┄ ':'')+labels[a]+' → '+labels[b])
   const info=details[key]?.[id]||words[id]||labels[id]
   output.textContent=selected?t('Select a component','Sélectionne un composant'):info+' · '+list.join(' / ')
 })
 return {el,focus,output}
}
export function stack(layers){
 const wrap=document.createElement('div')
 wrap.className='layers'
 wrap.innerHTML=layers.map((layer,i)=>`<div style="--i:${i}">${layer.split(' · ').map(s=>'<span>'+s+'</span>').join('')}</div>`).join('')
 return wrap
}
