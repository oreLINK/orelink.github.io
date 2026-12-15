---
name: add-project
description: Ajoute un nouveau projet au portfolio orelink.github.io (section Projets) - dossier src/content/projets/projet-<n>/ avec fr.md et en.md, logo dans public/logos/projets/, ligne dans param.json - à partir des infos données dans la demande, en posant via AskUserQuestion les questions sur ce qui manque. À utiliser dès que l'utilisateur tape /add-project, ou demande d'ajouter, d'intégrer, de publier ou de créer un projet, une réalisation, une tuile projet ou une fiche projet sur son site ou son portfolio, même sans nommer le skill (ex. « mets mon appli X sur le site », « ajoute mon repo GitHub Y aux projets »).
---

# add-project

Intègre un nouveau projet au portfolio : sa **tuile projet** (dans la section Projets) et sa **fiche
projet** (ouverte par-dessus la page, adresse `/#projet-<n>`), en français et en anglais.

Ce skill décrit l'état du dépôt au moment où il a été écrit. **La source de vérité reste le code** :
avant d'écrire quoi que ce soit, relis `src/content.config.ts` (collections `projets` et
`projetsEn`), `src/lib/projets.ts` (`verifierProjets`) et la partie « Projects » de `README.md`. Si
un champ y diffère de ce qui est écrit ici, suis le code, puis signale l'écart à l'utilisateur en fin
de tâche (ce skill est à mettre à jour, voir AGENTS.md).

Réponds à l'utilisateur en français.

## 1. Lire l'état actuel

- **Prochain id** : le plus grand `n` parmi les dossiers `src/content/projets/projet-<n>/` **et** les
  `id` de `src/data/param.json → sections.projets.elements`, plus un. Un numéro ne se réutilise
  jamais, même si un dossier a été supprimé : c'est ce qui empêche de deviner un projet non publié.
- **Cadres possibles** : les `id` et noms de `src/data/experiences.json` (entreprises) et
  `src/data/formations.json` (diplômes), pour proposer les bons choix.
- Un exemple complet à imiter pour le ton et la forme : un `fr.md` / `en.md` existant récent.

## 2. Rassembler les informations

Extrais d'abord tout ce que la demande donne (texte, lien de dépôt, URL en ligne, fichiers joints).
Si un dépôt GitHub public est donné, tu peux le lire (`gh repo view`, `gh api`, README, `package.json`,
favicon) pour en tirer la stack, les dates et la matière du texte : c'est moins de questions pour
l'utilisateur. Ne publie rien vers l'extérieur.

Ce qu'il faut au final (en-tête de `fr.md`) :

| Champ | Obligatoire | Contenu |
|---|---|---|
| `tuile.titre` | oui | Titre court pour la tuile, sur un ton professionnel : le nom du produit s’il en a un (« Pottoka »), sinon l’essentiel du projet en quelques mots (« Reporting KPI automatisé », « Démocratisation de la BI »). Pas de jeu de mots ni de formule familière. |
| `tuile.resume` | oui | Une phrase, ~100 caractères : ce que c'est. |
| `fiche.titre` | oui | Titre plus long pour la fiche, factuel et professionnel : « Nom, ce que fait le projet » (« Bluebird, prévisions d’enneigement dans les Pyrénées »). |
| `fiche.resume` | oui | Deux ou trois phrases : quoi, pour qui, ce qui le distingue. |
| `debut` | oui | `AAAA-MM-JJ` ; le 1er du mois (`AAAA-MM-01`) si le jour est inconnu. Le jour sert au tri, la fiche n'affiche que le mois. |
| `fin` | non | `AAAA-MM-JJ` (même règle), ≥ `debut`. Absente : la période se lit « – aujourd'hui ». |
| `statut` | oui | `en-ligne`, `en-cours` ou `termine`. |
| `lien` | non | URL du projet en ligne (bouton « Voir le projet »). |
| `depot` | non | URL du code source ; à omettre pour un dépôt privé. |
| `stack` | non | Liste de technologies, ex. `[React, Vite, CSS]`. |
| `logo` | oui si publié | `logos/projets/projet-<n>.svg` (ou `.png`), carré. |
| `couleur` | non | `"#RRGGBB"`, pastille affichée tant qu'il n'y a pas de logo. |
| `experience` / `formation` / `associatif` | non, un seul | Cadre : `experience: experience-<k>` (pro), `formation: formation-<k>` (études), `associatif: true` (projet mené pour une association : type « Associatif », sans lien avec `benevolat.json`), aucun des trois (perso). |

Le schéma est strict : un champ inconnu fait échouer le build. N'en ajoute pas.

Puis, pour la **fiche**, il faut de la matière pour le corps (étape 3) et le choix de **visibilité**
(étape 4).

### Poser les questions qui manquent

Utilise `AskUserQuestion` pour ce que la demande et le dépôt ne disent pas, regroupé en un ou deux
appels (4 questions max par appel), en proposant des options concrètes déduites de ce que tu sais.
Les priorités :

1. **Cadre** : options « Perso », « Associatif », puis les entreprises / diplômes plausibles (d'après
   les dates ou le contexte), avec leur id en description.
2. **Statut** : en ligne / en cours / terminé.
3. **Période** : si début ou fin manquent, ou si le jour manque (propose les dates du premier et du
   dernier commit du dépôt).
4. **Logo** : « J'ai un fichier (donne son chemin) » / « Reprendre le favicon du dépôt » / « Pastille
   couleur provisoire » / « Je te laisse proposer un SVG ». Un logo repris d'ailleurs doit être lu
   avant d'être copié (pas de `<script>`, pas de ressource externe dans un SVG).
5. **Visibilité** : voir l'étape 4.

Ne pose pas de question dont la réponse est évidente ou sans conséquence (la couleur, par exemple :
choisis-en une qui va avec le logo). Ne demande pas les textes anglais : traduis-les toi-même.
Si la matière manque pour le corps de la fiche, demande-la en texte libre (option « Autre ») plutôt
que d'inventer : chiffres, choix techniques, clients et résultats doivent venir de l'utilisateur ou
du dépôt.

## 3. Écrire les fichiers

### `src/content/projets/projet-<n>/fr.md`

En-tête dans l'ordre ci-dessous (celui des projets existants), valeurs texte entre guillemets
doubles :

```yaml
---
tuile:
  titre: "Nom"
  resume: "Une phrase."
fiche:
  titre: "Nom, accroche plus longue"
  resume: "Deux ou trois phrases."
debut: 2026-09-27
fin: 2026-11-30
statut: en-ligne
lien: https://…
depot: https://github.com/…
stack: [HTML, CSS]
couleur: "#E8962E"
logo: logos/projets/projet-<n>.svg
experience: experience-4
---
```

Le corps est du Markdown ; **chaque intertitre `##` devient une tuile de verre** dans la fiche
(`src/lib/tuiles.ts`). Il suit les cinq questions, dans cet ordre, avec une espace insécable
(U+00A0) avant le « ? » comme dans les fichiers existants :

1. `## Quelle était la situation au départ ?` : contexte, problème, pour qui, contraintes.
2. `## Qu'est-ce que ça fait ?` : ce que fait le produit, idéalement trois fonctions clés.
3. `## Comment je l'ai construit, et pourquoi ?` : architecture, deux ou trois décisions avec les
   options écartées (`###` pour les sous-parties).
4. `## Comment ça tourne sans moi ?` : automatisation, tests, déploiement, suivi, coût.
5. `## Qu'est-ce que j'en ai tiré ?` : ce qui a marché, ce que je ferais autrement, la suite.

Une question sans matière peut être omise plutôt que remplie de vide. Pour un projet en cours,
`## Où j'en suis ?` peut remplacer la dernière. Pour un projet raconté comme un événement, les
intertitres `## Avant`, `## Pendant`, `## Après` forment une frise (jalons reliés) à la place des
questions.

Style : première personne, phrases courtes, **gras** sur les mots clés, listes à puces pour les
décisions. Pas de titre `#` ni de répétition du résumé en tête du corps : la fiche les affiche déjà.
Pour un projet pro, ne précise pas que le client était celui de l'entreprise (« client de Thélio ») :
la fiche affiche déjà l'entreprise dans le type, et le client se décrit sans son nom (« un groupe
international de santé animale »).

### `src/content/projets/projet-<n>/en.md`

Uniquement les champs traduisibles, puis le corps traduit :

```yaml
---
tuile:
  titre: "Name"
  resume: "One sentence."
fiche:
  titre: "Name, longer hook"
  resume: "Two or three sentences."
---
```

Ajoute `stack:` seulement si une technologie se traduit (la liste remplace alors la française en
entier). Intertitres anglais : « What was the starting point? », « What does it do? », « How did I
build it, and why? », « How does it run without me? », « What did I take away from it? », « Where
does it stand? » (pas d'espace avant « ? ») ; la frise devient « Before / During / After ». Tout autre champ fait échouer
le build.

### Le logo

Fichier carré dans `public/logos/projets/projet-<n>.<ext>` (SVG de préférence, sinon 400 × 400),
référencé sans `public/` dans `logo`. Un fichier référencé mais absent fait échouer le build
(`src/components/LogoProjet.astro`).

## 4. Visibilité et ordre

- Ajoute `{ "id": "projet-<n>", "local": …, "deploye": … }` **à la fin** de
  `src/data/param.json → sections.projets.elements`, sans toucher aux autres lignes (l'utilisateur
  y règle lui-même ce qui est montré). Garde l'indentation du fichier.
- Par défaut : `"local": true, "deploye": false` (visible avec `npm run dev`, pas en ligne). Mets
  `deploye: true` seulement si l'utilisateur le demande ; il faut alors un logo, sinon le build
  échoue (`verifierProjets`).
- **Ordre** : il n'y a rien à régler. Les projets sont triés par date de début, du plus récent au
  plus ancien ; il n'existe pas de champ pour forcer une position.
- **À la une** : `param.json → projetALaUne` met un seul projet en avant, dans sa propre section, avec
  son titre et son résumé longs (`fiche`). Ne le change que si l'utilisateur demande de mettre le
  nouveau projet à la une ; il remplace alors le précédent.

## 5. Vérifier

1. `npm run build` doit passer : il valide l'en-tête, la traduction, le cadre et le logo. En cas
   d'échec, corrige la cause et relance.
2. `node_modules/.bin/tsc --noEmit -p .` si du code TypeScript a été touché.
3. Si le projet est visible en local, regarde la tuile et la fiche (`npm run dev`, puis
   `/#projet-<n>` et `/en/#projet-<n>`) : titres, résumés, période, type, boutons, logo, en clair et
   en sombre, et à ~390 px de large sans défilement horizontal. Arrête le serveur que tu as lancé.

## 6. Compte rendu

En quelques lignes : l'id attribué, les fichiers créés ou modifiés, la visibilité choisie, ce qui
reste à fournir (logo définitif, relecture des textes, contenu à confirmer), et ce que tu as
supposé. Ne commite pas et ne pousse pas sans demande explicite (AGENTS.md).
