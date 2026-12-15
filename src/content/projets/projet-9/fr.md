---
tuile:
  titre: "Démocratisation de la BI"
  resume: "Un reporting Power BI centralisé pour suivre les commandes internes, à la place des fichiers Excel."
fiche:
  titre: "Démocratiser la BI, des fichiers Excel au reporting Power BI"
  resume: "Conception et développement de bout en bout d'un reporting Power BI pour le suivi périodique des commandes internes d'un leader mondial des solutions industrielles pour la mode. Il remplace des fichiers Excel éparpillés, divise par deux l'effort de reporting manuel et fait passer les décisions de plusieurs jours à quelques heures."
debut: 2025-05-01
fin: 2025-05-01
statut: termine
stack: [Power BI, DAX, Snowflake, Modélisation de données]
couleur: "#F2C811"
logo: logos/projets/projet-9.svg
experience: experience-4
---

## Quelle était la situation au départ ?

Chez un **leader mondial des solutions industrielles pour la mode**, le suivi périodique des **commandes internes** reposait sur des **fichiers Excel éparpillés**, échangés entre les équipes.

J'ai commencé par **recueillir les besoins métier** et **analyser l'architecture du Data Warehouse** existant.

## Qu'est-ce que ça fait ?

- **Des tableaux de bord Power BI interactifs** pour suivre les commandes internes, avec la logique métier propre aux équipes.
- **Un reporting centralisé** à la place des fichiers Excel : une seule source, prête à grandir.
- **Un outil du quotidien** : les équipes opérationnelles s'en servent chaque jour.

## Comment je l'ai construit, et pourquoi ?

- **Un modèle en étoile**, selon les bonnes pratiques BI : une table de faits entourée de ses dimensions, simple à comprendre et rapide à interroger.
- **Des mesures DAX** sur mesure, pour traduire les règles métier dans les tableaux de bord.
- **Les données du Data Warehouse (Snowflake)**, plutôt que des extractions à la main.

## Qu'est-ce que j'en ai tiré ?

- **50 % d'effort de reporting manuel et d'échanges de fichiers Excel en moins.**
- **Des décisions prises en quelques heures** au lieu de plusieurs jours.

Démocratiser un outil BI, c'est d'abord le faire adopter : un reporting utilisé chaque jour par les équipes vaut plus qu'un modèle parfait que personne n'ouvre.
