import {t} from './missions.js'
import {lightMode} from './atlas.js'
import {lunch} from './lunch.js'
const cases=[null,
 [
 ['From plant to grid','De la centrale au réseau','Power plants feed the transmission grid. Gold lines represent electricity.','Les centrales alimentent le réseau de transport. Les lignes dorées représentent l’électricité.'],
 ['Demand rises','La demande augmente','High-voltage lines carry energy to cities. Watch the simulated demand change.','Les lignes à haute tension acheminent l’énergie vers les villes. Observe la demande simulée.'],
 ['BOSS Energy','BOSS Energy','Blue pulses carry measurements, not electricity. Several agents process the readings in real time.','Les impulsions bleues transportent des mesures. Plusieurs agents traitent ces données en temps réel.'],
 ['BOSS Billing','BOSS Billing','Two versions of energy data are compared for the same billing period.','Deux versions des données énergétiques sont comparées sur la même période de facturation.'],
 ['A hidden difference','Un écart invisible au mois','The monthly totals match. At 15-minute intervals, two opposite changes become visible.','Les totaux mensuels sont identiques. Au pas de 15 minutes, deux écarts opposés apparaissent.']
 ],
 [
 ['A sample transfer','Un virement fictif','A customer requests a €60 transfer from account A to account B.','Un client demande un virement de 60 € du compte A vers le compte B.'],
 ['Request sent','Demande transmise','The banking service receives the amount and the two account references.','Le service bancaire reçoit le montant et les références des deux comptes.'],
 ['Check the balance','Contrôle du solde','In this example, the service checks that the €240 balance covers the transfer.','Dans cet exemple, le service vérifie que les 240 € disponibles couvrent le virement.'],
 ['Accounts updated','Comptes mis à jour','Account A loses €60 and B gains €60. The combined balance stays at €320.','Le compte A est débité de 60 € et B crédité de 60 €. Le total reste de 320 €.'],
 ['BELLE migration','Migration BELLE','A separate illustration shows records moving to a modernised system and balances being reconciled. The transfer is fictional.','Séquence distincte sur la migration vers Arkéa. Les soldes sont rapprochés entre ancien et nouveau systèmes. Le virement est fictif.']
 ],
 [
 ['A protected space','Un espace protégé','A professional requests access to a fictional case. No personal information is used.','Un professionnel demande à ouvrir un dossier fictif. Aucune donnée personnelle n’est utilisée.'],
 ['Check permissions','Vérification des droits','Choose a role. The gateway checks whether it can open the case.','Choisis un rôle. Le portail vérifie si ce rôle peut ouvrir le dossier.'],
 ['Inside the case','Accès au dossier','The professional can view the summary. A visitor stays outside the secure area.','Le professionnel peut lire la synthèse. Le visiteur reste à l’extérieur de la zone protégée.'],
 ['Configure access','Configurer les accès','An administrator can enable or disable access to the calendar for professionals.','Un administrateur peut ouvrir ou fermer l’accès au calendrier pour les professionnels.'],
 ['Access by role','Accès selon le rôle','The portal applies the current permissions. Switch roles to see the difference.','Le portail applique les droits en vigueur. Change de rôle pour observer la différence.']
 ],
 [
 ['Orbital market','Marché orbital','Browse the storefront and choose an item.','Explore la vitrine et choisis un article.'],
 ['Product selected','Article sélectionné','One item is selected. Try another product to change the recommendation.','Un article est sélectionné. Essaie un autre produit pour modifier la recommandation.'],
 ['In the basket','Dans le panier','The shopper adds one item to the basket.','Le client ajoute un exemplaire de l’article à son panier.'],
 ['Order created','Commande créée','The shop records a fictional order and confirms the item.','La boutique enregistre une commande fictive et confirme l’article.'],
 ['Often bought together','Souvent achetés ensemble','Two sample baskets contain the same item. Their shared companion becomes the suggestion.','Deux paniers fictifs contiennent cet article. Le produit acheté avec lui dans les deux paniers est proposé.']
 ]]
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
 <a href="${tech}">${t('See architecture','Voir l’architecture')} ↓</a></div></div>`
 const get=s=>zone.querySelector(s)
 const labels=[
 [t('Restaurant','Restaurant'),t('Payment','Paiement'),t('Balance','Solde')],
 [t('Power','Électricité'),t('Data','Données')],
 [t('Source','Source'),t('Validation','Validation'),t('Target','Cible')],
 [t('Portal','Portail'),t('Case','Dossier'),t('Admin','Administration')],
 [t('Shop','Boutique'),t('Basket','Panier'),t('Suggestions','Suggestions')]
 ][i]
 get('.scene-key').innerHTML=labels.map(l=>'<span>'+l+'</span>').join('')
 const state={p:0,k:-1,choice:0,calendar:false}
 const still=()=>document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches
 let refresh,raf,visible=false,manual=0
 const names=[t('Headphones','Casque'),t('Camera','Appareil photo'),t('Watch','Montre')]
 const extras=[t('Case','Étui'),t('Lens','Objectif'),t('Strap','Bracelet')]
 const steps=i===0?8:5
 const meal=i===0?lunch(zone,m,state,()=>{update();refresh?.(true)}):null
 function paint(){
  if(meal)return meal.paint()
  const {k,choice:c,calendar}=state

  const [en,fr,a,b]=cases[i][k]
  get('h3').textContent=t(en,fr)
  get('p').textContent=t(a,b)
  get('.stepper span').textContent='0'+(k+1)+' / 05'
  get('.stepper button').disabled=k===0
  let choices=[],detail=''
  if(i===1){
   detail=k<3?'<span class="meter"></span> MW':k===3?'V1 · 840 kWh　 V2 · 840 kWh':'09:00　20 → 24　+4 kWh<br>09:15　24 → 20　−4 kWh'
  }else if(i===2){
   detail=['A · 240 €　 B · 80 €','A　→ 60 € →　B','240 € ≥ 60 €　✓','A · 180 €　 B · 140 €','320 €　→　320 €　✓'][k]
  }else if(i===3){
   if(k===3)choices=[t('Disable','Fermer'),t('Enable','Ouvrir')]
   else if(k>0)choices=[t('Professional','Professionnel'),t('Visitor','Visiteur')]
   detail=k===0?t('Case','Dossier')+' #01':k===3?t('Calendar','Calendrier')+(calendar?' ✓':' ×'):c?t('Access denied','Accès refusé'):t('Summary ✓','Synthèse ✓')+(k===4&&calendar?t(' · Calendar ✓',' · Calendrier ✓'):'')
  }else{
   if(k<2)choices=names
   detail=k===4?'2 × ('+names[c]+' + '+extras[c]+') → '+extras[c]:[t('Catalogue','Catalogue'),names[c], '1 × '+names[c],'✓ #01 · '+names[c]][k]
  }
  get('.readout').innerHTML=detail
  get('.narration').scrollTop=0
  const options=get('.choices')
  options.replaceChildren()
  choices.forEach((text,n)=>{
   const btn=document.createElement('button')
   btn.textContent=text
   btn.setAttribute('aria-pressed',String((i===3&&k===3?Number(calendar):c)===n))
   btn.onclick=()=>{
    if(i===3&&k===3)state.calendar=!!n
    else state.choice=n
    paint();update();options.children[n]?.focus({preventScroll:true})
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
  if(k!==state.k){state.k=k;paint()}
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
