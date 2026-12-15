---
tuile:
  titre: "Synchronisation des ventes"
  resume: "Des flux génériques qui centralisent les ventes de plus de 20 filiales dans le CRM Salesforce."
fiche:
  titre: "Synchronisation des données de ventes, des flux génériques pour un déploiement CRM mondial"
  resume: "Mise en place de flux de données génériques et évolutifs pour synchroniser les données de ventes, dans le cadre du déploiement mondial d'une solution CRM de premier plan pour un groupe multinational de santé animale. Les ventes de plus de 20 filiales sont centralisées dans Salesforce, avec plus de 50 % de préparation manuelle en moins."
debut: 2024-12-01
fin: 2024-12-01
statut: termine
stack: [Talend, PL/SQL, Java, Google BigQuery, GCP]
couleur: "#60A5FA"
logo: logos/projets/projet-11.svg
experience: experience-4
---

## Quelle était la situation au départ ?

Un **groupe multinational de santé animale** déployait une **solution CRM de premier plan** dans le monde entier.

Pour que chaque filiale y retrouve ses ventes, il fallait des **flux de données génériques et évolutifs**, à partir de **fichiers de ventes venus de sources multiples**, aux formats différents.

## Qu'est-ce que ça fait ?

- **Consolide les fichiers de ventes** de plusieurs sources et **harmonise leurs formats** pour l'intégration.
- **Historise les données** et **calcule le prix moyen** des produits.
- **Centralise les ventes dans Salesforce** pour plus de 20 filiales.

## Comment je l'ai construit, et pourquoi ?

- **Des flux génériques** plutôt qu'un flux par filiale : le même traitement sert à chaque pays, ce qui permet un **déploiement pays par pays, économe en coûts**.
- **Un référentiel de prix multicritère et multiniveau**, pour garder des prix cohérents d'une filiale à l'autre.
- Les flux s'appuient sur **Talend**, **PL/SQL**, **Java**, **Google BigQuery** et **GCP**.

## Qu'est-ce que j'en ai tiré ?

- **Plus de 50 % de préparation manuelle en moins**, soit plusieurs heures gagnées chaque mois dans chaque filiale.
- **Des données de ventes de meilleure qualité** pour l'analyse.
- **Un déploiement international du CRM sans accroc.**

Un flux générique demande plus de réflexion au départ, mais c'est lui qui rend possible un déploiement dans plus de vingt pays.
