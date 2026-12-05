import fs from 'fs';

const filePath = '/app/applet/src/data/products.ts';
let code = fs.readFileSync(filePath, 'utf8');

// Let's locate where US Dollars Prop Banknotes start and where Stacks & Briefcases start.
// Everything between US Dollars Prop Banknotes comment and Stacks & Briefcases comment is Batch 2 (USD, GBP, CAD, EUR, NZD).

const usdStartIdx = code.indexOf('// US Dollars Prop Banknotes');
const heistStartIdx = code.indexOf('// Stacks & Briefcases');

if (usdStartIdx === -1 || heistStartIdx === -1) {
  console.error('Could not find anchor comments in products.ts');
  process.exit(1);
}

// Let's build pristine array of 27 products for USD (5), GBP (5), CAD (5), EUR (7), NZD (5).

function makeLongDesc(name, denom, currencyLabel) {
  return `## Professional Cinematic Design & On-Set Realism for ${name}

When producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The ${name} collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.

### Camera Response & Low-Glare Matte Handling

One of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our ${name} notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.

### Double-Sided Printing & Stack Visual Volume

Every banknote in the ${name} lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.

### International Production & Genre Versatility

Whether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, ${name} provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.

### Non-Legal-Tender Compliance & Legal Framework

In strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.`;
}

function makeFaqs(name) {
  return [
    { q: `Are these ${name} prop banknotes legal tender in Australia or internationally?`, a: `No. All ${name} prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender.` },
    { q: `Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?`, a: `Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings.` },
    { q: `What is the dispatch speed from your Geelong North, Victoria warehouse?`, a: `All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost.` },
    { q: `Are the ${name} prop notes printed on both sides?`, a: `Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling.` },
    { q: `How many notes are included in each standard prop stack?`, a: `Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper.` },
    { q: `Do these notes create glare under professional studio lighting?`, a: `No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare.` },
    { q: `Can these prop banknotes be used in feature films and high-end music videos?`, a: `Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes.` },
    { q: `What business documentation is provided with my order?`, a: `Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records.` },
    { q: `What is your return and exchange policy on production supplies?`, a: `We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging.` },
    { q: `Are bulk wholesale packages available for major feature film heists?`, a: `Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions.` }
  ];
}

// Let's define the items data
const items = [
  // USD (5)
  { id: 'apm-usd-5', slug: '5-us-dollars-prop-banknotes', name: '$5 US Dollars Prop Banknotes', sub: 'Realistic $5 US Dollar style prop notes for international productions', cat: 'usd', catLabel: 'US Dollars (USD)', denom: 'USD $5', img: '/assets/aistudio/_5_US_Dollars_Prop_Banknotes_e6e728f4.jfif', vol: '$500 USD on-spec value', dim: '102mm x 44mm' },
  { id: 'apm-usd-10', slug: '10-us-dollars-prop-banknotes', name: '$10 US Dollars Prop Banknotes', sub: 'Realistic $10 US Dollar style prop notes for international productions', cat: 'usd', catLabel: 'US Dollars (USD)', denom: 'USD $10', img: '/assets/aistudio/_10_US_Dollars_Prop_Banknotes_67363972.jfif', vol: '$1,000 USD on-spec value', dim: '105mm x 45mm' },
  { id: 'apm-usd-20', slug: '20-us-dollars-prop-banknotes', name: '$20 US Dollars Prop Banknotes', sub: 'Realistic $20 US Dollar style prop notes for international productions', cat: 'usd', catLabel: 'US Dollars (USD)', denom: 'USD $20', img: '/assets/aistudio/_20_US_Dollars_Prop_Banknotes_849ac78c.jfif', vol: '$2,000 USD on-spec value', dim: '108mm x 46mm' },
  { id: 'apm-usd-50', slug: '50-us-dollars-prop-banknotes', name: '$50 US Dollars Prop Banknotes', sub: 'Realistic $50 US Dollar style prop notes for international productions', cat: 'usd', catLabel: 'US Dollars (USD)', denom: 'USD $50', img: '/assets/aistudio/_50_US_Dollars_Prop_Banknotes_c7374cf3.jfif', vol: '$5,000 USD on-spec value', dim: '110mm x 47mm' },
  { id: 'apm-usd-100', slug: '100-us-dollars-prop-banknotes', name: '$100 US Dollars Prop Banknotes', sub: 'Realistic $100 US Dollar style prop notes for international productions', cat: 'usd', catLabel: 'US Dollars (USD)', denom: 'USD $100', img: '/assets/aistudio/_100_US_Dollars_Prop_Banknotes_70f21ec4.jfif', vol: '$10,000 USD on-spec value', dim: '112mm x 48mm' },

  // GBP (5)
  { id: 'apm-gbp-5', slug: '5-british-pounds-prop-banknotes', name: '£5 British Pounds Prop Banknotes', sub: 'Realistic £5 British Pound style prop notes for production use', cat: 'gbp', catLabel: 'Great British Pounds (GBP)', denom: 'GBP £5', img: '/assets/aistudio/_5_British_Pounds_Prop_Banknotes_0de7309e.jfif', vol: '£500 GBP on-spec value', dim: '98mm x 48mm' },
  { id: 'apm-gbp-10', slug: '10-british-pounds-prop-banknotes', name: '£10 British Pounds Prop Banknotes', sub: 'Realistic £10 British Pound style prop notes for production use', cat: 'gbp', catLabel: 'Great British Pounds (GBP)', denom: 'GBP £10', img: '/assets/aistudio/_10_British_Pounds_Prop_Banknotes_8613de99.jfif', vol: '£1,000 GBP on-spec value', dim: '102mm x 50mm' },
  { id: 'apm-gbp-20', slug: '20-british-pounds-prop-banknotes', name: '£20 British Pounds Prop Banknotes', sub: 'Realistic £20 British Pound style prop notes for production use', cat: 'gbp', catLabel: 'Great British Pounds (GBP)', denom: 'GBP £20', img: '/assets/aistudio/_20_British_Pounds_Prop_Banknotes_5d230b02.jfif', vol: '£2,000 GBP on-spec value', dim: '105mm x 52mm' },
  { id: 'apm-gbp-50', slug: '50-british-pounds-prop-banknotes', name: '£50 British Pounds Prop Banknotes', sub: 'Realistic £50 British Pound style prop notes for production use', cat: 'gbp', catLabel: 'Great British Pounds (GBP)', denom: 'GBP £50', img: '/assets/aistudio/_50_British_Pounds_Prop_Banknotes_93d57259.jfif', vol: '£5,000 GBP on-spec value', dim: '108mm x 54mm' },
  { id: 'apm-gbp-100', slug: '100-british-pounds-prop-banknotes', name: '£100 British Pounds Prop Banknotes', sub: 'Realistic £100 British Pound style prop notes for production use', cat: 'gbp', catLabel: 'Great British Pounds (GBP)', denom: 'GBP £100', img: '/assets/aistudio/_100_British_Pounds_Prop_Banknotes_f3d2343d.jfif', vol: '£10,000 GBP on-spec value', dim: '110mm x 55mm' },

  // CAD (5)
  { id: 'apm-cad-5', slug: '5-canadian-dollars-prop-banknotes', name: '$5 Canadian Dollars Prop Banknotes', sub: 'Realistic $5 Canadian Dollar style prop notes for production use', cat: 'cad', catLabel: 'Canadian Dollars (CAD)', denom: 'CAD $5', img: '/assets/aistudio/_5_Canadian_Dollars_Prop_Banknotes_13d8e630.jfif', vol: '$500 CAD on-spec value', dim: '98mm x 48mm' },
  { id: 'apm-cad-10', slug: '10-canadian-dollars-prop-banknotes', name: '$10 Canadian Dollars Prop Banknotes', sub: 'Realistic $10 Canadian Dollar style prop notes for production use', cat: 'cad', catLabel: 'Canadian Dollars (CAD)', denom: 'CAD $10', img: '/assets/aistudio/_10_Canadian_Dollars_Prop_Banknotes_352362fb.jfif', vol: '$1,000 CAD on-spec value', dim: '102mm x 50mm' },
  { id: 'apm-cad-20', slug: '20-canadian-dollars-prop-banknotes', name: '$20 Canadian Dollars Prop Banknotes', sub: 'Realistic $20 Canadian Dollar style prop notes for production use', cat: 'cad', catLabel: 'Canadian Dollars (CAD)', denom: 'CAD $20', img: '/assets/aistudio/_20_Canadian_Dollars_Prop_Banknotes_f90af36b.jfif', vol: '$2,000 CAD on-spec value', dim: '105mm x 52mm' },
  { id: 'apm-cad-50', slug: '50-canadian-dollars-prop-banknotes', name: '$50 Canadian Dollars Prop Banknotes', sub: 'Realistic $50 Canadian Dollar style prop notes for production use', cat: 'cad', catLabel: 'Canadian Dollars (CAD)', denom: 'CAD $50', img: '/assets/aistudio/_50_Canadian_Dollars_Prop_Banknotes_17de6ebb.jfif', vol: '$5,000 CAD on-spec value', dim: '108mm x 54mm' },
  { id: 'apm-cad-100', slug: '100-canadian-dollars-prop-banknotes', name: '$100 Canadian Dollars Prop Banknotes', sub: 'Realistic $100 Canadian Dollar style prop notes for production use', cat: 'cad', catLabel: 'Canadian Dollars (CAD)', denom: 'CAD $100', img: '/assets/aistudio/_100_Canadian_Dollars_Prop_Banknotes_082cfbee.jfif', vol: '$10,000 CAD on-spec value', dim: '110mm x 55mm' },

  // EUR (7)
  { id: 'apm-eur-5', slug: '5-euro-prop-banknotes', name: '5 Euro Prop Banknotes', sub: 'Realistic 5 Euro style prop notes for European-themed scenes', cat: 'eur', catLabel: 'Euros (EUR)', denom: 'EUR €5', img: '/assets/aistudio/_5_Euro_Prop_Banknotes_495db6d6.jfif', vol: '€500', dim: '98mm x 48mm' },
  { id: 'apm-eur-10', slug: '10-euro-prop-banknotes', name: '10 Euro Prop Banknotes', sub: 'Realistic 10 Euro style prop notes for European-themed scenes', cat: 'eur', catLabel: 'Euros (EUR)', denom: 'EUR €10', img: '/assets/aistudio/_10_Euro_Prop_Banknotes_e55b985e.jfif', vol: '€1,000', dim: '102mm x 50mm' },
  { id: 'apm-eur-20', slug: '20-euro-prop-banknotes', name: '20 Euro Prop Banknotes', sub: 'Realistic 20 Euro style prop notes for European-themed scenes', cat: 'eur', catLabel: 'Euros (EUR)', denom: 'EUR €20', img: '/assets/aistudio/_20_Euro_Prop_Banknotes_746af36c.jfif', vol: '€2,000', dim: '105mm x 52mm' },
  { id: 'apm-eur-50', slug: '50-euro-prop-banknotes', name: '50 Euro Prop Banknotes', sub: 'Realistic 50 Euro style prop notes for European-themed scenes', cat: 'eur', catLabel: 'Euros (EUR)', denom: 'EUR €50', img: '/assets/aistudio/_50_Euro_Prop_Banknotes_8653eeec.jfif', vol: '€5,000', dim: '108mm x 54mm' },
  { id: 'apm-eur-100', slug: '100-euro-prop-banknotes', name: '100 Euro Prop Banknotes', sub: 'Realistic 100 Euro style prop notes for European-themed scenes', cat: 'eur', catLabel: 'Euros (EUR)', denom: 'EUR €100', img: '/assets/aistudio/_100_Euro_Prop_Banknotes_a81320d1.jfif', vol: '€10,000', dim: '110mm x 55mm' },
  { id: 'apm-eur-200', slug: '200-euro-prop-banknotes', name: '200 Euro Prop Banknotes', sub: 'Realistic 200 Euro style prop notes for European-themed scenes', cat: 'eur', catLabel: 'Euros (EUR)', denom: 'EUR €200', img: '/assets/aistudio/_200_Euro_Prop_Banknotes_5fc3a2e1.jfif', vol: '€20,000', dim: '112mm x 56mm' },
  { id: 'apm-eur-500', slug: '500-euro-prop-banknotes', name: '500 Euro Prop Banknotes', sub: 'Realistic 500 Euro style prop notes for European-themed scenes', cat: 'eur', catLabel: 'Euros (EUR)', denom: 'EUR €500', img: '/assets/aistudio/_500_Euro_Prop_Banknotes_d0671e47.jfif', vol: '€50,000', dim: '115mm x 58mm' },

  // NZD (5)
  { id: 'apm-nzd-5', slug: '5-new-zealand-dollars-prop-banknotes', name: '$5 New Zealand Dollars Prop Banknotes', sub: 'Realistic $5 NZD style prop notes for production use', cat: 'nzd', catLabel: 'New Zealand Dollars (NZD)', denom: 'NZD $5', img: '/assets/aistudio/_5_New_Zealand_Dollars_Prop_Banknotes_9f6159c0.jfif', vol: '$500 NZD on-spec value', dim: '102mm x 44mm' },
  { id: 'apm-nzd-10', slug: '10-new-zealand-dollars-prop-banknotes', name: '$10 New Zealand Dollars Prop Banknotes', sub: 'Realistic $10 NZD style prop notes for production use', cat: 'nzd', catLabel: 'New Zealand Dollars (NZD)', denom: 'NZD $10', img: '/assets/aistudio/_10_New_Zealand_Dollars_Prop_Banknotes_f3ce880e.jfif', vol: '$1,000 NZD on-spec value', dim: '105mm x 45mm' },
  { id: 'apm-nzd-20', slug: '20-new-zealand-dollars-prop-banknotes', name: '$20 New Zealand Dollars Prop Banknotes', sub: 'Realistic $20 NZD style prop notes for production use', cat: 'nzd', catLabel: 'New Zealand Dollars (NZD)', denom: 'NZD $20', img: '/assets/aistudio/_20_New_Zealand_Dollars_Prop_Banknotes_1ad76bbd.jfif', vol: '$2,000 NZD on-spec value', dim: '108mm x 46mm' },
  { id: 'apm-nzd-50', slug: '50-new-zealand-dollars-prop-banknotes', name: '$50 New Zealand Dollars Prop Banknotes', sub: 'Realistic $50 NZD style prop notes for production use', cat: 'nzd', catLabel: 'New Zealand Dollars (NZD)', denom: 'NZD $50', img: '/assets/aistudio/_50_New_Zealand_Dollars_Prop_Banknotes_8c2a86d6.jfif', vol: '$5,000 NZD on-spec value', dim: '110mm x 47mm' },
  { id: 'apm-nzd-100', slug: '100-new-zealand-dollars-prop-banknotes', name: '$100 New Zealand Dollars Prop Banknotes', sub: 'Realistic $100 NZD style prop notes for production use', cat: 'nzd', catLabel: 'New Zealand Dollars (NZD)', denom: 'NZD $100', img: '/assets/aistudio/_100_New_Zealand_Dollars_Prop_Banknotes_4f1d2793.jfif', vol: '$10,000 NZD on-spec value', dim: '112mm x 48mm' }
];

let generatedCode = '';
for (const item of items) {
  const desc = `Realistic ${item.name} for international film and theatrical productions.`;
  const longDesc = makeLongDesc(item.name, item.denom, item.catLabel);
  const faqs = makeFaqs(item.name);

  generatedCode += `  {
    id: '${item.id}',
    slug: '${item.slug}',
    name: '${item.name}',
    subtitle: '${item.sub}',
    price: 99,
    originalPrice: 149,
    category: '${item.cat}',
    categoryLabel: '${item.catLabel}',
    denomination: '${item.denom}',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '${item.img}',
    description: '${desc}',
    longDescription: ${JSON.stringify(longDesc)},
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: '${item.denom}',
      sheetCount: 100,
      visualVolume: '${item.vol}',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '${item.dim}'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: ${JSON.stringify(faqs, null, 4)}
  },\n`;
}

code = code.substring(0, usdStartIdx) + generatedCode + code.substring(heistStartIdx);

fs.writeFileSync(filePath, code, 'utf8');
console.log('Batch 2 successfully rebuilt with 100% pristine TypeScript structure!');
