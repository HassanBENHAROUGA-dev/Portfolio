import {t} from './missions.js'
// Coordinates are the building foundations in a 960 × 720 perspective plate.
// Each key references the original Mermaid component, not a fictional endpoint.
export const plans=[
 {O:[145,168],P:[808,168],F:[326,286],K:[630,286],S1:[145,434],S2:[480,451],S3:[813,434],D1:[145,635],D2:[480,660],D3:[813,635]},
 {U:[144,178],UI:[480,185],G:[815,192],E:[255,375],B:[693,375],K:[140,536],DB:[469,554],H:[809,547],J:[248,673]},
 {S:[181,226],X:[773,226],B:[478,390],D:[198,614],T:[758,614]},
 {U:[161,189],A:[785,189],UI:[477,286],D:[795,430],API:[305,463],RB:[163,655],AWS:[714,648]},
 {U:[142,177],F:[478,198],R:[805,181],SEC:[186,355],G:[565,376],S1:[138,529],S2:[475,555],E:[818,525],D:[270,665],P:[687,665]}
]
export const landmarks=['P','E','B','API','G']
const user=t('User','Utilisateur'),business=t('Business system','Système métier')
const db=[t('Dedicated database','Base dédiée'),t('Stores the data owned by this service.','Conserve les données propres à ce service.')]
const spring=['Java / Spring Boot',t('Handles a separate business function with its own data.','Gère une fonction métier et ses propres données.')]
const micro=['Spring Boot',t('An illustrative commerce service in the distributed application.','Exemple de service marchand de l’application distribuée.')]
export const catalogue=[
 {
 O:[t('Employer','Employeur'),t('Assigns the consultant to the client.','Assure la mission de conseil chez le client.')],
 P:[t('Client','Client'),t('Hosts the consulting assignment.','Accueille le consultant sur la mission.')],
 F:['React',t('Four applications provide the user interfaces. API routing is illustrative.','Quatre applications présentent les interfaces. Le routage API est illustratif.')],
 K:['Azure / Kubernetes',t('Platform operated by the dedicated DevOps team.','Plateforme suivie par l’équipe DevOps dédiée.')],
 S1:spring,S2:spring,S3:['Spring Boot',t('Groups the other backend services in this simplified view.','Regroupe les autres services backend sur ce plan simplifié.')],
 D1:db,D2:db,D3:[db[0],t('Each remaining service also has a separate data store.','Chacun des autres services dispose aussi de son stockage.')]
 },
 {
 U:[user,t('Monitors billing and inspects energy measurements.','Surveille la facturation et consulte les mesures.')],
 UI:['Angular / Material / AG Grid',t('Displays large datasets, billing jobs and discrepancies.','Affiche les volumes de données, les traitements et leurs écarts.')],
 G:['API Gateway',t('Unifies frontend access to the energy and billing services.','Centralise les accès aux services de calcul et de facturation.')],
 E:[t('Multi-agent system','Système multi-agents'),t('Calculates energy data in real time. Agent responsibilities are simplified.','Calcule les données énergétiques en temps réel. Les rôles des agents sont simplifiés.')],
 B:[t('Microservices','Microservices'),t('Compares versions by month and by 15-minute interval.','Compare les versions au mois et au quart d’heure.')],
 DB:['Oracle / PL/SQL',t('Processes large volumes of business data.','Traite les données métier en volume.')],
 H:[t('Archive service','Service d’archivage'),t('Keeps previously temporary data for long-term retrieval.','Conserve durablement des données auparavant temporaires.')],
 K:['Apache Kafka',t('Carries asynchronous events.','Transporte les événements asynchrones.')],
 J:[t('Event log','Journal d’événements'),t('Records events for later tracing.','Retrace les échanges pour faciliter leur analyse.')]
 },
 {
 S:[business,t('Provides the original migration scope.','Définit le périmètre du système à migrer.')],
 X:['XSLT',t('Transforms structured documents. The integration point is indicative.','Transforme les documents structurés. Le point d’intégration est indicatif.')],
 B:['Java / Spring Boot',t('Implements backend features from business requirements.','Traduit les spécifications métier en fonctionnalités backend.')],
 D:['Oracle',t('Data platform in the migration environment. The access path is illustrative.','Base présente dans l’environnement. Le chemin d’accès reste indicatif.')],
 T:[business,t('Destination of the banking migration.','Destination de la migration bancaire.')]
 },
 {
 U:[user,t('Uses features available under the assigned role.','Utilise les fonctions ouvertes à son rôle.')],
 A:[t('Administrator','Administrateur'),t('Manages access through the administration interface.','Gère les accès via les écrans d’administration.')],
 UI:['Angular',t('Presents user screens and permission management.','Présente les vues utilisateur et la gestion des droits.')],
 API:['Node.js / Express',t('Receives requests and applies authorisation checks.','Reçoit les requêtes et applique les contrôles d’accès.')],
 RB:['RBAC',t('Checks whether a role grants the requested action.','Vérifie si le rôle autorise l’action demandée.')],
 AWS:['AWS',t('Cloud environment. No specific hosting topology is assumed.','Environnement cloud. La topologie reste indicative.')],
 D:['Docker',t('Packages the application into containers.','Regroupe l’application dans des conteneurs.')]
 },
 {
 U:[user,t('Browses the storefront.','Consulte la boutique.')],
 F:['Angular / Material',t('Displays products and submits shopping requests.','Affiche le catalogue et envoie les requêtes.')],
 R:['Python / Flask',t('Suggests products by collaborative filtering.','Propose des produits par filtrage collaboratif.')],
 SEC:['Spring Security / JWT',t('Protects access to application resources.','Protège les ressources de l’application.')],
 G:['Spring Cloud Gateway',t('Routes incoming requests to the services.','Distribue les requêtes entrantes aux services.')],
 S1:['Spring Boot / OpenFeign',t('Uses a declarative client for service calls.','Utilise un client déclaratif pour les appels interservices.')],
 S2:micro,E:['Eureka',t('Supports discovery of service instances.','Permet de localiser les instances de services.')],
 D:[t('Analytics data','Données d’analyse'),t('Illustrative source for reporting.','Source indicative des données du tableau de bord.')],
 P:['Power BI',t('Presents business indicators.','Affiche les indicateurs métier.')]
 }
]
