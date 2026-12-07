'use client';

import { useCallback, useEffect, useState } from 'react';

export type Lang = 'fr' | 'nl' | 'en';
export type Triple = [string, string, string];
export const tr = (fr: string, nl: string, en: string): Triple => [fr, nl, en];
export const langIndex: Record<Lang, number> = { fr: 0, nl: 1, en: 2 };
const KEY = 'sf-lang';

/** Gedeelde taalkeuze: FR als start, daarna de keuze uit localStorage (met try/catch). */
export function useLang() {
  const [lang, setLangState] = useState<Lang>('fr');
  useEffect(() => {
    try {
      const v = window.localStorage.getItem(KEY);
      if (v === 'fr' || v === 'nl' || v === 'en') setLangState(v);
    } catch { /* localStorage kan geblokkeerd zijn */ }
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { window.localStorage.setItem(KEY, l); } catch { /* negeren */ }
  }, []);
  const t = (v: Triple) => v[langIndex[lang]];
  return { lang, setLang, t };
}

export type ActivePage = 'home' | 'depot' | 'tableau' | 'cadeaux' | 'institutionnel';

export function SiteHeader({ lang, setLang, active }: { lang: Lang; setLang: (l: Lang) => void; active: ActivePage }) {
  const t = (v: Triple) => v[langIndex[lang]];
  const base = active === 'home' ? '' : '/';
  const cur = (p: ActivePage) => (active === p ? 'page' : undefined);
  return <header className="sf-head">
    <a className="sf-logo" href={active === 'home' ? '#top' : '/'}><b>savoir</b>france<span>.</span></a>
    <nav aria-label={t(tr('Navigation', 'Navigatie', 'Navigation'))}>
      <a href={base + '#recipes'}>{t(tr('Recettes', 'Recepten', 'Recipes'))}</a>
      <a href={base + '#studio'}>Studio</a>
      <a href={base + '#quality'}>{t(tr('Confiance', 'Vertrouwen', 'Trust'))}</a>
      <a href={base + '#model'}>{t(tr('Modèle', 'Model', 'Model'))}</a>
      <a href="/depot" aria-current={cur('depot')}>{t(tr('Le dépôt', 'Het depot', 'The depot'))}</a>
      <a href="/tableau-de-bord" aria-current={cur('tableau')}>{t(tr('Tableau de bord', 'Dashboard', 'Dashboard'))}</a>
      <a href="/cadeaux" aria-current={cur('cadeaux')}>{t(tr('Les cadeaux', 'De cadeaus', 'The gifts'))}</a>
      <a href="/institutionnel" aria-current={cur('institutionnel')}>{t(tr('Institutionnel', 'Institutioneel', 'Institutional'))}</a>
    </nav>
    <div className="sf-langs">{(['fr', 'nl', 'en'] as Lang[]).map(l => <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>)}</div>
  </header>;
}

const LOCALE: Record<Lang, string> = { fr: 'fr-FR', nl: 'nl-NL', en: 'en-GB' };
export function formatDateTime(iso: string, lang: Lang) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat(LOCALE[lang], { dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/Paris' }).format(d);
}
export function formatDate(iso: string, lang: Lang) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat(LOCALE[lang], { dateStyle: 'long', timeZone: 'Europe/Paris' }).format(d);
}
export function formatInt(n: number, lang: Lang) { return new Intl.NumberFormat(LOCALE[lang]).format(n); }
