import fs from 'fs';

const filePath = '/app/applet/src/data/products.ts';
let code = fs.readFileSync(filePath, 'utf8');

code = code.replace(/(dimensions:\s*'[^']+')\s*features:/g, '$1,\n    },\n    features:');

fs.writeFileSync(filePath, code, 'utf8');
console.log('Line 167 style fixed.');
