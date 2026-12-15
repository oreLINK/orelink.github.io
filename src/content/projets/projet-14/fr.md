---
tuile:
  titre: "Internalisation des flux de données"
  resume: "Des pipelines Talend gérés en interne, à la place des anciens flux PHP qui synchronisaient les plateformes."
fiche:
  titre: "Internalisation des flux de données opérationnels, de PHP à Talend"
  resume: "Modernisation et internalisation des flux de données qui synchronisent les plateformes d'un acteur majeur du tourisme résidentiel. Les anciens flux PHP laissent place à des pipelines Talend maintenus en interne : plus fiables, moins dépendants des prestataires et plus de 25 % moins coûteux à maintenir."
debut: 2022-11-01
fin: 2022-11-01
statut: termine
stack: [Talend Open Studio, PL/SQL, Java, ETL Tool]
couleur: "#A78BFA"
logo: logos/projets/projet-14.svg
experience: experience-4
---

## Quelle était la situation au départ ?

Un **acteur majeur du tourisme résidentiel** synchronisait ses plateformes avec des **flux PHP hérités**, difficiles à maintenir et dépendants de **prestataires externes**.

Ces flux alimentent la **plateforme de gestion en ligne** utilisée par les **propriétaires** et par **toutes les équipes métier** : ils sont critiques.

## Qu'est-ce que ça fait ?

- **Synchronise les plateformes** grâce à des pipelines **Talend** gérés en interne.
- **Applique les règles métier** et **surveille les flux** avec **EtlTool**.
- **Alimente la plateforme de gestion en ligne** des propriétaires et des équipes métier.

## Comment je l'ai construit, et pourquoi ?

- **Remplacer les flux PHP par des pipelines Talend**, plus faciles à maintenir et pris en main par les équipes internes.
- **Java pour les cas de traitement complexes**, là où les composants standard ne suffisaient pas.
- **Des tests de non-régression**, pour garantir que les nouveaux flux sont aussi stables et fiables que les anciens.

## Qu'est-ce que j'en ai tiré ?

- **La maîtrise retrouvée des flux critiques**, et moins de dépendance aux prestataires externes.
- **Plus de 25 % de coûts de maintenance en moins.**
- **Des incidents résolus en quelques heures**, au lieu de plusieurs jours.

Reprendre la main sur un flux critique, c'est autant une question d'outillage que de tests : sans non-régression, pas de bascule sereine.
