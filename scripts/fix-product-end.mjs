import fs from 'fs';

const filePath = '/app/applet/src/data/products.ts';
let code = fs.readFileSync(filePath, 'utf8');

const batch2Ids = [
  'apm-usd-5', 'apm-usd-10', 'apm-usd-20', 'apm-usd-50', 'apm-usd-100',
  'apm-gbp-5', 'apm-gbp-10', 'apm-gbp-20', 'apm-gbp-50', 'apm-gbp-100',
  'apm-cad-5', 'apm-cad-10', 'apm-cad-20', 'apm-cad-50', 'apm-cad-100',
  'apm-eur-5', 'apm-eur-10', 'apm-eur-20', 'apm-eur-50', 'apm-eur-100', 'apm-eur-200', 'apm-eur-500',
  'apm-nzd-5', 'apm-nzd-10', 'apm-nzd-20', 'apm-nzd-50', 'apm-nzd-100'
];

for (const id of batch2Ids) {
  const startIdx = code.indexOf(`id: '${id}'`);
  if (startIdx === -1) continue;

  let braceCount = 0;
  let objStart = -1;
  for (let i = startIdx; i >= 0; i--) {
    if (code[i] === '{') {
      objStart = i;
      break;
    }
  }

  let objEnd = -1;
  let started = false;
  for (let i = objStart; i < code.length; i++) {
    if (code[i] === '{') {
      braceCount++;
      started = true;
    } else if (code[i] === '}') {
      braceCount--;
    }
    if (started && braceCount === 0) {
      objEnd = i + 1;
      break;
    }
  }

  if (objStart === -1 || objEnd === -1) continue;

  let productBlock = code.substring(objStart, objEnd);

  const nameMatch = productBlock.match(/name:\s*'([^']+)'/);
  const name = nameMatch ? nameMatch[1] : id;

  const longDesc = `## Professional Cinematic Design & On-Set Realism for ${name}

When producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The ${name} collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.

### Camera Response & Low-Glare Matte Handling

One of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our ${name} notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.

### Double-Sided Printing & Stack Visual Volume

Every banknote in the ${name} lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.

### International Production & Genre Versatility

Whether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, ${name} provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.

### Non-Legal-Tender Compliance & Legal Framework

In strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.`;

  const faqs = [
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

  // Remove existing longDescription and faqs
  productBlock = productBlock.replace(/longDescription:\s*`[\s\S]*?`,\n?/g, '');
  productBlock = productBlock.replace(/longDescription:\s*'[\s\S]*?',\n?/g, '');
  productBlock = productBlock.replace(/longDescription:\s*"[\s\S]*?",\n?/g, '');
  productBlock = productBlock.replace(/faqs:\s*\[[\s\S]*?\],\n?/g, '');
  productBlock = productBlock.replace(/faqs:\s*\[[\s\S]*?\]\n?/g, '');

  // Insert longDescription after description
  const descMatch = productBlock.match(/description:\s*'[^']+',/);
  if (descMatch) {
    const descStr = descMatch[0];
    const replacement = `${descStr}\n    longDescription: ${JSON.stringify(longDesc)},`;
    productBlock = productBlock.replace(descStr, replacement);
  }

  // Insert faqs after filmUseCases array or features array
  const filmMatch = productBlock.match(/filmUseCases:\s*\[[^\]]+\],/);
  const featMatch = productBlock.match(/features:\s*\[[^\]]+\],/);

  const faqProp = `\n    faqs: ${JSON.stringify(faqs, null, 4)},`;

  if (filmMatch) {
    productBlock = productBlock.replace(filmMatch[0], filmMatch[0] + faqProp);
  } else if (featMatch) {
    productBlock = productBlock.replace(featMatch[0], featMatch[0] + faqProp);
  }

  code = code.substring(0, objStart) + productBlock + code.substring(objEnd);
}

fs.writeFileSync(filePath, code, 'utf8');
console.log('Batch 2 products updated cleanly with filmUseCases anchor!');
