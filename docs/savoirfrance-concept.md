# SavoirFrance — concept 2026-12-01

## Afbakening
Zelfstandige commerciële productverkenning voor TPE/PME. PEIL blijft onder de bestaande regie; geen wijzigingen aan PEIL, audit, databases of agents. De Café Claude-presentatie blijft intact. Deze branch wijzigt alleen de homepage van SavoirFrance en voegt een stylesheet, read-only API-route en dit document toe. Main blijft ongemoeid.

## Propositie
Nos recettes. Vos créations. / Onze recepten. Uw creaties. / Our recipes. Your creations.
De klant selecteert en combineert functionele recepten (gegevensbronnen + parameters + reken- en duidingsregels + uitvoercontract), kiest huisstijl en gebruikersreis, en publiceert een centraal gehoste applicatie via embed of eigen subdomein. SavoirFrance beoogt bronbewaking, databeheer, updates, onderhoud en hosting centraal te verzorgen. Geen belofte van operationele beschikbaarheid zolang SLA en monitoring niet geïmplementeerd zijn.

## Wat deze demo werkelijk doet
- Next.js App Router, drietalig Frans/Nederlands/Engels; interactieve receptenkaart, configureerbare preview, afzonderlijke schakelaars white-label/Quality Passport.
- De Sous-Chef is een lokale trefwoordsimulatie, geen aangesloten AI. Geen berekening, publicatie of installatie wordt uitgevoerd.
- GET /api/peil leest uitsluitend publieke peil-stand.json en peil-zoek.json uit https://communitiesabroad.com/manifest, met fallback naar dezelfde publieke export in de openbare GitHub-repository. Beide versies moeten gelijk zijn. Geen token, writes of private toegang. Fout geeft HTTP 503; geen fictieve waarden.
- Eerste demonstratierecept Impôts locaux selecteert zes bekende parameter-ID's. Niet alle vereiste lokale tarieven, uitzonderingen en berekeningen zijn hiermee afgedekt. De bronwaarden blijven in origineel Nederlands; de Franse bronnaam wordt getoond indien aanwezig. Ontbrekende ingrediënten worden gemeld.
- De status van de fetch bewijst niet dat alle onderliggende bronnen actueel/beschikbaar zijn. Geen auditstatus, uptimepercentage, Q of Coverage verzonnen. Quality Passport is nadrukkelijk een mockup, geen afgegeven kwaliteitskenmerk of formele certificering.
- White-label wijzigt de commerciële branding, niet de bronverantwoording die een uiteindelijke functie vereist.

## Prijsstelling (intern, geen aanbod)
Gratis onbeperkte conceptpreview binnen redelijke gebruikslimieten, geen gratis permanente productie. Prijs per gepubliceerde applicatie/site, volume en service. Te toetsen hypothese: vanaf EUR 99-149 per maand voor standaardproductie, EUR 199-299 voor white-label/eigen subdomein en uitgebreider beheer. Eventueel aparte onboarding bij maatwerk. Alle bedragen excl. btw; geen definitieve prijs of SLA. Op de demo geen bedragen.

## Volgende stappen
1. Vercel preview van branch savoirfrance-concept; npm ci en npm run build in CI/Vercel. Controleer mobiel, taal, selecties, toetsenbord, foutstatus en GET /api/peil. Geen merge vóór goedgekeurde preview.
2. Spreek met PEIL-regisseur een stabiel versiegebonden consumptiecontract af. Definieer per recept vereiste ID's, bronlicenties, invoer, uitvoer, tests en gedrag bij verouderde of ontbrekende gegevens. Gebruik alleen goedgekeurde openbare interface; niet rechtstreeks in private PEIL-data.
3. Bewijs Impôts locaux end-to-end met echte bronkoppelingen, rekenregels, bronverantwoording en regressietests. Pas daarna echte AI-configuratie, hosting, klantisolatie, monitoring en publicatie.
4. Ontwikkel Quality Passport met toetsbare criteria en afzonderlijke scope, niet verkoopbaar als kwaliteitsstatus. Externe juridische beoordeling voor gebruik van de term certificering.
5. Na acceptatie: productiedeploy op Vercel, voeg savoirfrance.fr en eventueel www toe in Vercel en neem uitsluitend de daar getoonde DNS-records over bij TransIP. Laat mailrecords intact; controleer HTTPS en redirects. Geen DNS-wijziging vóór acceptatie.
