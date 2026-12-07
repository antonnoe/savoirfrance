'use client';

import { useEffect, useState } from 'react';
import type { DepotResult } from '../lib/depot';
import type { PeilParams, Street, Tools } from '../lib/tableau';
import { SiteHeader, formatDate, formatDateTime, formatInt, tr, useLang } from '../lib/lang';

function minutesSince(iso: string) { return Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 60000)); }

export default function TableauView({ depot, street, tools, peil, updatedAt }: { depot: DepotResult; street: Street | null; tools: Tools | null; peil: PeilParams | null; updatedAt: string | null }) {
  const { lang, setLang, t } = useLang();
  const n = (x: number) => formatInt(x, lang);
  const [mins, setMins] = useState<number | null>(null);
  useEffect(() => {
    if (!updatedAt) return;
    setMins(minutesSince(updatedAt));
    const id = setInterval(() => setMins(minutesSince(updatedAt)), 30000);
    return () => clearInterval(id);
  }, [updatedAt]);
  const unavailable = <p className="sf-note">{t(tr('Cette source ne répond pas pour le moment. Rien n’est inventé.', 'Deze bron antwoordt nu niet. Er wordt niets verzonnen.', 'This source is not responding right now. Nothing is made up.'))}</p>;
  const row = (label: string, value: string, key?: string) => <div className="sf-row" key={key ?? label}><span>{label}</span><b>{value}</b></div>;
  const d = depot.ok ? depot.data : null;
  const dotClass = (ok: boolean) => 'sf-dot ' + (ok ? 'ok sf-pulse' : 'warn');
  return <main className="sf">
    <SiteHeader lang={lang} setLang={setLang} active="tableau" />
    <div className="sf-wrap sf-page">
      <div className="sf-pagehead sf-pagehead-row">
        <div>
          <span className="sf-kicker">05 / {t(tr('TABLEAU DE BORD', 'DASHBOARD', 'DASHBOARD'))}</span>
          <h1>{t(tr('L’usine, en direct.', 'De fabriek, live.', 'The factory, live.'))}</h1>
          <p className="sf-lead">{t(tr(
            'Ce que voient nos équipes chaque jour : les sources, les outils livrés et la santé des sites qui les servent. Un humain décide de chaque changement.',
            'Wat ons team elke dag ziet: de bronnen, de geleverde tools en de gezondheid van de sites die ze aanbieden. Een mens beslist over elke wijziging.',
            'What our teams see every day: the sources, the delivered tools and the health of the sites that serve them. A human decides on every change.'))}</p>
        </div>
        {updatedAt && <p className="sf-pill" aria-live="polite"><i className="sf-dot ok sf-pulse" />{mins === null ? '…' : t(tr('Mis à jour il y a ' + mins + ' min', 'Bijgewerkt ' + mins + ' min geleden', 'Updated ' + mins + ' min ago'))}</p>}
      </div>
      <div className="sf-panels">
        <section className="sf-panel"><div className="sf-panel-head"><h2>{t(tr('Le dépôt', 'Het depot', 'The depot'))}</h2><i className={dotClass(!!d && depot.ok && !depot.stale)} /></div>
          {d ? <><div className="sf-mini"><div><b>{n(d.apis)}</b><span>API</span></div><div><b>{n(d.bronnen)}</b><span>{t(tr('sources utilisées', 'gebruikte bronnen', 'sources in use'))}</span></div><div><b>{n(d.bewaakt)}</b><span>{t(tr('vérifiées 24 h', 'gecontroleerd 24 u', 'checked 24 h'))}</span></div></div>
            {row(t(tr('Contrôles ces 24 dernières heures', 'Controles in de afgelopen 24 uur', 'Checks in the last 24 hours')), n(d.controles))}
            <p className="sf-note">{depot.ok && depot.stale ? t(tr('Derniers chiffres connus, mesurés le ', 'Laatst bekende cijfers, gemeten op ', 'Last known figures, measured on ')) : t(tr('Mesuré le ', 'Gemeten op ', 'Measured on '))}{formatDateTime(d.measuredAt, lang)} · <a href="/depot">{t(tr('Le dépôt', 'Het depot', 'The depot'))} →</a></p></> : unavailable}
        </section>
        <section className="sf-panel"><div className="sf-panel-head"><h2>{t(tr('Les outils livrés', 'De geleverde tools', 'Delivered tools'))}</h2><i className={dotClass(!!tools)} /></div>
          {tools ? <>{tools.free !== null ? row(t(tr('Cadeaux gratuits dans la vitrine', 'Gratis cadeaus in de etalage', 'Free gifts in the showcase')), n(tools.free)) : row(t(tr('Outils dans la vitrine', 'Tools in de etalage', 'Tools in the showcase')), n(tools.total))}
            {tools.premium !== null && row(t(tr('Outils premium pour abonnés', 'Premiumtools voor abonnees', 'Premium tools for subscribers')), n(tools.premium))}
            {tools.lastmod && row(t(tr('Dernière mise à jour de la vitrine', 'Laatste update van de etalage', 'Last showcase update')), formatDate(tools.lastmod, lang))}
            <a href="/cadeaux">{t(tr('Voir les cadeaux', 'Bekijk de cadeaus', 'See the gifts'))} →</a></> : unavailable}
        </section>
        <section className="sf-panel"><div className="sf-panel-head"><h2>{t(tr('La rue, santé des sites', 'De straat, gezondheid van de sites', 'The street, site health'))}</h2><i className={dotClass(!!street && street.probes.every(p => p.state === 'up'))} /></div>
          {street ? <>{street.probes.map(p => <div className="sf-row" key={p.name}><span><i className={'sf-dot ' + (p.state === 'up' ? 'ok' : p.state === 'degraded' ? 'warn' : 'bad')} />{p.name}</span><b>{p.state === 'down' ? t(tr('hors ligne', 'offline', 'offline')) + (p.status ? ' · ' + p.status : '') : (p.state === 'up' ? t(tr('en ligne', 'online', 'online')) : t(tr('répond', 'reageert', 'responds')) + ' ' + p.status) + (p.ms !== null ? ' · ' + n(p.ms) + ' ms' : '')}</b></div>)}
            <p className="sf-note">{t(tr('Contrôlé le ', 'Gecontroleerd op ', 'Checked on '))}{formatDateTime(street.checkedAt, lang)}</p></> : unavailable}
        </section>
        <section className="sf-panel"><div className="sf-panel-head"><h2>{t(tr('Décisions humaines', 'Menselijke beslissingen', 'Human decisions'))}</h2></div>
          <p>{t(tr('Un changement de paramètre fiscal ou juridique n’entre en service qu’après deux vérifications et, si nécessaire, une décision humaine.', 'Een wijziging van een fiscale of juridische parameter gaat pas in na twee controles en, waar nodig, een menselijke beslissing.', 'A change to a tax or legal parameter only goes live after two checks and, where needed, a human decision.'))}</p>
        </section>
        <section className="sf-panel"><div className="sf-panel-head"><h2>{t(tr('Paramètres PEIL', 'PEIL-parameters', 'PEIL parameters'))}</h2><i className={dotClass(!!peil)} /></div>
          {peil ? <>{row(t(tr('Paramètres recensés', 'Geregistreerde parameters', 'Registered parameters')), n(peil.total))}{row(t(tr('Établis', 'Vastgesteld', 'Established')), n(peil.established))}{row(t(tr('Règles de calcul', 'Rekenregels', 'Calculation rules')), n(peil.rules))}
            <p className="sf-note">{t(tr('Export public PEIL, version ', 'Openbare PEIL-export, versie ', 'Public PEIL export, version '))}{peil.version}</p></> : unavailable}
        </section>
        <section className="sf-panel"><div className="sf-panel-head"><h2>{t(tr('Questions des utilisateurs', 'Vragen van gebruikers', 'User questions'))}</h2></div>
          <p>{t(tr('Les questions de la communauté nourrissent l’atelier. Le top 10 des préoccupations arrive bientôt.', 'De vragen uit de community voeden het atelier. De top 10 van zorgen komt binnenkort.', 'Questions from the community feed the workshop. The top 10 of concerns is coming soon.'))}</p>
        </section>
      </div>
      <p className="sf-micro">{t(tr('Lecture seule. Les outils personnels de pilotage ne sont pas affichés ici.', 'Alleen lezen. Persoonlijke beheertools worden hier niet getoond.', 'Read only. Personal management tools are not shown here.'))}</p>
    </div>
  </main>;
}
