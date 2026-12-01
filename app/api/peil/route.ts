import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const origins = [
  'https://communitiesabroad.com/manifest',
  'https://raw.githubusercontent.com/antonnoe/communitiesabroad/main/public/manifest',
];
const ids = new Set([
  'p.fr.tf.revalorisation_valeurs_locatives',
  'p.fr.tf.taxe_fonciere',
  'p.fr.th.taxe_habitation_residence_secondaire',
  'p.fr.lokaal.frais_de_gestion',
  'p.fr.lokaal.tarieven_gemeenten',
  'p.fr.tf.herziening_valeurs_locatives_habitation',
]);
function isText(x: unknown): x is string { return typeof x === 'string'; }
function safeURL(x: unknown) {
  if (!isText(x)) return null;
  try { const u = new URL(x); return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : null; } catch { return null; }
}
async function load(url: string) {
  const response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(6000), headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return response.json();
}
export async function GET() {
  for (const origin of origins) {
    try {
      const [stand, search] = await Promise.all([load(origin + '/peil-stand.json'), load(origin + '/peil-zoek.json')]);
      if (!stand || !search || !isText(stand.versie) || stand.versie !== search.versie ||
        !isText(stand.versiedatum) || !isText(stand.peildatum) ||
        !Array.isArray(search.parameters) ||
        !['totaal', 'vastgesteld', 'rekenregels_totaal', 'rekenregels_vastgesteld'].every(k => Number.isInteger(stand[k]) && stand[k] >= 0)) throw new Error('Incompatible public export');
      const parameters = search.parameters.filter((p: Record<string, unknown>) => p && isText(p.id) && ids.has(p.id) && isText(p.naam) && isText(p.waarde_weergave))
        .map((p: Record<string, unknown>) => ({
          id: p.id, name: p.naam, nameFr: isText(p.naam_fr) ? p.naam_fr : null,
          valueNl: p.waarde_weergave, status: isText(p.status) ? p.status : null,
          source: safeURL(p.bron_url), verifiedAt: isText(p.verificatiedatum) ? p.verificatiedatum : null,
          nextCheck: isText(p.volgende_controle) ? p.volgende_controle : null,
        }));
      return NextResponse.json({ ok: true, origin, fetchedAt: new Date().toISOString(),
        version: stand.versie, releasedAt: stand.versiedatum, referenceDate: stand.peildatum,
        total: stand.totaal, established: stand.vastgesteld, rules: stand.rekenregels_totaal,
        establishedRules: stand.rekenregels_vastgesteld, parameters,
        missingIds: [...ids].filter(id => !parameters.some((p: { id: string }) => p.id === id))
      }, { headers: { 'Cache-Control': 'no-store' } });
    } catch { /* Try the same public export in the public GitHub repository. Never invent data. */ }
  }
  return NextResponse.json({ ok: false, error: 'Public PEIL export unavailable or incompatible.' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
}
