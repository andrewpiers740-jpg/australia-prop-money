import fs from 'fs';

const filePath = '/app/applet/src/data/products.ts';
let code = fs.readFileSync(filePath, 'utf8');

// Replace dimensions: '...',features with dimensions: '...', \n }, \n features:
code = code.replace(/dimensions:\s*'([^']+)'\s*features:/g, "dimensions: '$1',\n    },\n    features:");
code = code.replace(/dimensions:\s*'([^']+)'\s+features:/g, "dimensions: '$1',\n    },\n    features:");
code = code.replace(/dimensions:\s*"([^"]+)"\s*features:/g, 'dimensions: "$1",\n    },\n    features:');

fs.writeFileSync(filePath, code, 'utf8');
console.log('Robust specs fix applied.');
