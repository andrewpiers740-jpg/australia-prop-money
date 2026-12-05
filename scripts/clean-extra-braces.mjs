import fs from 'fs';

const filePath = '/app/applet/src/data/products.ts';
let code = fs.readFileSync(filePath, 'utf8');

// Remove lines that are just whitespace followed by }, right before features:
code = code.replace(/\n\s*},\s*\n\s*(?=features:)/g, '');

fs.writeFileSync(filePath, code, 'utf8');
console.log('Extra stray braces cleaned.');
