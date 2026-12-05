import fs from 'fs';

const filePath = '/app/applet/src/data/products.ts';
let code = fs.readFileSync(filePath, 'utf8');

code = code.replace(/,\s*\n\s*faqs:/g, '\n    faqs:');

fs.writeFileSync(filePath, code, 'utf8');
console.log('Trailing comma before faqs removed.');
