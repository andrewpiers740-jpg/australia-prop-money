import fs from 'fs';

const productKeywords = {
  'australian-polymer-prop-money': { p: 'australian polymer prop money', s: ['mixed new australian prop money', 'polymer prop notes', 'aud prop banknotes', 'prop money australia', 'realistic prop money australia'] },
  '5-dollar-prop-money-aud': { p: '5 dollar prop money aud', s: ['new 5 dollar prop notes', 'australian 5 dollar prop money', 'australian polymer prop money', 'polymer prop notes', 'prop money australia'] },
  '10-dollar-prop-money-aud': { p: 'prop money 10 dollar bills', s: ['10 dollar prop money aud', 'new 10 aud prop notes', 'australian polymer prop money', 'polymer prop notes', 'prop money australia'] },
  '20-dollar-prop-money-aud': { p: 'prop money 20 dollar bills', s: ['20 dollar prop money aud', '20 dollar prop money', 'australian polymer prop money', 'polymer prop notes', 'prop money australia'] },
  '50-dollar-prop-money-aud': { p: 'prop money 50', s: ['50 dollar prop money aud', 'prop money 50 dollar bills', 'australian polymer prop money', 'polymer prop notes', 'prop money australia'] },
  '100-dollar-prop-money-aud': { p: 'prop money $100', s: ['100 dollar prop money aud', 'prop money 100 dollar bills', '100 dollar bill prop money', 'australian polymer prop money', 'prop money australia'] },

  'realistic-aged-prop-money': { p: 'realistic aged prop money', s: ['mixed old australian prop money', 'aged prop money', 'real aged prop money', 'prop money aged', 'old money props'] },
  'old-10-dollar-aged-prop-money': { p: 'aged prop money', s: ['old 10 dollar aged prop money', 'realistic aged prop money', 'prop money aged', 'old money props', 'period prop money'] },
  'old-20-dollar-aged-prop-money': { p: 'real aged prop money', s: ['old 20 dollar aged prop money', 'realistic aged prop money', 'aged prop money', 'prop money aged', 'old money props'] },
  'old-50-dollar-aged-prop-money': { p: 'prop money aged', s: ['old 50 dollar aged prop money', 'realistic aged prop money', 'aged prop money', 'real aged prop money', 'old money props'] },
  'old-100-dollar-old-money-props': { p: 'old money props', s: ['old 100 dollar old money props', 'realistic aged prop money', 'aged prop money', 'real aged prop money', 'prop money aged'] },

  '1-million-dollars-prop-money': { p: '1 million dollars prop money', s: ['1 million dollars in prop money', '1 million australian dollars prop briefcase', 'wholesale prop money', 'prop money for films', 'prop money bag'] },
  'half-million-prop-money-aud': { p: '1 million dollars in prop money', s: ['1 million dollars prop money', 'half million australian dollars prop', 'wholesale prop money', 'prop money for music videos', 'prop money stacks'] },

  '5-us-dollars-prop-banknotes': { p: '5 dollar prop money usd', s: ['5 us dollar prop notes', 'us dollar prop money', 'prop us money', 'us prop money', 'prop money usd'] },
  '10-us-dollars-prop-banknotes': { p: '10 dollar prop money usd', s: ['10 us dollar prop notes', 'us dollar prop money', 'prop us money', 'us prop money', 'realistic movie prop money'] },
  '20-us-dollars-prop-banknotes': { p: 'prop us money', s: ['20 us dollar prop notes', '20 dollar prop money usd', 'us dollar prop money', 'us prop money', 'prop money usd'] },
  '50-us-dollars-prop-banknotes': { p: 'us prop money', s: ['50 us dollar prop notes', '50 dollar prop money usd', 'us dollar prop money', 'prop us money', 'prop money usa'] },
  '100-us-dollars-prop-banknotes': { p: 'us dollar prop money', s: ['100 us dollar prop notes', '100 dollar prop money usd', 'prop us money', 'us prop money', 'prop money 100 dollar bills'] },

  '5-british-pounds-prop-money': { p: '5 pound prop money gbp', s: ['5 british pound prop notes', 'uk prop money', 'prop british money', 'gbp prop notes', 'prop banknotes'] },
  '10-british-pounds-prop-money': { p: '10 pound prop money gbp', s: ['10 british pound prop notes', 'uk prop money', 'prop british money', 'british pound prop notes', 'prop banknotes'] },
  '20-british-pounds-prop-money': { p: 'prop british money', s: ['20 british pound prop notes', '20 pound prop money', 'uk prop money', 'gbp prop banknotes', 'prop banknotes'] },
  '50-british-pounds-prop-money': { p: 'uk prop money', s: ['50 british pound prop notes', '50 pound prop money', 'prop british money', 'gbp prop banknotes', 'prop banknotes'] },
  '100-british-pounds-prop-money': { p: '100 pound uk prop notes', s: ['100 british pound prop notes', 'uk prop money', 'prop british money', 'british pound prop money', 'prop banknotes'] },

  '5-canadian-dollars-prop-money': { p: '5 canadian dollar prop money', s: ['5 cad prop banknotes', 'canadian prop money', 'prop money cad', 'realistic prop money for sale', 'real prop money for sale'] },
  '10-canadian-dollars-prop-money': { p: '10 canadian dollar prop money', s: ['10 cad prop banknotes', 'canadian prop money', 'prop money cad', 'realistic prop money for sale', 'prop banknotes'] },
  '20-canadian-dollars-prop-money': { p: '20 canadian dollar prop money', s: ['20 cad prop banknotes', 'canadian prop money', 'prop money cad', 'realistic prop money for sale', 'prop banknotes'] },
  '50-canadian-dollars-prop-money': { p: 'realistic prop money for sale', s: ['50 canadian dollar prop notes', '50 cad prop money', 'canadian prop money', 'real prop money for sale', 'prop money for sale'] },
  '100-canadian-dollars-prop-money': { p: 'real prop money for sale', s: ['100 canadian dollar prop notes', '100 cad prop money', 'canadian prop money', 'realistic prop money for sale', 'prop money for sale'] },

  '5-euro-prop-banknotes': { p: '5 euro prop money', s: ['5 euro prop notes', 'euro prop money', 'prop money euro realistic', 'prop money full print', 'eur prop banknotes'] },
  '10-euro-prop-banknotes': { p: '10 euro prop money', s: ['10 euro prop notes', 'euro prop money', 'prop money euro realistic', 'prop money full print', 'eur prop banknotes'] },
  '20-euro-prop-banknotes': { p: '20 euro prop money', s: ['20 euro prop notes', 'euro prop money', 'prop money euro realistic', 'prop money full print', 'eur prop banknotes'] },
  '50-euro-prop-banknotes': { p: '50 euro prop money', s: ['50 euro prop notes', 'euro prop money', 'prop money euro realistic', 'prop money full print', 'eur prop banknotes'] },
  '100-euro-prop-banknotes': { p: 'prop money euro realistic', s: ['100 euro prop notes', '100 euro prop money', 'euro prop money', 'prop money full print', 'eur prop banknotes'] },
  '200-euro-prop-banknotes': { p: '200 euro prop money', s: ['200 euro prop notes', 'euro prop money', 'prop money euro realistic', 'prop money full print', 'eur prop banknotes'] },
  '500-euro-prop-banknotes': { p: 'prop money full print', s: ['500 euro prop notes', '500 euro prop money', 'euro prop money', 'prop money euro realistic', 'eur prop banknotes'] },

  '5-nzd-prop-banknotes': { p: '5 nzd prop money', s: ['5 new zealand dollar prop notes', 'nz prop money', 'nzd prop banknotes', 'prop money nzd', 'polymer prop notes'] },
  '10-nzd-prop-banknotes': { p: '10 nzd prop money', s: ['10 new zealand dollar prop notes', 'nz prop money', 'nzd prop banknotes', 'prop money nzd', 'polymer prop notes'] },
  '20-nzd-prop-banknotes': { p: '20 nzd prop money', s: ['20 new zealand dollar prop notes', 'nz prop money', 'nzd prop banknotes', 'prop money nzd', 'polymer prop notes'] },
  '50-nzd-prop-banknotes': { p: '50 nzd prop money', s: ['50 new zealand dollar prop notes', 'nz prop money', 'nzd prop banknotes', 'prop money nzd', 'polymer prop notes'] },
  '100-nzd-prop-banknotes': { p: '100 nzd prop money', s: ['100 new zealand dollar prop notes', 'nz prop money', 'nzd prop banknotes', 'prop money nzd', 'polymer prop notes'] },

  'prop-money-collector-case': { p: 'prop money bag', s: ['prop money collector case', 'prop money display case', '1 million dollars prop money', 'prop money for films', 'prop money storage'] },
  'prop-money-counter-display': { p: 'prop money counter', s: ['display prop money counter', 'mixed denomination money counter', 'portable money counter', 'multi currency money counter', 'money props for movies'] },
  'supreme-style-prop-money-gun': { p: 'prop money gun', s: ['supreme style money gun', 'money props for movies', 'prop money for music videos', 'cash cannon prop', 'prop money shooter'] },
  'refillable-prop-money-gun': { p: 'money props for movies', s: ['prop money gun', 'refillable money gun', 'prop money for music videos', 'cash cannon device', 'prop money shooter'] },
  'prop-money-display-case': { p: 'prop money display case', s: ['prop money bag', 'acrylic prop money case', 'collector display case', 'prop money storage', 'prop banknotes'] },
  'prop-money-currency-bands': { p: 'prop money stickers', s: ['currency bands pack of 50', 'banknote strap bands', 'prop money straps', '1 million dollars prop money', 'prop money for films'] },
  'mixed-bill-money-counter': { p: 'mixed denomination money counter', s: ['prop money counter', 'multi currency money counter', 'dual cis money counter', 'portable money counter', 'auto bill counter'] },
  'hotemax-money-counter': { p: 'portable money counter', s: ['prop money counter', 'hotemax portable counter', 'multi currency money counter', 'money counting machine uv', 'portable bill counter'] },
  'multi-currency-money-counter': { p: 'multi currency money counter', s: ['prop money counter', 'mixed denomination money counter', 'dual cis money counter', 'portable money counter', 'hotemax multi currency counter'] },
  'ratiotec-coin-note-counter': { p: 'coin and note money counter', s: ['prop money counter', 'ratiotec money counter', 'digital currency scales', 'mixed denomination money counter', 'cash counting scale'] },
  'dual-cis-money-counter': { p: 'dual cis money counter', s: ['prop money counter', 'mixed denomination money counter', 'multi currency money counter', '14 currency bill counter', 'high speed bill counter'] },
  'carla-home-money-counting-machine': { p: 'money counting machine uv', s: ['prop money counter', 'portable money counter', 'carla money counter', 'uv money counting machine', 'note counting machine'] }
};

const blogKeywords = {
  'realistic-movie-prop-money-guide-for-filmmakers': { p: 'realistic movie prop money', s: ['prop money for films', 'realistic prop money australia', 'australian polymer prop money', 'prop money close up realism', 'money props for movies'] },
  'australian-polymer-vs-old-aged-prop-banknotes': { p: 'australian polymer prop money', s: ['polymer prop notes', 'realistic aged prop money', 'aged prop money', 'old money props', 'prop money australia'] },
  'rba-prop-money-laws-and-crimes-currency-act-guide': { p: 'prop money australia laws', s: ['prop money vs real currency vs counterfeit', 'what is prop money', 'prop money australia', 'realistic prop money australia', 'australian polymer prop money'] },
  '4k-close-up-cinematography-and-lighting-for-prop-money': { p: 'prop money close up realism', s: ['how to make prop money look real', 'realistic movie prop money', 'polymer prop notes', 'prop money for films', 'prop money full print'] },
  '100k-and-1-million-prop-money-stack-math-for-sets': { p: '1 million dollars prop money', s: ['1 million dollars in prop money', 'wholesale prop money', 'prop money bag', 'prop money stickers', 'prop money 100 dollar bills'] },
  'bill-counter-set-guide-and-count-only-mode-explained': { p: 'prop money counter', s: ['mixed denomination money counter', 'multi currency money counter', 'dual cis money counter', 'portable money counter', 'money counting machine uv'] },
  'us-dollar-prop-money-for-international-and-music-video-shoots': { p: 'us dollar prop money', s: ['prop us money', 'us prop money', 'prop money for music videos', '100 dollar prop money usd', 'prop money gun'] },
  'euro-and-british-pound-prop-banknotes-for-global-scenes': { p: 'euro prop money', s: ['uk prop money', 'prop british money', 'prop money euro realistic', 'prop money full print', '100 pound uk prop notes'] },
  'what-is-prop-money-and-how-creators-use-it-safely': { p: 'what is prop money', s: ['prop money australia laws', 'prop money vs real currency vs counterfeit', 'prop banknotes', 'realistic movie prop money', 'prop money for music videos'] },
  'how-much-does-prop-money-cost-and-where-to-buy-legitimate-props': { p: 'how much is prop money', s: ['prop money for sale', 'realistic prop money for sale', 'real prop money for sale', 'wholesale prop money', 'realistic prop money australia'] },
  'how-to-make-prop-money-look-real-on-camera-and-in-hand': { p: 'how to make prop money look real', s: ['prop money close up realism', 'realistic aged prop money', 'realistic movie prop money', 'polymer prop notes', 'prop money stickers'] },
  'wholesale-prop-money-orders-for-studios-and-event-producers': { p: 'wholesale prop money', s: ['1 million dollars prop money', '1 million dollars in prop money', 'prop money for films', 'prop money bag', 'prop banknotes'] },
  'choosing-the-right-denomination-stacks-20-50-100-for-scene-realism': { p: 'prop money 100 dollar bills', s: ['prop money $100', 'prop money 50', 'prop money 20 dollar bills', 'prop money 10 dollar bills', 'realistic movie prop money'] },
  'prop-money-vs-real-currency-vs-counterfeit-key-differences': { p: 'prop money vs real currency vs counterfeit', s: ['prop money australia laws', 'what is prop money', 'australian polymer prop money', 'prop money full print', 'prop banknotes'] },
  'prop-money-for-music-videos-stage-shows-and-live-events': { p: 'prop money for music videos', s: ['prop money gun', 'money props for movies', 'us dollar prop money', '1 million dollars in prop money', 'prop banknotes'] },
  'polymer-vs-plastic-vs-paper-prop-notes-texture-and-handling': { p: 'polymer prop notes', s: ['australian polymer prop money', 'realistic aged prop money', 'prop money close up realism', 'how to make prop money look real', 'nz prop money'] },
  'using-prop-banknotes-for-casino-nights-events-and-training': { p: 'prop banknotes', s: ['prop money counter', 'coin and note money counter', 'prop money for music videos', 'what is prop money', 'realistic prop money australia'] },
  'how-to-store-band-and-reuse-prop-money-stacks-between-shoots': { p: 'prop money stickers', s: ['prop money bag', 'prop money display case', 'prop money for films', 'how to make prop money look real', '1 million dollars prop money'] },
  'prop-money-checklist-for-australian-film-crews-and-art-departments': { p: 'prop money for films', s: ['realistic movie prop money', 'money props for movies', 'prop money australia', 'prop money stickers', 'prop money counter'] },
  'australian-prop-money-buyers-guide-everything-to-know-before-ordering': { p: 'realistic prop money australia', s: ['prop money australia', 'australian polymer prop money', 'how much is prop money', 'prop money australia laws', 'prop money for sale'] }
};

let productsCode = fs.readFileSync('src/data/products.ts', 'utf8');
if (!productsCode.includes('primaryKeyword')) {
  productsCode = productsCode.replace(
    'export interface Product {',
    'export interface Product {\n  primaryKeyword: string;\n  secondaryKeywords: string[];'
  );
}

for (const [slug, kw] of Object.entries(productKeywords)) {
  const target = `slug: '${slug}',`;
  const replacement = `slug: '${slug}',\n    primaryKeyword: '${kw.p}',\n    secondaryKeywords: ${JSON.stringify(kw.s)},`;
  if (productsCode.includes(target)) {
    productsCode = productsCode.replace(target, replacement);
  }
}
fs.writeFileSync('src/data/products.ts', productsCode, 'utf8');
console.log("Updated products.ts");

let blogsCode = fs.readFileSync('src/data/blogs.ts', 'utf8');
if (!blogsCode.includes('primaryKeyword')) {
  blogsCode = blogsCode.replace(
    'export interface BlogPost {',
    'export interface BlogPost {\n  primaryKeyword: string;\n  secondaryKeywords: string[];'
  );
}

for (const [slug, kw] of Object.entries(blogKeywords)) {
  const target = `slug: '${slug}',`;
  const replacement = `slug: '${slug}',\n    primaryKeyword: '${kw.p}',\n    secondaryKeywords: ${JSON.stringify(kw.s)},`;
  if (blogsCode.includes(target)) {
    blogsCode = blogsCode.replace(target, replacement);
  }
}
fs.writeFileSync('src/data/blogs.ts', blogsCode, 'utf8');
console.log("Updated blogs.ts");
