export type Actu = { titel: string; samenvatting: string; datum: string; url: string };
export type ActuResult = { ok: true; item: Actu } | { ok: false };

const API = 'https://nieuws.infofrankrijk.com/api/nieuws?categorie=politiek&limiet=5';
const INSTITUTIONEEL = /loi|wet|artikel|parlement|assembl|sénat|senaat|kamer|grondwet|begroting|constitution|vertrouwensvotum/i;

/** Haalt een echt recent politiek bericht op. Lukt dat niet, dan geen bericht: er wordt niets verzonnen. */
export async function getActu(): Promise<ActuResult> {
  try {
    const res = await fetch(API, { next: { revalidate: 600 }, signal: AbortSignal.timeout(6000) });
    if (!res.ok) return { ok: false };
    const json = await res.json();
    const lijst: Array<Record<string, unknown>> = Array.isArray(json?.berichten) ? json.berichten : [];
    const geldig = lijst.filter(b => typeof b.id === 'string' && typeof b.kop === 'string');
    const kies = geldig.find(b => INSTITUTIONEEL.test(`${b.kop} ${b.samenvatting ?? ''}`)) ?? geldig[0];
    if (!kies) return { ok: false };
    return { ok: true, item: {
      titel: String(kies.kop),
      samenvatting: typeof kies.samenvatting === 'string' ? kies.samenvatting : '',
      datum: typeof kies.gepubliceerdOp === 'string' ? kies.gepubliceerdOp : '',
      url: `https://nieuws.infofrankrijk.com/bericht/${encodeURIComponent(String(kies.id))}`,
    } };
  } catch { return { ok: false }; }
}
