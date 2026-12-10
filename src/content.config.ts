import { defineCollection, z } from 'astro:content';
import { file, glob } from 'astro/loaders';

// Toutes les données sont validées au build : une date mal écrite ou un champ manquant fait
// échouer `npm run build` avec un message clair, avant toute mise en ligne.

// Une date « AAAA-MM » (ex. 2024-03) ou une année seule « AAAA » (ex. 2019).
const date = z
  .string()
  .regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, 'Format attendu : AAAA-MM (ex. 2024-03) ou AAAA');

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
// fr.md porte l'en-tête complet et le texte ; en.md (facultatif) seulement les textes traduits
// (titre, résumé, rôle, technologies) et le texte. L'en-tête remplit la tuile de la section Projets ;
// le corps est la fiche « comment je l'ai réalisé », qui s'ouvre par-dessus la page au clic sur la
// tuile (adresse : /#projet-<n>, le nom du dossier, aussi son id dans param.json).
// Son cadre sert aux filtres de la section : `experience` (id de src/data/experiences.json) pour un
// projet pro, `formation` (id de src/data/formations.json) pour un projet d'études, aucun des deux
// pour un projet perso. Un id inconnu fait échouer le build (src/lib/projets.ts).
const dossier = ({ entry }: { entry: string }) => entry.split('/')[0];

const projets = defineCollection({
  loader: glob({ pattern: '*/fr.md', base: './src/content/projets', generateId: dossier }),
  schema: z
    .object({
      titre: z.string(),
      resume: z.string(),
      date: date, // début du projet
      statut: z.enum(['en-ligne', 'en-cours', 'archive']),
      role: z.string().optional(),
      lien: lien, // le projet en ligne
      depot: lien, // le code source
      stack: z.array(z.string()).default([]),
      ordre: z.number().optional(), // pour forcer l'ordre d'affichage (le plus petit d'abord)
      couleur: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Couleur attendue : #RRGGBB').optional(), // pastille de la carte
      experience: z.string().optional(), // projet pro : l'entreprise
      formation: z.string().optional(), // projet d'études : le diplôme
    })
    .refine((p) => !(p.experience && p.formation), 'Un projet a un seul cadre : experience ou formation, pas les deux'),
});

const projetsEn = defineCollection({
  loader: glob({ pattern: '*/en.md', base: './src/content/projets', generateId: dossier }),
  schema: z
    .object({
      titre: z.string(),
      resume: z.string(),
      role: z.string().optional(),
      stack: z.array(z.string()).optional(), // remplace la liste française en entier
    })
    .strict(), // un champ inconnu fait échouer le build, comme dans src/data/en/
});

// ── Mentions légales et confidentialité : une page par langue, src/content/legal/<langue>.md ────
// Une tuile par partie `##`, comme les fiches projet (src/lib/tuiles.ts). Le fichier de chaque
// langue du site est obligatoire (src/vues/Legal.astro).
const legal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/legal' }),
  schema: z.object({ titre: z.string(), description: z.string() }).strict(),
});

export const collections = { experiences, formations, certifications, benevolat, projets, projetsEn, legal };
