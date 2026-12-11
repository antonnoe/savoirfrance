# CLAUDE.md

## eerst kijken of een andere sessie bezig is

Vóór elk werk in deze repo (bouwen, keuren, pushen), ook als de vraag alleen "status" is:

1. `git fetch --depth 5 origin '+refs/heads/*:refs/remotes/origin/*'`, dan `git for-each-ref --sort=-committerdate refs/remotes/origin --format='%(committerdate:iso) %(refname:short)' | head` en `git log origin/main --since=24.hours --format='%h %ci %s %(trailers:key=Claude-Session,valueonly)'`.
2. Staan er in de afgelopen 24 uur commits van een andere sessie (een andere Claude-Session-link dan de jouwe), op main of op een tak, doe dan niets en meld Anton eerst welke sessie het werk leidt, met de link. Oude takken zonder recente commits, merge-commits van Anton en geautomatiseerde commits (cron, bots, dependabot) tellen niet mee.
3. Een vraag of "status" is geen opdracht om te bouwen.

Aanleiding: op 9-12-2026 bouwden twee chats tegelijk aan recht-infofrankrijk en maakten elkaars werk kapot. Deze regel geldt voor elke sessie, in of buiten een claude.ai-project.


Repo: savoirfrance

## Wat dit is
De website voor savoirfrance.fr, met een startpagina, de pagina's /depot, /tableau-de-bord, /cadeaux en /institutionnel en daarnaast de zelfstandige presentatie "Hoe werkt Café Claude?" onder /cafe-claude (bronnen: README.md, docs/cafe-claude-showcase.md).

## Live adres
https://savoirfrance.fr (README.md). De presentatie staat op https://savoirfrance.fr/cafe-claude/ (docs/cafe-claude-showcase.md).

## Opbouw
- app/: layout.tsx, page.tsx, concept.css en globals.css (Next.js App Router).
- app/lib/lang.tsx: gedeelde taalkeuze FR/NL/EN (localStorage, sleutel sf-lang, met try/catch), de herbruikbare header SiteHeader en datum- en getalnotatie.
- app/lib/depot.ts: tellers uit Peil, vertaaltabel voor domeinnamen en terugval op de laatst bekende cijfers. app/lib/tableau.ts: bereikbaarheid van de sites, aantal dozen, Peil-parameters.
- app/depot (Le dépôt), app/tableau-de-bord (alleen lezen, zes panelen), app/cadeaux (iframe van de cadeaukast met terugvallink), app/institutionnel (Le cadre institutionnel, drietalig; bronnen per kader als link, voorbeeldkaart met een recent politiek bericht uit nieuws.infofrankrijk.com/api/nieuws via app/lib/institutionnel.ts, terugval zonder verzonnen titel). Elke map heeft page.tsx (metadata, server) en een View (taal, client).
- app/api/depot/route.ts: JSON van de depot-tellers (cache 1 uur). app/api/peil/route.ts: openbare Peil-export.
- public/cafe-claude/: statische presentatie met index.html, styles.css, script.js en assets/ (screenshots).
- docs/cafe-claude-showcase.md: uitleg over plaatsen en aanpassen van de presentatie.
- .github/dependabot.yml: wekelijkse gebundelde patch- en minor-updates, major-upgrades van next worden genegeerd.

## Techniek
Next.js 16.2.6 (App Router, TypeScript) met React 19. Scripts: dev, build, start. Geen tests en geen lint-script.

## Externe diensten en namen van omgevingsvariabelen
- Vercel (hosting).
- Google Fonts (Mulish en Poppins, in de presentatie).
- Peil: https://peil-nl-fr.vercel.app/vitrine-tellers.json (depot-tellers, cache 3600 s, geen cijfers verzonnen bij uitval); communitiesabroad.com/manifest (peil-stand.json en peil-zoek.json, via /api/peil).
- Tooldozen: https://tooldozen.vercel.app/ (iframe op /cadeaux, hoogte via postMessage {bron:"tooldozen",type:"hoogte"}), sitemap.xml en de kast zelf voor het aantal dozen en premium (class "doos premium"; alleen getoond als het aantal klopt met de sitemap).
- Bereikbaarheidscontrole (HEAD, daarna GET, 6 s, cache 10 minuten in het geheugen) van infofrankrijk.com, nederlanders.fr, cafeclaude.fr, infopoche.fr, dossierfrankrijk.nl en peil-nl-fr.vercel.app.
- Verwijzingen vanuit de presentatie naar cafeclaude.fr en infofrankrijk.com.
- Omgevingsvariabelen: geen in de code.

## Besluiten institutionnel (opdrachtgever, 7 december 2026)
- Naam: FR institutionnel, NL institutioneel, EN institutional; menu-item na Les cadeaux in SiteHeader.
- Uitsluitend officiële bronnen (Frans, Europees, Nederlands; later VK en VS, beperkt tot wat migranten uit die landen raakt). A-politiek: alleen institutionele uitleg, geen stemadvies, geen scores, geen commentaar. Elke uitleg toont bron, datum en laatste controle. De bronlabels "sources à valider une par une" blijven staan tot gebruik en open data per bron zijn gevalideerd.
- De vijf stappen "Comment une loi est adoptée" rusten op de Grondwet van 1958 (art. 10, 39, 42 tot 45, 61) en de fiche de synthèse n° 46 van de Assemblée nationale (14 mei 2025); vergelijk bij wijziging met die bronnen en met lib/kennis/wettotstandkoming.mjs in france-politique.
- Legifrance en consilium.europa.eu geven 403 op automatische controles (botbescherming); wetten.overheid.nl was vanuit de bouwomgeving niet bereikbaar. Handmatig nalopen.

## Hoe het live gaat
Vercel: een push naar main geeft een automatische deploy (README.md).

## Regels en besluiten
- Bron README.md: grote framework-upgrades (major) komen niet automatisch, die doen we bewust.
- Bron docs/cafe-claude-showcase.md: vervang de abonnementslink in de laatste scène zodra de definitieve verkooppagina bekend is. Controleer de introductieprijs van 49 euro per jaar vóór publicatie buiten 2026. Opslaglimieten en voorwaarden komen op de juridische of abonnementspagina, niet in de presentatie.

## Laatst nagelopen
- Er staat geen contactadres in de repo: de knop "Parler de votre projet" op /depot gaat naar /#model. Vervang dit door een mailto: zodra Anton een adres kiest.
- Op het tableau de bord staan geen persoonlijke Cockpit-functies en geen knoppen of schakelaars. Besluiten en gebruikersvragen hebben geen openbare bron en tonen alleen een uitlegzin.

Laatst nagelopen: 7 december 2026
