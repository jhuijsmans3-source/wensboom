# De Wensboom 2026

Eén statische Next.js App Router-codebase voor [Fontys](/fontys/) (NL/EN) en
[OBS Het Klokhuis](/klokhuis/) (NL). De homepage laat bezoekers hun locatie kiezen.
De site heeft geen accounts, database of digitale kerstballen.

## Lokaal bekijken en testen

Gebruik Node.js 24 en npm.

```sh
npm install
npm run dev
```

Open http://localhost:3000/fontys/ of http://localhost:3000/klokhuis/.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:browser
```

De browsertests laden de daadwerkelijke statische productie-export uit `out/` in
Chromium. Gebruik `CHROMIUM_PATH` voor een al geïnstalleerde Chromium en
`WRITE_SCREENSHOTS=1` om de schermbeelden opnieuw te maken.

Voor een lokale review van dezelfde productie-export, gebruik
`python3 -m http.server 4173 --bind 127.0.0.1 --directory out`. Beide lokale
routes zijn dan beschikbaar op http://127.0.0.1:4173/.

## Configuratie per locatie

Bewerk `config/fontys.json` en `config/klokhuis.json`. Laat onbevestigde
aantallen op `null`. Tel bij `receivedGifts` alleen ontvangen cadeaus die
correct aan een wens gekoppeld zijn. Gebruik `inProgressWishes` voor de stand
van wensen in behandeling of `filledWishes` voor ingevulde wensen. Geef `deadline` op als ISO-datum
(JJJJ-MM-DD) inclusief die kalenderdag. Zet `status` handmatig op `preparation`, `active`, `closed`
of `completed`. De teller toont een extra bedanktekst wanneer beide aantallen
bekend zijn en alle wensen zijn vervuld. De campagnestatus blijft handmatig.

Herbouw na wijzigingen en controleer beide routes in een preview. Vercel kan
dezelfde statische export in `out/` als één project aanbieden. Wacht op
expliciete GO van de projecteigenaar voordat een productieversie of definitieve
QR-codes worden gemaakt. Bewaar de nummer-kindkoppeling buiten deze repository
en buiten de website.

Zie het [reviewverslag](docs/REVIEW.md) voor de testmatrix en schermbeelden.
