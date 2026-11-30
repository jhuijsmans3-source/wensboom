# Review De Wensboom 2026

## Tests

- `npm install`, lint, TypeScript, metertests en statische productiebuild.
- Chromium op beide routes bij 320, 390, 768 en 1440 CSS-pixels. Controle op
  horizontale overflow, tekstgrootte, geladen oorspronkelijke logo’s, lokale
  partners, de CTA met toetsenbordfocus, toetsenbordbediening van de FAQ,
  reduced motion, de uiterste inleverdatum en deelname-instructies.
- Fontys schakelt NL/EN inclusief documenttaal, datum en UI, met behoud van
  locatie. Klokhuis heeft alleen NL. De locatiewijzer en de animatieknop zijn
  eveneens getest.
- De metertests omvatten onbekende aantallen, nul ontvangen, gedeeltelijk,
  vol, surplus en nul als bevestigd totaal. Alle vier statussen en ongeldige
  invoer zijn getest in de configuratievalidatie. De browser toont de
  daadwerkelijke voorbereidingsstatus met onbekende aantallen.
- De logo’s zijn byte voor byte vergeleken met het bouwpakket.

| Locatie | 320 px | 390 px | 768 px | 1440 px |
| --- | --- | --- | --- | --- |
| Fontys | [320](review/fontys-320.jpg) | [390](review/fontys-390.jpg) | [768](review/fontys-768.jpg) | [1440](review/fontys-1440.jpg) |
| Klokhuis | [320](review/klokhuis-320.jpg) | [390](review/klokhuis-390.jpg) | [768](review/klokhuis-768.jpg) | [1440](review/klokhuis-1440.jpg) |

## Visuele beoordeling en open punten

De referentie is gevolgd in de geschilderde nachtscène, het houten titelbord,
bordeaux lint, warme lichtaccenten, perkament, kerstobjecten en gouden draad.
De locaties delen de winterscène en hebben eigen introducties en logo’s. De
originele logo’s staan op lichte vlakken. De stappen hebben op mobiel een
verticale leesvolgorde. De FAQ en langere uitnodigingen vragen meer verticale
ruimte dan de referentie.

Het titelbord en lint vormen één tekstvrije illustratie. De meter gebruikt
CSS-perkament met een zichtbare HTML-voortgangsbalk zodra de benodigde cijfers
bekend zijn. De geschenkdecoratie groeit per drempel, zonder visuele
één-op-één-telling. Het bos blijft generiek. Kleur- en lichtovergangen en
de textuur van het perkament zijn eenvoudiger dan in de referentie.

De deadline van donderdag 17 december 2026 en beide voorgestelde FAQ-afspraken
wachten op bevestiging van de projecteigenaar. Beide aantallen staan nog op
onbekend. De projecteigenaar beoordeelt de visuele acceptatie afzonderlijk.

De beeldlagen zijn als afzonderlijke, geoptimaliseerde WebP-bestanden
opgenomen in `public/art/` (achtergrond, boom, sneeuwvoorgrond, dennentak,
kerstbal, speelgoed, ingepakt cadeau, boomvoet met geschenken, ster, lantaarn
en titelbord met lint). De boomvoet zit vast in de geschenkcluster en het
lint in het titelbord. Als die onderdelen later onafhankelijk moeten
bewegen of verwisselen, zijn afzonderlijke uitsneden of aanvullende
illustraties nodig. Voor deze review zijn alle gebruikte beelden beschikbaar.
