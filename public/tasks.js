import {effect} from './audio.js'
﻿import {t} from './missions.js'
import {graph} from './graphs.js'

export function task(key){
 const box=document.createElement('div')
 box.className='demo'
 const diagram={fix:'bank',scope:'scope',agents:'agents',billing:'billing',rights:'access',discovery:'commerce'}[key]
 const network=diagram?graph(diagram):null
 const choices=document.createElement('div')
 choices.className='variants'
 const screen=document.createElement('div')
 screen.className='sample'
 const message=document.createElement('output')
 const controls=document.createElement('div')
 controls.className='playback'
 const play=document.createElement('button'),next=document.createElement('button')
 next.textContent='→'
 next.setAttribute('aria-label',t('Next step','Étape suivante'))
 play.title=t('Play or pause','Lecture ou pause')
 controls.append(play,next)
 if(network){
   box.append(network.el)
   network.el.querySelector('.network').addEventListener('click',()=>stop(),true)
 }
 box.append(choices,screen,message,controls)
 let option=0,index=0,timer,steps=[]
 const options={
  scope:['01','02'],billing:[t('Month','Mois'),'15 min'],
  rights:[t('Reader','Lecture'),'Admin',t('Edit roles','Gérer les rôles')],
  fix:['Migration',t('Before fix','Avant'),t('After fix','Après')],
  recommend:['A','B']
 }[key]||[]
 function prepare(){
   const x=option?'02':'01'
   const yes=t('Allowed','Autorisé'),no=t('Denied','Refusé')
   switch(key){
    case 'scope':return [
     ['F'+(option+1),t('One React application starts a request.','Une application React lance une requête.')],
     ['F'+(option+1)+' S'+(option+1),t('Illustrative API call to service ','Exemple d’appel API au service ')+x],
     ['S'+(option+1)+' D'+(option+1),t('Only its own database is involved.','Seule sa base dédiée est utilisée.')]
    ]
    case 'agents':return [
     ['IN E',t('Incoming measurements enter the model.','Le modèle reçoit les mesures.')],
     ['E A',t('Several agents contribute to real-time calculations.','Plusieurs agents participent au calcul en temps réel.')],
     ['A R',t('The calculated results become available.','Les résultats calculés sont disponibles.')],
     ['R',t('The gateway exposes the results to the interface.','La passerelle expose les résultats à l’interface.')]
    ]
    case 'billing':return [
     ['V',t('Two versions cover the same month.','Deux versions couvrent le même mois.')],
     ['V C',t('Subtract V1 from V2 for each interval.','Calculer V2 moins V1 pour chaque intervalle.')],
     [option?'C Q':'C M',option?t('Two intervals differ by equal and opposite amounts.','Deux intervalles présentent des écarts opposés.'):t('The two changes cancel out over the month.','Les deux écarts se compensent sur le mois.')],
     [option?'Q':'M',t('The Angular view displays the selected resolution.','Angular affiche le niveau de détail choisi.')]
    ]
    case 'rights':return option===2?[
     ['A ADM',t('The administrator selects a role in Angular.','L’administrateur choisit un rôle dans Angular.')],
     ['ADM API',t('The administration screen submits a permission change.','L’écran d’administration envoie la modification des droits.')],
     ['API MG',t('Express updates the selected role.','Express met à jour le rôle sélectionné.')]
    ]:[
     [option?'A ADM':'U UI',t('Request access to permission settings.','Demande d’accès à la gestion des droits.')],
     [option?'ADM API':'UI API',t('Angular submits the action to the Express API.','Angular transmet l’action à l’API Express.')],
     ['API RB',t('The API checks the role. ','L’API contrôle le rôle. ')+(option?yes:no)]
    ]
    case 'discovery':return [
     ['U F',t('A customer opens the storefront.','Un client ouvre la boutique.')],
     ['F G',t('Angular sends a request to the gateway.','Angular envoie une requête à la passerelle.')],
     ['G S1',t('The gateway routes it to service A.','La passerelle la dirige vers le service A.')],
     ['S1 E',t('Service A looks up B through Eureka.','A recherche B auprès d’Eureka.')],
     ['S1 S2',t('OpenFeign calls service B.','OpenFeign appelle le service B.')]
    ]
    case 'fix':return option===0?[
     ['S B',t('Example migration path from the source to a Java service.','Exemple de migration du SI source vers un service Java.')],
     ['X B',t('XSLT transforms the data for the service.','XSLT transforme les données pour le service.')],
     ['B D',t('The service exchanges data with Oracle.','Le service échange des données avec Oracle.')],
     ['B T',t('Spring Boot sends the result to the target system.','Spring Boot transmet le résultat au SI cible.')]
    ]:[
     ['S B',t('Example rule: reject an incomplete request.','Règle fictive : refuser une demande incomplète.'),'request → { id: null }'],
     ['B',t('Compare expected and observed responses.','Comparer la réponse attendue à la réponse reçue.'),'Spring Boot → '+(option===2?'400':'200')],
     ['B',option===2?t('The corrected response matches the rule.','La réponse corrigée respecte la règle.'):t('The service accepted invalid data. Try the corrected version.','Le service accepte des données invalides. Essaie la version corrigée.'),option===2?'400 = 400  ✓':'200 ≠ 400']
    ]
    case 'recommend':return [
     ['',t('Start with a fictional basket.','Partir d’un panier fictif.'),option?'B • C':'A • B'],
     ['',t('Find a basket with shared items.','Rechercher un panier avec des articles communs.'),option?'B • C • D':'A • B • C'],
     ['',t('Suggest the item the first basket lacks.','Proposer l’article absent du premier panier.'),option?'→ D':'→ C']
    ]
   }
 }
 function paint(){
   const [ids,caption,value]=steps[index]
   if(key==='discovery'&&index>=3&&box.closest('.frame')?.classList.contains('show'))effect(index===3?'discover':'send')
   if(network){
    network.focus(ids.split(' '))
    network.output.textContent=(index+1)+' / '+steps.length+' · '+caption
   }else{
    message.textContent=(index+1)+' / '+steps.length+' · '+caption
    screen.innerHTML=steps.map((s,i)=>`<div class="${i===index?'current':''}">${s[2]}</div>`).join('')
   }
   if(key==='agents')screen.innerHTML='<div class="readings">'+[12,18,14,24,16,19,23,17].slice(0,2+index*2).map(v=>'<i style="height:'+v+'px"></i>').join('')+' '+[18,24,19,17][index]+' MW</div>'
   if(key==='recommend')screen.innerHTML='<div class="shelf">'+(index===0?(option?'BC':'AB'):(option?'BCD':'ABC')).split('').map((v,j)=>'<span class="'+(j===2&&index===2?'suggested':'')+'">'+(j===2&&index===2?'★ ':'')+v+'</span>').join('')+'</div>'
   if(key==='fix')screen.textContent=value||''
   if(key==='billing'){
    const rows=option?[['09:00',20,24],['09:15',24,20]]:[[t('Month','Mois'),840,840]]
    screen.innerHTML='<div>kWh　 V1　 V2　 Δ</div>'+rows.map(([label,a,b])=>`<div>${label}　 ${a}　 ${b}　 <b>${b>a?'+':''}${b-a}</b></div>`).join('')
   }
   if(key==='rights')screen.textContent=index===2?(option?'✓ '+t('Allowed','Autorisé'):'× '+t('Denied','Refusé')):'…'
   box.querySelectorAll('.variants button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===option)))
 }
 function stop(){
   clearInterval(timer)
   timer=null
   play.textContent='▶ '+t('Play','Lire')
 }
 function start(){
   stop()
   index=0
   steps=prepare()
   paint()
  if(document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches)return
   run()
 }
 function run(){
   play.textContent='Ⅱ Pause'
   timer=setInterval(()=>{
    index++
    paint()
    if(index>=steps.length-1)stop()
   },2400)
 }
 play.onclick=()=>{
  if(timer)return stop()
  if(index===steps.length-1){index=0;paint()}
  run()
 }
 next.onclick=()=>{stop();index=(index+1)%steps.length;paint()}
 options.forEach((name,i)=>{
  const b=document.createElement('button')
  b.textContent=name
  b.onclick=()=>{option=i;start()}
  choices.append(b)
 })
 if(['agents','fix','billing','rights','recommend'].includes(key)){
   const note=document.createElement('small')
   note.textContent=t('Fictional example','Exemple fictif')
   box.append(note)
 }
 steps=prepare()
 paint()
 stop()
 return {el:box,start,stop}
}
