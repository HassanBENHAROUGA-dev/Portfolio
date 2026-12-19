import {storyAudio,effect} from './audio.js'
import {roleSection} from './contributions.js'
﻿import {t} from './missions.js'
import {lightMode} from './atlas.js'
import {lunch} from './lunch.js'
const cases=[null,
 [
 ['From plant to grid','De la centrale au réseau','Power plants feed the French transmission grid. Gold lines represent electricity.','Les centrales alimentent le réseau de transport français. Les lignes dorées représentent l’électricité.'],
 ['Demand rises','La demande augmente','High-voltage lines carry energy to cities. Demand fluctuates.','Les lignes à haute tension acheminent l’énergie vers les villes. La demande simulée évolue.'],
 ['BOSS Energy','BOSS Energy','Blue pulses carry measurements, not electricity. Several agents process the readings in real time.','Les impulsions bleues transportent des mesures. Plusieurs agents traitent ces données en temps réel.'],
 ['BOSS Billing','BOSS Billing','Two versions of energy data are compared for the same billing period.','Deux versions des données énergétiques sont comparées sur la même période de facturation.'],
 ['A hidden difference','Un écart invisible au mois','The monthly totals match. At 15-minute intervals, two opposite changes become visible.','Les totaux mensuels sont identiques. Au pas de 15 minutes, deux écarts opposés apparaissent.']
 ],
 [
 ['BELLE · Source','BELLE · Source','A fictional record enters the migration. Interfaces and transformation order are illustrative throughout.','Un dossier fictif entre dans la migration. Les interfaces et l’ordre des transformations restent à confirmer.'],
 ['Document mapping','Transformation du document','An example XSLT mapping renames a field while preserving its value.','Dans cet exemple, XSLT renomme un champ sans changer sa valeur.'],
 ['Java 11 · Spring Boot','Java 11 · Spring Boot','The backend reads the transformed identifier.','Le backend lit l’identifiant transformé.'],
 ['Consistency check','Contrôle de cohérence','The service compares both identifiers. This fictional check illustrates the kind of anomaly a test can catch.','Les identifiants sont comparés. Ce contrôle fictif illustre le type d’anomalie qu’un test peut détecter.'],
 ['Target system','SI cible','The record travels to the target in this illustration of the migration to Arkéa.','Le dossier rejoint la cible dans cette illustration de la migration vers Arkéa.'],
 ['Reconciliation','Rapprochement','One record in, one record out.','Un dossier en entrée et un en sortie.']
 ],
 [
 ['Role selection','Sélection du rôle','A user requests fictional file 01 under the selected role.','Un utilisateur demande à ouvrir le dossier fictif 01 avec ce rôle.'],
 ['Express · RBAC','Express · RBAC','Express checks the role’s read permission before opening the gate.','Express vérifie le droit de lecture du rôle avant d’ouvrir la porte.'],
 ['Access decision','Décision d’accès','Only an authorised role can see the fictional file.','Seul un rôle autorisé peut consulter le dossier fictif.'],
 ['Administrator','Administration','An administrator adjusts read access before the next request.','Un administrateur ajuste le droit de lecture avant la nouvelle demande.'],
 ['Replay','Nouvelle demande','Express checks the updated permission for the same file.','Express contrôle à nouveau le droit de lecture du même dossier.']
 ],
 [
 ['Orbital market','Marché orbital','The customer selects one or more products.','Le client choisit un ou plusieurs produits.'],
 ['Selection','Sélection','The customer reviews the selection.','Le client vérifie sa sélection.'],
 ['Basket','Panier','Angular sends the basket to Spring Cloud Gateway.','Angular transmet le panier à Spring Cloud Gateway.'],
 ['Routing','Routage','The gateway routes to a service. A call to a second service through OpenFeign is illustrative.','La passerelle appelle un service. L’appel au second via OpenFeign est illustratif.'],
 ['Collaborative filtering','Filtrage collaboratif','The engine counts accessories in fictional baskets sharing at least one product.','Le moteur compte les accessoires des paniers fictifs ayant au moins un produit en commun.'],
 ['Often bought together','Souvent achetés ensemble','The store suggests the most frequent missing accessory. The customer can add it or skip it.','La boutique propose l’accessoire absent le plus fréquent. Le client peut accepter ou ignorer la suggestion.']
 ]]
// Accessory ids 3–5 are separate from catalogue ids 0–2.
const samples=[[0,3],[0,2,3],[0,4],[1,4],[1,4],[1,5],[2,5],[2,5],[2,3]]
export function recommend(cart){
 const similar=samples.filter(row=>row.some(id=>id<3&&cart.includes(id)))
 const scores=[3,4,5].filter(id=>!cart.includes(id)).map(id=>({id,count:similar.filter(row=>row.includes(id)).length}))
 return {scores,...scores.sort((a,b)=>b.count-a.count)[0],total:similar.length}
}
export function story(m,i,tone){
 const zone=document.createElement('section')
 zone.id=m.key+'-story'
 zone.className='business'
 zone.style.setProperty('--city',tone)
 const tech='#'+m.key+'-city'
 zone.innerHTML=`<div class="episode">
 <div class="episode-top"><h2 tabindex="-1">${m.name}</h2><nav><b>${t('Story','Métier')}</b><a href="${tech}">Architecture ↗</a></nav></div>
 <div class="episode-view"><div class="scene-key"></div><div class="readout"></div></div>
 <div class="narration"><small>${t('Illustrative scenario · fictional data','Scénario illustratif · données fictives')}</small>
 <div aria-live="polite"><h3></h3><p></p></div><div class="choices"></div>
 <div class="stepper"><button aria-label="${t('Back','Retour')}">←</button><span></span><button aria-label="${t('Next','Suite')}">→</button></div>
 ${roleSection(m)}
 <a href="${tech}">${t('See architecture','Voir l’architecture')} ↓</a></div></div>`
 const get=s=>zone.querySelector(s)
 const labels=[
 [t('Restaurant','Restaurant'),t('Payment','Paiement'),t('Balance','Solde')],
 [t('Power','Électricité'),t('Data','Données'),'Agents'],
 [t('Source','Source'),t('Validation','Validation'),t('Target','Cible')],
 [t('Portal','Portail'),t('Case','Dossier'),t('Admin','Administration')],
 [t('Shop','Boutique'),t('Basket','Panier'),t('Suggestions','Suggestions')]
 ][i]
 if(i===2)get('small').textContent=t('Fictional data · order and interfaces unconfirmed','Données fictives · ordre et interfaces à confirmer')
 get('.scene-key').innerHTML=labels.map(l=>'<span>'+l+'</span>').join('')
 const state={p:0,k:-1,choice:0,permissions:[true,false],original:[true,false],cart:[0],answer:null}
 const still=()=>document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches
 let refresh,raf,visible=false,manual=0
 const names=[t('Headphones','Casque'),t('Camera','Appareil photo'),t('Watch','Montre')]
 const extras=[t('Case','Étui'),t('Lens','Objectif'),t('Strap','Bracelet')]
 const steps=state.steps=i===0?8:cases[i].length
 const meal=i===0?lunch(zone,m,state,()=>{update();refresh?.(true)}):null
 function paint(){
  if(meal)return meal.paint()
  const {k,choice:c}=state

  const [en,fr,a,b]=cases[i][k]
  get('h3').textContent=t(en,fr)
  get('p').textContent=t(a,b)
  get('.stepper span').textContent='0'+(k+1)+' / 0'+steps
  get('.stepper button').disabled=k===0
  let choices=[],detail=''
  if(i===1){
   detail=k<3?'<span class="meter"></span> MW':k===3?'V1 · 840 kWh　 V2 · 840 kWh':'09:00　20 → 24　+4 kWh<br>09:15　24 → 20　−4 kWh<br>Δ = 0 kWh'
  }else if(i===2){
   detail=['BELLE · DEMO-07','ref → id · DEMO-07','Java · id = DEMO-07','DEMO-07 = DEMO-07 ✓','DEMO-07 → Arkéa','1 / 1 · DEMO-07 ✓'][k]
  }else if(i===3){
   const roles=[t('Professional','Professionnel'),t('Visitor','Visiteur')]
   state.access=k===4?state.permissions[c]:state.original[c]
   const decision=state.access?t('Granted','Autorisé'):t('Denied','Refusé')
   if(k===0)choices=[...roles,t('Open file','Ouvrir le dossier')]
   if(k===3)choices=[t('Deny','Refuser'),t('Allow','Autoriser'),t('Retry','Rejouer')]
   detail=roles[c]+' · '+['#01','→ Express · RBAC',decision,'Admin · '+(state.permissions[c]?'✓':'×'),'Express → '+decision][k]
  }else{
   const result=recommend(state.cart)
   state.suggestion=result.id-3
   state.scores=result.scores.map(s=>s.count)
   const item=extras[state.suggestion]
   const basket=state.cart.map(j=>names[j]).join(' + ')
   if(k<2)choices=names
   if(k===5)choices=[t('Add','Ajouter'),t('Skip','Ignorer')]
   detail=[t('Catalogue','Catalogue'),basket,basket+' → Gateway','Gateway → A ⇢ B',result.scores.map(s=>extras[s.id-3]+' × '+s.count).join(' · ')+'<br>'+result.total+t(' similar baskets',' paniers similaires'),
    state.answer===0?basket+' + '+item+' ✓':state.answer===1?basket:basket+' → '+item+' ?'][k]
  }
  get('.readout').innerHTML=detail
  if(i===1)get('.scene-key').innerHTML=(k<3?labels:['V1','V2']).map(l=>'<span>'+l+'</span>').join('')
  get('.narration').scrollTop=0
  const options=get('.choices')
  options.replaceChildren()
  choices.forEach((text,n)=>{
   const btn=document.createElement('button')
   btn.textContent=text
   const pressed=i===3?(k===3?Number(state.permissions[c]):c)===n:k===5?state.answer===n:state.cart.includes(n)
   if(i!==3||n!==2)btn.setAttribute('aria-pressed',String(pressed))
   btn.onclick=()=>{
    if(i===3){
     if(n===2){
      if(k===0)state.original=[...state.permissions]
      return go(k+1)
     }
     if(k===3)state.permissions[c]=!!n
     else {state.choice=n;state.original=[...state.permissions]}
    }else if(k===5)state.answer=n
    else{
     state.answer=null
     if(!state.cart.includes(n))state.cart.push(n)
     else if(state.cart.length>1)state.cart.splice(state.cart.indexOf(n),1)
    }
    effect(i===3?(k===3?'edit':'select'):k===5&&n===0?'basket':'product')
    paint();update();refresh?.(true);options.children[n]?.focus({preventScroll:true})
   }
   options.append(btn)
  })
 }
 function update(){
  raf=0
  const r=zone.getBoundingClientRect()
  if(!visible)return
  const p=still()?manual:Math.min(1,Math.max(0,(56-r.top)/Math.max(1,r.height-get('.episode').offsetHeight)))
  state.p=p
  const k=Math.min(steps-1,Math.floor(p*steps))
  if(k!==state.k){state.k=k;paint();storyAudio(zone,m.key,state)}
  meal?.blend()
  if(i===1&&k<3)get('.meter').textContent=Math.round(360+120*Math.min(1,p*2.5)+14*Math.sin(p*29))
  refresh?.()
 }
 function schedule(){if(!raf&&visible)raf=requestAnimationFrame(update)}
 function go(n){
  if(n>=steps)return get('nav a').click()
  manual=(n+(meal ? (n===1?.37:.65) : .35))/steps
  if(!still())scrollTo({top:scrollY+zone.getBoundingClientRect().top-56+manual*(zone.offsetHeight-get('.episode').offsetHeight),behavior:'instant'})
  update()
 }
 zone.querySelectorAll('.stepper button').forEach((btn,n)=>btn.onclick=()=>go(state.k+(n?1:-1)))
 zone.querySelectorAll('a').forEach(a=>a.onclick=e=>{
  e.preventDefault()
  const dest=document.querySelector(tech)
  history.pushState(null,'',tech)
  dest.scrollIntoView({behavior:'instant'})
  dest.querySelector('h2').focus({preventScroll:true})
 })
 new IntersectionObserver(async ([e])=>{
  visible=e.isIntersecting
  update()
  if(visible&&!refresh){
   try{
    const {businessScene}=await import('./flight3d.js')
    refresh=businessScene({zone,i,tone,state,visible:()=>visible,still,lite:lightMode||innerWidth<761,action:()=>go(Math.min(steps-1,state.k+1))})
    refresh()
   }catch{zone.classList.add('simple-story')}
  }else refresh?.()
 }).observe(zone)
 addEventListener('scroll',schedule,{passive:true})
 addEventListener('resize',schedule)
 new MutationObserver(schedule).observe(document.body,{attributes:true,attributeFilter:['class']})
 return zone
}
