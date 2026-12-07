'use client';

import { useEffect, useRef, useState } from 'react';
import { SiteHeader, tr, useLang } from '../lib/lang';

const ORIGIN = 'https://tooldozen.vercel.app';

export default function CadeauxView() {
  const { lang, setLang, t } = useLang();
  const [height, setHeight] = useState(900);
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== ORIGIN) return;
      const d = e.data as { bron?: string; type?: string; hoogte?: unknown } | null;
      if (!d || d.bron !== 'tooldozen' || d.type !== 'hoogte' || typeof d.hoogte !== 'number' || !Number.isFinite(d.hoogte)) return;
      setHeight(Math.min(Math.max(Math.ceil(d.hoogte), 300), 30000));
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);
  return <main className="sf">
    <SiteHeader lang={lang} setLang={setLang} active="cadeaux" />
    <div className="sf-wrap sf-page">
      <div className="sf-pagehead">
        <span className="sf-kicker">06 / {t(tr('LES CADEAUX', 'DE CADEAUS', 'THE GIFTS'))}</span>
        <h1>{t(tr('Sortis de l’usine.', 'Uit de fabriek.', 'Out of the factory.'))}</h1>
        <p className="sf-lead">{t(tr(
          'Les outils déjà livrés à nos clients, présentés dans leur boîte. Exactement la même vitrine que sur Infofrankrijk.com.',
          'De tools die al aan onze klanten zijn geleverd, in hun eigen doos. Precies dezelfde etalage als op Infofrankrijk.com.',
          'The tools already delivered to our clients, shown in their box. Exactly the same showcase as on Infofrankrijk.com.'))}</p>
      </div>
      <iframe ref={frame} className="sf-frame" src={ORIGIN + '/embed/kast/'} title={t(tr('La vitrine des cadeaux d’Infofrankrijk', 'De cadeaukast van Infofrankrijk', 'The Infofrankrijk gift showcase'))} style={{ height }} loading="lazy" />
      <p className="sf-micro">{t(tr('Les boîtes restent en néerlandais : ce sont les outils livrés à ce client.', 'De dozen blijven in het Nederlands: het zijn de tools die aan deze klant zijn geleverd.', 'The boxes stay in Dutch: they are the tools delivered to this client.'))}</p>
      <p><a className="sf-secondary" href={ORIGIN + '/'} target="_blank" rel="noopener">{t(tr('Ouvrir la vitrine', 'Open de etalage', 'Open the showcase'))} ↗</a></p>
    </div>
  </main>;
}
