import fs from 'fs';

const filePath = '/app/applet/src/data/products.ts';
let code = fs.readFileSync(filePath, 'utf8');

const accessoryIds = [
  'apm-csv-collector-case',
  'apm-csv-counter-display',
  'apm-csv-supreme-gun',
  'apm-csv-money-gun-device',
  'apm-csv-display-case-acrylic',
  'apm-csv-currency-bands',
  'apm-csv-ww-counter-1',
  'apm-csv-ww-hotemax-1',
  'apm-csv-ww-hotemax-2',
  'apm-csv-ww-ratiotec',
  'apm-csv-ww-dual-cis',
  'apm-csv-ww-carla'
];

function makeAccessoryLongDesc(name) {
  return `## Professional Studio Equipment & Workflow Optimization for ${name}

When orchestrating professional film shoots, high-energy music videos, theatrical stage productions, and immersive live events, dependable gear and accessories are just as critical as the prop currency itself. The ${name} from Australia Prop Money is engineered to meet rigorous commercial standards, offering flawless reliability, intuitive operation, and authentic on-screen presence. Dispatched rapidly from our Geelong North, Victoria warehouse, this professional-grade equipment ensures your production crew operates seamlessly from setup to wrap.

### Set, Stage, Event & Retail Workflow Use Cases

Whether dressing an intricate bank vault set for a feature film, orchestrating a high-velocity cash blaster sequence for a hip-hop music video, or managing cash handling workflows for retail mockups and corporate training events, ${name} delivers exceptional performance. Designed for fast deployment and intuitive handling by prop masters, actors, and event coordinators alike, it integrates effortlessly into fast-paced production schedules without missing a beat.

### Professional Operation Tips & Best Practices

To maximize performance and longevity on set:
- **For Bill Counters & Equipment:** Utilize count-only (CNT) mode when counting prop banknotes to avoid denomination sensor mismatches with non-legal-tender prop stock. Ensure hoppers are loaded with properly fanned, uncreased stacks to prevent feeding jams.
- **For Money Guns & Blasters:** Always load flat, uncreased prop notes. Fan stacks slightly before inserting into the hopper chamber to ensure smooth, high-velocity rapid-fire dispersion during stage or music video performances.
- **For Storage & Display Cases:** Keep acrylic and aluminum display cases free of dust using microfiber cloths to maintain crystal-clear visibility under intense studio lighting.

### Geelong North, Victoria Dispatch & Production Support

Australia Prop Money operates out of Geelong North, VIC, providing express courier dispatch across Australia and international freight options. Every piece of equipment is thoroughly inspected prior to dispatch and backed by our Australian production support guarantee.

### Non-Legal-Tender Compliance & Legal Framework

In strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, all equipment and accessories are designed exclusively for handling prop currency, training notes, and simulated cash workflows. Props and currency used in conjunction with this equipment must strictly bear approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY').`;
}

function makeAccessoryFaqs(name) {
  return [
    { q: `What are the primary use cases for ${name}?`, a: `It is engineered for professional film sets, music video productions, theatrical stage shows, and high-impact live events.` },
    { q: `Where is this equipment dispatched from?`, a: `All orders dispatch rapidly from our Geelong North, Victoria warehouse via StarTrack or AusPost Express.` },
    { q: `Does this item come with an Australian warranty and support?`, a: `Yes, all equipment is backed by our Australian production support guarantee and 30-day merchant return policy.` },
    { q: `How should bill counters be operated with prop money?`, a: `We recommend using count-only (CNT) mode to tally total sheet count efficiently without triggering counterfeit sensor errors.` },
    { q: `Are money guns compatible with standard 100-note prop stacks?`, a: `Yes, money guns are designed to hold and discharge standard-sized prop currency stacks smoothly.` },
    { q: `Is an Australian power plug supplied with electronic equipment?`, a: `Yes, all powered units are supplied with standard 3-pin Australian plugs or universal multi-region adapters.` },
    { q: `Are these accessories compliant with RBA and Crimes Act guidelines?`, a: `Yes. All equipment is intended strictly for handling prop currency and training media in compliance with Australian regulations.` },
    { q: `What tax invoice documentation is provided?`, a: `Every purchase includes a formal Australian tax invoice displaying our ABN for business accounting.` },
    { q: `What is the return policy if equipment is damaged in transit?`, a: `We provide full replacement or refund coverage for any transit-damaged or faulty equipment reported within 30 days.` },
    { q: `Can I request expedited express shipping to capital cities?`, a: `Yes, express overnight courier options are available at checkout for urgent production deadlines.` }
  ];
}

for (const id of accessoryIds) {
  const startIdx = code.indexOf(`id: '${id}'`);
  if (startIdx === -1) {
    console.warn(`Accessory id ${id} not found!`);
    continue;
  }

  let objStart = -1;
  for (let i = startIdx; i >= 0; i--) {
    if (code[i] === '{') {
      objStart = i;
      break;
    }
  }

  let objEnd = -1;
  let braceCount = 0;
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

  let block = code.substring(objStart, objEnd);

  const nameMatch = block.match(/name:\s*'([^']+)'/);
  const name = nameMatch ? nameMatch[1] : id;

  const longDesc = makeAccessoryLongDesc(name);
  const faqs = makeAccessoryFaqs(name);

  // Remove existing longDescription or faqs
  block = block.replace(/longDescription:\s*`[\s\S]*?`,\n?/g, '');
  block = block.replace(/longDescription:\s*'[\s\S]*?',\n?/g, '');
  block = block.replace(/longDescription:\s*"[\s\S]*?",\n?/g, '');
  block = block.replace(/faqs:\s*\[[\s\S]*?\],\n?/g, '');
  block = block.replace(/faqs:\s*\[[\s\S]*?\]\n?/g, '');

  const descMatch = block.match(/description:\s*'[^']+',/);
  if (descMatch) {
    block = block.replace(descMatch[0], `${descMatch[0]}\n    longDescription: ${JSON.stringify(longDesc)},`);
  }

  const lastBrace = block.lastIndexOf('}');
  const faqProp = `\n    faqs: ${JSON.stringify(faqs, null, 4)}\n  `;
  block = block.substring(0, lastBrace) + faqProp + block.substring(lastBrace);

  code = code.substring(0, objStart) + block + code.substring(objEnd);
}

fs.writeFileSync(filePath, code, 'utf8');
console.log('Batch 3 accessories successfully updated!');
