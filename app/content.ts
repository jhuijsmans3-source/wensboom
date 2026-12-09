import fontys from '../config/fontys.json';
import klokhuis from '../config/klokhuis.json';

export const locations = { fontys, klokhuis };
export type Location = keyof typeof locations;

export const partners = {
  fontys: [
    ['fontys.jpg', 'Fontys'],
    ['anders-eindhoven.png', 'Stichting ANDERS Eindhoven'],
    ['wijeindhoven.jpg', 'WIJeindhoven'],
  ],
  klokhuis: [
    ['klokhuis.png', 'OBS Het Klokhuis'],
    ['lev-laarbeek.svg', 'LEVgroep Laarbeek'],
  ],
};

export const nl = {
  slogan: 'Een kleine wens. Een groot gebaar.',
  invitation: {
    fontys: 'Een initiatief vanuit Fontys Paramedisch, voor iedereen binnen Fontys. Samen brengen we een beetje extra kerstmagie naar kinderen die een extra steuntje kunnen gebruiken. In samenwerking met Stichting ANDERS Eindhoven en WIJeindhoven.',
    klokhuis: 'Samen met de kinderen, ouders en medewerkers van OBS Het Klokhuis en LEVgroep Laarbeek maken we kerst een beetje mooier voor kinderen uit onze omgeving.',
  },
  edition: { fontys: 'Fontys-editie', klokhuis: 'Het Klokhuis-editie' },
  fontysTreeLocation: { label: 'Locatie van de Wensboom', floor: '2e verdieping' },
  cta: 'Zo doe je mee',
  intro: 'Niet voor ieder kind is een kerstcadeautje vanzelfsprekend. Iedere kerstbal in onze boom staat voor een kind dat een extra lichtpuntje kan gebruiken. Je hoeft iemand niet te kennen om iets moois voor diegene te betekenen.',
  steps: [
    ['Kies een kerstbal', 'Pak een kerstbal uit de fysieke boom. Op de bal staan een uniek nummer, leeftijd, geslacht en eventueel interesses.'],
    ['Kies een cadeautje', 'Kies iets passends ter waarde van €10–€20. Nieuw of tweedehands in uitstekende staat.'],
    ['Pak het in en nummer het', 'Pak het cadeau mooi in en zet het nummer van de kerstbal duidelijk zichtbaar op het cadeau. Je mag de kerstbal houden of samen met het cadeau inleveren.'],
    ['Leg het onder de boom', 'Breng het cadeau uiterlijk {date} terug naar de fysieke Wensboom. Wij zorgen samen met onze partners dat het bij het juiste kind terechtkomt.'],
  ],
  meter: 'Kerstwensmeter',
  meterSubtitle: 'Ieder cadeautje brengt licht.',
  pending: 'Binnenkort vind je hier de actuele stand.',
  received: '{count} van de {total} cadeautjes ontvangen.',
  totalPending: '{count} cadeautjes ontvangen. Het totale aantal wensen volgt nog.',
  wishesFilled: '{count} van de {total} wensen ingevuld.',
  wishesFilledTotalPending: '{count} wensen ingevuld. Het totale aantal wensen volgt nog.',
  wishesInProgress: '{count} van de {total} wensen in behandeling.',
  wishesInProgressTotalPending: '{count} wensen in behandeling. Het totale aantal wensen volgt nog.',
  wishesRemaining: 'Nog {count} wensen over.',
  oneWishRemaining: 'Nog 1 wens over.',
  surplus: 'Er zijn {extra} extra cadeautjes ontvangen.',
  thanks: 'Bedankt! Samen hebben we alle kerstwensen vervuld.',
  status: {
    preparation: 'De Wensboom is in voorbereiding.',
    active: 'De Wensboom is open voor deelname.',
    closed: 'De inzameling is gesloten.',
    completed: 'De actie is afgerond.',
  },
  language: 'Taal',
  choose: 'Locatie kiezen',
  questions: 'Veelgestelde vragen',
  faq: [
    ['Voor wie is mijn cadeau?', 'De identiteit van het kind blijft beschermd. Op de kerstbal staat alleen informatie die helpt een passend cadeau te kiezen.'],
    ['Kan ik online een kerstbal kiezen?', 'Je doet mee door een kerstbal uit de fysieke Wensboom te pakken.'],
    ['Wat als ik toch geen cadeau kan brengen?', 'Voorgestelde afspraak, nog te bevestigen. Hang de kerstbal zo snel mogelijk terug.'],
    ['Mag ik meer dan één kerstbal pakken?', 'Voorgestelde afspraak, nog te bevestigen. Dat kan als je voor iedere kerstbal een cadeau verzorgt.'],
  ],
  closing: 'Kerstmagie maken we samen.',
  partners: 'Mede mogelijk gemaakt door',
};

export const en: typeof nl = {
  slogan: 'A little wish. A big gesture.',
  invitation: {
    fontys: 'An initiative by Fontys Paramedisch, open to everyone at Fontys. Together we bring a little extra Christmas magic to children who could use some support. In partnership with Stichting ANDERS Eindhoven and WIJeindhoven.',
    klokhuis: nl.invitation.klokhuis,
  },
  edition: { fontys: 'Fontys edition', klokhuis: nl.edition.klokhuis },
  fontysTreeLocation: { label: 'Wensboom location', floor: 'Second floor' },
  cta: 'How to take part',
  intro: 'For some children, a Christmas present is far from certain. Every bauble on our tree represents a child who could use a little extra Christmas joy. You can do something kind for someone you’ve never met.',
  steps: [
    ['Choose a bauble', 'Pick a bauble from the physical tree. It shows a unique number, the child’s age and gender, and sometimes their interests.'],
    ['Choose a gift', 'Choose a suitable gift worth €10–€20. New and second-hand gifts in excellent condition are welcome.'],
    ['Wrap and number your gift', 'Wrap the gift and clearly mark it with the bauble number. You can keep the bauble or return it with the gift.'],
    ['Place it under the tree', 'Bring your gift back to the physical Wensboom by {date}, inclusive. Our partners will help us get it to the right child.'],
  ],
  meter: 'Christmas wish tracker',
  meterSubtitle: 'Every gift brings a little light.',
  pending: 'Check back soon for the latest count.',
  received: '{count} of {total} gifts received.',
  totalPending: '{count} gifts received. The total number of wishes will be confirmed soon.',
  wishesFilled: '{count} of {total} wishes fulfilled.',
  wishesFilledTotalPending: '{count} wishes fulfilled. The total number of wishes will be confirmed soon.',
  wishesInProgress: '{count} of {total} wishes in progress.',
  wishesInProgressTotalPending: '{count} wishes in progress. The total number of wishes will be confirmed soon.',
  wishesRemaining: '{count} wishes remaining.',
  oneWishRemaining: '1 wish remaining.',
  surplus: 'We’ve received {extra} extra gifts.',
  thanks: 'Thank you! Together we’ve fulfilled every Christmas wish.',
  status: {
    preparation: 'We’re getting the Giving Tree ready.',
    active: 'The Giving Tree is open for participation.',
    closed: 'Gift collection is closed.',
    completed: 'The campaign has ended.',
  },
  language: 'Language',
  choose: 'Choose a location',
  questions: 'Frequently asked questions',
  faq: [
    ['Who will receive my gift?', 'The child’s identity stays private. Each bauble only includes details that help you choose a suitable gift.'],
    ['Can I choose a bauble online?', 'To take part, pick a bauble from the physical Giving Tree.'],
    ['What if I can no longer bring a gift?', 'Proposed arrangement, pending confirmation. Please put the bauble back as soon as possible.'],
    ['Can I take more than one bauble?', 'Proposed arrangement, pending confirmation. You can if you provide a gift for each bauble you take.'],
  ],
  closing: 'Together, we make Christmas magical.',
  partners: 'Made possible by',
};
