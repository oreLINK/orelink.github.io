import { defineCollection, z } from 'astro:content';
import { file, glob } from 'astro/loaders';

// Toutes les données sont validées au build : une date mal écrite ou un champ manquant fait
// échouer `npm run build` avec un message clair, avant toute mise en ligne.

// Une date « AAAA-MM » (ex. 2024-03) ou une année seule « AAAA » (ex. 2019).
const date = z
  .string()
  .regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, 'Format attendu : AAAA-MM (ex. 2024-03) ou AAAA');

// Date d'un projet : « AAAA-MM-JJ » (ex. 2026-09-27), le 1er du mois si le jour n'est pas connu. Le
// jour ne sert qu'à trier les projets ; la fiche n'affiche que le mois. Sans guillemets, YAML lit
// « 2026-09-27 » comme une date : on la remet en texte.
const jour = z.preprocess(
  (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v),
  z
    .string()
    .regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, 'Format attendu : AAAA-MM-JJ (ex. 2026-09-27 ; le 1er du mois si le jour est inconnu)'),
);

// Chemin d'une image dans public/ (ex. "logos/acme.png") ou URL complète.
const image = z.string().optional();
const lien = z.string().url().optional();
const competences = z.array(z.string()).default([]);
// Nom d'une entreprise ou d'un diplôme dans les filtres de la section Projets, s'il est trop long
// (sinon l'entreprise, ou le diplôme suivi du domaine).
const nomCourt = z.string().optional();

// ── Expérience : une entreprise, un ou plusieurs postes (comme sur LinkedIn) ─────────────────
const experiences = defineCollection({
  loader: file('src/data/experiences.json'),
  schema: z.object({
    entreprise: z.string(),
    nomCourt,
    logo: image,
    site: lien,
    postes: z
      .array(
        z.object({
          titre: z.string(),
          contrat: z.string().optional(), // CDI, CDD, Freelance, Stage, Alternance…
          debut: date,
          fin: date.nullable(), // null = poste actuel
          lieu: z.string().optional(),
          mode: z.enum(['Sur site', 'Hybride', 'À distance']).optional(),
          description: z.string().optional(),
          competences,
        }),
      )
      .min(1),
  }),
});

// ── Formation ─────────────────────────────────────────────────────────────────────────────────
const formations = defineCollection({
  loader: file('src/data/formations.json'),
  schema: z.object({
    etablissement: z.string(),
    logo: image,
    diplome: z.string(),
    domaine: z.string().optional(),
    nomCourt,
    debut: date.optional(),
    fin: date.nullable().optional(),
    note: z.string().optional(),
    activites: z.string().optional(),
    description: z.string().optional(),
    competences,
  }),
});

// ── Certifications ────────────────────────────────────────────────────────────────────────────
const certifications = defineCollection({
  loader: file('src/data/certifications.json'),
  schema: z.object({
    nom: z.string(),
    organisme: z.string(),
    logo: image,
    obtention: date,
    expiration: date.optional(),
    identifiant: z.string().optional(),
    url: lien,
    competences,
  }),
});

// ── Bénévolat ─────────────────────────────────────────────────────────────────────────────────
const benevolat = defineCollection({
  loader: file('src/data/benevolat.json'),
  schema: z.object({
    role: z.string(),
    organisation: z.string(),
    logo: image,
    cause: z.string().optional(),
    debut: date,
    fin: date.nullable(),
    description: z.string().optional(),
  }),
});

// ── Projets : un dossier par projet, src/content/projets/projet-<n>/ ─────────────────────────
// Dans la section Projets, chaque projet a sa tuile projet ; un clic dessus ouvre sa fiche projet,
// par-dessus la page (adresse : /#projet-<n>, le nom du dossier, aussi son id dans param.json).
// fr.md porte l'en-tête complet et le corps de la fiche ; en.md (facultatif) seulement les textes
// traduits (tuile, fiche, technologies) et le corps. Chacune a son titre et son résumé : courts pour
// la tuile, plus longs pour la fiche.
// Son cadre sert aux filtres de la section et au type affiché dans la fiche : `experience` (id de
// src/data/experiences.json) pour un projet pro, `formation` (id de src/data/formations.json) pour un
// projet d'études, `associatif: true` pour un projet mené pour une association, aucun des trois pour
// un projet perso. Un id inconnu fait échouer le build, comme un
// projet publié sans logo (src/lib/projets.ts).
const dossier = ({ entry }: { entry: string }) => entry.split('/')[0];
const textesProjet = z.object({ titre: z.string(), resume: z.string() }).strict();

const projets = defineCollection({
  loader: glob({ pattern: '*/fr.md', base: './src/content/projets', generateId: dossier }),
  schema: z
    .object({
      tuile: textesProjet, // court : la tuile projet
      fiche: textesProjet, // plus long : la fiche projet
      debut: jour,
      fin: jour.optional(), // absente : « aujourd'hui », projet en cours
      statut: z.enum(['en-ligne', 'en-cours', 'termine']),
      lien: lien, // le projet en ligne
      depot: lien, // le code source
      stack: z.array(z.string()).default([]),
      logo: image, // fichier dans public/ (ex. "logos/projets/projet-3.svg"), carré ; obligatoire une fois publié
      couleur: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Couleur attendue : #RRGGBB').optional(), // pastille sans logo
      experience: z.string().optional(), // projet pro : l'entreprise
      formation: z.string().optional(), // projet d'études : le diplôme
      associatif: z.literal(true).optional(), // projet associatif : pas de lieu, comme un projet perso
    })
    .strict()
    .refine((p) => [p.experience, p.formation, p.associatif].filter(Boolean).length <= 1, 'Un projet a un seul cadre : experience, formation ou associatif, pas plusieurs')
    .refine((p) => !p.fin || p.fin >= p.debut, { message: 'La fin précède le début', path: ['fin'] }),
});

const projetsEn = defineCollection({
  loader: glob({ pattern: '*/en.md', base: './src/content/projets', generateId: dossier }),
  schema: z
    .object({
      tuile: textesProjet,
      fiche: textesProjet,
      stack: z.array(z.string()).optional(), // remplace la liste française en entier
    })
    .strict(), // un champ inconnu fait échouer le build, comme dans src/data/en/
});

// ── Mentions légales et confidentialité : src/content/legal/<langue>.md ───────────────────────
// Elles s'ouvrent par-dessus la page, comme une fiche projet, depuis la balance du pied de page
// (src/components/Legal.astro). Une tuile par partie `##` (src/lib/tuiles.ts). Le fichier de chaque
// langue du site est obligatoire.
const legal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/legal' }),
  schema: z.object({ titre: z.string(), description: z.string() }).strict(),
});

export const collections = { experiences, formations, certifications, benevolat, projets, projetsEn, legal };
