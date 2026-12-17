export const fr=document.documentElement.lang==='fr'
export const t=(en,frText)=>fr?frText:en
const names=window.previewNames||[]
const db=t('Database','Base')
const client=t('Client','Client')
const source=t('Source system','SI source')
const service=t('Service','Service')
export const maps={
 distributed:[
  {O:'Onepoint',P:names[0]||client},
  {F:t('4 React apps','4 applis React'),K:'Kubernetes / Azure'},
  {S1:'Spring Boot A',S2:'Spring Boot B',S3:t('7 others','7 autres')},
  {D1:db+' A',D2:db+' B',D3:t('Own databases','Bases dédiées')}
 ],
 energy:[
  {U:t('Analysts','Analystes'),UI:'Angular · AG Grid',G:'Gateway'},
  {E:'BOSS Energy',B:'BOSS Billing'},
  {K:'Kafka',DB:'Oracle',H:'BOSS Histo'},
  {J:t('Event log','Journal')}
 ],
 agents:[{D:t('Energy data','Données énergie')},{A:t('Multiple agents','Multi-agents')},{C:t('Live calculations','Calcul en direct')},{R:t('Results','Résultats'),G:'Gateway + UI'}],
 billing:[{V:t('Billing versions','Versions')},{C:t('Compare','Comparer'),H:t('Archive','Archivage')},{M:t('Monthly','Par mois'),Q:'15 min'},{D:t('Angular dashboard','Tableau Angular')}],
 bank:[{S:source,X:'XSLT'},{B:'Java · Spring Boot'},{D:'Oracle',T:t('Target system','SI cible')}],
 access:[{U:t('User','Utilisateur'),A:'Admin'},{UI:'Angular',D:'Docker'},{API:'Node.js · Express'},{RB:t('Role checks','Permissions'),AWS:'AWS'}],
 commerce:[{U:client,F:'Angular',R:'Python · Flask'},{SEC:'Security · JWT',G:'Cloud Gateway'},{S1:service+' A',S2:service+' B',E:'Eureka'},{D:t('Analytics','Données BI'),P:'Power BI'}]
}
export const missions=[
 {
 key:'distributed',name:names[0]||t('Distributed services','Services distribués'),company:'Onepoint',date:t('Nov 2026 – present','Nov. 2026 – aujourd’hui'),
 role:t('Full stack consultant','Consultant full stack'),
 intro:t('Onepoint is my employer on this assignment. The client runs four React applications and nine Spring Boot services. A dedicated DevOps team manages the platform.','Je suis consultant chez Onepoint pour cette mission. Le client exploite quatre applications React et neuf services Spring Boot. Une équipe DevOps dédiée intervient sur la plateforme.'),
 architecture:t('Each backend service has its own database. The API routes and deployment links shown here are illustrative.','Chaque service backend possède sa propre base. Les routes API et les liens de déploiement sont illustratifs.'),
 stack:t('I’m learning React and Redux in a Java environment. Azure and Kubernetes are part of the client’s infrastructure.','J’approfondis React et Redux dans un environnement Java. Azure et Kubernetes font partie de l’infrastructure du client.'),
 layers:['React · Redux','Java · Spring Boot','PostgreSQL · Kafka','Azure · Kubernetes'],
 demos:[['scope',t('One service, one database','Un service, une base'),t('Explore the system design. Select a service to see its data boundary. This illustrates the environment of the assignment.','Explore le principe de séparation des données. Choisis un service pour voir sa base dédiée. Cette animation décrit uniquement le contexte de la mission.')]]
 },
 {
 key:'energy',name:names[1]||t('Energy & billing','Énergie et facturation'),company:'Sully Group',date:t('Jan 2024 – Mar 2026','Janv. 2024 – mars 2026'),
 role:t('Software engineer','Ingénieur logiciel'),
 intro:t('Analysts needed to explore large volumes of energy data and monitor billing. I built a shared gateway and Angular interfaces for both applications.','Les équipes métier analysent de grands volumes de données énergétiques et surveillent la facturation. J’ai développé une passerelle commune et des interfaces Angular pour les deux applications.'),
 architecture:t('BOSS Energy runs real-time calculations using multiple agents. BOSS Billing handles version comparisons. I also reworked part of BOSS Histo for permanent archiving and added Kafka event tracing.','BOSS Energy effectue les calculs temps réel avec plusieurs agents. BOSS Billing compare les versions. J’ai aussi adapté BOSS Histo pour l’archivage définitif et ajouté la traçabilité des événements Kafka.'),
 stack:t('I migrated Java 11 to 21 and Spring Boot 2 to 3, optimised Oracle queries and tested changes with Spock and Cucumber.','J’ai migré Java 11 vers 21 et Spring Boot 2 vers 3, optimisé les requêtes Oracle et testé les changements avec Spock et Cucumber.'),
 layers:['Angular · Material · AG Grid','Java 21 · Spring Boot 3','Oracle · PL/SQL · Kafka','Spock · Groovy · Cucumber'],
 demos:[['agents',t('BOSS Energy in real time','BOSS Energy en temps réel'),t('Follow a reading through the multi-agent calculation model. My work focused on access through the gateway and the interface used to inspect results.','Suis une mesure dans le modèle multi-agents. Mes contributions portent ici sur la passerelle d’accès et l’interface de consultation des résultats.')],
 ['billing',t('Find a billing discrepancy','Repérer un écart de facturation'),t('I developed comparisons at monthly and 15-minute intervals. Switch granularity to see how a monthly total can hide offsetting changes.','J’ai développé la comparaison au mois et au pas de 15 minutes. Change de granularité pour voir comment deux écarts peuvent se compenser sur un mois.')]]
 },
 {
 key:'bank',name:names[2]||t('Banking migration','Migration bancaire'),company:'Capgemini',date:'2023',
 role:t('Backend developer','Développeur backend'),
 intro:t('A bank was migrating its information system. I analysed business and technical specifications and developed Spring Boot services to support the migration.','Dans le cadre d’une migration du système d’information bancaire, j’ai analysé les spécifications fonctionnelles et techniques puis développé des services Spring Boot.'),
 architecture:t('The migration involves a source and target system. The diagram shows potential integration points. The placement of XSLT and Oracle is indicative.','La migration relie un système source à un système cible. Le positionnement des transformations XSLT et des accès Oracle reste indicatif.'),
 stack:t('Java and Spring Boot were my main development tools. Oracle and XSLT are shown as technologies in the project environment.','J’ai principalement travaillé avec Java et Spring Boot. Oracle et XSLT figurent ici comme technologies de l’environnement projet.'),
 layers:['Java','Spring Boot','Oracle · XSLT'],
 demos:[['fix',t('From specification to fix','De la spécification au correctif'),t('I maintained backend services and resolved defects with the team. This fictional input illustrates how to check a service response against a business requirement.','J’ai assuré la maintenance des services et corrigé des anomalies avec l’équipe. Cet exemple fictif montre comment vérifier une réponse par rapport à la règle métier.')]]
 },
 {
 key:'access',name:names[3]||t('Social support','Accompagnement social'),company:'Capgemini',date:t('Nov 2022 – Apr 2023','Nov. 2022 – avr. 2023'),
 role:t('Full stack developer','Développeur full stack'),
 intro:t('A social support application needed clearer interfaces and controlled access. I redesigned screens and built the administration interface for roles and permissions.','Une application d’accompagnement social nécessitait des écrans plus clairs et un accès maîtrisé. J’ai retravaillé les interfaces et développé l’administration des rôles et des droits.'),
 architecture:t('User and administrator actions reach an Express API through Angular. The API verifies permissions. Cloud and container links are illustrative.','Les actions des utilisateurs et des administrateurs passent par Angular et une API Express qui vérifie les droits. Les liens d’hébergement sont illustratifs.'),
 stack:t('I developed Node.js APIs, tested the backend with Chai and Mocha, and containerised the application with Docker in an AWS environment.','J’ai développé les API Node.js, testé le backend avec Chai et Mocha et conteneurisé l’application avec Docker dans un environnement AWS.'),
 layers:['Angular','Node.js · Express','Chai · Mocha','Docker · AWS'],
 demos:[['rights',t('Check a permission','Contrôler un droit'),t('I implemented role-based access checks. Compare two example roles requesting the same change to the permissions screen.','J’ai mis en place des contrôles par rôle. Compare deux profils fictifs demandant la même modification des droits.')]]
 },
 {
 key:'commerce',name:'MDB Production',company:t('Internship','Stage'),date:t('May – Sep 2021','Mai – sept. 2021'),
 role:t('Full stack developer','Développeur full stack'),
 intro:t('I built a distributed e-commerce application from scratch, from the Angular storefront to Spring Cloud services and a product recommendation engine.','J’ai conçu une boutique distribuée de zéro, de l’interface Angular aux services Spring Cloud et au moteur de recommandation.'),
 architecture:t('The gateway routes requests. Services use Eureka for discovery and OpenFeign for calls. I built a Power BI dashboard and secured the application using Spring Security and JWT.','La passerelle oriente les requêtes. Les services utilisent Eureka pour la découverte et OpenFeign pour les appels. J’ai créé un tableau de bord Power BI et sécurisé l’application avec Spring Security et JWT.'),
 stack:t('Angular Material supports the storefront. JUnit and Mockito cover service testing. The recommendation engine uses Python and Flask.','Angular Material sert à la boutique. JUnit et Mockito couvrent les tests de services. Le moteur de recommandation utilise Python et Flask.'),
 layers:['Angular · Material','Spring Cloud · JWT','Eureka · OpenFeign','JUnit · Mockito','Flask · Power BI'],
 demos:[['discovery',t('Find a service','Découvrir un service'),t('I connected microservices through OpenFeign and Eureka. Follow a sample request from gateway to service discovery and the downstream call.','J’ai relié les microservices avec OpenFeign et Eureka. Suis un exemple de requête de la passerelle à la découverte puis à l’appel du second service.')],
 ['recommend',t('Recommend a product','Recommander un produit'),t('I developed a collaborative filtering engine. This simplified example finds a similar basket and suggests an item missing from yours.','J’ai développé un moteur de filtrage collaboratif. Cet exemple simplifié repère un panier similaire et propose un article absent du tien.')]]
 }
]

