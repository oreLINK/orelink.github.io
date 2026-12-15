import { getCollection, type CollectionEntry } from 'astro:content';
import { plusRecentsDabord } from './dates';
import { liste } from './contenu';
import { elementAffiche, parametres, reglages } from './reglages';
import type { Langue } from './i18n';

type Textes = ReturnType<typeof reglages>['t'];

/** Un projet dans une langue : l'en-tête français, avec les textes de en.md posés dessus. */
export interface Projet {
  id: string;
  data: CollectionEntry<'projets'>['data'];
  /** L'entrée dont on rend la fiche : en.md s'il existe, sinon fr.md. */
  texte: CollectionEntry<'projets'> | CollectionEntry<'projetsEn'>;
  /** Faux sur une page anglaise sans en.md : le projet s'affiche en français, avec un bandeau. */
  traduit: boolean;
}

/**
 * Vérifie tous les projets, affichés ou non, même quand la section est coupée (appelée par la page
 * d'accueil à chaque build, comme verifierParametres de contenu.ts pour leurs id). Font échouer le
 * build : un en.md sans fr.md à côté, une `experience` ou une `formation` inconnue, un projet publié
 * (deploye dans param.json) sans logo, un projet à la une (param.json → projetALaUne) qui n'existe pas. Un fichier de logo introuvable fait échouer le rendu de sa
 * tuile (LogoProjet.astro).
 */
export async function verifierProjets() {
  const fr = await getCollection('projets');
  const en = await getCollection('projetsEn');
  const orphelin = en.find((e) => !fr.some((f) => f.id === e.id));
  if (orphelin) throw new Error(`src/content/projets/${orphelin.id}/en.md n'a pas de fr.md à côté`);
  const { projetALaUne } = parametres;
  if (projetALaUne && !fr.some((p) => p.id === projetALaUne)) throw new Error(`Réglage invalide dans src/data/param.json → projetALaUne : « ${projetALaUne} » n'existe pas dans src/content/projets/`);
  const ids = { experience: (await getCollection('experiences')).map((e) => e.id), formation: (await getCollection('formations')).map((f) => f.id), associatif: [] as string[], perso: [] as string[] };
  for (const p of fr) {
    const { cadre, lieu } = cadreDe(p);
    if (lieu && !ids[cadre].includes(lieu)) throw new Error(`Projet src/content/projets/${p.id}/fr.md : ${cadre} « ${lieu} » n'existe pas dans src/data/${cadre}s.json`);
    const { logo } = p.data;
    const publie = parametres.sections.projets.elements.find((e) => e.id === p.id)?.deploye;
    if (publie && !logo) throw new Error(`Projet src/content/projets/${p.id}/fr.md : un projet publié a un logo (champ logo, ex. logos/projets/${p.id}.svg)`);
  }
}

/**
 * Les projets à afficher dans une langue, triés ; ceux que src/data/param.json ne montre pas n'en
 * font pas partie, et n'arrivent donc jamais dans la page générée.
 */
export async function projets(langue: Langue): Promise<Projet[]> {
  await verifierProjets();
  const fr = await getCollection('projets');
  const en = await getCollection('projetsEn');
  return trierProjets(
    fr.filter((p) => elementAffiche('projets', p.id)).map((p) => {
      const trad = langue === 'en' ? en.find((e) => e.id === p.id) : undefined;
      const textes = Object.fromEntries(Object.entries(trad?.data ?? {}).filter(([, v]) => v !== undefined));
      return { id: p.id, data: { ...p.data, ...textes }, texte: trad ?? p, traduit: langue === 'fr' || !!trad };
    }),
  );
}

/** Le projet à la une dans une langue (param.json → projetALaUne), s'il y en a un et qu'il est montré. */
export async function projetALaUne(langue: Langue): Promise<Projet | undefined> {
  const id = parametres.projetALaUne;
  return id ? (await projets(langue)).find((p) => p.id === id) : undefined;
}

// L'état d'un projet se lit par un mot (dans site.json → textes) et une forme ; la couleur ne fait
// que l'accompagner.
export const statuts = (t: Textes) =>
  ({
    'en-ligne': { mot: t.statuts['en-ligne'], ton: 'ok' },
    'en-cours': { mot: t.statuts['en-cours'], ton: 'soon' },
    termine: { mot: t.statuts.termine, ton: 'none' },
  }) as const;

/** Du plus récent au plus ancien, d'après la date de début (« AAAA-MM-JJ », qui se compare telle quelle). */
function trierProjets(projets: Projet[]): Projet[] {
  return [...projets].sort((a, b) => b.data.debut.localeCompare(a.data.debut));
}

// ---------- Filtres de la section Projets ----------
// Deux niveaux, comme dans Bluebird : le cadre du projet (pro, études, associatif, perso), puis
// l'entreprise ou le diplôme, tirés du CV (noms, logos, traductions et ordre : du plus récent au plus ancien).
// Ne sont proposés que les choix qui ont des projets, et un niveau seulement s'il offre au moins
// deux choix : avec un seul cadre, pas de filtres du tout.

export const CADRES = ['experience', 'formation', 'associatif', 'perso'] as const;
export type Cadre = (typeof CADRES)[number];
/** L'icône de chaque cadre, dans les filtres et dans la fiche (src/components/Icons.astro). */
export const ICONES_CADRES: Record<Cadre, string> = { experience: 'briefcase', formation: 'cap', associatif: 'people', perso: 'heart' };

/** Le cadre d'un projet et, pour un projet pro ou d'études, l'id de l'entreprise ou du diplôme. */
export function cadreDe(projet: Pick<Projet, 'data'>): { cadre: Cadre; lieu?: string } {
  const { experience, formation, associatif } = projet.data;
  if (experience) return { cadre: 'experience', lieu: experience };
  if (formation) return { cadre: 'formation', lieu: formation };
  if (associatif) return { cadre: 'associatif' };
  return { cadre: 'perso' };
}

export interface Filtre {
  id: string;
  nom: string;
  logo?: string;
}

/** Entreprises et diplômes du CV montrés, du plus récent au plus ancien, avec leur nom court. */
async function lieuxDuCv(langue: Langue): Promise<Record<Cadre, Filtre[]>> {
  const experiences = plusRecentsDabord(await liste('experiences', langue), (e) => plusRecentsDabord(e.postes, (p) => p.debut)[0].debut);
  const formations = plusRecentsDabord(await liste('formations', langue), (f) => f.fin ?? f.debut);
  return {
    experience: experiences.map((e) => ({ id: e.id, nom: e.nomCourt ?? e.entreprise, logo: e.logo })),
    formation: formations.map((f) => ({ id: f.id, nom: f.nomCourt ?? [f.diplome, f.domaine].filter(Boolean).join(' '), logo: f.logo })),
    associatif: [],
    perso: [],
  };
}

/** Le type d'un projet pour sa fiche, en pastilles comme les filtres : le cadre (« Professionnel »,
 *  « Académique », « Associatif », « Personnel ») puis, s'il y en a un, l'entreprise ou le diplôme, avec
 *  son logo. */
export async function typeDe(projet: Pick<Projet, 'data'>, langue: Langue): Promise<{ cadre: Cadre; nom: string; lieu?: Filtre }> {
  const { t } = reglages(langue);
  const { cadre, lieu } = cadreDe(projet);
  return { cadre, nom: t.cadres[cadre], lieu: lieu ? (await lieuxDuCv(langue))[cadre].find((l) => l.id === lieu) : undefined };
}

/** Les filtres de niveau 1, chacun avec ses filtres de niveau 2 ; vide s'il n'y a pas de quoi filtrer. */
export async function filtresProjets(projets: Projet[], langue: Langue): Promise<(Filtre & { id: Cadre; sousFiltres: Filtre[] })[]> {
  const { t } = reglages(langue);
  const lieux = await lieuxDuCv(langue);
  const cadres = projets.map(cadreDe); // ids vérifiés par verifierProjets
  const niveau1 = CADRES.filter((c) => cadres.some((x) => x.cadre === c)).map((c) => {
    const sousFiltres = lieux[c].filter((l) => cadres.some((x) => x.cadre === c && x.lieu === l.id));
    return { id: c, nom: t.cadres[c], sousFiltres: sousFiltres.length >= 2 ? sousFiltres : [] };
  });
  return niveau1.length >= 2 ? niveau1 : [];
}
