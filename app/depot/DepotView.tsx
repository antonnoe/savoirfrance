'use client';

import type { DepotResult } from '../lib/depot';
import { DOMEIN } from '../lib/depot';
import { SiteHeader, formatDateTime, formatInt, langIndex, tr, useLang } from '../lib/lang';

// Geen contactadres in de repo: de knop gaat naar het model op de startpagina.
const CONTACT_HREF = '/#model';

export default function DepotView({ result }: { result: DepotResult }) {
  const { lang, setLang, t } = useLang();
  const n = (x: number) => formatInt(x, lang);
  const d = result.ok ? result.data : null;
  const stale = result.ok && result.stale;
  return <main className="sf">
    <SiteHeader lang={lang} setLang={setLang} active="depot" />
    <div className="sf-wrap sf-page">
      <div className="sf-pagehead">
        <span className="sf-kicker">04 / {t(tr('LE DÉPÔT', 'HET DEPOT', 'THE DEPOT'))}</span>
        <h1>{t(tr('Les grossistes de données.', 'De datagroothandels.', 'The data wholesalers.'))}<br /><em>{t(tr('Contrôlés chaque jour.', 'Elke dag gecontroleerd.', 'Checked every day.'))}</em></h1>
        <p className="sf-lead">{t(tr(
          'Le dépôt réunit les sources officielles françaises sur lesquelles reposent nos recettes. Chaque source utilisée est vérifiée tous les jours : est-elle joignable, ses pages existent-elles encore, leur contenu a-t-il changé ?',
          'Het depot bundelt de officiële Franse bronnen waarop onze recepten rusten. Elke gebruikte bron wordt dagelijks gecontroleerd: is ze bereikbaar, bestaan de pagina’s nog, is de inhoud veranderd?',
          'The depot brings together the official French sources our recipes rely on. Every source in use is checked daily: is it reachable, do its pages still exist, has its content changed?'))}</p>
      </div>
      <section className="sf-stats" aria-live="polite">
        {d ? <>
          <div><b>{n(d.apis)}</b><span>{t(tr('API dans la vitrine', 'API’s in de etalage', 'APIs in the showcase'))}</span></div>
          <div><b>{n(d.bronnen)}</b><span>{t(tr('sources sur lesquelles reposent nos outils', 'bronnen waarop onze tools rusten', 'sources our tools rely on'))}</span></div>
          <div><b>{n(d.bewaakt)}</b><span>{t(tr('sources vérifiées ces dernières 24 heures', 'bronnen gecontroleerd in de afgelopen 24 uur', 'sources checked in the last 24 hours'))}</span></div>
          <div><b>{n(d.controles)}</b><span>{t(tr('contrôles ces dernières 24 heures', 'controles in de afgelopen 24 uur', 'checks in the last 24 hours'))}</span></div>
          <p className="sf-live"><i className={'sf-dot ' + (stale ? 'warn' : 'ok sf-pulse')} />{stale
            ? t(tr('PEIL ne répond pas pour le moment. Derniers chiffres connus, mesurés le ', 'PEIL antwoordt nu niet. Laatst bekende cijfers, gemeten op ', 'PEIL is not responding right now. Last known figures, measured on '))
            : t(tr('En direct depuis PEIL · mesuré le ', 'Live uit PEIL · gemeten op ', 'Live from PEIL · measured on '))}{formatDateTime(d.measuredAt, lang)}</p>
        </> : <div className="sf-unavailable"><b>{t(tr('Chiffres pas encore disponibles', 'Cijfers nog niet beschikbaar', 'Figures not yet available'))}</b><p>{t(tr('PEIL ne répond pas et aucun chiffre n’est encore connu. Rien n’est inventé : réessayez dans quelques minutes.', 'PEIL antwoordt niet en er zijn nog geen cijfers bekend. Er wordt niets verzonnen: probeer het over een paar minuten opnieuw.', 'PEIL is not responding and no figures are known yet. Nothing is made up: please try again in a few minutes.'))}</p></div>}
      </section>
      {d && d.perDomein.length > 0 && <>
        <div className="sf-pagehead sf-sub"><span className="sf-kicker">{t(tr('PAR DOMAINE DE CONNAISSANCE', 'PER KENNISDOMEIN', 'BY KNOWLEDGE DOMAIN'))}</span><h2>{t(tr('Ce que le dépôt contient', 'Wat het depot bevat', 'What the depot contains'))}</h2></div>
        <div className="sf-tiles">{d.perDomein.map(p => <div key={p.key} className="sf-tile"><b>{n(p.count)}</b><span className="sf-tile-name">{DOMEIN[p.key] ? DOMEIN[p.key][langIndex[lang]] : p.key}</span><small>{t(tr('API disponibles', 'beschikbare API’s', 'APIs available'))}</small></div>)}</div>
      </>}
      <div className="sf-partner">
        <p>{t(tr(
          'Le détail des sources, des fournisseurs et des contrôles reste réservé à nos partenaires. Vous construisez un outil ? Nous vous montrons ce qui est disponible pour votre domaine.',
          'De details van bronnen, leveranciers en controles zijn voorbehouden aan onze partners. Bouw je een tool? Dan laten we je zien wat er beschikbaar is voor jouw domein.',
          'The details of sources, suppliers and checks are reserved for our partners. Building a tool? We will show you what is available for your domain.'))}</p>
        <a className="sf-btn" href={CONTACT_HREF}>{t(tr('Parler de votre projet', 'Praat over je project', 'Talk about your project'))} →</a>
      </div>
      <p className="sf-micro">{t(tr('Si PEIL ne répond pas, la page affiche les derniers chiffres connus avec leur date, jamais des chiffres inventés.', 'Als PEIL niet antwoordt, toont de pagina de laatst bekende cijfers met hun datum, nooit verzonnen cijfers.', 'If PEIL does not respond, the page shows the last known figures with their date, never invented figures.'))}</p>
    </div>
  </main>;
}
