const fr=document.documentElement.lang==='fr'
const t=(a,b)=>fr?b:a
const basics=[
 [t('Which HTTP method usually creates an order in a collection?','Quelle méthode HTTP sert généralement à créer une commande dans une collection ?'),['GET','POST','HEAD'],1,t('POST submits data to a resource, such as /orders.','POST envoie des données à une ressource comme /orders.')],
 [t('Which React hook stores local component state?','Quel hook React gère un état local ?'),['useState','useEffect','useMemo'],0,t('useState returns the current value and a setter.','useState fournit la valeur actuelle et une fonction pour la modifier.')],
 [t('Which Spring annotation marks a REST controller?','Quelle annotation Spring désigne un contrôleur REST ?'),['@Entity','@Service','@RestController'],2,t('@RestController writes return values directly to the response body.','Avec @RestController, les valeurs retournées sont écrites dans le corps de la réponse.')],
 [t('Which SQL clause filters groups after aggregation?','Quelle clause SQL filtre les groupes après agrégation ?'),['WHERE','HAVING','ORDER BY'],1,t('HAVING COUNT(*) > 1 keeps groups with multiple rows.','HAVING COUNT(*) > 1 conserve les groupes de plusieurs lignes.')],
 [t('Where does Kafka preserve record order?','À quel niveau Kafka conserve-t-il l’ordre des messages ?'),[t('Within a partition','Dans une partition'),t('Across all topics','Sur tous les topics'),t('Across all partitions','Sur toutes les partitions')],0,t('Offsets define the order of records inside a single partition.','Les offsets définissent l’ordre des messages dans une même partition.')]
]
const advanced=[
 [t('Which Angular operator cancels the previous HTTP subscription on a new search?','Quel opérateur RxJS annule la souscription HTTP précédente lors d’une nouvelle recherche Angular ?'),['mergeMap','concatMap','switchMap'],2,t('switchMap unsubscribes from the previous inner stream.','switchMap se désabonne du flux interne précédent.')],
 [t('What prevents a retried Kafka event from charging twice?','Comment éviter une double facturation lors du rejeu d’un événement Kafka ?'),[t('An idempotency key','Une clé d’idempotence'),'GZIP','Round robin'],0,t('Store the unique key atomically with the operation.','Enregistre la clé unique et l’opération dans la même transaction.')],
 [t('Which Java interface represents a function that returns a boolean?','Quelle interface Java représente un test qui renvoie un booléen ?'),['Consumer<T>','Predicate<T>','Supplier<T>'],1,t('Predicate.test takes a value and returns a boolean.','Predicate.test prend une valeur et renvoie un booléen.')],
 [t('In Oracle, what does ROLLBACK TO a savepoint undo?','Dans Oracle, que fait ROLLBACK TO sur un point de sauvegarde ?'),[t('Drops all tables','Supprime les tables'),t('Reverts committed transactions','Annule les transactions validées'),t('Undoes changes since that point','Annule les modifications depuis ce point')],2,t('Earlier changes remain in the transaction.','Les changements antérieurs restent dans la transaction.')],
 [t('When should an agent harness check permission for a tool call?','Quand un agent harness doit-il contrôler les droits d’un appel d’outil ?'),[t('Before execution','Avant l’exécution'),t('After execution','Après l’exécution'),t('Only when training','Seulement à l’entraînement')],0,t('The harness can block the action or ask for approval.','Le harness peut bloquer l’action ou demander une validation.')]
]
let questions
const dialog=document.createElement('dialog')
dialog.setAttribute('aria-labelledby','question')
document.body.append(dialog)
let index,score
function show(){
 const q=questions[index]
 dialog.innerHTML=`<button class="close" aria-label="${t('Close','Fermer')}">×</button>
 <small>TECH QUIZ &nbsp; / &nbsp; ${q?index+1:score} / 5</small>
 <h2 tabindex="-1" id="question"></h2><div class="answers"></div>
 <p role="status"></p><button class="next"></button>`
 const heading=dialog.querySelector('h2'), next=dialog.querySelector('.next')
 dialog.querySelector('.close').onclick=()=>dialog.close()
 heading.textContent=q?q[0]:t('Your score','Ton score')+' · '+score+'/5'
 next.hidden=!!q
 next.textContent=!q?t('Play again','Rejouer'):index===4?t('See score','Voir le score'):t('Next question','Question suivante')
 next.onclick=()=>{if(!q)return choose();index++;show()}
 q?.[1].forEach((label,i)=>{
   const button=document.createElement('button')
   button.className='answer'
   button.textContent=label
   dialog.querySelector('.answers').append(button)
   button.onclick=()=>{
     const correct=i===q[2]
     if(correct)score++
     else button.classList.add('wrong')
     const answers=dialog.querySelectorAll('.answer')
     answers.forEach(a=>a.disabled=true)
     answers[q[2]].classList.add('right')
     dialog.querySelector('p').textContent=(correct?t('Correct! ','Bravo ! '):t('Answer: ','Réponse : ')+q[1][q[2]]+'. ')+q[3]
     next.hidden=false
     next.focus()
   }
 })
 if(!dialog.open)dialog.showModal()
 heading.focus()
}
function choose(){
 dialog.innerHTML=`<button class="close" aria-label="${t('Close','Fermer')}">×</button><small>TECH QUIZ / 05</small>
 <h2 id="question">${t('Choose a level','Choisis un niveau')}</h2>`
 dialog.querySelector('.close').onclick=()=>dialog.close()
 for(const [label,bank] of [[t('Fundamentals','Fondamentaux'),basics],[t('Advanced','Avancé'),advanced]]){
   const button=document.createElement('button')
   button.className='answer'
   button.textContent=label
   button.onclick=()=>{questions=bank;index=score=0;show()}
   dialog.append(button)
 }
 if(!dialog.open)dialog.showModal()
 dialog.querySelector('.answer').focus()
}
document.querySelector('.quiz').onclick=choose
