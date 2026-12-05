import fs from 'fs';

const mapping = [
  { slug: 'realistic-movie-prop-money-guide-for-filmmakers', p: 'realistic movie prop money', s: ['prop money for films', 'realistic prop money australia', 'australian polymer prop money', 'prop money close up realism', 'money props for movies'] },
  { slug: 'australian-polymer-vs-old-aged-prop-banknotes', p: 'australian polymer prop money', s: ['polymer prop notes', 'realistic aged prop money', 'aged prop money', 'old money props', 'prop money australia'] },
  { slug: 'rba-prop-money-laws-and-crimes-currency-act-guide', p: 'prop money australia laws', s: ['prop money vs real currency vs counterfeit', 'what is prop money', 'prop money australia', 'realistic prop money australia', 'australian polymer prop money'] },
  { slug: '4k-close-up-cinematography-and-lighting-for-prop-money', p: 'prop money close up realism', s: ['how to make prop money look real', 'realistic movie prop money', 'polymer prop notes', 'prop money for films', 'prop money full print'] },
  { slug: '100k-and-1-million-prop-money-stack-math-for-sets', p: '1 million dollars prop money', s: ['1 million dollars in prop money', 'wholesale prop money', 'prop money bag', 'prop money stickers', 'prop money 100 dollar bills'] },
  { slug: 'bill-counter-set-guide-and-count-only-mode-explained', p: 'prop money counter', s: ['mixed denomination money counter', 'multi currency money counter', 'dual cis money counter', 'portable money counter', 'money counting machine uv'] },
  { slug: 'us-dollar-prop-money-for-international-and-music-video-shoots', p: 'us dollar prop money', s: ['prop us money', 'us prop money', 'prop money for music videos', '100 dollar prop money usd', 'prop money gun'] },
  { slug: 'euro-and-british-pound-prop-banknotes-for-global-scenes', p: 'euro prop money', s: ['uk prop money', 'prop british money', 'prop money euro realistic', 'prop money full print', '100 pound uk prop notes'] },
  { slug: 'what-is-prop-money-and-how-creators-use-it-safely', p: 'what is prop money', s: ['prop money australia laws', 'prop money vs real currency vs counterfeit', 'prop banknotes', 'realistic movie prop money', 'prop money for music videos'] },
  { slug: 'how-much-does-prop-money-cost-and-where-to-buy-legitimate-props', p: 'how much is prop money', s: ['prop money for sale', 'realistic prop money for sale', 'real prop money for sale', 'wholesale prop money', 'realistic prop money australia'] },
  { slug: 'how-to-make-prop-money-look-real-on-camera-and-in-hand', p: 'how to make prop money look real', s: ['prop money close up realism', 'realistic aged prop money', 'realistic movie prop money', 'polymer prop notes', 'prop money stickers'] },
  { slug: 'wholesale-prop-money-orders-for-studios-and-event-producers', p: 'wholesale prop money', s: ['1 million dollars prop money', '1 million dollars in prop money', 'prop money for films', 'prop money bag', 'prop banknotes'] },
  { slug: 'choosing-the-right-denomination-stacks-20-50-100-for-scene-realism', p: 'prop money 100 dollar bills', s: ['prop money $100', 'prop money 50', 'prop money 20 dollar bills', 'prop money 10 dollar bills', 'realistic movie prop money'] },
  { slug: 'prop-money-vs-real-currency-vs-counterfeit-key-differences', p: 'prop money vs real currency vs counterfeit', s: ['prop money australia laws', 'what is prop money', 'australian polymer prop money', 'prop money full print', 'prop banknotes'] },
  { slug: 'prop-money-for-music-videos-stage-shows-and-live-events', p: 'prop money for music videos', s: ['prop money gun', 'money props for movies', 'us dollar prop money', '1 million dollars in prop money', 'prop banknotes'] },
  { slug: 'polymer-vs-plastic-vs-paper-prop-notes-texture-and-handling', p: 'polymer prop notes', s: ['australian polymer prop money', 'realistic aged prop money', 'prop money close up realism', 'how to make prop money look real', 'nz prop money'] },
  { slug: 'using-prop-banknotes-for-casino-nights-events-and-training', p: 'prop banknotes', s: ['prop money counter', 'coin and note money counter', 'prop money for music videos', 'what is prop money', 'realistic prop money australia'] },
  { slug: 'how-to-store-band-and-reuse-prop-money-stacks-between-shoots', p: 'prop money stickers', s: ['prop money bag', 'prop money display case', 'prop money for films', 'how to make prop money look real', '1 million dollars prop money'] },
  { slug: 'prop-money-checklist-for-australian-film-crews-and-art-departments', p: 'prop money for films', s: ['realistic movie prop money', 'money props for movies', 'prop money australia', 'prop money stickers', 'prop money counter'] },
  { slug: 'australian-prop-money-buyers-guide-everything-to-know-before-ordering', p: 'realistic prop money australia', s: ['prop money australia', 'australian polymer prop money', 'how much is prop money', 'prop money australia laws', 'prop money for sale'] }
];

let blogsCode = fs.readFileSync('src/data/blogs.ts', 'utf8');

// First, strip out all existing primaryKeyword and secondaryKeywords lines to start clean
blogsCode = blogsCode.replace(/\n\s*primaryKeyword:\s*'[^']+',/g, '');
blogsCode = blogsCode.replace(/\n\s*secondaryKeywords:\s*\[[^\]]+\],/g, '');

// Now inject the correct primaryKeyword, secondaryKeywords, and slug after each id: 'blog-X',
mapping.forEach((item, idx) => {
  const blogId = `blog-${idx + 1}`;
  const target = `id: '${blogId}',`;
  const replacement = `id: '${blogId}',\n    slug: '${item.slug}',\n    primaryKeyword: '${item.p}',\n    secondaryKeywords: ${JSON.stringify(item.s)},`;
  // Also remove old slug: '...' line if present near id
  const slugRegex = new RegExp(`id:\\s*'${blogId}',\\s*slug:\\s*'[^']+',`, 'g');
  blogsCode = blogsCode.replace(slugRegex, `id: '${blogId}',`);
  blogsCode = blogsCode.replace(target, replacement);
});

fs.writeFileSync('src/data/blogs.ts', blogsCode, 'utf8');
console.log("Cleaned and updated blogs.ts successfully.");
