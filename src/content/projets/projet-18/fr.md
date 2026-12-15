---
tuile:
  titre: "XML-UBL"
  resume: "Une librairie Java pour générer des fichiers XML conformes au standard UBL 2.1."
fiche:
  titre: "XML-UBL, une librairie Java pour générer des documents UBL 2.1"
  resume: "Conception et développement d'une librairie Java qui crée des fichiers XML conformes au standard international UBL 2.1, au sein d'une legaltech du sud-ouest. Factures, avoirs et autres documents sont générés automatiquement, prêts à s'intégrer dans des systèmes de facturation ou de gestion électronique."
debut: 2021-06-16
fin: 2021-08-27
statut: termine
depot: https://github.com/oreLINK/XML-UBL
stack: [Java, JAXB, UBL, XML, GitHub]
couleur: "#EA580C"
logo: logos/projets/projet-18.svg
experience: experience-3
---

## Quelle était la situation au départ ?

Une **legaltech du sud-ouest** devait produire des **documents électroniques conformes aux normes fiscales et européennes** : factures, avoirs, bons de livraison.

Le standard international **UBL 2.1** (*Universal Business Language*) les décrit en **XML**, avec un schéma officiel strict. Les écrire à la main n'était pas envisageable.

## Qu'est-ce que ça fait ?

- **Représente les structures UBL en classes Java** : documents, modules et éléments (factures, livraisons, etc.).
- **Génère dynamiquement les fichiers XML** via **JAXB**, en respectant le schéma officiel UBL.
- **Automatise l'insertion des données** dans les documents, pour les intégrer dans des systèmes de facturation ou de gestion électronique.

## Comment je l'ai construit, et pourquoi ?

- **Une architecture modulaire** qui suit celle d'UBL : un document contient des éléments et des modules, eux-mêmes faits d'éléments. La librairie reste **évolutive** et **facile à intégrer**.
- **Des classes qui collent au schéma officiel**, pour que chaque fichier généré soit conforme par construction.
- **Un manuel d'utilisation** et une **documentation du code**, pour faciliter la prise en main par les autres développeurs.

## Comment ça tourne sans moi ?

- **Le suivi des versions et des fonctionnalités se fait sur GitHub**, où le code est public, sous licence MIT.
- Le **README** sert de manuel : structure d'un document, création des modules et des éléments, exemples de code.

## Qu'est-ce que j'en ai tiré ?

- **La génération de documents conformes est automatisée**, prête à s'intégrer dans d'autres systèmes.
- Modéliser un standard aussi vaste qu'UBL m'a appris à **découper un problème en briques réutilisables**.

La conformité ne s'ajoute pas à la fin : elle se construit dès la modélisation des classes.
