// Server-side: tellers van het depot uit Peil (vitrine-tellers.json), met cache en laatst bekende cijfers.
export const PEIL_TELLERS_URL = 'https://peil-nl-fr.vercel.app/vitrine-tellers.json';

export type DepotData = {
  apis: number; bronnen: number; bewaakt: number; controles: number;
  perDomein: { key: string; count: number }[]; measuredAt: string;
};
export type DepotResult =
  | { ok: true; stale: boolean; data: DepotData; fetchedAt: string }
  | { ok: false };

let lastGood: { data: DepotData; fetchedAt: string } | null = null;

function num(x: unknown): number | null { return typeof x === 'number' && Number.isFinite(x) && x >= 0 ? x : null; }

function parse(j: unknown): DepotData {
  const o = (j ?? {}) as Record<string, unknown>;
  const apis = num(o.apis_in_vitrine), bronnen = num(o.bronnen_waarop_tools_zich_baseren),
    bewaakt = num(o.bronnen_dagelijks_bewaakt), controles = num(o.controles_laatste_24_uur);
  const dom = o.per_domein as Record<string, unknown> | undefined;
  if (apis === null || bronnen === null || bewaakt === null || controles === null || !dom || typeof dom !== 'object'
    || typeof o.gemeten_op !== 'string' || Number.isNaN(Date.parse(o.gemeten_op))) throw new Error('Incompatible vitrine-tellers');
  const perDomein = Object.entries(dom).filter(([, v]) => num(v) !== null).map(([key, v]) => ({ key, count: v as number }))
    .sort((a, b) => b.count - a.count);
  return { apis, bronnen, bewaakt, controles, perDomein, measuredAt: o.gemeten_op };
}

export async function getDepot(): Promise<DepotResult> {
  try {
    const r = await fetch(PEIL_TELLERS_URL, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(6000), headers: { Accept: 'application/json' } });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const data = parse(await r.json());
    lastGood = { data, fetchedAt: new Date().toISOString() };
    return { ok: true, stale: false, data, fetchedAt: lastGood.fetchedAt };
  } catch {
    if (lastGood) return { ok: true, stale: true, data: lastGood.data, fetchedAt: lastGood.fetchedAt };
    return { ok: false };
  }
}

// Peil levert de domeinnamen in het Nederlands. Onbekende sleutel: tonen zoals hij binnenkomt.
export const DOMEIN: Record<string, [string, string, string]> = {
  'Ondernemen': ['Entreprendre', 'Ondernemen', 'Business'],
  'Wonen & Leven': ['Habiter & Vivre', 'Wonen & Leven', 'Living'],
  'Geld & Belasting': ['Argent & Impôts', 'Geld & Belasting', 'Money & Taxes'],
  'Verzekeren': ['Assurances', 'Verzekeren', 'Insurance'],
  'Gezondheid & Zorg': ['Santé & Soins', 'Gezondheid & Zorg', 'Health & Care'],
  'Bureaucratie & Papieren': ['Bureaucratie & Papiers', 'Bureaucratie & Papieren', 'Bureaucracy & Paperwork'],
  'Mobiliteit': ['Mobilité', 'Mobiliteit', 'Mobility'],
  'Geodata': ['Géodonnées', 'Geodata', 'Geodata'],
};
