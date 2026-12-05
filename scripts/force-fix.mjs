import fs from 'fs';

const filePath = '/app/applet/src/data/products.ts';
let code = fs.readFileSync(filePath, 'utf8');

code = code.replaceAll("dimensions: '108mm x 46mm',features:", "dimensions: '108mm x 46mm',\n    },\n    features:");
code = code.replaceAll(",features:", ",\n    },\n    features:");

fs.writeFileSync(filePath, code, 'utf8');
console.log('Force fix applied.');
