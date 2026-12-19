export const fr=document.documentElement.lang==='fr'
export const t=(en,frText)=>fr?frText:en
const names=window.previewNames||[]
export const missions=[
 {
 key:'distributed',name:names[0]||t('Distributed services','Services distribués'),company:'Onepoint',date:t('Nov 2026 – present','Nov. 2026 – aujourd’hui'),
 role:t('Full Stack consultant','Consultant Full Stack'),
 intro:t("Four React applications and nine Spring Boot microservices run in an Azure and Kubernetes environment.","La plateforme regroupe quatre applications React et neuf microservices Spring Boot dans un environnement Azure et Kubernetes."),
 architecture:t('Each backend service has its own database. The API routes and deployment links shown here are illustrative.','Chaque service backend possède sa propre base. Les routes API et les liens de déploiement sont illustratifs.'),
 stack:t("The frontend uses React and Redux. The backend uses Java and Spring Boot.","Les interfaces utilisent React et Redux. Le backend repose sur Java et Spring Boot."),
 layers:['React · Redux','Java · Spring Boot','PostgreSQL · Kafka','Azure · Kubernetes'],
 demos:[['scope',t('One service, one database','Un service, une base'),t('Each service accesses its own database. The API routes are examples.','Chaque service accède à sa propre base. Les routes API sont illustratives.')]]
 },
 {
 key:'energy',name:names[1]||t('Energy & billing','Énergie et facturation'),company:'Sully Group',date:t('Jan 2024 – Mar 2026','Janv. 2024 – mars 2026'),
 role:t('Software engineer','Ingénieur logiciel'),
 intro:t("BOSS Energy processes energy readings in real time. BOSS Billing handles billing, data history and version comparisons.","BOSS Energy traite les mesures énergétiques en temps réel. BOSS Billing gère la facturation, l’historisation et la comparaison des versions."),
 architecture:t("A shared gateway serves both domains. Energy uses multiple agents, while Billing relies on microservices.","Une gateway commune dessert les deux domaines. Energy utilise une architecture multi-agents et Billing repose sur des microservices."),
 stack:t("Angular and AG Grid display the results. Oracle supports data processing and Kafka carries events.","Angular et AG Grid affichent les résultats. Oracle assure les traitements de données et Kafka transporte les événements."),
 layers:['Angular · Material · AG Grid','Java 21 · Spring Boot 3','Oracle · PL/SQL · Kafka','Spock · Groovy · Cucumber'],
 demos:[['agents',t('BOSS Energy in real time','BOSS Energy en temps réel'),t('Several agents process a reading before the results become available.','Plusieurs agents traitent une mesure avant la mise à disposition des résultats.')],
 ['billing',t('Find a billing discrepancy','Repérer un écart de facturation'),t('Two opposite changes cancel out in the monthly total.','Deux écarts opposés se compensent dans le total mensuel.')]]
 },
 {
 key:'bank',name:names[2]||t('Banking migration','Migration bancaire'),company:'Capgemini',date:'2023',
 role:t('Backend developer','Développeur backend'),
 intro:t("The BELLE project covers the migration of a banking information system to Arkéa.","Le projet BELLE porte sur la migration d’un système d’information bancaire vers Arkéa."),
 architecture:t('The migration involves a source and target system. The diagram shows potential integration points. The placement of XSLT and Oracle is indicative.','La migration relie un système source à un système cible. Le positionnement des transformations XSLT et des accès Oracle reste indicatif.'),
 stack:t("The project environment includes Java, Spring Boot, Oracle and XSLT.","L’environnement du projet comprend Java, Spring Boot, Oracle et XSLT."),
 layers:['Java 11','Spring Boot','Oracle · XSLT'],
 demos:[['fix',t('From specification to fix','De la spécification au correctif'),t('A fictional input illustrates how a service response is checked against a requirement.','Un exemple fictif illustre le contrôle d’une réponse par rapport à une règle métier.')]]
 },
 {
 key:'access',name:names[3]||t('Social support','Accompagnement social'),company:'Capgemini',date:t('Nov 2022 – Apr 2023','Nov. 2022 – avr. 2023'),
 role:t('Full stack developer','Développeur full stack'),
 intro:t("The web application supports professionals who protect and assist women affected by human trafficking.","L’application web accompagne les professionnels qui protègent et soutiennent les femmes victimes de traite des êtres humains."),
 architecture:t('User and administrator actions reach an Express API through Angular. The API verifies permissions. Cloud and container links are illustrative.','Les actions des utilisateurs et des administrateurs passent par Angular et une API Express qui vérifie les droits. Les liens d’hébergement sont illustratifs.'),
 stack:t("The backend uses Express, Mocha and Chai. Docker and AWS are part of the deployment environment.","Le backend utilise Express, Mocha et Chai. Docker et AWS font partie de l’environnement de déploiement."),
 layers:['Angular','Node.js · Express','Chai · Mocha','Docker · AWS'],
 demos:[['rights',t('Check a permission','Contrôler un droit'),t('Two roles request the same change to the access settings.','Deux rôles demandent la même modification des droits.')]]
 },
 {
 key:'commerce',name:'MDB Production',company:t('Internship','Stage'),date:t('May – Sep 2021','Mai – sept. 2021'),
 role:t('Full Stack developer intern','Stagiaire développeur Full Stack'),
 intro:t("The distributed e-commerce platform combines an Angular storefront, Spring Boot microservices and product recommendations.","La plateforme e-commerce distribuée associe une boutique Angular, des microservices Spring Boot et des recommandations de produits."),
 architecture:t("Spring Cloud Gateway routes requests. Services use Eureka for discovery and OpenFeign for inter-service calls.","Spring Cloud Gateway oriente les requêtes. Les services utilisent Eureka pour la découverte et OpenFeign pour les appels interservices."),
 stack:t('Angular Material supports the storefront. JUnit and Mockito cover service testing. The recommendation engine uses Python and Flask.','Angular Material sert à la boutique. JUnit et Mockito couvrent les tests de services. Le moteur de recommandation utilise Python et Flask.'),
 layers:['Angular · Material','Spring Boot · Spring Cloud','Spring Security · OAuth2 · JWT','Eureka · OpenFeign','JUnit · Mockito','Flask · Power BI'],
 demos:[['discovery',t('Find a service','Découvrir un service'),t('The example shows routing, discovery and an inter-service call.','Cet exemple illustre le routage, la découverte et un appel interservices.')],
 ['recommend',t('Recommend a product','Recommander un produit'),t('The engine suggests an item from similar baskets.','Le moteur propose un article issu de paniers similaires.')]]
 }
]

