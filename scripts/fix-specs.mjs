import fs from 'fs';

const filePath = '/app/applet/src/data/products.ts';
let code = fs.readFileSync(filePath, 'utf8');

// Replace specs block ending where it has , \n , \n faqs: with }, \n faqs:
code = code.replace(/dimensions:\s*'[^']+'\s*,\s*,\s*\n\s*faqs:/g, (match) => {
  const dimPart = match.split(',')[0];
  return dimPart + ',\n    },\n    faqs:';
});

fs.writeFileSync(filePath, code, 'utf8');
console.log('Specs fixed.');
