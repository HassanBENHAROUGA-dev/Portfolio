import {missions,t} from './missions.js'

const summaries=[
 [t("Full stack assignment on a distributed platform with 9 Spring Boot backend microservices and 4 React frontend applications. Each microservice has its own database. The platform runs on Azure and Kubernetes.",
 "Mission Full Stack dans un environnement de microservices distribués. La plateforme comprend 9 microservices backend Spring Boot et 4 applications frontend React. Chaque microservice dispose de sa propre base de données. L’environnement repose sur Azure et Kubernetes."),
 'Java · Spring Boot · React · Redux · Azure · Kubernetes'],
 [t("I developed business applications for the energy sector.\nBOSS Energy uses a multi-agent architecture to process energy data in real time. BOSS Billing uses microservices for billing, data history and version comparison.\nI built the shared gateway and Angular interfaces, analysed differences at 15-minute intervals and worked on Oracle data processing. I also migrated Java from 11 to 21 and Spring Boot from 2 to 3.",
 "Développement d’applications métier dans le secteur énergétique.\nBOSS Energy traite des données énergétiques en temps réel grâce à une architecture multi-agents. BOSS Billing repose sur des microservices dédiés à la facturation, à l’historisation et à la comparaison des versions de données.\nMes contributions comprennent la gateway unifiée, les interfaces Angular, l’analyse des écarts au pas de 15 minutes, les traitements Oracle et la migration de Java 11 vers 21 et de Spring Boot 2 vers 3."),
 'Java · Spring Boot · Angular · AG Grid · Oracle · SQL/PLSQL · Kafka · Spock · Cucumber'],
 [t("I contributed to BELLE as part of the migration of a banking information system to Arkéa.\nI developed and modernised Java and Spring Boot backend services, analysed business and technical specifications, fixed defects and enhanced banking applications.",
 "Contribution au projet BELLE dans le cadre de la migration d’un système d’information bancaire vers Arkéa.\nDéveloppement et modernisation de services backend Java/Spring Boot, analyse des spécifications métier et techniques, maintenance corrective et évolutive des applications bancaires."),
 'Java · Spring Boot · Oracle · XSLT'],
 [t("I worked across the stack on a web application supporting and protecting women affected by human trafficking.\nI helped redesign the Angular interfaces, developed Node.js and Express APIs and implemented role and permission management with an administration interface.",
 "Développement Full Stack d’une application web dédiée à la protection et à l’accompagnement de femmes victimes de traite des êtres humains.\nContribution à la refonte des interfaces Angular, au développement des API Node.js/Express et à la mise en place d’un système de gestion des rôles et permissions avec une interface d’administration."),
 'Angular · Node.js · Express · AWS · Docker · Mocha · Chai'],
 [t("I designed and built a distributed e-commerce platform using microservices.\nSpring Cloud Gateway centralises access, Eureka handles service discovery and OpenFeign enables communication between services.\nI built a secure Angular interface, developed a collaborative filtering recommendation engine in Python and Flask, and created a Power BI dashboard.",
 "Conception et développement d’une plateforme e-commerce distribuée basée sur une architecture microservices.\nLa plateforme utilise Spring Cloud Gateway pour centraliser les accès, Eureka pour la découverte des services et OpenFeign pour les communications entre microservices.\nDéveloppement d’une interface Angular sécurisée et d’un moteur de recommandation de produits en Python/Flask fondé sur le filtrage collaboratif. Création d’un tableau de bord Power BI."),
 'Java · Spring Boot · Spring Cloud · Angular · Spring Security · JWT · Eureka · OpenFeign · Python · Flask · Power BI']
]
export function projectDetails(i){
 const m=missions[i]
 return {
  role:i===4?t('Full stack developer intern','Stagiaire développeur Full Stack'):m.role,
  description:window.previewNames?summaries[i][0]:m.intro,
  stack:summaries[i][1]
 }
}
export function projectPanel(map,colors){
 const dialog=document.createElement('dialog')
 dialog.className='project-panel'
 dialog.setAttribute('aria-labelledby','project-title')
 dialog.innerHTML=`<div class="project-layout">
 <img class="preview-world" alt="">
 <section class="project-info">
 <button class="dismiss" aria-label="${t('Close','Fermer')}">×</button>
 <div class="project-id"><img alt=""><small></small></div>
 <h2 id="project-title"></h2>
 <strong></strong><p></p><div class="project-tools"></div>
 <a class="project-launch">${t('Explore project','Explorer le projet')}　↗</a>
 </section></div>`
 document.body.append(dialog)
 const get=s=>dialog.querySelector(s)
 get('button').onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
 map.querySelectorAll('.orbit-link').forEach((a,i)=>{
  a.setAttribute('aria-haspopup','dialog')
  a.onclick=e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
   e.preventDefault()
   const m=missions[i],named=!!window.previewNames
   dialog.style.setProperty('--tone',colors[i])
   get('.preview-world').src=a.querySelector('img').src
   const logo=get('.project-id img')
   logo.hidden=!named||i===4
   if(!logo.hidden)logo.src='/__mark-'+i
   get('small').textContent=(i<4?'via ':'')+m.company
   get('h2').textContent=m.name
   const details=projectDetails(i)
   get('strong').textContent=details.role
   get('p').textContent=details.description
   get('.project-tools').textContent=details.stack
   get('a').href=a.hash
   dialog.showModal()
   dialog.scrollTop=0
  }
 })
 return dialog
}
