# De Wensboom — functionele specificatie v1.0
Twee publieke routes /fontys en /klokhuis, één Next.js/TypeScript-codebase en één voorgesteld Vercel-project. / toont een eenvoudige locatiekeuze. QR-codes verwijzen rechtstreeks naar de definitieve lokale URL's. Fontys NL/EN, Klokhuis NL. Taalkeuze behoudt locatie. Geen database, login, tracking, digitale reservering of individuele kinderprofielen. De nummer-kindkoppeling blijft buiten de website en GitHub.

## Inhoud NL (leidend)
Titel: De Wensboom 2026
Slogan: Een kleine wens. Een groot gebaar.
Fontys: Een initiatief vanuit Fontys Paramedisch, voor iedereen binnen Fontys. Samen brengen we een beetje extra kerstmagie naar kinderen die een extra steuntje kunnen gebruiken. In samenwerking met Stichting ANDERS Eindhoven en WIJeindhoven.
Klokhuis: Samen met de kinderen, ouders en medewerkers van OBS Het Klokhuis en LEVgroep Laarbeek maken we kerst een beetje mooier voor kinderen uit onze omgeving.
Intro: Niet voor ieder kind is een kerstcadeautje vanzelfsprekend. Iedere kerstbal in onze boom staat voor een kind dat een extra lichtpuntje kan gebruiken. Je hoeft iemand niet te kennen om iets moois voor diegene te betekenen.
1. Kies een kerstbal — Pak een kerstbal uit de fysieke boom. Op de bal staan een uniek nummer, leeftijd, geslacht en eventueel interesses.
2. Kies een cadeautje — Kies iets passends ter waarde van €10–€20. Nieuw of tweedehands in uitstekende staat.
3. Pak het in en nummer het — Pak het cadeau mooi in en zet het nummer van de kerstbal duidelijk zichtbaar op het cadeau. Je mag de kerstbal houden of samen met het cadeau inleveren.
4. Leg het onder de boom — Breng het cadeau uiterlijk donderdag 17 december 2026 terug naar de fysieke Wensboom. Wij zorgen samen met onze partners dat het bij het juiste kind terechtkomt.
Kerstwensmeter: Ieder cadeautje brengt licht. [ontvangen] van de [totaal] cadeautjes ontvangen. Bij onbekend totaal: [ontvangen] cadeautjes ontvangen; het totale aantal wensen volgt nog. Bij alle wensen vervuld: Bedankt! Samen hebben we alle kerstwensen vervuld.
FAQ: identiteit kind blijft beschermd; deelname uitsluitend via fysieke boom; lukt het toch niet, hang de bal zo snel mogelijk terug (voorgestelde praktische afspraak, te bevestigen); meerdere ballen alleen als je voor iedere bal een cadeau verzorgt (voorstel). Geen namen of contactgegevens van kinderen.
Afsluiting: Kerstmagie maken we samen. Mede mogelijk gemaakt door [lokale logo's].

## English Fontys
Keep project name De Wensboom, optional subtitle The Giving Tree. A little wish. A big gesture. An initiative by Fontys Paramedisch, open to everyone at Fontys. Every bauble represents a child who could use a little extra Christmas joy. Choose a bauble from the physical tree; find a suitable gift worth €10–€20, new or second-hand in excellent condition; wrap it and clearly mark the bauble number on the gift; keep the bauble or return it with the gift; place your gift under the tree by Thursday, 17 December 2026. Partners ensure it reaches the right child. Translate all UI, status messages, FAQ, accessibility labels and date formatting naturally.

## Config
Per location: deadline, totalWishes (null until confirmed), receivedGifts, status (preparation/active/closed/completed). No invented figures. Initial receivedGifts null until confirmed; show 'Binnenkort vind je hier de actuele stand' rather than assuming zero. Dates provisional pending owner confirmation. Validate integers >=0, handle surplus honestly, clamp progress visual to 100%, avoid divide-by-zero. Only count received, correctly matched gifts; no taken-bauble count. Status controlled manually, no automatic delivery claim. Keep config easy to edit and document preview/redeploy flow. No secrets or personal data in public repository.
