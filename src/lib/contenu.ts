// Les listes de src/data/ (expériences, formations…) dans une langue : la version française, avec
// la traduction de src/data/en/ posée dessus (voir i18n.ts), sans les éléments que param.json cache.
import { getCollection, type CollectionEntry } from 'astro:content';
import { traduire, traductionDe, type Langue } from './i18n';
import { elementAffiche, idValide, parametres, PREFIXES, SECTIONS, type Section } from './reglages';

type Liste = 'experiences' | 'formations' | 'certifications' | 'benevolat';

// La collection de chaque section du profil, et où sont écrits ses éléments.
const COLLECTIONS = { experience: 'experiences', projets: 'projets', formation: 'formations', certifications: 'certifications', benevolat: 'benevolat' } as const;
const SECTION_DE: Record<Liste, Section> = { experiences: 'experience', formations: 'formation', certifications: 'certifications', benevolat: 'benevolat' };
const source = (s: Section) => (s === 'projets' ? 'src/content/projets/<id>/' : `src/data/${COLLECTIONS[s]}.json`);

export async function liste<C extends Liste>(nom: C, langue: Langue) {
  const entrees = (await getCollection(nom)).map((e) => ({ id: e.id, ...(e.data as CollectionEntry<C>['data']) }));
  // Traduire d'abord : la traduction peut viser un élément caché sans faire échouer le build.
  return traduire(entrees, traductionDe(nom, langue), `src/data/${langue}/${nom}.json`).filter((e) => elementAffiche(SECTION_DE[nom], e.id));
}

/**
 * Le contenu et src/data/param.json se correspondent-ils ? Appelée par la page d'accueil à chaque
 * build, même quand une section est coupée. Font échouer le build : un id qui n'a pas la forme
 * « <préfixe>-<numéro> », un élément absent de param.json, un id de param.json sans élément.
 */
export async function verifierParametres() {
  for (const s of SECTIONS) {
    const ids = (await getCollection(COLLECTIONS[s])).map((e) => e.id);
    const reglages = parametres.sections[s].elements.map((e) => e.id);
    const malNomme = ids.find((id) => !idValide(s, id));
    if (malNomme) throw new Error(`${source(s)} : l'id « ${malNomme} » doit avoir la forme ${PREFIXES[s]}-<numéro> (ex. ${PREFIXES[s]}-${ids.length + 1})`);
    const absent = ids.find((id) => !reglages.includes(id));
    if (absent) throw new Error(`« ${absent} » (${source(s)}) manque dans src/data/param.json → sections.${s}.elements : ajoute { "id": "${absent}", "local": true, "deploye": true }`);
    const inconnu = reglages.find((id) => !ids.includes(id));
    if (inconnu) throw new Error(`Réglage invalide dans src/data/param.json → sections.${s}.elements : « ${inconnu} » n'existe pas dans ${source(s)}`);
  }
}
