import {contributions} from './contributions.js'
﻿import {t} from './missions.js'
const business=t('Business system','Système métier')
const micro=['Spring Boot',t('An illustrative commerce service in the distributed application.','Exemple de service marchand de l’application distribuée.')]

export const kinds={
 http:['#54aeff','HTTP / REST'],response:['#83c8ff',t('Response','Réponse')],
 event:['#ff953e',t('Event','Événement')],data:['#45e490',t('Storage','Stockage')],
 discovery:['#c98bff',t('Discovery','Découverte')],logical:['#ced7e5',t('Logical','Logique')]
}
export const models={}
function project(key,main,hosting='',hostRow=0){
 const nodes={},edges=[],rows=[]
 models[key]={nodes,edges,rows,main,hosting,hostRow}
 function add(row,id,name,type,position,info,certainty='documented'){
  const [tech,duty]=info
  rows[row]??=[]
  nodes[id]={id,name,type,position,tech,duty,certainty,hosted:!!hosting&&row>=hostRow,row,column:rows[row].length,work:contributions[key].filter(item=>item.ids.includes(id)),connections:[]}
  rows[row].push(id)
 }
 function edge(a,b,type='logical',approx=false,label=''){
  const item={a,b,type,approx,label,color:kinds[type][0],dotted:approx||type==='discovery'}
  nodes[a].connections.push(item)
  nodes[b].connections.push(item)
  edges.push(item)
 }
 function api(a,b,approx=false,label=''){
  edge(a,b,'http',approx,label)
  edge(b,a,'response',approx,label)
 }
 return {add,edge,api}
}
const user=t('User','Utilisateur')
{
 const {add,edge,api}=project('distributed','F2','Azure / Kubernetes',1)
 add(0,'U',user,'actor',[-18,14,3],[user,t('Uses a React application.','Utilise une application React.')])
 for(let j=1;j<=4;j++){
  add(1,'F'+j,'React 0'+j,'frontend',[[-14,-5,5,14][j-1],1,j===2?12:9],['React / Redux',t('Displays the interface and manages its state.','Affiche l’interface et gère son état.')])
  edge('U','F'+j)
 }
 for(let j=1;j<=9;j++){
  const row=2+2*Math.floor((j-1)/3),x=[-16,-8,0,8,16,-16,-8,8,16][j-1],z=j<=5?-10:10
  add(row,'S'+j,'Service 0'+j,'service',[x,z,6+j%3],['Java / Spring Boot',t('Owns database ','Possède la base ')+'0'+j])
  add(row+1,'D'+j,t('DB','Base')+' 0'+j,'database',[x,z*1.72,4],[t('Dedicated database','Base dédiée'),t('Exclusive storage for service ','Stockage exclusif du service ')+'0'+j])
  edge('S'+j,'D'+j,'data')
 }
 // Sample routes only. The actual API map is unknown.
 api('F1','S1',true)
 api('F2','S2',true)
 api('F4','S3',true)
}
{
 const {add,edge,api}=project('energy','E')
 add(0,'U',t('Analyst','Analyste'),'actor',[-21,-10,3],
  [user,t('Monitors billing and inspects energy measurements.','Surveille la facturation et consulte les mesures.')])
 add(0,'UI','Angular','frontend',[-11,-10,7],
  ['Angular / Material / AG Grid',t('Displays large datasets, billing jobs and discrepancies.','Affiche les volumes de données, les traitements et leurs écarts.')])
 add(0,'G','Gateway','gateway',[0,-11,6],
  ['API Gateway',t('Unifies frontend access to the energy and billing services.','Centralise les accès aux services de calcul et de facturation.')])
 add(1,'IN',t('Readings','Mesures'),'input',[-20,1,5],
  [t('Measurements','Mesures'),t('Receives energy readings.','Reçoit les relevés énergétiques.')],'logical')
 add(1,'E','BOSS Energy','reactor',[-5,1,13],
  [t('Multi-agent system','Système multi-agents'),t('Calculates energy data in real time. Agent responsibilities are simplified.','Calcule les données énergétiques en temps réel. Les rôles des agents sont simplifiés.')])
 add(1,'B','BOSS Billing','service',[11,-10,9],
  [t('Microservices','Microservices'),t('Compares versions by month and by 15-minute interval.','Compare les versions au mois et au quart d’heure.')])
 add(1,'H','BOSS Histo','database',[21,-10,5],
  [t('Archive service','Service d’archivage'),t('Keeps previously temporary data for long-term retrieval.','Conserve durablement des données auparavant temporaires.')])
 add(2,'A',t('Agents','Agents'),'reactor',[5,1,13],
  [t('Agents','Agents'),t('Combines agent calculations in real time.','Combine les calculs des agents en temps réel.')],'logical')
 add(2,'DB','Oracle','database',[0,-20,4],
  ['Oracle / PL/SQL',t('Processes large volumes of business data.','Traite les données métier en volume.')])
 add(2,'V','Versions','process',[12,1,8],
  ['BOSS Billing',t('Keeps versions for a billing period.','Conserve les versions d’une période.')],'logical')
 add(2,'K','Kafka','broker',[12,-20,5],
  ['Apache Kafka',t('Carries asynchronous events.','Transporte les événements asynchrones.')])
 add(3,'R',t('Live results','Résultats'),'frontend',[-12,11,6],
  [t('Live view','Vue directe'),t('Displays calculated readings.','Affiche les mesures calculées.')],'logical')
 add(3,'C',t('Compare','Comparer'),'process',[20,1,7],
  ['BOSS Billing',t('Computes V2 minus V1.','Calcule V2 moins V1.')],'logical')
 add(3,'J',t('Event log','Journal'),'log',[21,-20,4],
  [t('Event log','Journal d’événements'),t('Records events for later tracing.','Retrace les échanges pour faciliter leur analyse.')])
 add(4,'M',t('Monthly','Mois'),'analysis',[7,11,4],
  ['BOSS Billing',t('Aggregates monthly changes.','Agrège les écarts mensuels.')],'logical')
 add(4,'Q','15 min','analysis',[17,11,4],
  ['BOSS Billing',t('Identifies quarter-hour differences.','Repère les écarts par quart d’heure.')],'logical')
 edge('U','UI')
 api('UI','G')
 for(const id of ['E','B']){
  api('G',id,true)
  edge(id,'DB','data',true)
  edge(id,'K','event',true)
 }
 edge('K','J','event')
 edge('IN','E','logical',true)
 edge('E','A')
 edge('A','R')
 edge('B','H','logical',true)
 edge('B','V')
 edge('V','C')
 edge('C','M')
 edge('C','Q')
}
{
 const {add,edge}=project('bank','B')
 add(0,'S',t('Source system','SI source'),'system',[-6,1,8],
  [business,t('Provides the original migration scope.','Définit le périmètre du système à migrer.')])
 add(0,'X','XSLT','process',[6,-1,10],
  ['XSLT',t('Transforms structured documents. The integration point is indicative.','Transforme les documents structurés. Le point d’intégration est indicatif.')])
 add(1,'B','Java 11 · Spring Boot','service',[0,-12,13],
  ['Java 11 / Spring Boot',t('Implements backend features from business requirements.','Traduit les spécifications métier en fonctionnalités backend.')])
 add(2,'D','Oracle','database',[11,10,5],
  ['Oracle',t('Data platform in the migration environment. The access path is illustrative.','Base présente dans l’environnement. Le chemin d’accès reste indicatif.')])
 add(2,'T',t('Target system','SI cible'),'system',[-11,10,12],
  [business,t('Destination of the banking migration.','Destination de la migration bancaire.')])
 edge('S','B','logical',true)
 edge('X','B','logical',true)
 edge('B','D','data',true)
 edge('B','T','logical',true)
}
{
 const {add,edge,api}=project('access','API','AWS / Docker · Backend',2)
 add(0,'U',user,'actor',[-12,9,4],
  [user,t('Uses features available under the assigned role.','Utilise les fonctions ouvertes à son rôle.')])
 add(0,'A','Admin','actor',[12,9,4],
  [t('Administrator','Administrateur'),t('Manages access through the administration interface.','Gère les accès via les écrans d’administration.')])
 add(1,'UI','Angular','frontend',[-5,1,9],
  ['Angular',t('Presents user screens and permission management.','Présente les vues utilisateur et la gestion des droits.')])
 add(1,'ADM',t('Admin UI','Console admin'),'frontend',[5,1,9],
  ['Angular',t('Edits role assignments.','Modifie les droits des rôles.')])
 add(2,'API','Express','gateway',[0,-11,7],
  ['Node.js / Express',t('Receives requests and applies authorisation checks.','Reçoit les requêtes et applique les contrôles d’accès.')])
 add(3,'RB',t('Permissions','Permissions'),'policy',[-9,-10,5],
  ['RBAC',t('Checks whether a role grants the requested action.','Vérifie si le rôle autorise l’action demandée.')])
 add(3,'MG',t('Role management','Gestion des rôles'),'policy',[9,-10,5],
  ['Node.js / Express',t('Updates role permissions inside the API.','Met à jour les droits dans l’API.')])
 edge('U','UI')
 edge('A','ADM')
 api('UI','API')
 api('ADM','API')
 edge('API','RB')
 edge('API','MG')
}
{
 const {add,edge,api}=project('commerce','G')
 add(0,'U','Client','actor',[-14,10,3],
  [user,t('Browses the storefront.','Consulte la boutique.')])
 add(0,'F','Angular','frontend',[-6,2,8],
  ['Angular / Material',t('Displays products and submits shopping requests.','Affiche le catalogue et envoie les requêtes.')])
 add(1,'SEC','Security · JWT','policy',[6,2,8],
  ['Spring Security / OAuth2 / JWT',t('Protects access to application resources.','Protège les ressources de l’application.')])
 add(1,'G','Cloud Gateway','gateway',[0,-11,8],
  ['Spring Cloud Gateway',t('Routes incoming requests to the services.','Distribue les requêtes entrantes aux services.')])
 add(2,'S1','Service A','service',[-11,-9,6],
  ['Spring Boot / OpenFeign',t('Uses a declarative client for service calls.','Utilise un client déclaratif pour les appels interservices.')],'illustrative')
 add(2,'S2','Service B','service',[11,-9,7],
  micro,'illustrative')
 add(3,'E','Eureka','registry',[-16,1,6],
  ['Eureka',t('Supports discovery of service instances.','Permet de localiser les instances de services.')])
 add(3,'R','Python · Flask','service',[16,1,5],
  ['Python / Flask',t('Suggests products by collaborative filtering.','Propose des produits par filtrage collaboratif.')])
 add(4,'D',t('Analytics data','Données BI'),'input',[7,15,3],
  [t('Analytics data','Données d’analyse'),t('Illustrative source for reporting.','Source indicative des données du tableau de bord.')],'illustrative')
 add(4,'P','Power BI','analysis',[14,11,5],
  ['Power BI',t('Presents business indicators.','Affiche les indicateurs métier.')])
 edge('U','F')
 api('F','G')
 edge('SEC','G','logical',true)
 for(const id of ['S1','S2']){
  api('G',id,true)
  edge(id,'E','discovery')
 }
 api('S1','S2',true,'OpenFeign')
 api('S2','R',true)
 edge('D','P','logical',true)
}
export function projection(key){
 const subset={agents:['IN','E','A','R'],billing:['B','V','C','M','Q'],scope:['F1','F2','S1','S2','D1','D2']}[key]
 if(!subset)return models[key]
 const model=models[key==='scope'?'distributed':'energy']
 return {...model,rows:model.rows.map(row=>row.filter(id=>subset.includes(id))).filter(row=>row.length),
 edges:model.edges.filter(e=>subset.includes(e.a)&&subset.includes(e.b))}
}
export const certainty=value=>({documented:t('Documented','Documenté'),logical:t('Logical function','Fonction logique'),illustrative:t('Illustrative','Illustratif')})[value]
export function relation(model,e){
 const name=id=>model.nodes[id].name
 return name(e.a)+' → '+name(e.b)+' · '+(e.label?e.label+' ':'')+kinds[e.type][1]+(e.approx?' · '+t('illustrative','illustratif'):'')
}
