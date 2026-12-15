<div align="center">

# oreLINK · Portfolio

**Portfolio of Aurélien Bertrand, Data Engineer based in Bordeaux, France.**
A single-page static site in French and English, driven entirely by data files: a profile
in CV form, with every project opening its overview on top of the page.

[**orelink.github.io**](https://orelink.github.io) · [English version](https://orelink.github.io/en/)

[![Deploy](https://github.com/oreLINK/orelink.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/oreLINK/orelink.github.io/actions/workflows/deploy.yml)
[![CI](https://github.com/oreLINK/orelink.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/oreLINK/orelink.github.io/actions/workflows/ci.yml)
![Astro](https://img.shields.io/badge/Astro-5-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)

</div>

---

## Highlights

- **Data-driven**: profile, experience, education, certifications, volunteering, labels and
  themes all live in JSON files. No content is hard-coded.
- **Validated at build time**: every file is checked against a schema (zod). A malformed
  date, an invalid color or a broken translation blocks deployment with a precise error.
- **Projects**: one Markdown file per project; clicking its tile grows the overview over the
  page, with links to the live project and its source code. Each overview has its own
  address (`/#projet-3`), and the Back button closes it.
- **Bilingual**: French at `/`, English at `/en/`, on the same page. Translation files hold
  only the text; everything else comes from the French source.
- **Light and dark**: follows the device setting, with a toggle to switch.
- **Seasonal skins**: one season is always active (spring, summer, autumn, winter), with
  holidays layered on top (Halloween, Christmas, New Year, Fête de la musique), each with a
  day and a night version. See [THEMES.md](THEMES.md).
- **Lightweight**: HTML and CSS generated at build time, a single small browser script,
  self-hosted fonts, no third-party calls.
- **Accessible**: keyboard navigation, screen-reader labels, checked contrast in both
  themes, animations disabled when the device asks for reduced motion, readable without
  JavaScript.
- **Mobile-first**, as much as desktop.

## Tech stack

| Purpose | Choice |
|---|---|
| Generator | [Astro 5](https://astro.build), fully static output |
| Language | TypeScript (strict) |
| Data | JSON and Markdown, validated with zod (Astro content collections) |
| Styling | Plain CSS: design tokens, frosted glass, View Transitions |
| Fonts | Plus Jakarta Sans, JetBrains Mono (`@fontsource`, self-hosted) |
| Hosting | GitHub Pages, deployed with GitHub Actions |

## Getting started

Requirements: **Node.js 22** and npm.

```bash
npm install
npm run dev        # dev server: http://localhost:4321
npm run build      # builds dist/ and validates all data
npm run preview    # serves dist/ to check the final output
```

`npm run build` doubles as the test suite: if it passes, the content is valid and the site
is ready to ship.

## Editing the content

Everything on the page comes from these files; the code never needs to change.

| File | Content |
|---|---|
| `src/data/profil.json` | Name, photo, job, location, spoken languages, email, links, "About" |
| `src/data/param.json` | **Every setting**: what is shown (sections and each of their entries), accent color, collapse height, themes |
| `src/data/site.json` | Values only: title and description, logo, **section order and titles**, every UI label |
| `src/data/experiences.json` | Experience: one company, one or more positions |
| `src/data/formations.json` | Education |
| `src/data/certifications.json` | Certifications |
| `src/data/benevolat.json` | Volunteering |
| `src/content/projets/projet-<n>/` | Projects: one folder per project, `fr.md`, optional `en.md` |
| `src/content/legal/` | Legal notice and privacy, `fr.md` and `en.md`: opens on top of the page from the scales button in the footer (`/#legal`) |
| `src/data/en/*.json` | English translation (text only) |

To add an entry, add an object to the relevant array, with the next free number as its `id`
(`experience-6`, `certification-9`…), and the same `id` in `param.json`. Display order is computed
automatically, from most recent to oldest.

**Ids** are `<prefix>-<number>`: `experience-`, `projet-` (the folder name), `formation-`,
`certification-`, `benevolat-`. They say nothing about the entry, so an unreleased project can't be
guessed from the settings or from its address. Numbers follow creation order (oldest is 1) and never
change; a malformed id fails the build.

<details>
<summary><strong><code>param.json</code>: every setting</strong></summary>

The only place to show or hide something. `local` applies to `npm run dev`, `deploye` to
`npm run build` (the live site and `npm run preview`). Whatever is not shown is left out of the
generated pages entirely, in both languages, e.g. to preview a project locally before publishing it.

```json
"sections": {
  "projets": {
    "local": true, "deploye": true,
    "elements": [
      { "id": "projet-1", "local": true, "deploye": true },
      { "id": "projet-2", "local": true, "deploye": false }
    ]
  }
}
```

- `sections`: one block per section (`experience`, `projets`, `formation`, `certifications`,
  `benevolat`): the section itself, then each of its entries by `id`. Every entry of the content
  must be listed, once; an entry missing from the file, or an `id` with no entry, fails the build,
  even while its section is off.
- `projetALaUne`: the `id` of one project to feature (`"projet-8"`), shown in full width in the
  "Projet à la une" section, before the other projects; `""` = no such section. It appears only
  where the project itself is shown (`sections.projets.elements`); an unknown `id` fails the build.
- `madeBy`: the unlisted `/madeby/` page (see below).
- `mesureAudience`: visitor counting with GoatCounter. `goatcounter` is the `/count` address of
  your GoatCounter site; while it is shown, a banner asks each visitor first, and the GoatCounter
  script loads only after "Accept" (no JavaScript: no banner, no counting). The answer is kept for
  six months in the browser, then asked again; a chart button in the footer reopens the banner.
  Opened project overviews are counted too, as `/#projet-3`. Off locally by default
  (`"local": false`), so your own test visits are not counted.
- `hauteurSectionRepliee`: above this height (in pixels), a section collapses behind a
  "Show all" button.
- `couleurs.accentClair` / `couleurs.accentSombre`: button and link color in light and dark
  themes (`#RRGGBB`), used when no skin is active.
- `themes`: seasonal and holiday skins, see [THEMES.md](THEMES.md).

</details>

<details>
<summary><strong><code>site.json</code> values</strong></summary>

- `sections`: array order is page order; `titre` changes a section's heading. An empty
  section disappears on its own.
- `textes`: every label on the site ("Contact me", "See more"…).

</details>

<details>
<summary><strong><code>profil.json</code> settings</strong></summary>

- `photo`: put the image in `public/` (e.g. `public/img/photo.jpg`) and set
  `"photo": "img/photo.jpg"`. Leave it empty to show initials instead.
- `statut`: availability badge; `ton` is `ok` (green), `soon` (orange) or `none` (grey).
  An empty `statut.texte` hides the badge.
- `langues`: one flag per language next to the location, with `nom` and `niveau` shown in a
  tooltip. `code` is `fr`, `en` or `es` (flags drawn in `src/components/Drapeau.astro`).
- `liens.cv`: put `public/cv.pdf` in place and set `"cv": "cv.pdf"`. An empty link hides its
  button.
- `liens.buymeacoffee`: your Buy Me a Coffee page, used by the "Made by" badge. Empty: the
  badge code shows a `TON-PSEUDO` placeholder.

</details>

<details>
<summary><strong>Dates, logos and projects</strong></summary>

**Dates**: `"YYYY-MM"` format (e.g. `"2024-03"`), or `"YYYY"` alone for education. For an
ongoing position or commitment, use `"fin": null`: the page shows "Present" and the duration
("2 yrs 8 mos") updates itself.

**Logos**: optional `logo` field, a path inside `public/` (e.g. `"logos/acme.png"`) or a URL.
Square images work best (400 × 400). Without a logo, initials are shown.

**Projects**: a `src/content/projets/projet-<n>/fr.md` file creates a **project tile** in the
Projects section (two per row, one on phones, collapsed behind "Show all" like the other sections)
**and** its **project overview** (*fiche projet*), which opens on top of the page when the tile is
clicked (address `/#projet-<n>`). Each has its own title and summary: short ones in `tuile`, longer
ones in `fiche`. The tile shows the logo, short title and summary; the overview shows the long title
and summary, then the status, the period (`debut` – `fin`, or "Present" without `fin`), the type
(*Professionnel*, *Académique*, *Associatif* or *Personnel*, with the company or degree) and the technologies.
The "View project" and "Source code" buttons appear only when `lien` and `depot` are set:
leave `depot` out for a private repository.

**Project logos**: a square image in `public/logos/projets/`, named after the project id
(`projet-3.svg`), set in the `logo` field. A project published on the live site (`deploye` in
`param.json`) must have one, or the build fails; until then, a badge with its color and initial
stands in.

Projects are listed from the most recent to the oldest, by start date (`debut`): the day only sorts
projects that started the same month, the overview shows the month.

Which projects are shown is set in `param.json` → `sections.projets.elements` (see above): a
hidden project has no tile, no overview and no filter.

**Featured project**: `param.json` → `projetALaUne` puts one project in its own section, "Projet à
la une" (placed by `site.json` → `sections`): a full-width tile with the long title and summary of
its overview and its status, with a slow aurora behind the glass in the skin's colors (the accent plus
`--une-2` and `--une-3`, set by each skin; still when the device asks for less motion). It opens the
same overview as its regular tile, which stays in the Projects section.

**Adding a project with Claude Code**: type `/add-project` followed by what you know about it
(name, repository, dates, what it does…). The skill (`.claude/skills/add-project/SKILL.md`) picks the
next id, asks for what is missing, writes `fr.md` and `en.md`, adds the logo and the `param.json`
line (visible locally, not yet published), then runs the build.

**Project filters**: two levels above the tiles. Level 1 is the setting of the project:
*Professionnel*, *Académique*, *Associatif* or *Personnel*. Level 2 is the company or the degree, taken from
`experiences.json` and `formations.json` (same names, logos, translations and order as the CV).
A project gets its setting from one header field: `experience: experience-4` (an `id` of
`experiences.json`), `formation: formation-5` (an `id` of `formations.json`), `associatif: true` for a project
done for an association (no level 2, and not linked to `benevolat.json`), or none of them for a
personal project. An unknown `id` fails the build. Only choices that have projects are offered, a
level appears only with at least two choices, and the whole bar stays hidden while every project
has the same setting. Long names get a short version for the chips with an optional `nomCourt`
field in `experiences.json` / `formations.json` (translatable in `src/data/en/`).

```yaml
---
tuile:                        # the project tile: short
  titre: Terminus
  resume: One sentence.
fiche:                        # the project overview: longer
  titre: Terminus, planifier son retour avec le dernier tram
  resume: Two or three sentences.
debut: 2026-09-27            # YYYY-MM-DD (the 1st if the day is unknown); only the month is shown
fin: 2026-11-30               # optional: without it, the period reads "– Present"
statut: en-ligne              # en-ligne | en-cours | termine
lien: https://…               # live project (optional)
depot: https://github.com/…   # source code (optional)
stack: [HTML, CSS]
logo: logos/projets/projet-5.svg  # required once published
couleur: "#E8962E"            # optional: badge color while there is no logo
experience: experience-4      # optional: professional project (or formation: formation-5, or associatif: true)
---

## Quelle était la situation au départ ?
## Qu'est-ce que ça fait ?
## Comment je l'ai construit, et pourquoi ?
## Comment ça tourne sans moi ?
## Qu'est-ce que j'en ai tiré ?
```

The body is plain Markdown, and each `##` heading starts its own tile on the page. Every
overview follows the same five questions, in this order:

1. **Quelle était la situation au départ ?** The context, the problem, for whom, the
   constraints (budget, data, privacy…).
2. **Qu'est-ce que ça fait ?** What the product does, ideally its three key features.
3. **Comment je l'ai construit, et pourquoi ?** Architecture and two or three decisions,
   with the options that were set aside (`###` subheadings).
4. **Comment ça tourne sans moi ?** Automation, tests, deployment, monitoring, cost.
5. **Qu'est-ce que j'en ai tiré ?** What worked, what I would do differently, what's next.
   For a project still in progress: **Où j'en suis ?**

Skip a question rather than leave it empty. Keep an overview to a two- or three-minute read.
Put a non-breaking space before `?`.

</details>

<details>
<summary><strong>English translation</strong></summary>

Files in `src/data/en/` contain **only the text to translate**: everything else (dates,
logos, links…) comes from the French file with the same name.

- Entries are matched by `id` (experience, education, certifications, volunteering,
  `site.json` sections).
- Lists without an `id` (positions within a company, profile languages) follow the French
  order; plain text lists (skills) are replaced as a whole.
- A missing field stays in French; an unknown field or `id` fails the build.
- Projects are translated with an `en.md` next to `fr.md`, holding only `tuile` and `fiche` (each
  with `titre` and `resume`), optionally `stack` (replaced as a whole), and the English text. Everything else (dates,
  links, status, color, setting) comes from `fr.md`. Without `en.md`, the English page shows the
  French text with a notice. An unknown field in `en.md` or an `en.md` without `fr.md` fails the
  build. In the timeline layout, "Avant / Pendant / Après" become "Before / During / After".

</details>

## "Made by ore_link" badge

`/madeby/` is an unlisted page (no link leads to it, `noindex`) that hands out the
badge to put on other sites: a preview of every variant (themes `auto`, `clair`, `sombre`,
`accent`, with or without the Buy Me a Coffee button), the matching HTML code, and two copy
buttons: the HTML (no JavaScript needed on the target site) or a standalone SVG image (for
READMEs and anywhere HTML is not allowed). The badge is defined once in `src/lib/badge.ts`;
the coffee logo is the official one, `public/logos/buymeacoffee.svg`.

## Architecture

```
src/
├── data/                   # content and settings (JSON); data/en/: translations
├── content/projets/        # one folder per project (fr.md, en.md)
├── content.config.ts       # data schemas
├── lib/                    # settings per language, translations, dates, links, decor
├── layouts/Base.astro      # <head>, pre-render scripts, header and footer
├── vues/                   # pages shared by both languages: profile, Made by
├── pages/                  # routes: /, /madeby/ (and /en/…), 404
├── components/
│   ├── sections/           # one home page section per file
│   └── habillages/         # decor for the seasonal and holiday skins
├── scripts/ui.ts           # all browser-side JavaScript
└── styles/
    ├── tokens.css          # design tokens (light / dark)
    ├── global.css          # layout and components
    └── habillages/         # one file per skin
```

The codebase (file names, identifiers, comments) is written in French; see
[AGENTS.md](AGENTS.md) for conventions.

## Deployment

| Branch | Role | Write access |
|---|---|---|
| `dev` | Development | Direct push |
| `main` | Production, what is live | Pull requests from `dev` only |
| `gh-pages` | Built site (`dist/`), served by GitHub Pages | Deployment workflow only |

1. Work happens on `dev`; CI builds the site on every push.
2. A `dev` → `main` pull request must pass two checks: **Build** (the site builds) and
   **Source dev** (the PR comes from `dev`).
3. On merge, [`deploy.yml`](.github/workflows/deploy.yml) builds `main` and publishes `dist/`
   to `gh-pages`. The site is live one to two minutes later.

<details>
<summary><strong>Repository protection</strong></summary>

Rules are defined as GitHub *rulesets* (Settings → Rules → Rulesets):

- **main**: pull request required, Build and Source dev checks required, no force push or
  deletion. Nobody can bypass them, admins included.
- **gh-pages**: writes restricted to the "gh-pages deploy (GitHub Actions)" deploy key
  (Settings → Deploy keys), whose private key is the workflow's `GH_PAGES_DEPLOY_KEY`
  secret. No force push or deletion.

GitHub Pages serves the `gh-pages` branch, `/` folder (Settings → Pages). To redeploy
without changes: Actions → Deploy to gh-pages → Run workflow.

</details>

## Documentation

| Document | Audience |
|---|---|
| [README.md](README.md) | Project overview and content editing |
| [THEMES.md](THEMES.md) | Light / dark appearance and skins: calendar, settings, adding a theme |
| [AGENTS.md](AGENTS.md) | Code conventions, for contributors and coding agents |

## Author

**Aurélien Bertrand** (oreLINK) · Data Engineer at Betclic Group, Bordeaux
[LinkedIn](https://www.linkedin.com/in/aurelienbertrand/) · [GitHub](https://github.com/oreLINK)
