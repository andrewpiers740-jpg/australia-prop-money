import fs from 'fs';

const filePath = '/app/applet/src/data/products.ts';
let code = fs.readFileSync(filePath, 'utf8');

// If there is no comma between filmUseCases (or features / specs) and faqs, add it.
// Specifically: find pattern like ]\n\s*faqs: or }\n\s*faqs: or '...'\n\s*faqs: and ensure a comma.
code = code.replace(/(\]|['"])\s*\n\s*(faqs:)/g, '$1,\n    $2');

fs.writeFileSync(filePath, code, 'utf8');
console.log('All missing commas before faqs added.');
