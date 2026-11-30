# De Wensboom 2026 — visuele review V2

Visuele herwerking van Fontys (NL/EN) en Het Klokhuis (NL), op dezelfde
codebasis. Beide edities zijn naast de respectieve panelen in de
[oorspronkelijke mock-up](visual-reference.png) bekeken.

## Screenshots

Gemaakt in Chromium op de statische productiebuild. De telefoonviewports
zijn 844 px hoog en de tabletviewports 900 px. Voor de screenshots is de
voorkeur voor minder beweging ingeschakeld. De volledige pagina bevat steeds
de voorbereidingsstatus en de FAQ in gesloten toestand.

| Breedte | Fontys | Het Klokhuis |
| --- | --- | --- |
| 360 px | [Eerste viewport](review-v2/fontys-360-viewport.jpg) · [Volledige pagina](review-v2/fontys-360-volledig.jpg) | [Eerste viewport](review-v2/klokhuis-360-viewport.jpg) · [Volledige pagina](review-v2/klokhuis-360-volledig.jpg) |
| 390 px | [Eerste viewport](review-v2/fontys-390-viewport.jpg) · [Volledige pagina](review-v2/fontys-390-volledig.jpg) | [Eerste viewport](review-v2/klokhuis-390-viewport.jpg) · [Volledige pagina](review-v2/klokhuis-390-volledig.jpg) |
| 430 px | [Eerste viewport](review-v2/fontys-430-viewport.jpg) · [Volledige pagina](review-v2/fontys-430-volledig.jpg) | [Eerste viewport](review-v2/klokhuis-430-viewport.jpg) · [Volledige pagina](review-v2/klokhuis-430-volledig.jpg) |
| 768 px | [Eerste viewport](review-v2/fontys-768-viewport.jpg) · [Volledige pagina](review-v2/fontys-768-volledig.jpg) | [Eerste viewport](review-v2/klokhuis-768-viewport.jpg) · [Volledige pagina](review-v2/klokhuis-768-volledig.jpg) |

## Vergelijking met de mock-up

| Onderdeel | Waarneming in V2 |
| --- | --- |
| Hero en kadrering | Het houten titelbord en de bordeaux band, de goudkleurige scriptletters, de lantaarn links en de kerstboom rechts geven dezelfde leesrichting. Op telefoon staan titel en uitnodiging boven elkaar rond het beeld. De hele CTA valt binnen de eerste viewport. Op tablet staan illustratie en tekst naast elkaar. In de mock-up staat de slogan donkerrood tegen lichte sneeuw. V2 zet hem in warm goud met een donkere gloed voor leesbaarheid bij beide intro’s. |
| Winterwereld en licht | De gouden ramen, sneeuwheuvels en koude bosdiepte sluiten aan op het licht-donkercontrast in de referentie. Het dorp is fictief en wordt gedeeld door beide locaties. De boom, voorgrondcadeaus en echte voortgangsdecoratie liggen in afzonderlijke lagen. De teddy en vaste cadeaus zijn sfeerdecoratie naast de lantaarn. |
| Overgangen | De rol perkament met onregelmatige randen is zichtbaar op de overgang naar het bos. De beeldranden, sneeuw en het bordeaux einde lopen in elkaar over. Een gouden spoor en genummerde hangers verbinden de vier stappen. De telefoonlayout volgt de stappen verticaal. |
| Logo’s | De vijf bronlogo’s zijn byte-ongewijzigd. De transparante afgeleiden van Fontys en WIJeindhoven verwijderen het matte wit uit de JPG’s. De andere drie bestanden hebben al transparantie. Fontys behoudt de fijne paarse omlijsting die in het bronbestand zit. Donkere woordmerken liggen op een diffuse lichte ondergrond. |
| Afwijkingen die uit de bestaande inhoud volgen | De echte teksten, taalbediening, onbekende kerstwensstand en de FAQ blijven aanwezig. De mock-up toont een gevulde teller en gebruikt andere voorbeeldtekst. De mobile-first typografie en touchdoelen geven V2 meer verticale ruimte. |

## Aanvullende beeldproductie

Alle illustraties die deze versie gebruikt zijn aanwezig. Om dichter bij het
detailniveau van de mock-up te komen, zijn vooral twee aanvullingen zinvol.

- Een doorlopende, transparante en handgeschilderde voorgrondstrook per
  formaat, met sneeuw, boeken en dennentakken. Die kan de overgang naar de
  partnerstrook sterker verbinden met het bovenliggende landschap.
- Afzonderlijke winterillustraties van de Fontys- en Klokhuis-locatie, op
  basis van goedgekeurde gebouwfoto’s. Die zijn nodig voor lokale herkenning
  zoals in de mock-up. Op dit moment is er één generieke dorpsomgeving.

De grafische beoordeling en formele visuele acceptatie liggen bij de
projecteigenaar.

## Technische controle

```sh
npm run lint
npm run typecheck
npm test
npm run build
CHROMIUM_PATH=/usr/bin/chromium WRITE_SCREENSHOTS=1 npm run test:browser
```

Chromium controleert de vier reviewbreedtes en draait regressietests op
320 en 1440 px. De tests controleren onder meer horizontale overflow,
geladen beelden, de eerste-viewport-CTA, toetsenbordfocus, de FAQ, locale
en vertaalde bediening, en het pauzeren van sneeuw en boomlichtjes.
