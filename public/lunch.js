import {storyAudio,effect} from './audio.js'
import {componentText} from './contributions.js'
﻿import {t} from './missions.js'
import {graph} from './graphs.js'
import {models} from './topology.js'

export function lunch(zone,m,state,redraw){
 const get=q=>zone.querySelector(q)
 zone.classList.add('lunch')
 get('h2').textContent=m.name+' · via '+m.company
 get('.narration small').textContent=t('Fictional payment · internal route unconfirmed','Paiement fictif · circuit interne à confirmer')
 const diagram=graph(m.key)
 const view=get('.episode-view')
 view.append(diagram.el)
 const explain=get('.narration p')
 const options=get('.choices')
 const role=document.createElement('div')
 role.className='component-role'
 options.after(role)
 diagram.el.addEventListener('click',e=>{
  const id=e.target.closest('[data-node]')?.dataset.node
  if(!id)return
  const {tech,duty}=models[m.key].nodes[id]
  role.textContent=tech+' · '+duty+' · '+componentText(models[m.key].nodes[id].work)
 })
 Object.assign(state,{declined:false,restaurant:0,price:12,credit:42})
 function paint(){
  const {k,declined,restaurant}=state
  const price=state.price=restaurant?16:12
  const credit=state.credit=declined?8:42
  const after=declined?credit:credit-price
  const venue=restaurant?'Nova':'Luna'
  const dish=restaurant?t('Pasta','Pâtes'):t('Salad','Salade')
  const outcome=declined?t('Insufficient funds','Solde insuffisant'):t('Payment accepted','Paiement accepté')
  const copy=[
   [t('Lunch allowance','Le budget déjeuner'),t('An employer credits employees’ digital meal cards.','Une entreprise crédite les cartes numériques de ses salariés en titres-restaurant.'),t('Credit','Crédit')+' +'+credit+' €'],
   [t('Lunch break','Pause déjeuner'),t('On the way to lunch, the employee checks the balance on a phone. Nearby partner restaurants light up.','En chemin, le salarié consulte son solde sur son téléphone. Les restaurants partenaires s’illuminent.'),t('Balance','Solde')+' · '+credit+' €'],
   [t('Where to eat?','Où déjeuner ?'),t('The employee picks a partner restaurant and orders lunch.','Le salarié choisit un restaurant partenaire et commande son repas.'),venue+' · '+dish+' · '+price+' €'],
   [t('Tap to pay','Paiement sans contact'),t('The employee holds the card near the reader.','Le salarié approche sa carte du terminal.'),credit+' €　→　'+price+' €'],
   [t('Across the city','À travers la cité'),t('The reader sends the payment request to a processing centre. The light traces an illustrative route.','Le terminal transmet la demande au centre de traitement. La lumière montre un trajet illustratif.'),venue+'　→　'+price+' €'],
   [t('Checking the request','Vérification du paiement'),t('The meal and restaurant meet the conditions in this example. The centre checks the available balance.','Le repas et le restaurant remplissent les conditions de cet exemple. Le centre vérifie le solde disponible.'),credit+' € '+(declined?'<':'≥')+' '+price+' €'],
   [outcome,declined?t('The terminal turns red. The purchase is declined and the balance stays unchanged.','Le terminal devient rouge. Le paiement est refusé et le solde reste intact.'):t('The terminal turns green. The restaurant receives confirmation and the meal is deducted.','Le terminal passe au vert. Le commerçant reçoit la confirmation et le repas est débité.'),t('Balance','Solde')+' · '+credit+' € → '+after+' €'],
   [t('Inside the platform','Sous la ville'),t('The platform includes four React apps, nine Spring Boot services and their dedicated databases. Dashed paths are illustrative. This diagram does not specify the payment implementation.','La plateforme comprend 4 applications React, 9 services Spring Boot et leurs bases dédiées. Les pointillés sont indicatifs. Le circuit réel du paiement reste à confirmer.'),'']
  ][k]
  get('h3').textContent=copy[0]
  explain.textContent=copy[1]
  get('.readout').textContent=copy[2]
  get('.scene-key').textContent=[t('Office district','Quartier des bureaux'),t('Partner restaurants','Restaurants partenaires'),venue,venue,t('Payment request','Demande de paiement'),t('Processing centre','Centre de traitement'),venue,''][k]
  get('.stepper span').textContent='0'+(k+1)+' / 08'
  get('.stepper button').disabled=k===0
  role.hidden=k!==7
  options.replaceChildren()
  const labels=k===2?[t('Luna · Salad','Luna · Salade')+' 12 €',t('Nova · Pasta','Nova · Pâtes')+' 16 €']:k>=3&&k<=6?[t('Accepted','Accepté')+' · 42 €',t('Insufficient funds','Solde insuffisant')+' · 8 €']:[]
  labels.forEach((text,n)=>{
   const button=document.createElement('button')
   button.textContent=text
   button.setAttribute('aria-pressed',String((k===2?restaurant:Number(declined))===n))
   button.onclick=()=>{
    if(k===2)state.restaurant=n
    else state.declined=!!n
    paint();redraw()
    if(k===6)storyAudio(zone,m.key,state)
    else effect('select')
    options.children[n].focus({preventScroll:true})
   }
   options.append(button)
  })
  get('.narration').scrollTop=0
 }
 function blend(){
  const u=Math.min(1,Math.max(0,(state.p*8-7.03)/.49))
  diagram.el.style.opacity=u
  diagram.el.style.transform='scale('+(.84+.16*u)+')'
  diagram.el.inert=u<.45
  diagram.el.style.visibility=u===0?'hidden':'visible'
  view.style.setProperty('--fade',1-u*.92)
 }
 return {paint,blend}
}
