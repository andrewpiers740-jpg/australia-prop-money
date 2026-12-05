import fs from 'fs';

const filePath = '/app/applet/src/data/products.ts';
let code = fs.readFileSync(filePath, 'utf8');

// Replace ]\n\s*features: with ],\n    features:
code = code.replace(/\]\s*\n\s*features:/g, '],\n    features:');

fs.writeFileSync(filePath, code, 'utf8');
console.log('Faqs comma fixed.');
