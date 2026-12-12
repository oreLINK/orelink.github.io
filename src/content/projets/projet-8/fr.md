---
tuile:
  titre: "KPI BI automatisés"
  resume: "Des pipelines Databricks qui automatisent les KPI d'un groupe mondial de santé animale."
fiche:
  titre: "Standardisation et automatisation des indicateurs BI"
  resume: "Mise en place d'un reporting automatisé et standardisé pour un groupe international de santé animale, aligné sur ses objectifs stratégiques. Des pipelines Databricks en architecture médaillon alimentent Power BI depuis une source unique et font gagner plus de 50 heures par mois aux équipes métier."
debut: 2025-09
fin: 2025-09
statut: termine
stack: [Databricks, PL/SQL, Python, JD Edwards, Power BI]
ordre: 7
couleur: "#D4A63A"
logo: logos/projets/projet-8.svg
experience: experience-4
---

## Quelle était la situation au départ ?

Pour un **groupe international de santé animale**, client de Thélio, les indicateurs de performance devaient être **alignés sur les objectifs stratégiques du groupe**.

Les données venaient de **JD Edwards (JDE)** et d'autres sources, et les équipes métier passaient du temps à les **extraire à la main**.

## Qu'est-ce que ça fait ?

- **Des KPI standardisés et automatisés**, à jour pour décider en temps réel.
- **Des tables gold** comme **source unique** des tableaux de bord Power BI : les mêmes chiffres dans tous les services.
- **Moins d'extractions manuelles** pour les équipes métier.

## Comment je l'ai construit, et pourquoi ?

- **Des pipelines Databricks en architecture médaillon** (bronze, argent, or) traitent les données de JDE et des autres sources, jusqu'aux tables gold prêtes pour Power BI.
- **Des paramètres d'environnement** et **une date par défaut** quand aucune n'est fournie : les mêmes pipelines tournent partout, sans réglage à la main.
- **Les scripts existants optimisés** pour être plus faciles à maintenir et tenir la montée en charge.

## Comment ça tourne sans moi ?

- **Des Jobs Databricks** orchestrent les pipelines : les données restent fiables et disponibles en continu.
- **Une documentation technique et fonctionnelle**, alignée sur les besoins métier, permet de reprendre et de faire évoluer le système.

## Qu'est-ce que j'en ai tiré ?

Les équipes métier gagnent **plus de 50 heures par mois** et disposent de KPI fiables pour **décider en temps réel**.

Une **source unique de vérité** compte autant que les tableaux de bord eux-mêmes : quand tous les services lisent les mêmes tables gold, on discute des décisions, plus des chiffres.
