'use client';

import type { ActuResult } from '../lib/institutionnel';
import { SiteHeader, formatDate, tr, useLang } from '../lib/lang';

type Bron = { naam: ReturnType<typeof tr>; url: string };
const KADERS: { titel: ReturnType<typeof tr>; bronnen: Bron[] }[] = [
  { titel: tr('France', 'Frankrijk', 'France'), bronnen: [
    { naam: tr('Légifrance', 'Légifrance', 'Légifrance'), url: 'https://www.legifrance.gouv.fr/' },
    { naam: tr('Assemblée nationale, données ouvertes', 'Assemblée nationale, open data', 'Assemblée nationale, open data'), url: 'https://data.assemblee-nationale.fr/' },
    { naam: tr('Sénat, données ouvertes', 'Sénat, open data', 'Sénat, open data'), url: 'https://data.senat.fr/' },
    { naam: tr('Conseil constitutionnel', 'Conseil constitutionnel', 'Conseil constitutionnel'), url: 'https://www.conseil-constitutionnel.fr/' },
    { naam: tr('Vie-publique.fr', 'Vie-publique.fr', 'Vie-publique.fr'), url: 'https://www.vie-publique.fr/' },
  ] },
  { titel: tr('Union européenne', 'Europese Unie', 'European Union'), bronnen: [
    { naam: tr('EUR-Lex', 'EUR-Lex', 'EUR-Lex'), url: 'https://eur-lex.europa.eu/' },
    { naam: tr('Parlement européen, données ouvertes', 'Europees Parlement, open data', 'European Parliament, open data'), url: 'https://data.europarl.europa.eu/' },
    { naam: tr('Conseil de l’UE', 'Raad van de EU', 'Council of the EU'), url: 'https://www.consilium.europa.eu/' },
    { naam: tr('Commission européenne', 'Europese Commissie', 'European Commission'), url: 'https://commission.europa.eu/' },
  ] },
  { titel: tr('Pays-Bas', 'Nederland', 'Netherlands'), bronnen: [
    { naam: tr('wetten.overheid.nl', 'wetten.overheid.nl', 'wetten.overheid.nl'), url: 'https://wetten.overheid.nl/' },
    { naam: tr('officielebekendmakingen.nl', 'officielebekendmakingen.nl', 'officielebekendmakingen.nl'), url: 'https://www.officielebekendmakingen.nl/' },
    { naam: tr('Tweede Kamer, données ouvertes', 'Tweede Kamer, open data', 'Tweede Kamer, open data'), url: 'https://opendata.tweedekamer.nl/' },
    { naam: tr('Eerste Kamer', 'Eerste Kamer', 'Eerste Kamer'), url: 'https://www.eerstekamer.nl/' },
  ] },
];

// Gecontroleerd op 7 december 2026 tegen de Grondwet van 1958 (art. 10, 39, 42 tot 45 en 61) en de officiële fiche van de Assemblée nationale.
const STAPPEN = [
  { kop: tr('Dépôt du projet ou de la proposition de loi', 'Indiening van het wetsontwerp of wetsvoorstel', 'Tabling of the government bill or member’s bill'),
    tekst: tr('Le Premier ministre dépose un projet de loi ; des députés ou des sénateurs déposent une proposition de loi (art. 39).',
      'De premier dient een wetsontwerp (projet de loi) in; afgevaardigden of senatoren dienen een wetsvoorstel (proposition de loi) in (art. 39).',
      'The Prime Minister tables a government bill (projet de loi); deputies or senators table a member’s bill (proposition de loi) (art. 39).') },
  { kop: tr('Examen à l’Assemblée nationale et au Sénat', 'Behandeling in de Assemblée nationale en de Sénat', 'Examination in the Assemblée nationale and the Sénat'),
    tekst: tr('Le texte va et vient entre les deux assemblées, lecture après lecture : c’est la navette (le va-et-vient du texte entre les deux assemblées). Elle vise l’adoption d’un texte identique (art. 42 à 45).',
      'De tekst gaat heen en weer tussen de twee kamers, lezing na lezing: dat is de navette (het heen en weer gaan van de tekst tussen de kamers). Het doel is een identieke tekst (art. 42 tot 45).',
      'The text goes back and forth between the two chambers, reading after reading: this is the navette (the going back and forth of the text between the chambers). The aim is an identical text (art. 42 to 45).') },
  { kop: tr('Si désaccord : commission mixte paritaire', 'Bij onenigheid: commission mixte paritaire', 'If they disagree: joint committee (commission mixte paritaire)'),
    tekst: tr('Après deux lectures par assemblée, ou une seule si la procédure accélérée est engagée, le Premier ministre (ou, pour une proposition de loi, les présidents des deux assemblées ensemble) peut réunir la commission mixte paritaire, soit sept députés et sept sénateurs chargés de rédiger un texte de compromis (art. 45). En cas d’échec, le Gouvernement peut donner le dernier mot à l’Assemblée nationale.',
      'Na twee lezingen per kamer, of één als de versnelde procedure is gekozen, kan de regering (de premier) de commission mixte paritaire bijeenroepen, zeven afgevaardigden en zeven senatoren die een compromistekst opstellen; bij een wetsvoorstel kunnen ook de voorzitters van beide kamers dat samen doen (art. 45). Mislukt dat, dan kan zij de Assemblée nationale het laatste woord geven.',
      'After two readings in each chamber, or one if the accelerated procedure has been chosen, the Government (the Prime Minister) can convene the commission mixte paritaire, seven deputies and seven senators who draft a compromise text; for a member’s bill the presidents of the two chambers can also do so jointly (art. 45). If that fails, it can give the Assemblée nationale the last word.') },
  { kop: tr('Contrôle éventuel du Conseil constitutionnel', 'Eventuele toetsing door het Conseil constitutionnel', 'Possible review by the Conseil constitutionnel'),
    tekst: tr('Le contrôle est automatique pour les lois organiques (lois qui complètent la Constitution). Pour les autres lois, il faut une saisine : Président de la République, Premier ministre, président d’une assemblée, soixante députés ou soixante sénateurs. Le Conseil dispose d’un mois (art. 61).',
      'Bij organieke wetten (loi organique, wetten die de Grondwet aanvullen) is de toetsing verplicht. Bij andere wetten is een verzoek nodig: president, premier, voorzitter van een kamer, zestig afgevaardigden of zestig senatoren. De raad beslist binnen een maand (art. 61).',
      'Review is automatic for organic laws (lois organiques, laws that supplement the Constitution). For other laws a referral is needed: the President, the Prime Minister, the president of a chamber, sixty deputies or sixty senators. The Council has one month (art. 61).') },
  { kop: tr('Promulgation et publication au Journal officiel', 'Afkondiging en publicatie in het Journal officiel', 'Promulgation and publication in the Journal officiel'),
    tekst: tr('Le Président de la République dispose de quinze jours pour promulguer la loi (art. 10). Elle est ensuite publiée au Journal officiel.',
      'De president heeft vijftien dagen om de wet af te kondigen (art. 10). Daarna wordt ze gepubliceerd in het Journal officiel.',
      'The President of the Republic has fifteen days to promulgate the law (art. 10). It is then published in the Journal officiel.') },
];
const BRON_FICHE = 'https://www.assemblee-nationale.fr/dyn/contenu/telechargement/629113/file/Fiche%2046%20-%20Proc%C3%A9dure%20l%C3%A9gislative.pdf';
const BRON_GRONDWET = 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000571356/';

export default function InstitutionnelView({ actu }: { actu: ActuResult }) {
  const { lang, setLang, t } = useLang();
  return <main className="sf">
    <SiteHeader lang={lang} setLang={setLang} active="institutionnel" />
    <div className="sf-wrap sf-page">
      <div className="sf-pagehead">
        <span className="sf-kicker">07 / {t(tr('LE CADRE INSTITUTIONNEL', 'HET INSTITUTIONELE KADER', 'THE INSTITUTIONAL FRAMEWORK'))}</span>
        <h1>{t(tr('Qui décide, comment,', 'Wie beslist, hoe,', 'Who decides, how,'))}<br /><em>{t(tr('avec quelle compétence.', 'met welke bevoegdheid.', 'with what authority.'))}</em></h1>
        <p className="sf-lead">{t(tr(
          'Des explications institutionnelles tirées uniquement de sources officielles françaises, européennes et néerlandaises. Elles accompagnent l’actualité politique, sans jamais prendre parti.',
          'Institutionele uitleg die uitsluitend uit officiële Franse, Europese en Nederlandse bronnen komt. Ze begeleidt het politieke nieuws, zonder ooit partij te kiezen.',
          'Institutional explanations drawn only from official French, European and Dutch sources. They accompany political news without ever taking sides.'))}</p>
      </div>

      <div className="sf-promises">
        <div><b>{t(tr('Sources officielles uniquement', 'Uitsluitend officiële bronnen', 'Official sources only'))}</b><p>{t(tr('Textes, procédures et votes publiés par les institutions elles-mêmes.', 'Teksten, procedures en stemmingen zoals de instellingen zelf ze publiceren.', 'Texts, procedures and votes published by the institutions themselves.'))}</p></div>
        <div><b>{t(tr('Aucune opinion', 'Geen mening', 'No opinion'))}</b><p>{t(tr('Pas de conseil de vote, pas de score, pas de commentaire. Les positions des groupes sont citées telles qu’annoncées.', 'Geen stemadvies, geen scores, geen commentaar. Standpunten van fracties worden geciteerd zoals ze zijn aangekondigd.', 'No voting advice, no scores, no commentary. Group positions are quoted as announced.'))}</p></div>
        <div><b>{t(tr('Daté et vérifiable', 'Gedateerd en controleerbaar', 'Dated and verifiable'))}</b><p>{t(tr('Chaque explication indique sa source, sa date et son dernier contrôle.', 'Elke uitleg toont haar bron, datum en laatste controle.', 'Every explanation shows its source, date and last check.'))}</p></div>
      </div>

      <div className="sf-pagehead sf-sub"><span className="sf-kicker">{t(tr('LES SOURCES', 'DE BRONNEN', 'THE SOURCES'))}</span><h2>{t(tr('Trois cadres, une même méthode', 'Drie kaders, dezelfde methode', 'Three frameworks, one method'))}</h2></div>
      <div className="sf-frames">
        {KADERS.map(k => <div key={k.titel[0]} className="sf-frame-card">
          <h3>{t(k.titel)}</h3>
          <span className="sf-badge">{t(tr('sources à valider une par une', 'bronnen die één voor één worden gevalideerd', 'sources to be validated one by one'))}</span>
          <ul>{k.bronnen.map(b => <li key={b.url}><a href={b.url} target="_blank" rel="noopener noreferrer">{t(b.naam)}</a></li>)}</ul>
        </div>)}
      </div>
      <p className="sf-later"><b>{t(tr('Plus tard : Royaume-Uni et États-Unis', 'Later: Verenigd Koninkrijk en Verenigde Staten', 'Later: United Kingdom and United States'))}</b>{t(tr(
        ', toujours limité à ce qui touche les migrants originaires de ces pays.',
        ', altijd beperkt tot wat migranten uit die landen raakt.',
        ', always limited to what affects migrants from those countries.'))}</p>

      <div className="sf-pagehead sf-sub"><span className="sf-kicker">{t(tr('EXEMPLE', 'VOORBEELD', 'EXAMPLE'))}</span><h2>{t(tr('De l’actualité à l’explication', 'Van nieuws naar uitleg', 'From news to explanation'))}</h2></div>
      <div className="sf-example">
        <div className="sf-frame-card">
          <span className="sf-meta">nieuws.infofrankrijk.com · {t(tr('Politique', 'Politiek', 'Politics'))}</span>
          {actu.ok ? <>
            <h3 className="sf-small-h"><a href={actu.item.url} target="_blank" rel="noopener noreferrer">{actu.item.titel}</a></h3>
            {actu.item.samenvatting && <p>{actu.item.samenvatting}</p>}
            <small>{actu.item.datum && <>{formatDate(actu.item.datum, lang)} · </>}{t(tr('article en néerlandais', 'artikel in het Nederlands', 'article in Dutch'))}</small>
          </> : <>
            <h3 className="sf-small-h">{t(tr('Exemple de carte d’actualité', 'Voorbeeld van een nieuwskaart', 'Example of a news card'))}</h3>
            <p>{t(tr('Exemple : l’actualité n’est pas joignable pour le moment, aucun article n’est affiché et rien n’est inventé.', 'Voorbeeld: het nieuws is nu niet bereikbaar, er wordt geen bericht getoond en niets verzonnen.', 'Example: the news feed is unreachable right now, so no article is shown and nothing is made up.'))}</p>
            <a href="https://nieuws.infofrankrijk.com/" target="_blank" rel="noopener noreferrer">nieuws.infofrankrijk.com →</a>
          </>}
          <a className="sf-more" href="#explication" onClick={e => { const el = document.getElementById('explication'); if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); history.replaceState(null, '', '#explication'); } }}>{t(tr('Explication institutionnelle', 'Institutionele uitleg', 'Institutional explanation'))} →</a>
        </div>
        <div className="sf-frame-card" id="explication">
          <span className="sf-kicker">{t(tr('EXPLICATION INSTITUTIONNELLE', 'INSTITUTIONELE UITLEG', 'INSTITUTIONAL EXPLANATION'))}</span>
          <h3 className="sf-small-h">{t(tr('Comment une loi est adoptée en France', 'Hoe een wet in Frankrijk tot stand komt', 'How a law is adopted in France'))}</h3>
          <ol className="sf-steps">{STAPPEN.map((s, i) => <li key={i}><b>{i + 1}. {t(s.kop)}</b><span>{t(s.tekst)}</span></li>)}</ol>
          <p className="sf-note">{t(tr('Source', 'Bron', 'Source'))}{lang === 'fr' ? ' : ' : ': '}<a href={BRON_FICHE} target="_blank" rel="noopener noreferrer">{t(tr('Assemblée nationale, fiche de synthèse n° 46 « La procédure législative » (14 mai 2025)', 'Assemblée nationale, fiche de synthèse nr. 46 “La procédure législative” (14 mei 2025)', 'Assemblée nationale, summary sheet no. 46 “La procédure législative” (14 May 2025)'))}</a> · <a href={BRON_GRONDWET} target="_blank" rel="noopener noreferrer">{t(tr('Constitution du 4 octobre 1958, Légifrance', 'Grondwet van 4 oktober 1958, Légifrance', 'Constitution of 4 October 1958, Légifrance'))}</a> · {t(tr('vérifié le 7 décembre 2026', 'gecontroleerd op 7 december 2026', 'checked on 7 December 2026'))}</p>
        </div>
      </div>
    </div>
  </main>;
}
