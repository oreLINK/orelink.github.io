---
tuile:
  titre: "Refonte du modèle de contrats"
  resume: "Des pipelines incrémentaux en architecture médaillon pour le modèle de gestion des contrats."
fiche:
  titre: "Refonte du modèle de gestion des contrats, des pipelines delta en architecture médaillon"
  resume: "Développement de pipelines de données incrémentaux, en architecture médaillon, pour optimiser l'intégration des données d'un leader mondial de la technologie appliquée à la mode. Le résultat : une base de données solide et partagée, des temps de traitement réduits de 30 % et des projets BI plus rapides à déployer."
debut: 2025-04-01
fin: 2025-04-01
statut: termine
stack: [Azure Data Factory, Snowflake, PL/SQL, Oracle Database]
couleur: "#4FA8FF"
logo: logos/projets/projet-10.svg
experience: experience-4
---

## Quelle était la situation au départ ?

Chez un **leader mondial de la technologie appliquée à la mode**, le **modèle de gestion des contrats** devait être repensé pour **optimiser l'intégration des données**.

J'ai commencé par **définir les spécifications techniques** des nouveaux flux.

## Qu'est-ce que ça fait ?

- **Des pipelines incrémentaux** : seules les données qui ont changé depuis le dernier chargement sont traitées (logique delta).
- **Trois couches, bronze, argent et or** : des flux de données évolutifs et faciles à maintenir.
- **Une base partagée pour les projets BI** : des données de qualité, cohérentes et disponibles en continu pour les projets qui en dépendent.

## Comment je l'ai construit, et pourquoi ?

- **Une logique delta** plutôt que des rechargements complets, pour ne traiter que ce qui change.
- **L'architecture médaillon** : chaque couche a son rôle, de la donnée brute (bronze) à la donnée prête pour la BI (or).
- **Des procédures stockées** en PL/SQL, et l'**optimisation des traitements existants** pour gagner en performance et en fiabilité.
- Les flux s'appuient sur **Azure Data Factory**, **Snowflake** et **Oracle Database**.

## Qu'est-ce que j'en ai tiré ?

- **30 % de temps de traitement en moins.**
- **Des données plus cohérentes** d'un système à l'autre.
- **Des projets BI plus rapides à déployer**, sur une base commune.

Une base de données bien construite se voit peu : elle se mesure aux projets qu'elle rend plus simples.
