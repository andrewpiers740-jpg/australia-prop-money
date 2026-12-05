import fs from 'fs';

const filePath = '/app/applet/src/data/products.ts';
let code = fs.readFileSync(filePath, 'utf8');

code = code.replaceAll('\n    },\n    },\n    features:', '\n    },\n    features:');

fs.writeFileSync(filePath, code, 'utf8');
console.log('Double brace removed.');
