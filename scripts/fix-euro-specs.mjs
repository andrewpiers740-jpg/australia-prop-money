import fs from 'fs';

const filePath = '/app/applet/src/data/products.ts';
let code = fs.readFileSync(filePath, 'utf8');

// For EUR products, specs: { ... } was followed by filmUseCases without a closing } for specs.
// Let's find specs: { ... and ensure there is } before filmUseCases or faqs.
code = code.replace(/(specs:\s*\{[^}]+)(filmUseCases:)/g, '$1},\n    $2');
code = code.replace(/(specs:\s*\{[^}]+)(faqs:)/g, '$1},\n    $2');

fs.writeFileSync(filePath, code, 'utf8');
console.log('Euro specs fixed.');
