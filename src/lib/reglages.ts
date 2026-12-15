// Les fichiers du site, vérifiés au build : un champ manquant ou mal écrit fait échouer `npm run build`
// avec un message qui le désigne.
// - src/data/site.json et profil.json : des valeurs (textes, liens), une version par langue (le
//   français, avec la traduction de src/data/en/ posée dessus) ;
// - src/data/param.json : tous les paramètres réglables (ce qui s'affiche, couleurs, thèmes), le seul
//   endroit où montrer ou cacher une section ou un de ses éléments.
import { z } from 'astro/zod';
import siteJson from '../data/site.json';
import profilJson from '../data/profil.json';
import paramJson from '../data/param.json';
import { traduire, traductionDe, type Langue } from './i18n';

const couleur = z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Couleur attendue : #RRGGBB');
const texte = z.string().min(1);

export const SECTIONS = ['experience', 'projets', 'formation', 'certifications', 'benevolat'] as const;
export type Section = (typeof SECTIONS)[number];
// Les sections de la page : celles du profil, plus « Projet à la une » (param.json → projetALaUne),
// qui met en avant un des projets de la section Projets.
export const SECTIONS_PAGE = [...SECTIONS, 'a-la-une'] as const;
export type SectionPage = (typeof SECTIONS_PAGE)[number];

const siteSchema = z.object({
  meta: z.object({ titre: texte, description: texte }),
  logo: z.object({ avant: texte, separateur: texte, apres: texte }), // ore_link : le séparateur est en couleur d'accent
  sections: z.array(z.object({ id: z.enum(SECTIONS_PAGE), titre: texte })), // dans l'ordre d'affichage
  textes: z.object({
    meContacter: texte,
    aPropos: texte,
    activites: texte,
    voirPlus: texte,
    voirMoins: texte,
    toutAfficher: texte, // bouton des sections repliées, suivi du nombre entre parenthèses
    delivreeEn: texte,
    expireEn: texte,
    expireeEn: texte,
    identifiant: texte,
    afficherCertification: texte,
    voirLaFiche: texte, // tuile d'un projet : ouvre sa fiche par-dessus la page
    fermer: texte, // bouton de fermeture de la fiche d'un projet
    projetNonTraduit: texte, // bandeau de la fiche d'un projet sans en.md, sur la page anglaise
    filtrerProjets: texte, // nom de la barre de filtres de la section Projets
    retirerFiltre: texte, // « Retirer le filtre : Professionnel » (pastille choisie, avec ×)
    cadres: z.object({ experience: texte, formation: texte, associatif: texte, perso: texte }), // filtres de niveau 1
    voirLeProjet: texte,
    codeSource: texte,
    statut: texte,
    periode: texte, // fiche projet : « févr. 2018 – aujourd'hui »
    typeProjet: texte, // fiche projet : Professionnel, Académique, Associatif ou Personnel (t.cadres)
    technologies: texte,
    statuts: z.object({ 'en-ligne': texte, 'en-cours': texte, termine: texte }),
    themeClair: texte,
    themeSombre: texte,
    allerAuContenu: texte,
    codeDuSite: texte,
    introuvableTitre: texte,
    introuvableTexte: texte,
    retourAccueil: texte,
    chez: texte, // « Data Engineer chez Betclic Group »
    competences: texte,
    liensExternes: texte,
    changerDeLangue: texte,
    madeByTitre: texte, // titre de la page /madeby/
    madeByIntro: texte,
    apercu: texte,
    surSiteClair: texte,
    surSiteSombre: texte,
    badgeThemes: z.object({ auto: texte, clair: texte, sombre: texte, accent: texte }),
    avecCafe: texte,
    sansCafe: texte,
    leCode: texte,
    badgeTheme: texte,
    badgeCafe: texte,
    copierCode: texte,
    copierSvg: texte,
    copie: texte, // remplace un instant le libellé d'un bouton « Copier »
    madeByNote: texte,
    mesureTitre: texte, // bandeau de consentement à la mesure d'audience
    mesureTexte: texte,
    mesureAccepter: texte,
    mesureRefuser: texte,
    mesureAccepte: texte, // confirmation, à la place de la question, avant que le bandeau ne parte
    mesureRefuse: texte,
    mesureReglage: texte, // pastille du pied de page qui rouvre le bandeau
    legal: texte, // pastille du pied de page qui ouvre les mentions légales et la confidentialité (/#legal)
  }),
  piedDePage: z.object({ lienCodeDuSite: z.string().url().or(z.literal('')) }),
});

const lienOuVide = z.string().url().or(z.literal(''));

const profilSchema = z.object({
  pseudo: z.string(), // affiché en grand ; vide = prénom et nom en grand
  prenom: texte,
  nom: texte,
  photo: z.string(), // fichier dans public/ (ex. "photo.jpg"), vide = initiales
  poste: z.object({
    titre: texte,
    entreprise: texte,
    logo: z.string(), // fichier dans public/ (ex. "logos/betclic.png") ou URL ; vide = initiales
    site: lienOuVide,
  }),
  statut: z.object({ texte: z.string(), ton: z.enum(['ok', 'soon', 'none']) }),
  localisation: z.string(),
  // Un drapeau par langue, le niveau en bulle ; `code` : un drapeau dessiné dans Drapeau.astro.
  langues: z.array(z.object({ code: z.enum(['fr', 'en', 'es']), nom: texte, niveau: texte })).default([]),
  email: z.string().email().or(z.literal('')),
  liens: z.object({ linkedin: lienOuVide, github: lienOuVide, cv: z.string(), buymeacoffee: lienOuVide }), // buymeacoffee : pour le badge Made by
  aPropos: z.string(),
});

// Thèmes d'habillage (param.json → themes, voir THEMES.md), sur trois niveaux : un spécial en cours l'emporte sur un
// récurrent, qui l'emporte sur la saison. `id` (ou `habillage` pour un spécial) : un habillage dessiné
// dans le code (src/styles/habillages/<id>.css et src/components/habillages/).
export const HABILLAGES = ['printemps', 'ete', 'automne', 'hiver', 'halloween', 'noel', 'nouvel-an', 'fete-musique'] as const;
const jourDeLAnnee = z.string().regex(/^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, 'Format attendu : MM-JJ (ex. 10-31)');
const jourPrecis = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, 'Format attendu : AAAA-MM-JJ (ex. 2026-06-11)');
const accents = { accentClair: couleur, accentSombre: couleur };
// Chaque année : premier jour dès minuit, dernier jour jusqu'à 23 h 59 (heure du visiteur) ;
// une `fin` avant le `debut` passe le 31 décembre.
const annuel = z.object({ id: z.enum(HABILLAGES), nom: texte, actif: z.boolean(), debut: jourDeLAnnee, fin: jourDeLAnnee, ...accents });
const themesSchema = z.object({
  forcer: z.string(), // vide = selon les dates ; « aucun » = jamais d'habillage ; sinon l'id d'un thème
  speciaux: z.array(
    z.object({ id: z.string().regex(/^[a-z0-9-]+$/, 'Lettres minuscules, chiffres et tirets'), nom: texte, habillage: z.enum(HABILLAGES), actif: z.boolean(), debut: jourPrecis, fin: jourPrecis, ...accents }),
  ),
  recurrents: z.array(annuel),
  saisons: z.array(annuel),
});

function verifier<T>(schema: z.ZodType<T>, valeur: unknown, fichier: string): T {
  const resultat = schema.safeParse(valeur);
  if (resultat.success) return resultat.data;
  const details = resultat.error.issues.map((i) => `  - ${i.path.join('.')} : ${i.message}`).join('\n');
  throw new Error(`Réglage invalide dans ${fichier} :\n${details}`);
}

// ── Paramètres (src/data/param.json) ─────────────────────────────────────────────────────────
// Chaque section et chacun de ses éléments est montré ou non avec `npm run dev` (local) et sur le
// site publié (deploye) ; ce qui n'est pas montré n'arrive jamais dans la page générée.
// Les éléments sont repérés par un id « <préfixe>-<numéro> » (projet-3, certification-12…), qui ne dit
// rien de ce qu'ils sont : un projet pas encore publié ne se devine pas à son id. Chaque élément du
// contenu doit y figurer, une seule fois (vérifié par verifierParametres, src/lib/contenu.ts).
export const PREFIXES: Record<Section, string> = { experience: 'experience', projets: 'projet', formation: 'formation', certifications: 'certification', benevolat: 'benevolat' };
export const idValide = (section: Section, id: string) => new RegExp(`^${PREFIXES[section]}-[1-9]\\d*$`).test(id);

const montre = { local: z.boolean(), deploye: z.boolean() };
const sectionSchema = (section: Section) =>
  z.object({
    ...montre,
    elements: z.array(
      z.object({ id: z.string().refine((id) => idValide(section, id), `id attendu : ${PREFIXES[section]}-<numéro> (ex. ${PREFIXES[section]}-1)`), ...montre }).strict(),
    ),
  }).strict();

const paramSchema = z.object({
  couleurs: z.object({ accentClair: couleur, accentSombre: couleur }).strict(), // accent hors habillage
  hauteurSectionRepliee: z.number().int().positive(), // en pixels : au-delà, la section se replie avec « Tout afficher »
  madeBy: z.object(montre).strict(), // page non répertoriée /madeby/ (le badge pour mes autres sites)
  // Mesure d'audience GoatCounter (l'adresse /count de son tableau de bord), chargée seulement si le
  // visiteur l'accepte dans le bandeau ; vide ou non montrée : ni bandeau, ni mesure.
  mesureAudience: z.object({ goatcounter: z.string().url().regex(/\/count$/, 'Adresse attendue : https://<code>.goatcounter.com/count').or(z.literal('')), ...montre }).strict(),
  // Le projet mis en avant dans la section « Projet à la une » : un seul, par son id ; vide = pas de
  // section. Elle ne s'affiche que là où le projet lui-même est montré (sections.projets.elements).
  projetALaUne: z.string().refine((id) => id === '' || idValide('projets', id), 'id attendu : projet-<numéro> (ex. projet-3), ou "" pour ne rien mettre à la une'),
  sections: z.object({
    experience: sectionSchema('experience'),
    projets: sectionSchema('projets'),
    formation: sectionSchema('formation'),
    certifications: sectionSchema('certifications'),
    benevolat: sectionSchema('benevolat'),
  }).strict(),
  themes: themesSchema,
}).strict();

export const parametres = verifier(paramSchema, paramJson, 'src/data/param.json');
export const themes = parametres.themes;
{
  const ou = 'Réglage invalide dans src/data/param.json';
  for (const section of SECTIONS) {
    const ids = parametres.sections[section].elements.map((e) => e.id);
    const doublon = ids.find((id, i) => ids.indexOf(id) !== i);
    if (doublon) throw new Error(`${ou} : sections.${section}, l'id « ${doublon} » est utilisé deux fois`);
  }
  const ids = [...themes.speciaux, ...themes.recurrents, ...themes.saisons].map((t) => t.id);
  const doublon = ids.find((id, i) => ids.indexOf(id) !== i);
  if (doublon) throw new Error(`${ou} : themes, l'id « ${doublon} » est utilisé deux fois`);
  if (themes.forcer && themes.forcer !== 'aucun' && !ids.includes(themes.forcer)) {
    throw new Error(`${ou} : themes.forcer « ${themes.forcer} » ne correspond à aucun thème`);
  }
}

/** Montré en ce moment ? `local` avec `npm run dev`, `deploye` sinon. */
const estMontre = (r: { local: boolean; deploye: boolean }) => (import.meta.env.DEV ? r.local : r.deploye);

/** L'élément `id` de la section est-il montré en ce moment ? */
export const elementAffiche = (section: Section, id: string) => {
  const r = parametres.sections[section].elements.find((e) => e.id === id);
  return r !== undefined && estMontre(r);
};

/** Ce qui s'affiche en ce moment : chaque section de la page et la page Made by. */
export const affichage = {
  ...(Object.fromEntries(SECTIONS.map((s) => [s, estMontre(parametres.sections[s])])) as Record<Section, boolean>),
  'a-la-une': parametres.projetALaUne !== '' && elementAffiche('projets', parametres.projetALaUne),
  madeBy: estMontre(parametres.madeBy),
};

/** L'adresse de comptage GoatCounter si la mesure d'audience est active en ce moment, sinon ''. */
export const mesureAudience = estMontre(parametres.mesureAudience) ? parametres.mesureAudience.goatcounter : '';

function charger(langue: Langue) {
  const ou = (fichier: string) => (langue === 'fr' ? `src/data/${fichier}.json` : `src/data/${fichier}.json + src/data/${langue}/${fichier}.json`);
  const site = verifier(siteSchema, traduire(siteJson, traductionDe('site', langue), ou('site')), ou('site'));
  const profil = verifier(profilSchema, traduire(profilJson, traductionDe('profil', langue), ou('profil')), ou('profil'));
  return { site, profil, t: site.textes };
}

const cache = new Map<Langue, ReturnType<typeof charger>>();

/** Valeurs et textes du site dans une langue : `const { site, profil, t } = reglages(langue)`. */
export function reglages(langue: Langue) {
  if (!cache.has(langue)) cache.set(langue, charger(langue));
  return cache.get(langue)!;
}
