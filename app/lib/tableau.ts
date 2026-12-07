// Server-side bronnen voor het tableau de bord. Elke bron faalt los van de andere.
import { GET as peilGET } from '../api/peil/route';

export type Site = { name: string; url: string };
export const SITES: Site[] = [
  { name: 'Infofrankrijk.com', url: 'https://infofrankrijk.com' },
  { name: 'Nederlanders.fr', url: 'https://www.nederlanders.fr' },
  { name: 'Café Claude', url: 'https://cafeclaude.fr' },
  { name: 'Infopoche', url: 'https://infopoche.fr' },
  { name: 'DossierFrankrijk', url: 'https://www.dossierfrankrijk.nl' },
  { name: 'PEIL', url: 'https://peil-nl-fr.vercel.app' },
];
export type Probe = { name: string; state: 'up' | 'degraded' | 'down'; status: number | null; ms: number | null };
export type Street = { probes: Probe[]; checkedAt: string };

let streetCache: { at: number; value: Street } | null = null;
const TEN_MIN = 10 * 60 * 1000;

async function probe(s: Site): Promise<Probe> {
  const started = performance.now();
  let status: number | null = null;
  try {
    for (const method of ['HEAD', 'GET']) {
      const r = await fetch(s.url, { method, redirect: 'follow', cache: 'no-store', signal: AbortSignal.timeout(6000), headers: { 'User-Agent': 'SavoirFrance-statuscheck/1.0' } });
      status = r.status;
      if (method === 'GET') { try { await r.body?.cancel(); } catch { /* */ } }
      if (r.status < 400) break;
    }
    const ms = Math.round(performance.now() - started);
    const state = status! < 400 ? 'up' : status! < 500 ? 'degraded' : 'down';
    return { name: s.name, state, status, ms };
  } catch {
    return { name: s.name, state: 'down', status, ms: null };
  }
}
export async function getStreet(): Promise<Street> {
  if (streetCache && Date.now() - streetCache.at < TEN_MIN) return streetCache.value;
  const probes = await Promise.all(SITES.map(probe));
  const value = { probes, checkedAt: new Date().toISOString() };
  streetCache = { at: Date.now(), value };
  return value;
}

export type Tools = { total: number; premium: number | null; free: number | null; lastmod: string | null; fetchedAt: string };
export async function getTools(): Promise<Tools | null> {
  try {
    const r = await fetch('https://tooldozen.vercel.app/sitemap.xml', { next: { revalidate: 600 }, signal: AbortSignal.timeout(6000) });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const xml = await r.text();
    const entries = [...xml.matchAll(/<loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)];
    const tools = entries.filter(m => {
      try { const segs = new URL(m[1]).pathname.split('/').filter(Boolean); return segs.length === 1 && segs[0] !== 'embed'; } catch { return false; }
    });
    if (!tools.length) throw new Error('Geen toolpagina’s');
    const lastmod = tools.map(m => m[2]).filter(Boolean).sort().pop() ?? null;
    // Premium alleen als het uit de etalage zelf te halen is: dozen met class "doos premium", en het aantal klopt met de sitemap.
    let premium: number | null = null;
    try {
      const h = await fetch('https://tooldozen.vercel.app/', { next: { revalidate: 600 }, signal: AbortSignal.timeout(6000) });
      if (h.ok) {
        const html = await h.text();
        const names = (html.match(/class="kast-naam"/g) ?? []).length;
        if (names === tools.length) premium = (html.match(/class="doos premium"/g) ?? []).length;
      }
    } catch { /* premium blijft weg */ }
    return { total: tools.length, premium, free: premium === null ? null : tools.length - premium, lastmod, fetchedAt: new Date().toISOString() };
  } catch { return null; }
}

export type PeilParams = { total: number; established: number; rules: number; version: string; fetchedAt: string };
export async function getPeilParams(): Promise<PeilParams | null> {
  try {
    const res = await peilGET();
    const j = await res.json();
    if (!j.ok) return null;
    return { total: j.total, established: j.established, rules: j.rules, version: j.version, fetchedAt: j.fetchedAt };
  } catch { return null; }
}
