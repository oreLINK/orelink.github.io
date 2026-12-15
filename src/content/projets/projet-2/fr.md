---
tuile:
  titre: "Frais réels ou forfait"
  resume: "Savoir si déduire ses frais réels vaut mieux que l'abattement de 10 %, sans qu'aucune donnée ne quitte le navigateur."
fiche:
  titre: "Simulateur de frais réels"
  resume: "Calculer ses frais réels de salarié et les comparer à l'abattement forfaitaire de 10 %, pour les revenus 2025. Une question à la fois, trois scénarios comparés et un PDF complet à télécharger, sans qu'aucune donnée ne quitte le navigateur."
debut: 2026-04-15
statut: en-ligne
lien: https://orelink.github.io/frais-reels/
depot: https://github.com/oreLINK/frais-reels
stack: [React, Vite, Tailwind CSS, jsPDF]
couleur: "#1F8A5B"
logo: logos/projets/projet-2.svg
---

## Quelle était la situation au départ ?

Chaque année, les salariés peuvent déduire leurs frais réels au lieu de l'abattement forfaitaire de 10 %. Le calcul est fastidieux et la question reste : *est-ce que ça vaut le coup ?*

## Qu'est-ce que ça fait ?

Le simulateur y répond pour les revenus 2025 (déclaration 2026), en quatre temps :

1. **Accueil** : les dates limites de déclaration.
2. **Liste des pièces** à avoir sous la main, en cinq catégories.
3. **Simulateur en cinq étapes**, une question à la fois.
4. **Synthèse** : trois scénarios comparés, et un **PDF complet** à télécharger.

## Comment je l'ai construit, et pourquoi ?

- **Un fichier central pour la fiscalité** (`config/fiscalite.js`) : tous les barèmes de l'année au même endroit, faciles à mettre à jour l'an prochain.
- **Des références légales** (BOFiP) associées à chaque règle.
- **Un moteur de calcul fait de fonctions pures**, sans effet de bord, séparé de l'interface.
- **Un état global** géré avec `useReducer`.

### Confidentialité

Aucun backend, aucun cookie, aucun `localStorage` : tout le calcul a lieu dans le navigateur. La mesure d'audience (GoatCounter) ne compte que les visites, sans cookie ni donnée personnelle, et sans aucun lien avec les montants saisis.

## Comment ça tourne sans moi ?

GitHub Actions vérifie le build sur chaque pull request et publie sur GitHub Pages à chaque push sur `main`.
