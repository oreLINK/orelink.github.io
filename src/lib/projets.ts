import { getCollection, type CollectionEntry } from 'astro:content';
import { ordre, plusRecentsDabord } from './dates';
import { liste } from './contenu';
import { projetAffiche, reglages, reglagesProjets } from './reglages';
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
 * d'accueil à chaque build). Font échouer le build : un en.md sans fr.md à côté, un projet absent de
 * src/data/projets.json, un id de projets.json sans dossier, une `experience` ou une `formation`
 * inconnue.
 */
export async function verifierProjets() {
  const fr = await getCollection('projets');
  const en = await getCollection('projetsEn');
  const orphelin = en.find((e) => !fr.some((f) => f.id === e.id));
  if (orphelin) throw new Error(`src/content/projets/${orphelin.id}/en.md n'a pas de fr.md à côté`);
  const sansReglage = fr.find((p) => !reglagesProjets.some((r) => r.id === p.id));
  if (sansReglage) throw new Error(`Le projet « ${sansReglage.id} » manque dans src/data/projets.json : ajoute { "id": "${sansReglage.id}", "affichage": { "local": true, "deploye": true } }`);
  const inconnu = reglagesProjets.find((r) => !fr.some((p) => p.id === r.id));
  if (inconnu) throw new Error(`Réglage invalide dans src/data/projets.json : « ${inconnu.id} » n'est pas un dossier de src/content/projets/`);
  const ids = { experience: (await getCollection('experiences')).map((e) => e.id), formation: (await getCollection('formations')).map((f) => f.id), perso: [] };
  for (const p of fr) {
    const { cadre, lieu } = cadreDe(p);
    if (lieu && !ids[cadre].includes(lieu)) throw new Error(`Projet src/content/projets/${p.id}/fr.md : ${cadre} « ${lieu} » n'existe pas dans src/data/${cadre}s.json`);
  }
}

/**
 * Les projets à afficher dans une langue, triés ; ceux que src/data/projets.json ne montre pas n'en
 * font pas partie, et n'arrivent donc jamais dans la page générée.
 */
export async function projets(langue: Langue): Promise<Projet[]> {
  await verifierProjets();
  const fr = await getCollection('projets');
  const en = await getCollection('projetsEn');
  const affiches = reglagesProjets.filter(projetAffiche).map((r) => r.id);
  return trierProjets(
    fr.filter((p) => affiches.includes(p.id)).map((p) => {
      const trad = langue === 'en' ? en.find((e) => e.id === p.id) : undefined;
      const textes = Object.fromEntries(Object.entries(trad?.data ?? {}).filter(([, v]) => v !== undefined));
      return { id: p.id, data: { ...p.data, ...textes }, texte: trad ?? p, traduit: langue === 'fr' || !!trad };
    }),
  );
}

// L'état d'un projet se lit par un mot (réglable dans site.json) et une forme ; la couleur ne fait
// que l'accompagner.
export const statuts = (t: Textes) =>
  ({
    'en-ligne': { mot: t.statuts['en-ligne'], ton: 'ok' },
    'en-cours': { mot: t.statuts['en-cours'], ton: 'soon' },
    archive: { mot: t.statuts.archive, ton: 'none' },
  }) as const;

/** `ordre` d'abord (le plus petit en tête), puis du plus récent au plus ancien. */
function trierProjets(projets: Projet[]): Projet[] {
  return [...projets].sort(
    (a, b) =>
      (a.data.ordre ?? Infinity) - (b.data.ordre ?? Infinity) || ordre(b.data.date) - ordre(a.data.date),
  );
}

// ---------- Filtres de la section Projets ----------
// Deux niveaux, comme dans Bluebird : le cadre du projet (pro, études, perso), puis l'entreprise ou
// le diplôme, tirés du CV (noms, logos, traductions et ordre : du plus récent au plus ancien).
// Ne sont proposés que les choix qui ont des projets, et un niveau seulement s'il offre au moins
// deux choix : avec un seul cadre, pas de filtres du tout.

export const CADRES = ['experience', 'formation', 'perso'] as const;
export type Cadre = (typeof CADRES)[number];

/** Le cadre d'un projet et, pour un projet pro ou d'études, l'id de l'entreprise ou du diplôme. */
export function cadreDe(projet: Pick<Projet, 'data'>): { cadre: Cadre; lieu?: string } {
  const { experience, formation } = projet.data;
  if (experience) return { cadre: 'experience', lieu: experience };
  if (formation) return { cadre: 'formation', lieu: formation };
  return { cadre: 'perso' };
}

export interface Filtre {
  id: string;
  nom: string;
  logo?: string;
}

/** Les filtres de niveau 1, chacun avec ses filtres de niveau 2 ; vide s'il n'y a pas de quoi filtrer. */
export async function filtresProjets(projets: Projet[], langue: Langue): Promise<(Filtre & { id: Cadre; sousFiltres: Filtre[] })[]> {
  const { t } = reglages(langue);
  const experiences = plusRecentsDabord(await liste('experiences', langue), (e) => plusRecentsDabord(e.postes, (p) => p.debut)[0].debut);
  const formations = plusRecentsDabord(await liste('formations', langue), (f) => f.fin ?? f.debut);
  const lieux: Record<Cadre, Filtre[]> = {
    experience: experiences.map((e) => ({ id: e.id, nom: e.nomCourt ?? e.entreprise, logo: e.logo })),
    formation: formations.map((f) => ({ id: f.id, nom: f.nomCourt ?? [f.diplome, f.domaine].filter(Boolean).join(' '), logo: f.logo })),
    perso: [],
  };
  const cadres = projets.map(cadreDe); // ids vérifiés par verifierProjets
  const niveau1 = CADRES.filter((c) => cadres.some((x) => x.cadre === c)).map((c) => {
    const sousFiltres = lieux[c].filter((l) => cadres.some((x) => x.cadre === c && x.lieu === l.id));
    return { id: c, nom: t.cadres[c], sousFiltres: sousFiltres.length >= 2 ? sousFiltres : [] };
  });
  return niveau1.length >= 2 ? niveau1 : [];
}
