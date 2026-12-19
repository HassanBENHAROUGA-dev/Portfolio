import {t} from './missions.js'

// Delivery mode is evidence about one task, never about a whole system.
const task=(ids,en,fr,delivery=null)=>({ids:ids.split(' ').filter(Boolean),text:t(en,fr),delivery})
export const contributions={
 distributed:[],
 energy:[
  task('G','Designed and developed the shared gateway.','Conception et développement de la gateway unifiée.'),
  task('UI','Built Angular interfaces with AG Grid.','Développement des interfaces Angular avec AG Grid.'),
  task('C M Q','Analysed billing differences by month and by 15-minute interval.','Analyse des écarts de facturation au mois et au pas de 15 minutes.'),
  task('DB','Optimised Oracle SQL and PL/SQL processing.','Optimisation des traitements SQL et PL/SQL sous Oracle.'),
  task('','Migrated Java 11 to 21 and Spring Boot 2 to 3.','Migration de Java 11 vers 21 et de Spring Boot 2 vers 3.'),
  task('H','Reworked part of BOSS Histo for permanent archiving.','Refonte partielle de BOSS Histo pour l’archivage définitif.'),
  task('J','Implemented logging for Kafka events.','Mise en place de la journalisation des événements Kafka.')
 ],
 bank:[
  task('','Analysed business and technical specifications.','Analyse des spécifications métier et techniques.'),
  task('B','Developed Java and Spring Boot services.','Développement de services Java et Spring Boot.'),
  task('B','Fixed defects and enhanced existing backend services.','Maintenance corrective et évolutive des services backend.'),
  task('B','Resolved defects with the team.','Résolution d’anomalies avec l’équipe.','team')
 ],
 access:[
  task('UI','Redesigned Angular screens.','Refonte des interfaces Angular.'),
  task('API','Developed Node.js and Express APIs.','Développement des API Node.js et Express.'),
  task('RB MG','Implemented role and permission management.','Implémentation de la gestion des rôles et permissions.'),
  task('ADM','Built the administration interface.','Développement de l’interface d’administration.'),
  task('API','Tested the backend with Mocha and Chai.','Tests du backend avec Mocha et Chai.'),
  task('','Containerised the application with Docker.','Conteneurisation de l’application avec Docker.')
 ],
 commerce:[
  task('','Contributed to the design and development of the application from scratch.','Participation à la conception et au développement de l’application depuis zéro.'),
  task('G','Set up Spring Cloud Gateway for request routing.','Mise en place de Spring Cloud Gateway pour le routage.'),
  task('E','Set up service discovery with Eureka.','Mise en place de la découverte de services avec Eureka.'),
  task('','Implemented inter-service calls with OpenFeign.','Mise en place des appels interservices avec OpenFeign.'),
  task('F','Developed the Angular storefront.','Développement de la boutique Angular.'),
  task('SEC','Secured application access with Spring Security and JWT.','Sécurisation des accès avec Spring Security et JWT.'),
  task('R','Developed a collaborative filtering engine with Python and Flask.','Développement du moteur de filtrage collaboratif en Python et Flask.'),
  task('P','Created a Power BI dashboard.','Création d’un tableau de bord Power BI.')
 ]
}
export const title=t('My role and contributions','Mon rôle et mes contributions')
export const modeTitle=t('My contributions','Mes contributions')
const badges={
 team:t('Team contribution','Contribution en équipe'),
 solo:t('Independent development','Développement autonome'),
 pending:t('Scope to clarify','Périmètre à préciser')
}
const pending=t('Personal contributions will be documented as the assignment progresses.','Les contributions personnelles seront documentées au fil de la mission.')
const badge=status=>'<span class="delivery '+status+'">'+badges[status]+'</span>'
function list(items){
 return '<ul class="personal-work">'+items.map(item=>'<li>'+item.text+(item.delivery?' '+badge(item.delivery):'')+'</li>').join('')+'</ul>'
}
export function componentText(items){
 return modeTitle+' · '+(items.length?items.map(item=>item.text+(item.delivery?' ('+badges[item.delivery]+')':'')).join(' '):badges.pending)
}
export function componentWork(items){
 return '<div class="component-work"><b>'+modeTitle+'</b>'+(items.length?list(items):badge('pending'))+'</div>'
}
export function roleSection(m){
 const items=contributions[m.key]
 const solo=items.filter(item=>item.delivery==='solo')
 const role=m.role+' · '+(m.key==='commerce'?m.name:m.company+' → '+m.name)
 return `<details class="role-section"><summary>${title}</summary>
 <div class="role-body"><b>${role}</b>
 ${items.length?list(items.filter(item=>item.delivery!=='solo')):badge('pending')+' '+pending}
 <b>${t('Independent work','Réalisations autonomes')}</b>
 ${solo.length?list(solo):t('No work confirmed as completed independently.','Aucune réalisation en autonomie confirmée.')}</div></details>`
}
