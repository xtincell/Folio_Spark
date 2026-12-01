import { AGENCY_INFO } from './data/agencies';

/**
 * Agency credit resolution for campaign visuals.
 *
 * Two sources of truth:
 *  - practices.ts `chain` (curated) for /work campaign thumbnails;
 *  - CASE_AGENCY below for case-driven covers (case pages, /work grid, landing),
 *    because the case data has no reliable agency field.
 *
 * "External agency" = an agency worked *with/for* (employer, relay, talent,
 * client-side) — credited with a macaron. Excludes Alexandre's own ecosystem
 * (UPgraders, Friends Studio), which is signed elsewhere.
 */

const INTERNAL = new Set(['UPgraders', 'Upgraders', 'Friends Studio']);

// Curated case → external-agency credits (case data has no agency field).
// Derived from client names + the MATANGA/Imperial portfolios; cases not listed
// are personal / venture / direct work (no external agency → no macaron).
export const CASE_AGENCY: Record<string, string> = {
  // MATANGA (employer agency — FMCG / Cadyst / FrieslandCampina / Ecobank)
  tradex: 'MATANGA Agency',
  'friesland-campina': 'MATANGA Agency',
  ecobank: 'MATANGA Agency',
  'cadyst-grain': 'MATANGA Agency',
  lapasta: 'MATANGA Agency',
  delys: 'MATANGA Agency',
  amigo: 'MATANGA Agency', // Amigo — Cadyst Grain
  'tcg-bonnet-rouge': 'MATANGA Agency', // Bonnet Rouge — FrieslandCampina
  enseigne: 'MATANGA Agency', // Cadyst Farming
  robuste: 'MATANGA Agency', // Robuste (Cadyst Farming)
  'robuste-packaging': 'MATANGA Agency', // Robuste (Cadyst Farming)
  nsia: 'MATANGA Agency', // NSIA Assurances
  'la-vache-qui-rit': 'MATANGA Agency', // La Vache qui rit (Bel)
  // Autres comptes Matanga, d'après La Barre (dépôt et 01 CAMPAGNES)
  'cap-esterias': 'MATANGA Agency', // Cap Esterias (SOFAVINC)
  florida: 'MATANGA Agency', // Florida (SOFAVINC)
  frutas: 'MATANGA Agency', // Frutas (SOFAVINC)
  'bams-btp': 'MATANGA Agency', // BAMS & BTP
  // Bimstr (relay agency)
  'brasseries-du-cameroun': 'Bimstr', // Top — Brasseries du Cameroun
  // Imperial (talent agency — artist covers / UMA lineage)
  'cover-musical': 'Imperial (agence de talents)',
};

/** Resolve a chain node to its canonical AGENCY_INFO key (tolerates "… Agency"). */
function resolveKey(name: string): string | null {
  if (AGENCY_INFO[name]) return name;
  const trimmed = name.replace(/\s+Agency$/i, '');
  if (AGENCY_INFO[trimmed]) return trimmed;
  return null;
}

export function isExternalAgency(name: string): boolean {
  if (INTERNAL.has(name)) return false;
  const key = resolveKey(name);
  if (!key || INTERNAL.has(key)) return false;
  const entry = AGENCY_INFO[key];
  if (!entry) return false;
  // Agency kinds start with "Agence…" (employeur, relais, de talents, clients);
  // clients ("Marque cliente"), labels, festivals, people are excluded.
  return /^Agences?\b/i.test(entry.kind.fr);
}

/** First external agency credited in a project chain, or null. */
export function externalAgencyFromChain(chain: string[] | undefined): string | null {
  if (!chain) return null;
  for (const node of chain) {
    if (isExternalAgency(node)) return node;
  }
  return null;
}

export function agencyForCase(slug: string): string | null {
  return CASE_AGENCY[slug] ?? null;
}

/** Short badge label, e.g. "MATANGA Agency" → "MATANGA", "Imperial (agence…)" → "Imperial". */
export function agencyLabel(name: string): string {
  return name
    .replace(/\s+Agency$/i, '')
    .replace(/\s*\(.*\)\s*$/, '')
    .trim();
}
