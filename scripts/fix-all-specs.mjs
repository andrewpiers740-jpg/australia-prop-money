import fs from 'fs';

const filePath = '/app/applet/src/data/products.ts';
let code = fs.readFileSync(filePath, 'utf8');

// Ensure dimensions: '...', has }, right after it if missing before features: or longDescription: or faqs:
// Specifically, if we see `dimensions: '[^']+',\s*features:` or similar without `},`, fix it.
code = code.replace(/(dimensions:\s*'[^']+')\s*(?=features:)/g, '$1,\n    },');
code = code.replace(/(dimensions:\s*'[^']+')\s*(?=longDescription:)/g, '$1,\n    },');

fs.writeFileSync(filePath, code, 'utf8');
console.log('Specs closing fixed.');
