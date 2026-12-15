# AGENTS.md

Consignes pour les agents de code (et les humains) qui travaillent sur ce dépôt. Le
fonctionnement du site pour son propriétaire est dans [README.md](README.md) ; les thèmes
(saisons, fêtes, événements) dans [THEMES.md](THEMES.md).

## Le projet

Portfolio personnel statique (Astro 5, TypeScript strict), en français (`/`, par défaut) et
en anglais (`/en/`), sur une seule page : le **profil**, façon CV, dont la section **Projets**
ouvre la fiche de chaque projet par-dessus la page (`<dialog>`, adresse `/#projet-<n>`). Tous les
paramètres réglables sont dans `src/data/param.json`, seul endroit où montrer ou cacher une section
ou un de ses éléments (par `id`), à part pour `npm run dev` (`local`) et pour le site publié
(`deploye`) : lire `affichage` et `elementAffiche()` (`src/lib/reglages.ts`). `liste()` et
`projets()` écartent ce qui n'est pas montré : rien de caché n'arrive dans la page générée.
`verifierParametres()` et `verifierProjets()` contrôlent tout le contenu à chaque build, même
section coupée. `site.json` et `profil.json` ne portent que des valeurs (textes, liens). Aucun framework client, aucune
dépendance d'exécution : du HTML/CSS généré au build, plus un seul script navigateur
(`src/scripts/ui.ts`). Déployé sur GitHub Pages.

## Commandes

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # génère dist/ ET valide toutes les données : c'est le test du projet
npm run preview    # sert dist/ (pour vérifier le rendu final)
```

Il n'y a pas de suite de tests : **`npm run build` doit passer** après chaque changement.
Il vérifie les JSON de `src/data/` (zod), les traductions et les types. Pour un changement
visuel, vérifier aussi le rendu dans un navigateur, en clair **et** en sombre, sur
ordinateur **et** à ~390 px de large (pas de défilement horizontal).

## Où sont les choses

| Chemin | Rôle |
|---|---|
| `src/data/*.json` | Le contenu (profil, expériences, formations, certifications, bénévolat, textes du site). Source de vérité, en français. |
| `src/data/param.json` | Tous les paramètres : ce qui s'affiche (sections et éléments, par `id`), couleur d'accent, hauteur des replis, thèmes. |
| `src/data/en/*.json` | Traduction anglaise : **uniquement les champs à traduire** (voir « Langues »). |
| `src/content/projets/projet-<n>/` | Un projet par dossier : `fr.md` (en-tête complet : tuile ; corps : fiche), `en.md` (traduction, facultatif). |
| `src/content/legal/` | Mentions légales et confidentialité, un fichier par langue (`fr.md`, `en.md`, tous deux obligatoires), ouvertes par-dessus la page depuis la balance du pied de page (`Legal.astro`, `/#legal`, pas de page à part) : une tuile par partie `##`. À tenir à jour si la mesure d'audience, l'hébergeur ou ce que garde le navigateur change. |
| `src/content.config.ts` | Schémas des listes de `src/data/` et des projets. |
| `src/lib/reglages.ts` | Schémas de `site.json`, `profil.json`, `param.json` ; `reglages(langue)` → `{ site, profil, t }` ; `parametres`, `affichage`, `elementAffiche()`. |
| `src/lib/i18n.ts` | Langues, `langueDe(Astro.url)`, pose des traductions sur le français. |
| `src/lib/contenu.ts` | `liste(nom, langue)` : une liste de `src/data/` traduite. |
| `src/lib/dates.ts` | Dates « AAAA-MM » (« AAAA-MM-JJ » pour les projets, affichées au mois), périodes et durées, en fr et en en. |
| `src/lib/badge.ts` | Badge « Made by ore_link » : son CSS, son HTML et sa version SVG, par thème, avec ou sans café. |
| `src/lib/tuiles.ts` | Plugin rehype : sur les fiches projet, une tuile de verre par intertitre `##` (les cinq questions, voir README). |
| `src/lib/paths.ts` | `url(chemin, langue)` pour les liens internes, `asset(chemin)` pour `public/`. |
| `src/vues/` | Pages communes aux deux langues (accueil, made by, mentions légales). |
| `src/pages/` | Routes seulement : `/`, `/madeby/` (`[outil].astro`, non répertoriée), leurs versions `/en/…`, 404. Pas d'autre page : le reste s'ouvre par-dessus (fiches projet, mentions légales). Elles rendent une vue. |
| `src/components/sections/` | Une section de l'accueil par fichier. |
| `src/layouts/Base.astro` | `<head>`, scripts d'avant-rendu (thème, habillage), haut de page, pied de page. |
| `src/components/sections/` + `TuileProjet`, `FicheProjet`, `LogoProjet`, `FiltresProjets` | La section Projets : filtres à deux niveaux, une **tuile projet** par projet (deux par ligne : logo, titre et résumé courts), qui ouvre sa **fiche projet** en `<dialog>` (titre et résumé longs, statut, période, type, technologies, puis le corps). Les fiches sont rangées après la liste. |
| `sections/ALaUne.astro` + `TuileALaUne` | Le **projet à la une** (`param.json → projetALaUne`, un seul id, vide = pas de section) : une tuile pleine largeur, mise en valeur, avec le titre et le résumé longs et le statut, qui ouvre la même fiche que sa tuile projet. |
| `src/lib/projets.ts` | Tri, statuts et filtres des projets : cadre (`experience` / `formation` / `associatif` / perso, d'après l'en-tête du projet) puis entreprise ou diplôme, tirés du CV ; un id inconnu fait échouer le build. |
| `src/scripts/ui.ts` | Tout le JS navigateur : thème, menu des langues, replis « Voir plus », bulles, filtres et fiches des projets (ouverture depuis la tuile, adresse, Retour), mesure d'audience après consentement, liens externes, feux d'artifice du Nouvel An. |
| `src/styles/tokens.css` | Jetons de design (couleurs clair/sombre, verre, rayons). |
| `src/styles/global.css` | Mise en page et composants. |
| `src/styles/habillages/`, `src/components/habillages/` | Habillages (saisons, fêtes) : un CSS et un composant chacun, `commun.css`, `Etoiles` et `Flocons` partagés. |
| `src/lib/decor.ts` | Positions pseudo-aléatoires (graine fixe) des éléments de décor. |
| `public/logos/` | Logos d'organisations, carrés (400 × 400 de préférence). |
| `.claude/skills/add-project/` | Skill `/add-project` : ajoute un projet (dossiers, logo, `param.json`), en demandant ce qui manque. |

## Conventions

- **Français partout dans le code** : noms de fichiers, de variables, de fonctions et
  commentaires (`langue`, `periode`, `plusRecentsDabord`…). Les classes CSS sont en
  anglais court (`tile`, `entry`, `fold`, `cert`). Suivre le style du fichier modifié.
- **Commentaires** : un en-tête court par fichier ou bloc qui dit *pourquoi*, pas de
  commentaire ligne à ligne. Garder la densité actuelle.
- **Aucun texte affiché en dur** dans les composants : les libellés viennent de
  `site.json → textes` (lus via `reglages(langueDe(Astro.url)).t`), le contenu des JSON de
  `src/data/`. Un nouveau libellé = une clé dans `src/data/site.json`, dans
  `src/data/en/site.json` **et** dans le schéma de `src/lib/reglages.ts`.
- **Liens internes relatifs** via `url(…, langue)` ; ne jamais écrire une adresse complète
  vers le site lui-même. Toute adresse en `https://…` est traitée comme externe et s'ouvre
  dans un nouvel onglet (`ui.ts`).
- **Couleurs** : uniquement via les jetons de `tokens.css` (`var(--ink)`, `var(--accent)`…),
  avec leur version sombre. L'accent vient de `param.json → couleurs`.
- **Mouvement** : toute animation dans `@media (prefers-reduced-motion: no-preference)`, ou
  désactivée quand `still` est vrai dans `ui.ts`.
- **Sans JavaScript, tout reste lisible** : les états repliés/masqués ne s'appliquent que sous
  `.js` (classe posée sur `<html>` avant le rendu).
- **Accessibilité** : zones cliquables d'au moins 44 px (2.75rem), `aria-label` traduit sur
  les boutons à icône, contrastes AA en clair et en sombre.
- **Pas de nouvelle dépendance** sans demande explicite. Scripts externes interdits (polices
  auto-hébergées via `@fontsource`), avec une seule exception : le compteur GoatCounter
  (`gc.zgo.at/count.js`), chargé par `ui.ts` **seulement après « Accepter »** dans le bandeau de
  consentement (`param.json → mesureAudience`). Rien ne doit partir vers lui avant ce choix.

## Données et langues

- Ajouter une entrée : un objet dans le JSON concerné (ou un dossier `src/content/projets/projet-<n>/`),
  avec pour `id` le numéro suivant de sa section, **et** sa ligne dans `param.json → sections`.
  Les id ont la forme `<préfixe>-<numéro>` (`experience-`, `projet-`, `formation-`,
  `certification-`, `benevolat-`) : ils ne disent rien de l'entrée, pour qu'un projet pas encore
  publié ne se devine pas. Un numéro ne change jamais. L'ordre d'affichage se calcule (du plus
  récent au plus ancien).
- La traduction (`src/data/en/<fichier>.json`) ne contient que les textes : les entrées sont
  retrouvées par `id`, les listes sans `id` (postes d'une entreprise, langues du profil) par
  position, les listes de textes (compétences) sont remplacées en entier. Un champ absent
  reste en français ; un champ ou un `id` inconnu **fait échouer le build** (c'est voulu).
- Les projets le sont : `en.md` à côté de `fr.md`, avec seulement `tuile` et `fiche` (chacune
  `titre` et `resume`), `stack` (facultatif, remplacée en entier) et le texte. Sans `en.md`, la page anglaise montre le
  français, marqué `lang="fr"`, avec un bandeau dans la fiche. Un champ inconnu dans `en.md` ou un
  `en.md` sans `fr.md` fait échouer le build. Dans la frise, « Avant / Pendant / Après » se traduit
  « Before / During / After » (`src/lib/tuiles.ts`).
- **Le skill `/add-project` suit la section Projets** : tout changement de l'en-tête des projets
  (`src/content.config.ts`), de leurs règles (`src/lib/projets.ts`), des tuiles, des fiches, des
  intertitres du corps ou de `param.json → sections.projets` se reporte dans le même changement dans
  `.claude/skills/add-project/SKILL.md`, pour qu'il n'écrive jamais un projet à l'ancienne.

## Thèmes

Deux axes indépendants, détaillés dans [THEMES.md](THEMES.md) :

- **Apparence** clair/sombre : système par défaut, choix au bouton gardé pour la visite
  (`sessionStorage`).
- **Habillage** (`src/data/param.json → themes`) : choisi dans le navigateur selon la date du
  visiteur, par priorité **spéciaux > récurrents > saisons** (une saison est toujours active).
  Chaque habillage a une version jour (clair) et nuit (sombre), à concevoir séparément.
  Prévisualisation : `?theme=<id>` ou `?theme=aucun`.
- Tout décor est `aria-hidden`, passe derrière le contenu, s'allège sur téléphone (`is-wide`)
  et s'immobilise si l'appareil demande moins de mouvement.

## Git

- Travailler sur `dev`. `main` n'accepte que des PR **depuis `dev`** (CI : Build + Source dev) ;
  chaque merge dans `main` déploie sur `gh-pages`. Ne jamais pousser sur `main` ni `gh-pages`.
- Ne pas commiter ni pousser sans demande explicite.
- Ne pas commiter `dist/`, `.astro/` ni `node_modules/`.
