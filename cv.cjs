const fs=require('node:fs')
const {chromium}=require('playwright')
function documentFor(fr){
 const t=(frText,enText)=>fr?frText:enText
 const photo=fs.readFileSync('public/hassan.webp').toString('base64')
 const role=t('Ingénieur logiciel Full Stack','Full Stack Software Engineer')
 const skills=[
 ['Backend','Java 8–21 • Spring Boot • JPA / Hibernate • Spring Cloud • API REST • Microservices • Kafka • RabbitMQ'],
 ['Frontend','Angular • TypeScript • JavaScript • Angular Material • AG Grid • NgRx • React • Redux • Micro-frontends'],
 ['Data','PostgreSQL • Oracle • SQL / PL/SQL • MongoDB'],
 ['Cloud / DevOps','Linux • Docker • Kubernetes • AWS • GitLab CI • Jenkins • SonarQube • Git'],
 [t('Qualité / Archi','Quality / Design'),'TDD • DDD • BDD • JUnit • Mockito • Spock/Groovy • Cucumber • Event-Driven Architecture'],
 [t('Sécurité / IA','Security / AI'),'OAuth2 • OIDC • JWT • Spring Security • LLM • Spring AI • RAG • LangChain4j • Agent Harness']
 ]
 function job(name,position,date,context,lines){
  return `<article><div><b>${name} &nbsp; | &nbsp; ${position}</b><b>${date}</b></div><i>${context}</i><ul>${lines.map(line=>'<li>'+line+'</li>').join('')}</ul></article>`
 }
 const internship=t('Stage Développeur Full Stack','Full Stack Developer Intern')
 const footer='<footer>Hassan Benharouga &nbsp; • &nbsp; '+role+'</footer>'
 return `<!doctype html><html lang="${t('fr','en')}"><meta charset="utf-8"><title>Hassan Benharouga — ${role}</title>
 <style>
 @page{size:letter;margin:0}*{box-sizing:border-box}body{margin:0;color:#111;font:10pt/1.17 "Times New Roman",serif}
 section{position:relative;width:612pt;height:792pt;padding:30pt 37pt 0;break-after:page}
 section:last-child{break-after:auto;padding-top:45pt;font-size:10.7pt;line-height:1.32}
 header{text-align:center;padding:5pt 68pt 4pt 0;position:relative}
 header img{position:absolute;right:3pt;top:0;width:61pt;border-radius:50%}
 h1{font-size:23pt;color:#1b5082;margin:0 0 4pt}
 header b{text-transform:uppercase;font-size:10.6pt}
 address{font-style:normal;margin-top:5pt;font-size:9.6pt}
 a{color:inherit;text-decoration:none}
 section:first-child{line-height:1.28}
 h2{color:#185287;font:bold 10pt Arial;text-transform:uppercase;margin:8pt 0 4pt}
 table{width:100%;border-collapse:collapse;font-size:9.55pt}
 th{text-align:left;color:#185287;background:#e8eff6;padding:1pt 4pt;width:92pt}
 td{padding-left:4pt}
 article div,.school{display:flex;justify-content:space-between;margin:5pt 4pt 1pt}
 i{color:#333}
 ul{margin:2pt 0 0;padding-left:11pt}li{margin:1pt 0}li::marker{color:#185287}
 footer{position:absolute;bottom:22pt;left:0;width:100%;font-size:8pt;text-align:center;color:#646464}
 </style><body><section>
 <header><img src="data:image/webp;base64,${photo}" alt="Hassan Benharouga">
 <h1>HASSAN BENHAROUGA</h1>
 <b>${role} &nbsp; | &nbsp; Java • Spring Boot • Angular • React</b>
 <address>Paris, France &nbsp; | &nbsp; <a href="tel:+33634125701">+33 6 34 12 57 01</a> &nbsp; | &nbsp; <a href="mailto:hassan.benharouga@gmail.com">hassan.benharouga@gmail.com</a> &nbsp; | &nbsp; LinkedIn &nbsp; | &nbsp; ${t('Permis B','Driving licence (B)')}</address></header>
 <h2>${t('Profil','Profile')}</h2>
 ${t('Ingénieur logiciel Full Stack spécialisé en Java / Spring Boot, Angular et React, intervenant sur des applications métier complexes et des environnements distribués. Expérience significative sur des systèmes manipulant de grands volumes de données, des traitements critiques, des architectures microservices et des interfaces riches. Compétences en modernisation Java/Spring, API REST, Docker, CI/CD et sécurité OAuth2/OIDC/JWT. Montée en compétences sur Kafka, Kubernetes, DDD et l’intégration de l’IA générative dans le développement logiciel.','Full stack software engineer specialising in Java, Spring Boot, Angular and React for complex business applications and distributed systems. Experienced in high-volume data processing, critical workloads, microservices and rich user interfaces. Skills include Java and Spring upgrades, REST APIs, Docker, CI/CD and OAuth2, OIDC and JWT security. Currently deepening my knowledge of Kafka, Kubernetes, domain-driven design and generative AI in software development.')}
 <h2>${t('Compétences techniques','Technical skills')}</h2>
 <table>${skills.map(([k,v])=>'<tr><th>'+k+'</th><td>'+v+'</td></tr>').join('')}</table>
 <h2>${t('Expériences professionnelles','Professional experience')}</h2>
 ${job('Onepoint',role,t('16 nov. 2026 – Présent','16 Nov 2026 – Present'),'Client : Pluxee | Paris',[
 t('Mission de conseil dans un environnement de microservices Java / Spring Boot avec bases de données dédiées.','Consulting assignment in a Java and Spring Boot microservices environment with service-specific databases.'),
 t('Environnement React, Kafka et PostgreSQL. Montée en compétences sur React et Redux.','Project environment includes React, Kafka and PostgreSQL. Currently developing my React and Redux skills.')])}
 ${job('Zenika',t('Développeur Full Stack / Consultant IT','Full Stack Developer / IT Consultant'),t('Mai 2026 – 30 octobre 2026','May 2026 – 30 October 2026'),t('Paris | Développement des compétences et formations techniques expertes','Paris | Advanced technical training and professional development'),[
 t('Approfondissement pratique du Domain-Driven Design (DDD) pour la modélisation de domaines métier complexes.','Applied domain-driven design (DDD) to model complex business domains.'),
 t('Renforcement des compétences en architectures événementielles avec Apache Kafka et en orchestration de conteneurs avec Kubernetes.','Expanded expertise in event-driven architecture with Apache Kafka and container orchestration with Kubernetes.'),
 t('Formation à l’intégration et à l’utilisation de l’IA générative dans les processus de développement logiciel.','Trained in integrating generative AI into software development workflows.'),
 t('Contribution au développement de projets internes.','Contributed to internal development projects.')])}
 ${job('Sully Group',t('Ingénieur logiciel','Software Engineer'),t('Janv. 2024 – Mars 2026','Jan 2024 – Mar 2026'),t('Client : RTE France | BOSS Energy (architecture multi-agent) & BOSS Billing (microservices distribués) | Paris La Défense','Client: RTE France | BOSS Energy (multi-agent architecture) & BOSS Billing (distributed microservices) | Paris La Défense'),[
 t('Conception et développement d’une gateway unifiée pour BOSS Energy et BOSS Billing, centralisant les accès, renforçant la sécurité et simplifiant les intégrations front-end.','Designed and built a unified gateway for BOSS Energy and BOSS Billing to centralise access, strengthen security and simplify front-end integration.'),
 t('Développement d’interfaces Angular / Angular Material / AG Grid adaptées à la manipulation et à l’analyse de grands volumes de données.','Built Angular interfaces with Angular Material and AG Grid for exploring and analysing large datasets.'),
 t('Contribution au dashboard de supervision BOSS Billing pour le suivi en temps réel de traitements de facturation critiques.','Contributed to the BOSS Billing dashboard for real-time monitoring of critical billing processes.'),
 t('Conception de fonctionnalités d’analyse d’écart entre versions de données mensuelles et à la maille 15 minutes, améliorant contrôle qualité et traçabilité.','Designed comparison tools for successive versions of monthly and 15-minute data, improving quality control and traceability.'),
 t('Conception et optimisation de traitements SQL / PL/SQL sur Oracle pour des volumes de données importants.','Designed and optimised SQL and PL/SQL processing for large Oracle datasets.'),
 t('Migration du socle technique de Java 11 vers Java 21 et de Spring Boot 2 vers Spring Boot 3, avec adaptation du code et des dépendances.','Migrated Java 11 to 21 and Spring Boot 2 to 3, updating code and dependencies.'),
 t('Refonte partielle du backend BOSS Histo pour archiver définitivement des données auparavant stockées temporairement.','Redesigned part of the BOSS Histo backend to permanently archive previously temporary data.'),
 t('Développement et maintenance de services Java / Spring Boot et Angular dans un environnement microservices distribué ; tests unitaires Spock/Groovy et de non-régression Cucumber.','Developed and maintained Java, Spring Boot and Angular applications in a distributed microservices environment, with Spock/Groovy unit tests and Cucumber regression tests.'),
 t('Traçabilité des événements Kafka dans le journal d’événements pour faciliter le suivi et l’analyse des échanges asynchrones.','Added Kafka event tracing to the event log to track and analyse asynchronous exchanges.')])}
 ${footer}</section><section>
 ${job('Capgemini – HSBC',t('Développeur Backend','Backend Developer'),t('Mai 2023 – Nov. 2023','May 2023 – Nov 2023'),t('Projet BELLE – Migration SI vers Arkéa | Paris La Défense','BELLE project – IT systems migration to Arkéa | Paris La Défense'),[
 t('Conception et développement de services et fonctionnalités backend avec Spring Boot à partir des spécifications métier.','Designed and developed Spring Boot backend services and features based on business specifications.'),
 t('Maintenance évolutive et corrective des services Spring Boot et résolution d’anomalies en collaboration avec l’équipe.','Enhanced and maintained Spring Boot services and worked with the team to resolve defects.'),
 t('Analyse des spécifications fonctionnelles et techniques afin de traduire les besoins métier en évolutions backend adaptées.','Analysed functional and technical specifications to translate business needs into backend changes.')])}
 ${job('Capgemini – AFJ',t('Développeur Full Stack','Full Stack Developer'),t('Nov. 2022 – Avr. 2023','Nov 2022 – Apr 2023'),t('Projet de protection des femmes victimes du trafic humain | Issy-les-Moulineaux','Project supporting women affected by human trafficking | Issy-les-Moulineaux'),[
 t('Développement et maintenance frontend/backend dans un environnement AWS, refonte UI/UX et correction d’anomalies.','Built and maintained frontend and backend features on AWS, redesigned the user experience and fixed defects.'),
 t('Développement de webservices et API Node.js / Express et mise en place d’une gestion des autorisations par rôles.','Developed Node.js and Express web services and APIs with role-based authorisation.'),
 t('Développement d’un système de gestion des rôles et droits d’accès avec interface d’administration, tests backend avec Chai/Mocha et dockerisation de l’application.','Built a role and permission management system with an administration interface, tested the backend with Chai and Mocha and containerised the application with Docker.')])}
 ${job('Capgemini',internship,t('Avr. 2022 – Sept. 2022','Apr 2022 – Sep 2022'),t('Projet interne de gestion immobilière | France','Internal property management project | France'),[t('Développement d’une application web interne de gestion immobilière et participation à des formations professionnelles.','Developed an internal property management web application and attended professional training.')])}
 ${job('MDB Production',internship,t('Mai 2021 – Sept. 2021','May 2021 – Sep 2021'),t('Projet e-commerce microservices | À distance','E-commerce microservices project | Remote'),[
 t('Conception d’une application e-commerce distribuée avec Spring Boot / Spring Cloud, OpenFeign, Gateway et Eureka.','Built a distributed e-commerce application from scratch with Spring Boot, Spring Cloud, OpenFeign, Gateway and Eureka.'),
 t('Sécurisation Spring Security / JWT, frontend Angular / Angular Material et tests JUnit / Mockito.','Secured the application with Spring Security and JWT, built an Angular and Angular Material frontend and wrote JUnit and Mockito tests.'),
 t('Développement d’un système de recommandation en filtrage collaboratif avec Python / Flask et d’un dashboard Power BI.','Developed a collaborative filtering recommendation system in Python and Flask and a Power BI dashboard.')])}
 <h2>${t('Formation','Education')}</h2>
 <div class="school"><span><b>${t('Master Expert Systèmes Informatique','Master’s degree in Computer Systems')}</b> – Ecole-IT – Orléans</span><b>2021 – 2022</b></div>
 <div class="school"><span><b>${t('Master MIAGE – Audit et Conception des Systèmes d’Information','MIAGE Master’s – Information Systems Audit and Design')}</b> – Université de Lorraine – Nancy</span><b>2020 – 2021</b></div>
 <h2>${t('Langues & centres d’intérêt','Languages & interests')}</h2>
 ${t('Langues : Français (bilingue) • Anglais (courant) • Arabe (langue maternelle)<br>Intérêts : Moto • Fitness • Football • Musique • Jeux vidéo • Randonnée • Lecture','Languages: French (bilingual) • English (fluent) • Arabic (native)<br>Interests: Motorcycling • Fitness • Football • Music • Video games • Hiking • Reading')}
 ${footer}</section></body></html>`
}
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 for(const lang of ['FR','EN']){
 const p=await b.newPage()
 await p.setContent(documentFor(lang==='FR'))
 const spacing=await p.evaluate(()=>Array.from(document.querySelectorAll('section'),s=>s.querySelector('footer').getBoundingClientRect().top-s.querySelector('article:last-of-type').getBoundingClientRect().bottom))
 console.log(lang,spacing)
 if(spacing[0]<10)throw Error('Insufficient space')
 await p.pdf({path:'public/Hassan-Benharouga-'+lang+'.pdf',printBackground:true,preferCSSPageSize:true})
 }
 }finally{await b.close()}
})()
