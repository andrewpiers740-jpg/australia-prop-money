export interface Category {
  id: string;
  slug: string;
  name: string;
  group: 'currency' | 'bundle' | 'use-case';
  badgeColor?: string;
  description: string;
  image: string;
}

export interface Product {
  primaryKeyword?: string;
  secondaryKeywords?: string[];
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  category: string; // matches category slug e.g. 'aud', 'usd', 'eur', 'gbp', 'chf', 'nzd', 'cad', 'kwd', 'bundles'
  categoryLabel: string;
  denomination?: string;
  useCases: Array<'film-tv' | 'photography' | 'events' | 'educational'>;
  badge?: 'Popular' | 'Best Value' | 'Premium' | 'New' | 'Top Seller';
  image: string;
  additionalImages?: string[];
  description: string;
  longDescription: string;
  inStock: boolean;
  stockCount: number;
  specs: {
    denomination: string;
    sheetCount: number;
    visualVolume: string;
    scaleRatio: string;
    finish: string;
    doubleSided: boolean;
    markings: string;
    dimensions: string;
  };
  features: string[];
  filmUseCases: string[];
  faqs?: Array<{ q: string; a: string }>;
}

export const CATEGORIES: Category[] = [
  {
    id: 'aud',
    slug: 'aud',
    name: 'Australian Dollars',
    group: 'currency',
    badgeColor: 'bg-blue-900/40 text-blue-300 border-blue-500/30',
    description: 'Reserve Bank of Australia compliant polymer and vintage banknote style prop stacks and production bundles ($5, $10, $20, $50, $100).',
    image: '/assets/aistudio/Australian_Dollars_a1a2db7b.jfif',
  },
  {
    id: 'usd',
    slug: 'usd',
    name: 'US Dollars',
    group: 'currency',
    badgeColor: 'bg-blue-900/40 text-blue-300 border-blue-500/30',
    description: 'Classic Benjamin Franklin style prop banknotes ($5, $10, $20, $50, $100) with New-Gen 3D ribbon aesthetic.',
    image: '/assets/aistudio/US_Dollars_94456f33.jfif',
  },
  {
    id: 'eur',
    slug: 'eur',
    name: 'Euro',
    group: 'currency',
    badgeColor: 'bg-indigo-900/40 text-indigo-300 border-indigo-500/30',
    description: 'European architectural motif prop currency stacks (€5, €10, €20, €50, €100, €200, €500).',
    image: '/assets/aistudio/Euro_d8bfec52.jfif',
  },
  {
    id: 'nzd',
    slug: 'nzd',
    name: 'New Zealand Dollars',
    group: 'currency',
    badgeColor: 'bg-amber-900/40 text-amber-300 border-amber-500/30',
    description: 'New Zealand flora & fauna design prop notes ($5, $10, $20, $50, $100 NZD).',
    image: '/assets/aistudio/New_Zealand_Dollars_1ee1607e.jfif',
  },
  {
    id: 'gbp',
    slug: 'gbp',
    name: 'Great British Pounds',
    group: 'currency',
    badgeColor: 'bg-purple-900/40 text-purple-300 border-purple-500/30',
    description: 'Bank of England polymer and vintage banknote style prop stacks (£5, £10, £20, £50, £100).',
    image: '/assets/aistudio/Great_British_Pounds_dd7a6d17.jfif',
  },
  {
    id: 'cad',
    slug: 'cad',
    name: 'Canadian Dollars',
    group: 'currency',
    badgeColor: 'bg-red-900/40 text-red-300 border-red-500/30',
    description: 'Bank of Canada polymer style prop notes ($5, $10, $20, $50, $100 CAD).',
    image: '/assets/aistudio/Canadian_Dollars_c56c93db.jfif',
  },
  {
    id: 'accessories',
    slug: 'accessories',
    name: 'Accessories & Equipment',
    group: 'currency',
    badgeColor: 'bg-emerald-900/40 text-emerald-300 border-emerald-500/30',
    description: 'Professional money guns, cash cannons, and heavy-duty banknote counter machines for film sets, music videos, and cash handling.',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80',
  },
];

export const AUD_SUBCATEGORIES: Category[] = [
  {
    id: 'new-aud',
    slug: 'new-aud',
    name: 'New AUD Notes',
    group: 'currency',
    badgeColor: 'bg-blue-900/40 text-blue-300 border-blue-500/30',
    description: 'Modern polymer Australian banknote style prop stacks and production bundles ($5, $10, $20, $50, $100).',
    image: '/assets/aistudio/New_AUD_Notes_ae6c0d23.jfif',
  },
  {
    id: 'old-aud',
    slug: 'old-aud',
    name: 'Old AUD Notes',
    group: 'currency',
    badgeColor: 'bg-amber-900/40 text-amber-300 border-amber-500/30',
    description: 'Vintage paper series and historical Australian prop banknotes for period films and retro productions.',
    image: '/assets/aistudio/Old_AUD_Notes_b30b354f.jfif',
  },
  {
    id: 'bulk-aud',
    slug: 'bulk-aud',
    name: 'Bulk AUD Notes',
    group: 'currency',
    badgeColor: 'bg-blue-900/40 text-blue-300 border-blue-500/30',
    description: 'High-volume prop money briefcases and bricks for major feature films and high-impact scenes.',
    image: '/images/prop_heist_briefcase_white_1795801763884.jpg',
  },
];

export const PRODUCTS: Product[] = [
  // 1. Mixed New Australian Dollar Prop Banknotes
  {
    id: 'apm-new-aud-mixed',
    slug: 'mixed-new-australian-dollar-prop-banknotes',
    name: 'Mixed New Australian Dollar Prop Banknotes',
    subtitle: 'Assorted new polymer series AUD prop banknotes for cinematic productions',
    price: 99,
    originalPrice: 149,
    category: 'new-aud',
    categoryLabel: 'New Australian Dollars (AUD)',
    denomination: 'Mixed',
    useCases: ['film-tv', 'photography', 'events'],
    badge: 'Popular',
    image: '/assets/aistudio/Mixed_New_Australian_Dollar_Prop_Banknotes_ae6c0d23.jfif',
    description: 'Assorted new polymer series Australian dollar prop banknotes.',
    longDescription: 'A mixed fanned array of new polymer series Australian dollar prop banknotes featuring multi-denomination stacks ($5, $10, $20, $50, $100) engineered for camera realism.',
    inStock: true,
    stockCount: 50,
    specs: {
      denomination: 'Mixed AUD',
      sheetCount: 100,
      visualVolume: 'Mixed on-screen value',
      scaleRatio: '71% scale (RBA Compliant)',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '108mm x 46mm',
    },
    features: ['Multi-denomination fanned array', 'Premium weighted prop paper', 'Dual-sided print', 'RBA compliant'],
    filmUseCases: ['Counter drops', 'Cashing up scenes', 'Music videos'],
  },

  // 2. New 5 Australian Dollar Prop Banknotes
  {
    id: 'apm-new-aud-5',
    slug: 'new-5-australian-dollar-prop-banknotes',
    name: 'New 5 Australian Dollar Prop Banknotes',
    subtitle: 'Realistic new polymer $5 AUD style prop notes for production use',
    price: 99,
    originalPrice: 149,
    category: 'new-aud',
    categoryLabel: 'New Australian Dollars (AUD)',
    denomination: '$5',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/New__5_Australian_Dollar_Prop_Banknotes_673a6fa1.jfif',
    description: 'Realistic new polymer $5 AUD style prop notes for production use.',
    longDescription: 'High-quality new polymer $5 AUD style prop notes meticulously designed for the highest level of realism on screen.',
    inStock: true,
    stockCount: 50,
    specs: {
      denomination: '$5 AUD',
      sheetCount: 100,
      visualVolume: '$500 on-screen value',
      scaleRatio: '70% scale (RBA Compliant)',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '95mm x 43mm',
    },
    features: ['Vivid pink polymer coloration', 'Premium weighted prop paper', 'Dual-sided print', 'RBA compliant'],
    filmUseCases: ['Wallet stuffing', 'Small cash transactions'],
  },

  // 3. New 10 Australian Dollar Prop Banknotes
  {
    id: 'apm-new-aud-10',
    slug: 'new-10-australian-dollar-prop-banknotes',
    name: 'New 10 Australian Dollar Prop Banknotes',
    subtitle: 'Realistic new polymer $10 AUD style prop notes for production use',
    price: 99,
    originalPrice: 149,
    category: 'new-aud',
    categoryLabel: 'New Australian Dollars (AUD)',
    denomination: '$10',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/New__10_Australian_Dollar_Prop_Banknotes_874fddc5.jfif',
    description: 'Realistic new polymer $10 AUD style prop notes for production use.',
    longDescription: 'High-quality new polymer $10 AUD style prop notes meticulously designed for the highest level of realism on screen.',
    inStock: true,
    stockCount: 50,
    specs: {
      denomination: '$10 AUD',
      sheetCount: 100,
      visualVolume: '$1,000 on-screen value',
      scaleRatio: '70% scale (RBA Compliant)',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '98mm x 44mm',
    },
    features: ['Vivid Australian $10 ocean blue coloration', 'Premium weighted prop paper', 'Dual-sided print', 'RBA compliant'],
    filmUseCases: ['Everyday retail transactions', 'Cab fares & street scenes'],
  },

  // 4. New 20 Australian Dollar Prop Banknotes
  {
    id: 'apm-new-aud-20',
    slug: 'new-20-australian-dollar-prop-banknotes',
    name: 'New 20 Australian Dollar Prop Banknotes',
    subtitle: 'Realistic new polymer $20 AUD style prop notes for production use',
    price: 99,
    originalPrice: 149,
    category: 'new-aud',
    categoryLabel: 'New Australian Dollars (AUD)',
    denomination: '$20',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/New__20_Australian_Dollar_Prop_Banknotes_db9919d4.jfif',
    description: 'Realistic new polymer $20 AUD style prop notes for production use.',
    longDescription: 'Our new polymer $20 AUD style prop notes feature the iconic orange hues and intricate designs seen on screen.',
    inStock: true,
    stockCount: 50,
    specs: {
      denomination: '$20 AUD',
      sheetCount: 100,
      visualVolume: '$2,000 on-screen value',
      scaleRatio: '70% scale (RBA Compliant)',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '102mm x 45mm',
    },
    features: ['Iconic orange hues', 'Premium weighted prop paper', 'Dual-sided print', 'RBA compliant'],
    filmUseCases: ['Retail till robbery', 'Convenience store setups'],
  },

  // 5. New 50 Australian Dollar Prop Banknotes
  {
    id: 'apm-new-aud-50',
    slug: 'new-50-australian-dollar-prop-banknotes',
    name: 'New 50 Australian Dollar Prop Banknotes',
    subtitle: 'Realistic new polymer $50 AUD style prop notes for production use',
    price: 99,
    originalPrice: 149,
    category: 'new-aud',
    categoryLabel: 'New Australian Dollars (AUD)',
    denomination: '$50',
    useCases: ['film-tv', 'photography', 'educational', 'events'],
    badge: 'Top Seller',
    image: '/assets/aistudio/New__50_Australian_Dollar_Prop_Banknotes_8e862062.jfif',
    description: 'Realistic new polymer $50 AUD style prop notes for production use.',
    longDescription: 'The most popular denomination for Australian productions. These new polymer $50 style prop notes offer the perfect balance of color and detail.',
    inStock: true,
    stockCount: 80,
    specs: {
      denomination: '$50 AUD',
      sheetCount: 100,
      visualVolume: '$5,000 on-screen value',
      scaleRatio: '71% scale (RBA Compliant)',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '108mm x 46mm',
    },
    features: ['Most popular Australian denomination', 'Premium weighted prop paper', 'Dual-sided print'],
    filmUseCases: ['Music videos', 'Television dramas', 'Wallet stuffing'],
  },

  // 6. New 100 Australian Dollar Prop Banknotes
  {
    id: 'apm-new-aud-100',
    slug: 'new-100-australian-dollar-prop-banknotes',
    name: 'New 100 Australian Dollar Prop Banknotes',
    subtitle: 'Realistic new polymer $100 AUD style prop notes for production use',
    price: 99,
    originalPrice: 149,
    category: 'new-aud',
    categoryLabel: 'New Australian Dollars (AUD)',
    denomination: '$100',
    useCases: ['film-tv', 'photography', 'events'],
    badge: 'Popular',
    image: '/assets/aistudio/New__100_Australian_Dollar_Prop_Banknotes_1cbfae2c.jfif',
    description: 'Realistic new polymer $100 AUD style prop notes for production use.',
    longDescription: 'Premium new polymer $100 style prop notes designed for luxury scenes and high-stakes drama.',
    inStock: true,
    stockCount: 60,
    specs: {
      denomination: '$100 AUD',
      sheetCount: 100,
      visualVolume: '$10,000 on-screen value',
      scaleRatio: '72% scale (RBA Compliant)',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '114mm x 47mm',
    },
    features: ['Luxury high-value appearance', 'Premium weighted prop paper', 'Dual-sided print'],
    filmUseCases: ['Briefcase reveals', 'Vault heists', 'Music videos'],
  },

  // Old AUD Prop Banknotes
  {
    id: 'apm-old-aud-mixed',
    slug: 'mixed-old-australian-dollar-prop-banknotes',
    name: 'Mixed Old Australian Dollar Prop Banknotes',
    subtitle: 'Assorted historical vintage series Australian dollar prop notes',
    price: 99,
    originalPrice: 149,
    category: 'old-aud',
    categoryLabel: 'Old Australian Dollars (AUD)',
    denomination: 'Mixed',
    useCases: ['film-tv', 'photography', 'events'],
    badge: 'Popular',
    image: '/assets/aistudio/Mixed_Old_Australian_Dollar_Prop_Banknotes_6203b3a5.jfif',
    description: 'Assorted historical vintage series Australian dollar prop notes.',
    longDescription: 'Assorted historical vintage series Australian dollar prop notes for period films, retro crime thrillers, and historical reenactments.',
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'Mixed Old AUD',
      sheetCount: 100,
      visualVolume: 'Mixed historical value',
      scaleRatio: '71% scale (RBA Compliant)',
      finish: 'Aged vintage matte paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '108mm x 46mm',
    },
    features: ['Aged vintage paper texture', 'Historical period design', 'Dual-sided print'],
    filmUseCases: ['Period dramas', 'Retro heists', '1990s flashback scenes'],
  },
  {
    id: 'apm-old-aud-10',
    slug: 'old-10-australian-dollar-prop-banknotes',
    name: 'Old 10 Australian Dollar Prop Banknotes',
    subtitle: 'Historical vintage series $10 AUD style prop notes',
    price: 99,
    originalPrice: 149,
    category: 'old-aud',
    categoryLabel: 'Old Australian Dollars (AUD)',
    denomination: '$10',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/Old__10_Australian_Dollar_Prop_Banknotes_c4b98ac9.jfif',
    description: 'Historical vintage paper series $10 AUD style prop notes for period films.',
    longDescription: 'Period-accurate historical vintage paper series $10 AUD prop notes designed for period dramas and retro productions.',
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: '$10 AUD (Vintage)',
      sheetCount: 100,
      visualVolume: '$1,000 historical value',
      scaleRatio: '70% scale (RBA Compliant)',
      finish: 'Aged vintage matte paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '98mm x 44mm',
    },
    features: ['Aged vintage paper texture', 'Historical period design', 'Dual-sided print'],
    filmUseCases: ['Period dramas', 'Retro transactions'],
  },
  {
    id: 'apm-old-aud-20',
    slug: 'old-20-australian-dollar-prop-banknotes',
    name: 'Old 20 Australian Dollar Prop Banknotes',
    subtitle: 'Historical vintage series $20 AUD style prop notes',
    price: 99,
    originalPrice: 149,
    category: 'old-aud',
    categoryLabel: 'Old Australian Dollars (AUD)',
    denomination: '$20',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/Old__20_Australian_Dollar_Prop_Banknotes_06e884b6.jfif',
    description: 'Historical vintage paper series $20 AUD style prop notes for period films.',
    longDescription: 'Period-accurate historical vintage paper series $20 AUD prop notes designed for period dramas and retro productions.',
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: '$20 AUD (Vintage)',
      sheetCount: 100,
      visualVolume: '$2,000 historical value',
      scaleRatio: '70% scale (RBA Compliant)',
      finish: 'Aged vintage matte paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '102mm x 45mm',
    },
    features: ['Aged vintage paper texture', 'Historical period design', 'Dual-sided print'],
    filmUseCases: ['Period dramas', 'Retro transactions'],
  },
  {
    id: 'apm-old-aud-50',
    slug: 'old-50-australian-dollar-prop-banknotes',
    name: 'Old 50 Australian Dollar Prop Banknotes',
    subtitle: 'Historical vintage series $50 AUD style prop notes',
    price: 99,
    originalPrice: 149,
    category: 'old-aud',
    categoryLabel: 'Old Australian Dollars (AUD)',
    denomination: '$50',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/Old__50_Australian_Dollar_Prop_Banknotes_c5d1e81b.jfif',
    description: 'Historical vintage paper series $50 AUD style prop notes for period films.',
    longDescription: 'Period-accurate historical vintage paper series $50 AUD prop notes designed for period dramas, retro crime thrillers, and historical reenactments.',
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: '$50 AUD (Vintage)',
      sheetCount: 100,
      visualVolume: '$5,000 historical value',
      scaleRatio: '71% scale (RBA Compliant)',
      finish: 'Aged vintage matte paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '108mm x 46mm',
    },
    features: ['Aged vintage paper texture', 'Historical period design', 'Dual-sided print'],
    filmUseCases: ['Period dramas', 'Retro heists', '1990s flashback scenes'],
  },
  {
    id: 'apm-old-aud-100',
    slug: 'old-100-australian-dollar-prop-banknotes',
    name: 'Old 100 Australian Dollar Prop Banknotes',
    subtitle: 'Historical vintage series $100 AUD style prop notes',
    price: 99,
    originalPrice: 149,
    category: 'old-aud',
    categoryLabel: 'Old Australian Dollars (AUD)',
    denomination: '$100',
    useCases: ['film-tv', 'photography', 'events'],
    badge: 'Popular',
    image: '/assets/aistudio/Old__100_Australian_Dollar_Prop_Banknotes_3f4b8ba3.jfif',
    description: 'Historical vintage paper series $100 AUD style prop notes for period films.',
    longDescription: 'High-value historical vintage paper series $100 AUD prop notes with authentic aged patina and period design aesthetics.',
    inStock: true,
    stockCount: 35,
    specs: {
      denomination: '$100 AUD (Vintage)',
      sheetCount: 100,
      visualVolume: '$10,000 historical value',
      scaleRatio: '72% scale (RBA Compliant)',
      finish: 'Aged vintage matte paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '114mm x 47mm',
    },
    features: ['Aged vintage paper texture', 'Historical high-value design', 'Dual-sided print'],
    filmUseCases: ['Period dramas', 'Historical vault scenes', 'Retro crime thrillers'],
  },

    {
    id: 'apm-usd-5',
    slug: '5-us-dollars-prop-banknotes',
    primaryKeyword: '5 dollar prop money usd',
    secondaryKeywords: ["5 us dollar prop notes","us dollar prop money","prop us money","us prop money","prop money usd"],
    name: '$5 US Dollars Prop Banknotes',
    subtitle: 'Realistic $5 US Dollar style prop notes for international productions',
    price: 99,
    originalPrice: 149,
    category: 'usd',
    categoryLabel: 'US Dollars (USD)',
    denomination: 'USD $5',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_5_US_Dollars_Prop_Banknotes_e6e728f4.jfif',
    description: 'Realistic $5 US Dollars Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for $5 US Dollars Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The $5 US Dollars Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our $5 US Dollars Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the $5 US Dollars Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, $5 US Dollars Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'USD $5',
      sheetCount: 100,
      visualVolume: '$500 USD on-spec value',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '102mm x 44mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these $5 US Dollars Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All $5 US Dollars Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the $5 US Dollars Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-usd-10',
    slug: '10-us-dollars-prop-banknotes',
    primaryKeyword: '10 dollar prop money usd',
    secondaryKeywords: ["10 us dollar prop notes","us dollar prop money","prop us money","us prop money","realistic movie prop money"],
    name: '$10 US Dollars Prop Banknotes',
    subtitle: 'Realistic $10 US Dollar style prop notes for international productions',
    price: 99,
    originalPrice: 149,
    category: 'usd',
    categoryLabel: 'US Dollars (USD)',
    denomination: 'USD $10',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_10_US_Dollars_Prop_Banknotes_67363972.jfif',
    description: 'Realistic $10 US Dollars Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for $10 US Dollars Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The $10 US Dollars Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our $10 US Dollars Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the $10 US Dollars Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, $10 US Dollars Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'USD $10',
      sheetCount: 100,
      visualVolume: '$1,000 USD on-spec value',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '105mm x 45mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these $10 US Dollars Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All $10 US Dollars Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the $10 US Dollars Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-usd-20',
    slug: '20-us-dollars-prop-banknotes',
    primaryKeyword: 'prop us money',
    secondaryKeywords: ["20 us dollar prop notes","20 dollar prop money usd","us dollar prop money","us prop money","prop money usd"],
    name: '$20 US Dollars Prop Banknotes',
    subtitle: 'Realistic $20 US Dollar style prop notes for international productions',
    price: 99,
    originalPrice: 149,
    category: 'usd',
    categoryLabel: 'US Dollars (USD)',
    denomination: 'USD $20',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_20_US_Dollars_Prop_Banknotes_849ac78c.jfif',
    description: 'Realistic $20 US Dollars Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for $20 US Dollars Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The $20 US Dollars Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our $20 US Dollars Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the $20 US Dollars Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, $20 US Dollars Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'USD $20',
      sheetCount: 100,
      visualVolume: '$2,000 USD on-spec value',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '108mm x 46mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these $20 US Dollars Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All $20 US Dollars Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the $20 US Dollars Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-usd-50',
    slug: '50-us-dollars-prop-banknotes',
    primaryKeyword: 'us prop money',
    secondaryKeywords: ["50 us dollar prop notes","50 dollar prop money usd","us dollar prop money","prop us money","prop money usa"],
    name: '$50 US Dollars Prop Banknotes',
    subtitle: 'Realistic $50 US Dollar style prop notes for international productions',
    price: 99,
    originalPrice: 149,
    category: 'usd',
    categoryLabel: 'US Dollars (USD)',
    denomination: 'USD $50',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_50_US_Dollars_Prop_Banknotes_c7374cf3.jfif',
    description: 'Realistic $50 US Dollars Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for $50 US Dollars Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The $50 US Dollars Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our $50 US Dollars Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the $50 US Dollars Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, $50 US Dollars Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'USD $50',
      sheetCount: 100,
      visualVolume: '$5,000 USD on-spec value',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '110mm x 47mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these $50 US Dollars Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All $50 US Dollars Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the $50 US Dollars Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-usd-100',
    slug: '100-us-dollars-prop-banknotes',
    primaryKeyword: 'us dollar prop money',
    secondaryKeywords: ["100 us dollar prop notes","100 dollar prop money usd","prop us money","us prop money","prop money 100 dollar bills"],
    name: '$100 US Dollars Prop Banknotes',
    subtitle: 'Realistic $100 US Dollar style prop notes for international productions',
    price: 99,
    originalPrice: 149,
    category: 'usd',
    categoryLabel: 'US Dollars (USD)',
    denomination: 'USD $100',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_100_US_Dollars_Prop_Banknotes_70f21ec4.jfif',
    description: 'Realistic $100 US Dollars Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for $100 US Dollars Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The $100 US Dollars Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our $100 US Dollars Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the $100 US Dollars Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, $100 US Dollars Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'USD $100',
      sheetCount: 100,
      visualVolume: '$10,000 USD on-spec value',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '112mm x 48mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these $100 US Dollars Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All $100 US Dollars Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the $100 US Dollars Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-gbp-5',
    slug: '5-british-pounds-prop-banknotes',
    name: '£5 British Pounds Prop Banknotes',
    subtitle: 'Realistic £5 British Pound style prop notes for production use',
    price: 99,
    originalPrice: 149,
    category: 'gbp',
    categoryLabel: 'Great British Pounds (GBP)',
    denomination: 'GBP £5',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_5_British_Pounds_Prop_Banknotes_0de7309e.jfif',
    description: 'Realistic £5 British Pounds Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for £5 British Pounds Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The £5 British Pounds Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our £5 British Pounds Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the £5 British Pounds Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, £5 British Pounds Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'GBP £5',
      sheetCount: 100,
      visualVolume: '£500 GBP on-spec value',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '98mm x 48mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these £5 British Pounds Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All £5 British Pounds Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the £5 British Pounds Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-gbp-10',
    slug: '10-british-pounds-prop-banknotes',
    name: '£10 British Pounds Prop Banknotes',
    subtitle: 'Realistic £10 British Pound style prop notes for production use',
    price: 99,
    originalPrice: 149,
    category: 'gbp',
    categoryLabel: 'Great British Pounds (GBP)',
    denomination: 'GBP £10',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_10_British_Pounds_Prop_Banknotes_8613de99.jfif',
    description: 'Realistic £10 British Pounds Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for £10 British Pounds Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The £10 British Pounds Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our £10 British Pounds Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the £10 British Pounds Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, £10 British Pounds Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'GBP £10',
      sheetCount: 100,
      visualVolume: '£1,000 GBP on-spec value',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '102mm x 50mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these £10 British Pounds Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All £10 British Pounds Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the £10 British Pounds Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-gbp-20',
    slug: '20-british-pounds-prop-banknotes',
    name: '£20 British Pounds Prop Banknotes',
    subtitle: 'Realistic £20 British Pound style prop notes for production use',
    price: 99,
    originalPrice: 149,
    category: 'gbp',
    categoryLabel: 'Great British Pounds (GBP)',
    denomination: 'GBP £20',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_20_British_Pounds_Prop_Banknotes_5d230b02.jfif',
    description: 'Realistic £20 British Pounds Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for £20 British Pounds Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The £20 British Pounds Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our £20 British Pounds Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the £20 British Pounds Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, £20 British Pounds Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'GBP £20',
      sheetCount: 100,
      visualVolume: '£2,000 GBP on-spec value',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '105mm x 52mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these £20 British Pounds Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All £20 British Pounds Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the £20 British Pounds Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-gbp-50',
    slug: '50-british-pounds-prop-banknotes',
    name: '£50 British Pounds Prop Banknotes',
    subtitle: 'Realistic £50 British Pound style prop notes for production use',
    price: 99,
    originalPrice: 149,
    category: 'gbp',
    categoryLabel: 'Great British Pounds (GBP)',
    denomination: 'GBP £50',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_50_British_Pounds_Prop_Banknotes_93d57259.jfif',
    description: 'Realistic £50 British Pounds Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for £50 British Pounds Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The £50 British Pounds Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our £50 British Pounds Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the £50 British Pounds Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, £50 British Pounds Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'GBP £50',
      sheetCount: 100,
      visualVolume: '£5,000 GBP on-spec value',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '108mm x 54mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these £50 British Pounds Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All £50 British Pounds Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the £50 British Pounds Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-gbp-100',
    slug: '100-british-pounds-prop-banknotes',
    name: '£100 British Pounds Prop Banknotes',
    subtitle: 'Realistic £100 British Pound style prop notes for production use',
    price: 99,
    originalPrice: 149,
    category: 'gbp',
    categoryLabel: 'Great British Pounds (GBP)',
    denomination: 'GBP £100',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_100_British_Pounds_Prop_Banknotes_f3d2343d.jfif',
    description: 'Realistic £100 British Pounds Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for £100 British Pounds Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The £100 British Pounds Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our £100 British Pounds Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the £100 British Pounds Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, £100 British Pounds Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'GBP £100',
      sheetCount: 100,
      visualVolume: '£10,000 GBP on-spec value',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '110mm x 55mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these £100 British Pounds Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All £100 British Pounds Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the £100 British Pounds Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-cad-5',
    slug: '5-canadian-dollars-prop-banknotes',
    name: '$5 Canadian Dollars Prop Banknotes',
    subtitle: 'Realistic $5 Canadian Dollar style prop notes for production use',
    price: 99,
    originalPrice: 149,
    category: 'cad',
    categoryLabel: 'Canadian Dollars (CAD)',
    denomination: 'CAD $5',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_5_Canadian_Dollars_Prop_Banknotes_13d8e630.jfif',
    description: 'Realistic $5 Canadian Dollars Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for $5 Canadian Dollars Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The $5 Canadian Dollars Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our $5 Canadian Dollars Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the $5 Canadian Dollars Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, $5 Canadian Dollars Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'CAD $5',
      sheetCount: 100,
      visualVolume: '$500 CAD on-spec value',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '98mm x 48mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these $5 Canadian Dollars Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All $5 Canadian Dollars Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the $5 Canadian Dollars Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-cad-10',
    slug: '10-canadian-dollars-prop-banknotes',
    name: '$10 Canadian Dollars Prop Banknotes',
    subtitle: 'Realistic $10 Canadian Dollar style prop notes for production use',
    price: 99,
    originalPrice: 149,
    category: 'cad',
    categoryLabel: 'Canadian Dollars (CAD)',
    denomination: 'CAD $10',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_10_Canadian_Dollars_Prop_Banknotes_352362fb.jfif',
    description: 'Realistic $10 Canadian Dollars Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for $10 Canadian Dollars Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The $10 Canadian Dollars Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our $10 Canadian Dollars Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the $10 Canadian Dollars Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, $10 Canadian Dollars Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'CAD $10',
      sheetCount: 100,
      visualVolume: '$1,000 CAD on-spec value',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '102mm x 50mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these $10 Canadian Dollars Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All $10 Canadian Dollars Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the $10 Canadian Dollars Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-cad-20',
    slug: '20-canadian-dollars-prop-banknotes',
    name: '$20 Canadian Dollars Prop Banknotes',
    subtitle: 'Realistic $20 Canadian Dollar style prop notes for production use',
    price: 99,
    originalPrice: 149,
    category: 'cad',
    categoryLabel: 'Canadian Dollars (CAD)',
    denomination: 'CAD $20',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_20_Canadian_Dollars_Prop_Banknotes_f90af36b.jfif',
    description: 'Realistic $20 Canadian Dollars Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for $20 Canadian Dollars Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The $20 Canadian Dollars Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our $20 Canadian Dollars Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the $20 Canadian Dollars Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, $20 Canadian Dollars Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'CAD $20',
      sheetCount: 100,
      visualVolume: '$2,000 CAD on-spec value',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '105mm x 52mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these $20 Canadian Dollars Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All $20 Canadian Dollars Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the $20 Canadian Dollars Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-cad-50',
    slug: '50-canadian-dollars-prop-banknotes',
    name: '$50 Canadian Dollars Prop Banknotes',
    subtitle: 'Realistic $50 Canadian Dollar style prop notes for production use',
    price: 99,
    originalPrice: 149,
    category: 'cad',
    categoryLabel: 'Canadian Dollars (CAD)',
    denomination: 'CAD $50',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_50_Canadian_Dollars_Prop_Banknotes_17de6ebb.jfif',
    description: 'Realistic $50 Canadian Dollars Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for $50 Canadian Dollars Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The $50 Canadian Dollars Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our $50 Canadian Dollars Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the $50 Canadian Dollars Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, $50 Canadian Dollars Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'CAD $50',
      sheetCount: 100,
      visualVolume: '$5,000 CAD on-spec value',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '108mm x 54mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these $50 Canadian Dollars Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All $50 Canadian Dollars Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the $50 Canadian Dollars Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-cad-100',
    slug: '100-canadian-dollars-prop-banknotes',
    name: '$100 Canadian Dollars Prop Banknotes',
    subtitle: 'Realistic $100 Canadian Dollar style prop notes for production use',
    price: 99,
    originalPrice: 149,
    category: 'cad',
    categoryLabel: 'Canadian Dollars (CAD)',
    denomination: 'CAD $100',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_100_Canadian_Dollars_Prop_Banknotes_082cfbee.jfif',
    description: 'Realistic $100 Canadian Dollars Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for $100 Canadian Dollars Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The $100 Canadian Dollars Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our $100 Canadian Dollars Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the $100 Canadian Dollars Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, $100 Canadian Dollars Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'CAD $100',
      sheetCount: 100,
      visualVolume: '$10,000 CAD on-spec value',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '110mm x 55mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these $100 Canadian Dollars Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All $100 Canadian Dollars Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the $100 Canadian Dollars Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-eur-5',
    slug: '5-euro-prop-banknotes',
    primaryKeyword: '5 euro prop money',
    secondaryKeywords: ["5 euro prop notes","euro prop money","prop money euro realistic","prop money full print","eur prop banknotes"],
    name: '5 Euro Prop Banknotes',
    subtitle: 'Realistic 5 Euro style prop notes for European-themed scenes',
    price: 99,
    originalPrice: 149,
    category: 'eur',
    categoryLabel: 'Euros (EUR)',
    denomination: 'EUR €5',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_5_Euro_Prop_Banknotes_495db6d6.jfif',
    description: 'Realistic 5 Euro Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for 5 Euro Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The 5 Euro Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our 5 Euro Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the 5 Euro Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, 5 Euro Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'EUR €5',
      sheetCount: 100,
      visualVolume: '€500',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '98mm x 48mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these 5 Euro Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All 5 Euro Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the 5 Euro Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-eur-10',
    slug: '10-euro-prop-banknotes',
    primaryKeyword: '10 euro prop money',
    secondaryKeywords: ["10 euro prop notes","euro prop money","prop money euro realistic","prop money full print","eur prop banknotes"],
    name: '10 Euro Prop Banknotes',
    subtitle: 'Realistic 10 Euro style prop notes for European-themed scenes',
    price: 99,
    originalPrice: 149,
    category: 'eur',
    categoryLabel: 'Euros (EUR)',
    denomination: 'EUR €10',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_10_Euro_Prop_Banknotes_e55b985e.jfif',
    description: 'Realistic 10 Euro Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for 10 Euro Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The 10 Euro Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our 10 Euro Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the 10 Euro Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, 10 Euro Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'EUR €10',
      sheetCount: 100,
      visualVolume: '€1,000',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '102mm x 50mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these 10 Euro Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All 10 Euro Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the 10 Euro Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-eur-20',
    slug: '20-euro-prop-banknotes',
    primaryKeyword: '20 euro prop money',
    secondaryKeywords: ["20 euro prop notes","euro prop money","prop money euro realistic","prop money full print","eur prop banknotes"],
    name: '20 Euro Prop Banknotes',
    subtitle: 'Realistic 20 Euro style prop notes for European-themed scenes',
    price: 99,
    originalPrice: 149,
    category: 'eur',
    categoryLabel: 'Euros (EUR)',
    denomination: 'EUR €20',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_20_Euro_Prop_Banknotes_746af36c.jfif',
    description: 'Realistic 20 Euro Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for 20 Euro Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The 20 Euro Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our 20 Euro Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the 20 Euro Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, 20 Euro Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'EUR €20',
      sheetCount: 100,
      visualVolume: '€2,000',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '105mm x 52mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these 20 Euro Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All 20 Euro Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the 20 Euro Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-eur-50',
    slug: '50-euro-prop-banknotes',
    primaryKeyword: '50 euro prop money',
    secondaryKeywords: ["50 euro prop notes","euro prop money","prop money euro realistic","prop money full print","eur prop banknotes"],
    name: '50 Euro Prop Banknotes',
    subtitle: 'Realistic 50 Euro style prop notes for European-themed scenes',
    price: 99,
    originalPrice: 149,
    category: 'eur',
    categoryLabel: 'Euros (EUR)',
    denomination: 'EUR €50',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_50_Euro_Prop_Banknotes_8653eeec.jfif',
    description: 'Realistic 50 Euro Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for 50 Euro Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The 50 Euro Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our 50 Euro Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the 50 Euro Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, 50 Euro Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'EUR €50',
      sheetCount: 100,
      visualVolume: '€5,000',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '108mm x 54mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these 50 Euro Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All 50 Euro Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the 50 Euro Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-eur-100',
    slug: '100-euro-prop-banknotes',
    primaryKeyword: 'prop money euro realistic',
    secondaryKeywords: ["100 euro prop notes","100 euro prop money","euro prop money","prop money full print","eur prop banknotes"],
    name: '100 Euro Prop Banknotes',
    subtitle: 'Realistic 100 Euro style prop notes for European-themed scenes',
    price: 99,
    originalPrice: 149,
    category: 'eur',
    categoryLabel: 'Euros (EUR)',
    denomination: 'EUR €100',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_100_Euro_Prop_Banknotes_a81320d1.jfif',
    description: 'Realistic 100 Euro Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for 100 Euro Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The 100 Euro Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our 100 Euro Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the 100 Euro Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, 100 Euro Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'EUR €100',
      sheetCount: 100,
      visualVolume: '€10,000',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '110mm x 55mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these 100 Euro Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All 100 Euro Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the 100 Euro Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-eur-200',
    slug: '200-euro-prop-banknotes',
    primaryKeyword: '200 euro prop money',
    secondaryKeywords: ["200 euro prop notes","euro prop money","prop money euro realistic","prop money full print","eur prop banknotes"],
    name: '200 Euro Prop Banknotes',
    subtitle: 'Realistic 200 Euro style prop notes for European-themed scenes',
    price: 99,
    originalPrice: 149,
    category: 'eur',
    categoryLabel: 'Euros (EUR)',
    denomination: 'EUR €200',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_200_Euro_Prop_Banknotes_5fc3a2e1.jfif',
    description: 'Realistic 200 Euro Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for 200 Euro Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The 200 Euro Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our 200 Euro Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the 200 Euro Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, 200 Euro Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'EUR €200',
      sheetCount: 100,
      visualVolume: '€20,000',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '112mm x 56mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these 200 Euro Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All 200 Euro Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the 200 Euro Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-eur-500',
    slug: '500-euro-prop-banknotes',
    primaryKeyword: 'prop money full print',
    secondaryKeywords: ["500 euro prop notes","500 euro prop money","euro prop money","prop money euro realistic","eur prop banknotes"],
    name: '500 Euro Prop Banknotes',
    subtitle: 'Realistic 500 Euro style prop notes for European-themed scenes',
    price: 99,
    originalPrice: 149,
    category: 'eur',
    categoryLabel: 'Euros (EUR)',
    denomination: 'EUR €500',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_500_Euro_Prop_Banknotes_d0671e47.jfif',
    description: 'Realistic 500 Euro Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for 500 Euro Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The 500 Euro Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our 500 Euro Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the 500 Euro Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, 500 Euro Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'EUR €500',
      sheetCount: 100,
      visualVolume: '€50,000',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '115mm x 58mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these 500 Euro Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All 500 Euro Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the 500 Euro Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-nzd-5',
    slug: '5-new-zealand-dollars-prop-banknotes',
    name: '$5 New Zealand Dollars Prop Banknotes',
    subtitle: 'Realistic $5 NZD style prop notes for production use',
    price: 99,
    originalPrice: 149,
    category: 'nzd',
    categoryLabel: 'New Zealand Dollars (NZD)',
    denomination: 'NZD $5',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_5_New_Zealand_Dollars_Prop_Banknotes_9f6159c0.jfif',
    description: 'Realistic $5 New Zealand Dollars Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for $5 New Zealand Dollars Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The $5 New Zealand Dollars Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our $5 New Zealand Dollars Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the $5 New Zealand Dollars Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, $5 New Zealand Dollars Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'NZD $5',
      sheetCount: 100,
      visualVolume: '$500 NZD on-spec value',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '102mm x 44mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these $5 New Zealand Dollars Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All $5 New Zealand Dollars Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the $5 New Zealand Dollars Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-nzd-10',
    slug: '10-new-zealand-dollars-prop-banknotes',
    name: '$10 New Zealand Dollars Prop Banknotes',
    subtitle: 'Realistic $10 NZD style prop notes for production use',
    price: 99,
    originalPrice: 149,
    category: 'nzd',
    categoryLabel: 'New Zealand Dollars (NZD)',
    denomination: 'NZD $10',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_10_New_Zealand_Dollars_Prop_Banknotes_f3ce880e.jfif',
    description: 'Realistic $10 New Zealand Dollars Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for $10 New Zealand Dollars Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The $10 New Zealand Dollars Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our $10 New Zealand Dollars Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the $10 New Zealand Dollars Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, $10 New Zealand Dollars Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'NZD $10',
      sheetCount: 100,
      visualVolume: '$1,000 NZD on-spec value',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '105mm x 45mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these $10 New Zealand Dollars Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All $10 New Zealand Dollars Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the $10 New Zealand Dollars Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-nzd-20',
    slug: '20-new-zealand-dollars-prop-banknotes',
    name: '$20 New Zealand Dollars Prop Banknotes',
    subtitle: 'Realistic $20 NZD style prop notes for production use',
    price: 99,
    originalPrice: 149,
    category: 'nzd',
    categoryLabel: 'New Zealand Dollars (NZD)',
    denomination: 'NZD $20',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_20_New_Zealand_Dollars_Prop_Banknotes_1ad76bbd.jfif',
    description: 'Realistic $20 New Zealand Dollars Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for $20 New Zealand Dollars Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The $20 New Zealand Dollars Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our $20 New Zealand Dollars Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the $20 New Zealand Dollars Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, $20 New Zealand Dollars Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'NZD $20',
      sheetCount: 100,
      visualVolume: '$2,000 NZD on-spec value',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '108mm x 46mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these $20 New Zealand Dollars Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All $20 New Zealand Dollars Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the $20 New Zealand Dollars Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-nzd-50',
    slug: '50-new-zealand-dollars-prop-banknotes',
    name: '$50 New Zealand Dollars Prop Banknotes',
    subtitle: 'Realistic $50 NZD style prop notes for production use',
    price: 99,
    originalPrice: 149,
    category: 'nzd',
    categoryLabel: 'New Zealand Dollars (NZD)',
    denomination: 'NZD $50',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_50_New_Zealand_Dollars_Prop_Banknotes_8c2a86d6.jfif',
    description: 'Realistic $50 New Zealand Dollars Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for $50 New Zealand Dollars Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The $50 New Zealand Dollars Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our $50 New Zealand Dollars Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the $50 New Zealand Dollars Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, $50 New Zealand Dollars Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'NZD $50',
      sheetCount: 100,
      visualVolume: '$5,000 NZD on-spec value',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '110mm x 47mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these $50 New Zealand Dollars Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All $50 New Zealand Dollars Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the $50 New Zealand Dollars Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
  {
    id: 'apm-nzd-100',
    slug: '100-new-zealand-dollars-prop-banknotes',
    name: '$100 New Zealand Dollars Prop Banknotes',
    subtitle: 'Realistic $100 NZD style prop notes for production use',
    price: 99,
    originalPrice: 149,
    category: 'nzd',
    categoryLabel: 'New Zealand Dollars (NZD)',
    denomination: 'NZD $100',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/_100_New_Zealand_Dollars_Prop_Banknotes_4f1d2793.jfif',
    description: 'Realistic $100 New Zealand Dollars Prop Banknotes for international film and theatrical productions.',
    longDescription: "## Professional Cinematic Design & On-Set Realism for $100 New Zealand Dollars Prop Banknotes\n\nWhen producing high-stakes feature films, gripping television crime dramas, high-energy music videos, or professional theatrical stage productions, visual authenticity is paramount. The $100 New Zealand Dollars Prop Banknotes collection from Australia Prop Money provides industry-standard prop currency designed to meet the exacting demands of professional prop masters, directors, and camera operators. Manufactured in Geelong North, Victoria, these prop banknotes deliver unmatched visual weight, crisp color reproduction, and authentic physical handling required to elevate your production value from amateur to blockbuster quality.\n\n### Camera Response & Low-Glare Matte Handling\n\nOne of the greatest challenges on professional film and photography sets is unwanted light reflection. Standard commercial paper and glossy finishes create harsh glare under high-powered Arri, RED, or Sony cinema lighting, instantly revealing prop currency as fake on screen. Our $100 New Zealand Dollars Prop Banknotes notes are printed on specialized low-glare matte prop stock engineered specifically to diffuse studio lighting naturally. Whether captured in tight macro close-ups during cash-counting montages or wide-angle fanned arrays in rapid-fire cash drops, these banknotes maintain realistic shadow depth, surface texture, and optical fidelity without distracting hot-spots or camera flare.\n\n### Double-Sided Printing & Stack Visual Volume\n\nEvery banknote in the $100 New Zealand Dollars Prop Banknotes lineup features meticulous full-color, double-sided offset printing. Unlike cheap novelty items that leave the reverse side blank or monochrome, our prop notes replicate the exact intricate guilloche patterns, typography, and color gradients on both faces. Banded into standard 100-note stacks with professional currency strapping, each stack delivers an authentic visual mass and on-screen value. This ensures that when actors thumb through stacks, fan out bills, or toss bricks across a table, the visual presentation remains 100% convincing to the viewer.\n\n### International Production & Genre Versatility\n\nWhether your script calls for international co-productions set across global financial hubs, cartel heists, undercover sting operations, or luxury lifestyle music videos, $100 New Zealand Dollars Prop Banknotes provides the ideal visual prop. Designed to precise dimensional standards while retaining clear artistic distinctions, these notes integrate seamlessly into briefcases, bank teller drawers, automated teller machine dispensers, and heist bags. Production crews across Australia and around the world rely on our consistent quality and rapid dispatch from our Victorian logistics hub.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines, the Crimes (Currency) Act 1981, and international central bank regulations, all prop currency manufactured and supplied by Australia Prop Money is strictly intended for creative, theatrical, educational, and training use. Each banknote bears prominent, approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY' / 'NOT LEGAL TENDER') and is crafted outside legal tender dimensions where required. Using prop money as real currency is illegal under Australian law and subject to severe criminal penalties. Directors, producers, and prop masters are responsible for ensuring lawful handling and retrieval of all prop materials post-production.",
    inStock: true,
    stockCount: 40,
    specs: {
      denomination: 'NZD $100',
      sheetCount: 100,
      visualVolume: '$10,000 NZD on-spec value',
      scaleRatio: '72% scale',
      finish: 'Premium weighted prop paper',
      doubleSided: true,
      markings: 'FOR MOTION PICTURE USE ONLY - NOT LEGAL TENDER',
      dimensions: '112mm x 48mm'
    },
    features: ['Authentic regional design', 'Premium weighted prop paper', 'Dual-sided print', 'RBA & Central Bank compliant'],
    filmUseCases: ['International co-productions', 'Wallet stuffing', 'Crime thriller sequences'],
    faqs: [
    {
        "q": "Are these $100 New Zealand Dollars Prop Banknotes prop banknotes legal tender in Australia or internationally?",
        "a": "No. All $100 New Zealand Dollars Prop Banknotes prop banknotes are strictly for motion picture, theatrical, photography, educational, and training use. They cannot be used as legal tender."
    },
    {
        "q": "Do these prop notes comply with RBA guidelines and the Crimes (Currency) Act 1981?",
        "a": "Yes. Our prop currency strictly adheres to Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, featuring clear 'FOR MOTION PICTURE USE ONLY' markings."
    },
    {
        "q": "What is the dispatch speed from your Geelong North, Victoria warehouse?",
        "a": "All orders placed before 2 PM AEST dispatch same business day from our Geelong North, VIC warehouse via StarTrack Express or AusPost."
    },
    {
        "q": "Are the $100 New Zealand Dollars Prop Banknotes prop notes printed on both sides?",
        "a": "Yes, every banknote features high-resolution full-color double-sided offset printing replicating authentic currency styling."
    },
    {
        "q": "How many notes are included in each standard prop stack?",
        "a": "Each standard stack contains 100 individually counted prop banknotes securely banded with professional currency strapping paper."
    },
    {
        "q": "Do these notes create glare under professional studio lighting?",
        "a": "No. We use specialized low-glare matte prop paper engineered specifically to eliminate camera flash and studio lighting glare."
    },
    {
        "q": "Can these prop banknotes be used in feature films and high-end music videos?",
        "a": "Absolutely. They are trusted by professional prop masters and directors across Australia and worldwide for high-impact scenes."
    },
    {
        "q": "What business documentation is provided with my order?",
        "a": "Every order includes a formal Australian tax invoice with our ABN issued instantly for your production accounting and expense records."
    },
    {
        "q": "What is your return and exchange policy on production supplies?",
        "a": "We offer a 30-day merchant return guarantee on all unopened and unused production supplies in original packaging."
    },
    {
        "q": "Are bulk wholesale packages available for major feature film heists?",
        "a": "Yes, we offer bulk bricks and banded bundle configurations with tiered volume discounts for major feature films and studio productions."
    }
]
  },
// Stacks & Briefcases
  {
    id: 'apm-heist-briefcase',
    slug: 'heist-briefcase-bundle-100k',
    name: '1 Million Australian Dollars Prop Briefcase',
    subtitle: '$1,000,000 visual fill / 100 stacks + tactical aluminum case',
    price: 4890,
    originalPrice: 5490,
    category: 'bulk-aud',
    categoryLabel: 'Australian Dollars',
    denomination: 'Mixed',
    useCases: ['film-tv', 'events'],
    badge: 'Premium',
    image: '/images/prop_heist_briefcase_white_1795801763884.jpg',
    description: '$1,000,000 visual fill comprising 100 banded stacks packed inside a lockable tactical aluminum production briefcase.',
    longDescription: 'The ultimate turnkey visual centerpiece for major film heist sequences, corporate thriller vaults, and high-stakes drama. Contains 100 tightly banded stacks of prop notes nestled inside custom die-cut foam within a heavy-duty lockable aluminum hardcase.',
    inStock: true,
    stockCount: 12,
    specs: { denomination: 'Mixed Stacks', sheetCount: 10000, visualVolume: '$1,000,000 visual fill / 100 stacks + tactical case', scaleRatio: '72% scale', finish: 'Full production grade bundle', doubleSided: true, markings: 'FOR MOTION PICTURE USE ONLY', dimensions: '55cm x 40cm x 18cm' },
    features: ['100 banded prop stacks', 'Heavy-duty tactical aluminum case', 'Custom die-cut foam interior'], filmUseCases: ['Ransom exchange scenes', 'Major vault robberies', 'Feature film finales']
  },
  {
    id: 'apm-half-brick',
    slug: 'music-video-half-brick-500-notes',
    name: 'Half Million Australian Dollars Prop',
    subtitle: '$500,000 visual mass / 50 stacks',
    price: 2450,
    originalPrice: 2990,
    category: 'bulk-aud',
    categoryLabel: 'Australian Dollars',
    denomination: '$100',
    useCases: ['film-tv', 'photography', 'events'],
    badge: 'Best Value',
    image: '/images/prop_aud_100_white_1795801732504.jpg',
    description: '$500,000 visual mass comprising 50 professional banded stacks bundled securely for high-volume cinematic impact.',
    longDescription: 'Delivers massive visual volume for cash drops, club throwing scenes, and safe deposits. Features 50 separate 100-note banded stacks meticulously printed on matte non-glare paper.',
    inStock: true, stockCount: 19,
    specs: { denomination: '$100 AUD', sheetCount: 5000, visualVolume: '$500,000 visual mass / 50 stacks', scaleRatio: '72% scale', finish: 'Matte non-glare paper', doubleSided: true, markings: 'FOR MOTION PICTURE USE ONLY', dimensions: '114mm x 47mm x 25cm' },
    features: ['50 separate 100-note banded stacks', 'Heavy-duty master currency strapping'], filmUseCases: ['Hip-hop music videos', 'Casino vault scenes', 'Crime syndicate drops']
  },

  {
    id: 'apm-csv-collector-case',
    slug: 'limited-edition-collector-case',
    name: 'Limited Edition Collector Case',
    subtitle: 'Numbered collector presentation case with full prop note set',
    price: 156.00,
    originalPrice: 189.00,
    category: 'accessories',
    categoryLabel: 'Accessories & Equipment',
    denomination: 'Accessory',
    useCases: ['film-tv', 'photography', 'events'],
    badge: 'Premium',
    image: '/assets/aistudio/Limited_Edition_Collector_Case_05c4f961.jpg',
    description: 'Numbered case, full note set, custom velvet-lined interior tray for secure storage and presentation.',
    longDescription: "## Professional Studio Equipment & Workflow Optimization for Limited Edition Collector Case\n\nWhen orchestrating professional film shoots, high-energy music videos, theatrical stage productions, and immersive live events, dependable gear and accessories are just as critical as the prop currency itself. The Limited Edition Collector Case from Australia Prop Money is engineered to meet rigorous commercial standards, offering flawless reliability, intuitive operation, and authentic on-screen presence. Dispatched rapidly from our Geelong North, Victoria warehouse, this professional-grade equipment ensures your production crew operates seamlessly from setup to wrap.\n\n### Set, Stage, Event & Retail Workflow Use Cases\n\nWhether dressing an intricate bank vault set for a feature film, orchestrating a high-velocity cash blaster sequence for a hip-hop music video, or managing cash handling workflows for retail mockups and corporate training events, Limited Edition Collector Case delivers exceptional performance. Designed for fast deployment and intuitive handling by prop masters, actors, and event coordinators alike, it integrates effortlessly into fast-paced production schedules without missing a beat.\n\n### Professional Operation Tips & Best Practices\n\nTo maximize performance and longevity on set:\n- **For Bill Counters & Equipment:** Utilize count-only (CNT) mode when counting prop banknotes to avoid denomination sensor mismatches with non-legal-tender prop stock. Ensure hoppers are loaded with properly fanned, uncreased stacks to prevent feeding jams.\n- **For Money Guns & Blasters:** Always load flat, uncreased prop notes. Fan stacks slightly before inserting into the hopper chamber to ensure smooth, high-velocity rapid-fire dispersion during stage or music video performances.\n- **For Storage & Display Cases:** Keep acrylic and aluminum display cases free of dust using microfiber cloths to maintain crystal-clear visibility under intense studio lighting.\n\n### Geelong North, Victoria Dispatch & Production Support\n\nAustralia Prop Money operates out of Geelong North, VIC, providing express courier dispatch across Australia and international freight options. Every piece of equipment is thoroughly inspected prior to dispatch and backed by our Australian production support guarantee.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, all equipment and accessories are designed exclusively for handling prop currency, training notes, and simulated cash workflows. Props and currency used in conjunction with this equipment must strictly bear approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY').",
        inStock: true,
    stockCount: 15,
    specs: { denomination: 'Full Set Storage', sheetCount: 100, visualVolume: 'Complete Note Set Tray', scaleRatio: 'Standard Scale', finish: 'Brushed Aluminum & Velvet', doubleSided: true, markings: 'Numbered Limited Edition', dimensions: '38cm x 28cm x 10cm' },
    features: ['Individually numbered metal plaque', 'Plush velvet-lined interior', 'Reinforced corner guards'],
    filmUseCases: ['Director production gifts', 'Prop master archival storage', 'VIP presentation'],
      
    faqs: [
    {
        "q": "What are the primary use cases for Limited Edition Collector Case?",
        "a": "It is engineered for professional film sets, music video productions, theatrical stage shows, and high-impact live events."
    },
    {
        "q": "Where is this equipment dispatched from?",
        "a": "All orders dispatch rapidly from our Geelong North, Victoria warehouse via StarTrack or AusPost Express."
    },
    {
        "q": "Does this item come with an Australian warranty and support?",
        "a": "Yes, all equipment is backed by our Australian production support guarantee and 30-day merchant return policy."
    },
    {
        "q": "How should bill counters be operated with prop money?",
        "a": "We recommend using count-only (CNT) mode to tally total sheet count efficiently without triggering counterfeit sensor errors."
    },
    {
        "q": "Are money guns compatible with standard 100-note prop stacks?",
        "a": "Yes, money guns are designed to hold and discharge standard-sized prop currency stacks smoothly."
    },
    {
        "q": "Is an Australian power plug supplied with electronic equipment?",
        "a": "Yes, all powered units are supplied with standard 3-pin Australian plugs or universal multi-region adapters."
    },
    {
        "q": "Are these accessories compliant with RBA and Crimes Act guidelines?",
        "a": "Yes. All equipment is intended strictly for handling prop currency and training media in compliance with Australian regulations."
    },
    {
        "q": "What tax invoice documentation is provided?",
        "a": "Every purchase includes a formal Australian tax invoice displaying our ABN for business accounting."
    },
    {
        "q": "What is the return policy if equipment is damaged in transit?",
        "a": "We provide full replacement or refund coverage for any transit-damaged or faulty equipment reported within 30 days."
    },
    {
        "q": "Can I request expedited express shipping to capital cities?",
        "a": "Yes, express overnight courier options are available at checkout for urgent production deadlines."
    }
]
  },
  {
    id: 'apm-csv-counter-display',
    slug: 'prop-money-counter-display-only',
    name: 'Prop Money Counter (Display Only)',
    subtitle: 'Non-functional realistic display prop counter for background set dressing',
    price: 72.95,
    originalPrice: 89.00,
    category: 'accessories',
    categoryLabel: 'Accessories & Equipment',
    denomination: 'Equipment',
    useCases: ['film-tv', 'photography'],
    badge: 'Popular',
    image: '/assets/aistudio/Prop_Money_Counter__Display_Only__12fa74fb.jpg',
    description: 'Non-functional display prop currency counter designed specifically for background set dressing and silent film scenes.',
    longDescription: "## Professional Studio Equipment & Workflow Optimization for Prop Money Counter (Display Only)\n\nWhen orchestrating professional film shoots, high-energy music videos, theatrical stage productions, and immersive live events, dependable gear and accessories are just as critical as the prop currency itself. The Prop Money Counter (Display Only) from Australia Prop Money is engineered to meet rigorous commercial standards, offering flawless reliability, intuitive operation, and authentic on-screen presence. Dispatched rapidly from our Geelong North, Victoria warehouse, this professional-grade equipment ensures your production crew operates seamlessly from setup to wrap.\n\n### Set, Stage, Event & Retail Workflow Use Cases\n\nWhether dressing an intricate bank vault set for a feature film, orchestrating a high-velocity cash blaster sequence for a hip-hop music video, or managing cash handling workflows for retail mockups and corporate training events, Prop Money Counter (Display Only) delivers exceptional performance. Designed for fast deployment and intuitive handling by prop masters, actors, and event coordinators alike, it integrates effortlessly into fast-paced production schedules without missing a beat.\n\n### Professional Operation Tips & Best Practices\n\nTo maximize performance and longevity on set:\n- **For Bill Counters & Equipment:** Utilize count-only (CNT) mode when counting prop banknotes to avoid denomination sensor mismatches with non-legal-tender prop stock. Ensure hoppers are loaded with properly fanned, uncreased stacks to prevent feeding jams.\n- **For Money Guns & Blasters:** Always load flat, uncreased prop notes. Fan stacks slightly before inserting into the hopper chamber to ensure smooth, high-velocity rapid-fire dispersion during stage or music video performances.\n- **For Storage & Display Cases:** Keep acrylic and aluminum display cases free of dust using microfiber cloths to maintain crystal-clear visibility under intense studio lighting.\n\n### Geelong North, Victoria Dispatch & Production Support\n\nAustralia Prop Money operates out of Geelong North, VIC, providing express courier dispatch across Australia and international freight options. Every piece of equipment is thoroughly inspected prior to dispatch and backed by our Australian production support guarantee.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, all equipment and accessories are designed exclusively for handling prop currency, training notes, and simulated cash workflows. Props and currency used in conjunction with this equipment must strictly bear approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY').",
        inStock: true,
    stockCount: 30,
    specs: { denomination: 'Display Only', sheetCount: 0, visualVolume: 'Visual Background Prop', scaleRatio: '1:1 Scale', finish: 'Matte Charcoal Housing', doubleSided: false, markings: 'Non-Functional Prop', dimensions: '25cm x 24cm x 20cm' },
    features: ['Silent non-motorized background prop', 'Lightweight durable shell', 'Realistic LED display mockup'],
    filmUseCases: ['Silent background bank teller scenes', 'Office desk set dressing'],
      
    faqs: [
    {
        "q": "What are the primary use cases for Prop Money Counter (Display Only)?",
        "a": "It is engineered for professional film sets, music video productions, theatrical stage shows, and high-impact live events."
    },
    {
        "q": "Where is this equipment dispatched from?",
        "a": "All orders dispatch rapidly from our Geelong North, Victoria warehouse via StarTrack or AusPost Express."
    },
    {
        "q": "Does this item come with an Australian warranty and support?",
        "a": "Yes, all equipment is backed by our Australian production support guarantee and 30-day merchant return policy."
    },
    {
        "q": "How should bill counters be operated with prop money?",
        "a": "We recommend using count-only (CNT) mode to tally total sheet count efficiently without triggering counterfeit sensor errors."
    },
    {
        "q": "Are money guns compatible with standard 100-note prop stacks?",
        "a": "Yes, money guns are designed to hold and discharge standard-sized prop currency stacks smoothly."
    },
    {
        "q": "Is an Australian power plug supplied with electronic equipment?",
        "a": "Yes, all powered units are supplied with standard 3-pin Australian plugs or universal multi-region adapters."
    },
    {
        "q": "Are these accessories compliant with RBA and Crimes Act guidelines?",
        "a": "Yes. All equipment is intended strictly for handling prop currency and training media in compliance with Australian regulations."
    },
    {
        "q": "What tax invoice documentation is provided?",
        "a": "Every purchase includes a formal Australian tax invoice displaying our ABN for business accounting."
    },
    {
        "q": "What is the return policy if equipment is damaged in transit?",
        "a": "We provide full replacement or refund coverage for any transit-damaged or faulty equipment reported within 30 days."
    },
    {
        "q": "Can I request expedited express shipping to capital cities?",
        "a": "Yes, express overnight courier options are available at checkout for urgent production deadlines."
    }
]
  },
  {
    id: 'apm-csv-supreme-gun',
    slug: 'supreme-style-money-gun',
    name: 'Supreme Style Money Gun',
    subtitle: 'Iconic streetwear aesthetic high-velocity cash blaster',
    price: 300.00,
    originalPrice: 350.00,
    category: 'accessories',
    categoryLabel: 'Accessories & Equipment',
    denomination: 'Accessory',
    useCases: ['film-tv', 'events', 'photography'],
    badge: 'Top Seller',
    image: '/assets/aistudio/Supreme_Style_Money_Gun_4497bef8.jpg',
    description: 'Streetwear-inspired high-velocity cash blaster for high-energy music videos and luxury parties.',
    longDescription: "## Professional Studio Equipment & Workflow Optimization for Supreme Style Money Gun\n\nWhen orchestrating professional film shoots, high-energy music videos, theatrical stage productions, and immersive live events, dependable gear and accessories are just as critical as the prop currency itself. The Supreme Style Money Gun from Australia Prop Money is engineered to meet rigorous commercial standards, offering flawless reliability, intuitive operation, and authentic on-screen presence. Dispatched rapidly from our Geelong North, Victoria warehouse, this professional-grade equipment ensures your production crew operates seamlessly from setup to wrap.\n\n### Set, Stage, Event & Retail Workflow Use Cases\n\nWhether dressing an intricate bank vault set for a feature film, orchestrating a high-velocity cash blaster sequence for a hip-hop music video, or managing cash handling workflows for retail mockups and corporate training events, Supreme Style Money Gun delivers exceptional performance. Designed for fast deployment and intuitive handling by prop masters, actors, and event coordinators alike, it integrates effortlessly into fast-paced production schedules without missing a beat.\n\n### Professional Operation Tips & Best Practices\n\nTo maximize performance and longevity on set:\n- **For Bill Counters & Equipment:** Utilize count-only (CNT) mode when counting prop banknotes to avoid denomination sensor mismatches with non-legal-tender prop stock. Ensure hoppers are loaded with properly fanned, uncreased stacks to prevent feeding jams.\n- **For Money Guns & Blasters:** Always load flat, uncreased prop notes. Fan stacks slightly before inserting into the hopper chamber to ensure smooth, high-velocity rapid-fire dispersion during stage or music video performances.\n- **For Storage & Display Cases:** Keep acrylic and aluminum display cases free of dust using microfiber cloths to maintain crystal-clear visibility under intense studio lighting.\n\n### Geelong North, Victoria Dispatch & Production Support\n\nAustralia Prop Money operates out of Geelong North, VIC, providing express courier dispatch across Australia and international freight options. Every piece of equipment is thoroughly inspected prior to dispatch and backed by our Australian production support guarantee.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, all equipment and accessories are designed exclusively for handling prop currency, training notes, and simulated cash workflows. Props and currency used in conjunction with this equipment must strictly bear approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY').",
        inStock: true,
    stockCount: 20,
    specs: { denomination: 'Universal Prop Compatibility', sheetCount: 100, visualVolume: 'Rapid-fire dispersion', scaleRatio: 'Standard Scale', finish: 'Gloss Red & White', doubleSided: true, markings: 'Streetwear Edition', dimensions: '19cm x 8cm x 16cm' },
    features: ['Signature vibrant red finish', 'High-speed motor feed', 'Holds 100 notes'],
    filmUseCases: ['Hip-hop music videos', 'VIP club events'],
      
    faqs: [
    {
        "q": "What are the primary use cases for Supreme Style Money Gun?",
        "a": "It is engineered for professional film sets, music video productions, theatrical stage shows, and high-impact live events."
    },
    {
        "q": "Where is this equipment dispatched from?",
        "a": "All orders dispatch rapidly from our Geelong North, Victoria warehouse via StarTrack or AusPost Express."
    },
    {
        "q": "Does this item come with an Australian warranty and support?",
        "a": "Yes, all equipment is backed by our Australian production support guarantee and 30-day merchant return policy."
    },
    {
        "q": "How should bill counters be operated with prop money?",
        "a": "We recommend using count-only (CNT) mode to tally total sheet count efficiently without triggering counterfeit sensor errors."
    },
    {
        "q": "Are money guns compatible with standard 100-note prop stacks?",
        "a": "Yes, money guns are designed to hold and discharge standard-sized prop currency stacks smoothly."
    },
    {
        "q": "Is an Australian power plug supplied with electronic equipment?",
        "a": "Yes, all powered units are supplied with standard 3-pin Australian plugs or universal multi-region adapters."
    },
    {
        "q": "Are these accessories compliant with RBA and Crimes Act guidelines?",
        "a": "Yes. All equipment is intended strictly for handling prop currency and training media in compliance with Australian regulations."
    },
    {
        "q": "What tax invoice documentation is provided?",
        "a": "Every purchase includes a formal Australian tax invoice displaying our ABN for business accounting."
    },
    {
        "q": "What is the return policy if equipment is damaged in transit?",
        "a": "We provide full replacement or refund coverage for any transit-damaged or faulty equipment reported within 30 days."
    },
    {
        "q": "Can I request expedited express shipping to capital cities?",
        "a": "Yes, express overnight courier options are available at checkout for urgent production deadlines."
    }
]
  },
  {
    id: 'apm-csv-money-gun-device',
    slug: 'money-gun-device-refillable',
    name: 'Money Gun (Device, Refillable)',
    subtitle: 'Standard refillable cash blaster for stage and events',
    price: 25.95,
    originalPrice: 35.00,
    category: 'accessories',
    categoryLabel: 'Accessories & Equipment',
    denomination: 'Accessory',
    useCases: ['film-tv', 'events'],
    badge: 'Best Value',
    image: '/assets/aistudio/Money_Gun__Device__Refillable__19babe16.jpg',
    description: 'Standard refillable cash blaster for stage productions, music videos, and party events.',
    longDescription: "## Professional Studio Equipment & Workflow Optimization for Money Gun (Device, Refillable)\n\nWhen orchestrating professional film shoots, high-energy music videos, theatrical stage productions, and immersive live events, dependable gear and accessories are just as critical as the prop currency itself. The Money Gun (Device, Refillable) from Australia Prop Money is engineered to meet rigorous commercial standards, offering flawless reliability, intuitive operation, and authentic on-screen presence. Dispatched rapidly from our Geelong North, Victoria warehouse, this professional-grade equipment ensures your production crew operates seamlessly from setup to wrap.\n\n### Set, Stage, Event & Retail Workflow Use Cases\n\nWhether dressing an intricate bank vault set for a feature film, orchestrating a high-velocity cash blaster sequence for a hip-hop music video, or managing cash handling workflows for retail mockups and corporate training events, Money Gun (Device, Refillable) delivers exceptional performance. Designed for fast deployment and intuitive handling by prop masters, actors, and event coordinators alike, it integrates effortlessly into fast-paced production schedules without missing a beat.\n\n### Professional Operation Tips & Best Practices\n\nTo maximize performance and longevity on set:\n- **For Bill Counters & Equipment:** Utilize count-only (CNT) mode when counting prop banknotes to avoid denomination sensor mismatches with non-legal-tender prop stock. Ensure hoppers are loaded with properly fanned, uncreased stacks to prevent feeding jams.\n- **For Money Guns & Blasters:** Always load flat, uncreased prop notes. Fan stacks slightly before inserting into the hopper chamber to ensure smooth, high-velocity rapid-fire dispersion during stage or music video performances.\n- **For Storage & Display Cases:** Keep acrylic and aluminum display cases free of dust using microfiber cloths to maintain crystal-clear visibility under intense studio lighting.\n\n### Geelong North, Victoria Dispatch & Production Support\n\nAustralia Prop Money operates out of Geelong North, VIC, providing express courier dispatch across Australia and international freight options. Every piece of equipment is thoroughly inspected prior to dispatch and backed by our Australian production support guarantee.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, all equipment and accessories are designed exclusively for handling prop currency, training notes, and simulated cash workflows. Props and currency used in conjunction with this equipment must strictly bear approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY').",
        inStock: true,
    stockCount: 40,
    specs: { denomination: 'Universal', sheetCount: 100, visualVolume: '15 notes/sec', scaleRatio: 'Standard', finish: 'Matte Blue ABS', doubleSided: true, markings: 'Standard Edition', dimensions: '19cm x 8cm x 16cm' },
    features: ['Lightweight ABS housing', 'Smooth trigger action'],
    filmUseCases: ['Party scenes', 'Stage effect drops'],
      
    faqs: [
    {
        "q": "What are the primary use cases for Money Gun (Device, Refillable)?",
        "a": "It is engineered for professional film sets, music video productions, theatrical stage shows, and high-impact live events."
    },
    {
        "q": "Where is this equipment dispatched from?",
        "a": "All orders dispatch rapidly from our Geelong North, Victoria warehouse via StarTrack or AusPost Express."
    },
    {
        "q": "Does this item come with an Australian warranty and support?",
        "a": "Yes, all equipment is backed by our Australian production support guarantee and 30-day merchant return policy."
    },
    {
        "q": "How should bill counters be operated with prop money?",
        "a": "We recommend using count-only (CNT) mode to tally total sheet count efficiently without triggering counterfeit sensor errors."
    },
    {
        "q": "Are money guns compatible with standard 100-note prop stacks?",
        "a": "Yes, money guns are designed to hold and discharge standard-sized prop currency stacks smoothly."
    },
    {
        "q": "Is an Australian power plug supplied with electronic equipment?",
        "a": "Yes, all powered units are supplied with standard 3-pin Australian plugs or universal multi-region adapters."
    },
    {
        "q": "Are these accessories compliant with RBA and Crimes Act guidelines?",
        "a": "Yes. All equipment is intended strictly for handling prop currency and training media in compliance with Australian regulations."
    },
    {
        "q": "What tax invoice documentation is provided?",
        "a": "Every purchase includes a formal Australian tax invoice displaying our ABN for business accounting."
    },
    {
        "q": "What is the return policy if equipment is damaged in transit?",
        "a": "We provide full replacement or refund coverage for any transit-damaged or faulty equipment reported within 30 days."
    },
    {
        "q": "Can I request expedited express shipping to capital cities?",
        "a": "Yes, express overnight courier options are available at checkout for urgent production deadlines."
    }
]
  },
  {
    id: 'apm-csv-display-case-acrylic',
    slug: 'prop-money-display-case-acrylic',
    name: 'Prop Money Display Case (Acrylic)',
    subtitle: 'Crystal clear acrylic protective display case for stacked prop currency',
    price: 28.95,
    originalPrice: 36.00,
    category: 'accessories',
    categoryLabel: 'Accessories & Equipment',
    denomination: 'Accessory',
    useCases: ['film-tv', 'photography', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/Prop_Money_Display_Case__Acrylic__bed2b8e9.jpg',
    description: 'Crystal clear acrylic protective display case for stacked prop currency and collector bricks.',
    longDescription: "## Professional Studio Equipment & Workflow Optimization for Prop Money Display Case (Acrylic)\n\nWhen orchestrating professional film shoots, high-energy music videos, theatrical stage productions, and immersive live events, dependable gear and accessories are just as critical as the prop currency itself. The Prop Money Display Case (Acrylic) from Australia Prop Money is engineered to meet rigorous commercial standards, offering flawless reliability, intuitive operation, and authentic on-screen presence. Dispatched rapidly from our Geelong North, Victoria warehouse, this professional-grade equipment ensures your production crew operates seamlessly from setup to wrap.\n\n### Set, Stage, Event & Retail Workflow Use Cases\n\nWhether dressing an intricate bank vault set for a feature film, orchestrating a high-velocity cash blaster sequence for a hip-hop music video, or managing cash handling workflows for retail mockups and corporate training events, Prop Money Display Case (Acrylic) delivers exceptional performance. Designed for fast deployment and intuitive handling by prop masters, actors, and event coordinators alike, it integrates effortlessly into fast-paced production schedules without missing a beat.\n\n### Professional Operation Tips & Best Practices\n\nTo maximize performance and longevity on set:\n- **For Bill Counters & Equipment:** Utilize count-only (CNT) mode when counting prop banknotes to avoid denomination sensor mismatches with non-legal-tender prop stock. Ensure hoppers are loaded with properly fanned, uncreased stacks to prevent feeding jams.\n- **For Money Guns & Blasters:** Always load flat, uncreased prop notes. Fan stacks slightly before inserting into the hopper chamber to ensure smooth, high-velocity rapid-fire dispersion during stage or music video performances.\n- **For Storage & Display Cases:** Keep acrylic and aluminum display cases free of dust using microfiber cloths to maintain crystal-clear visibility under intense studio lighting.\n\n### Geelong North, Victoria Dispatch & Production Support\n\nAustralia Prop Money operates out of Geelong North, VIC, providing express courier dispatch across Australia and international freight options. Every piece of equipment is thoroughly inspected prior to dispatch and backed by our Australian production support guarantee.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, all equipment and accessories are designed exclusively for handling prop currency, training notes, and simulated cash workflows. Props and currency used in conjunction with this equipment must strictly bear approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY').",
        inStock: true,
    stockCount: 35,
    specs: { denomination: 'Stack Protector', sheetCount: 100, visualVolume: '1 Standard Brick', scaleRatio: 'Standard', finish: 'Clear UV Acrylic', doubleSided: false, markings: 'Display Case', dimensions: '16cm x 8cm x 8cm' },
    features: ['UV-resistant clear acrylic', 'Magnetic secure lid'],
    filmUseCases: ['Studio showcases', 'Exhibition displays'],
      
    faqs: [
    {
        "q": "What are the primary use cases for Prop Money Display Case (Acrylic)?",
        "a": "It is engineered for professional film sets, music video productions, theatrical stage shows, and high-impact live events."
    },
    {
        "q": "Where is this equipment dispatched from?",
        "a": "All orders dispatch rapidly from our Geelong North, Victoria warehouse via StarTrack or AusPost Express."
    },
    {
        "q": "Does this item come with an Australian warranty and support?",
        "a": "Yes, all equipment is backed by our Australian production support guarantee and 30-day merchant return policy."
    },
    {
        "q": "How should bill counters be operated with prop money?",
        "a": "We recommend using count-only (CNT) mode to tally total sheet count efficiently without triggering counterfeit sensor errors."
    },
    {
        "q": "Are money guns compatible with standard 100-note prop stacks?",
        "a": "Yes, money guns are designed to hold and discharge standard-sized prop currency stacks smoothly."
    },
    {
        "q": "Is an Australian power plug supplied with electronic equipment?",
        "a": "Yes, all powered units are supplied with standard 3-pin Australian plugs or universal multi-region adapters."
    },
    {
        "q": "Are these accessories compliant with RBA and Crimes Act guidelines?",
        "a": "Yes. All equipment is intended strictly for handling prop currency and training media in compliance with Australian regulations."
    },
    {
        "q": "What tax invoice documentation is provided?",
        "a": "Every purchase includes a formal Australian tax invoice displaying our ABN for business accounting."
    },
    {
        "q": "What is the return policy if equipment is damaged in transit?",
        "a": "We provide full replacement or refund coverage for any transit-damaged or faulty equipment reported within 30 days."
    },
    {
        "q": "Can I request expedited express shipping to capital cities?",
        "a": "Yes, express overnight courier options are available at checkout for urgent production deadlines."
    }
]
  },
  {
    id: 'apm-csv-currency-bands',
    slug: 'currency-bands-pack-50',
    name: 'Currency Bands (Pack of 50)',
    subtitle: 'Professional self-sealing paper currency strapping bands',
    price: 7.95,
    originalPrice: 12.00,
    category: 'accessories',
    categoryLabel: 'Accessories & Equipment',
    denomination: 'Accessory',
    useCases: ['film-tv', 'photography', 'events'],
    badge: 'Best Value',
    image: '/assets/aistudio/Currency_Bands__Pack_of_50__67bfa768.jpg',
    description: 'Professional self-sealing paper currency strapping bands for bundling prop stacks and film briefs.',
    longDescription: "## Professional Studio Equipment & Workflow Optimization for Currency Bands (Pack of 50)\n\nWhen orchestrating professional film shoots, high-energy music videos, theatrical stage productions, and immersive live events, dependable gear and accessories are just as critical as the prop currency itself. The Currency Bands (Pack of 50) from Australia Prop Money is engineered to meet rigorous commercial standards, offering flawless reliability, intuitive operation, and authentic on-screen presence. Dispatched rapidly from our Geelong North, Victoria warehouse, this professional-grade equipment ensures your production crew operates seamlessly from setup to wrap.\n\n### Set, Stage, Event & Retail Workflow Use Cases\n\nWhether dressing an intricate bank vault set for a feature film, orchestrating a high-velocity cash blaster sequence for a hip-hop music video, or managing cash handling workflows for retail mockups and corporate training events, Currency Bands (Pack of 50) delivers exceptional performance. Designed for fast deployment and intuitive handling by prop masters, actors, and event coordinators alike, it integrates effortlessly into fast-paced production schedules without missing a beat.\n\n### Professional Operation Tips & Best Practices\n\nTo maximize performance and longevity on set:\n- **For Bill Counters & Equipment:** Utilize count-only (CNT) mode when counting prop banknotes to avoid denomination sensor mismatches with non-legal-tender prop stock. Ensure hoppers are loaded with properly fanned, uncreased stacks to prevent feeding jams.\n- **For Money Guns & Blasters:** Always load flat, uncreased prop notes. Fan stacks slightly before inserting into the hopper chamber to ensure smooth, high-velocity rapid-fire dispersion during stage or music video performances.\n- **For Storage & Display Cases:** Keep acrylic and aluminum display cases free of dust using microfiber cloths to maintain crystal-clear visibility under intense studio lighting.\n\n### Geelong North, Victoria Dispatch & Production Support\n\nAustralia Prop Money operates out of Geelong North, VIC, providing express courier dispatch across Australia and international freight options. Every piece of equipment is thoroughly inspected prior to dispatch and backed by our Australian production support guarantee.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, all equipment and accessories are designed exclusively for handling prop currency, training notes, and simulated cash workflows. Props and currency used in conjunction with this equipment must strictly bear approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY').",
        inStock: true,
    stockCount: 100,
    specs: { denomination: 'Strapping Bands', sheetCount: 50, visualVolume: '50 Straps', scaleRatio: 'Standard', finish: 'Kraft Paper', doubleSided: false, markings: 'Bank Strap Standard', dimensions: '19cm x 3cm' },
    features: ['Self-sealing adhesive ends', 'Standard bank coloration'],
    filmUseCases: ['Stack bundling', 'Bank vault prop prep'],
      
    faqs: [
    {
        "q": "What are the primary use cases for Currency Bands (Pack of 50)?",
        "a": "It is engineered for professional film sets, music video productions, theatrical stage shows, and high-impact live events."
    },
    {
        "q": "Where is this equipment dispatched from?",
        "a": "All orders dispatch rapidly from our Geelong North, Victoria warehouse via StarTrack or AusPost Express."
    },
    {
        "q": "Does this item come with an Australian warranty and support?",
        "a": "Yes, all equipment is backed by our Australian production support guarantee and 30-day merchant return policy."
    },
    {
        "q": "How should bill counters be operated with prop money?",
        "a": "We recommend using count-only (CNT) mode to tally total sheet count efficiently without triggering counterfeit sensor errors."
    },
    {
        "q": "Are money guns compatible with standard 100-note prop stacks?",
        "a": "Yes, money guns are designed to hold and discharge standard-sized prop currency stacks smoothly."
    },
    {
        "q": "Is an Australian power plug supplied with electronic equipment?",
        "a": "Yes, all powered units are supplied with standard 3-pin Australian plugs or universal multi-region adapters."
    },
    {
        "q": "Are these accessories compliant with RBA and Crimes Act guidelines?",
        "a": "Yes. All equipment is intended strictly for handling prop currency and training media in compliance with Australian regulations."
    },
    {
        "q": "What tax invoice documentation is provided?",
        "a": "Every purchase includes a formal Australian tax invoice displaying our ABN for business accounting."
    },
    {
        "q": "What is the return policy if equipment is damaged in transit?",
        "a": "We provide full replacement or refund coverage for any transit-damaged or faulty equipment reported within 30 days."
    },
    {
        "q": "Can I request expedited express shipping to capital cities?",
        "a": "Yes, express overnight courier options are available at checkout for urgent production deadlines."
    }
]
  },
  {
    id: 'apm-csv-ww-counter-1',
    slug: 'money-counter-mixed-denomination-auto-bill-counter',
    name: 'Money Counter Mixed Denomination Auto Bill Counter',
    subtitle: 'Multi-currency value count with CIS/UV/MG/IR counterfeit detection',
    price: 390.37,
    originalPrice: 450.00,
    category: 'accessories',
    categoryLabel: 'Accessories & Equipment',
    denomination: 'Equipment',
    useCases: ['film-tv', 'educational'],
    badge: 'Top Seller',
    image: '/assets/aistudio/Money_Counter_Mixed_Denomination_Auto_Bill_Counter_f8c2fcf6.jpg',
    additionalImages: ['/assets/aistudio/Money_Counter_Mixed_Denomination_Auto_Bill_Counter_1_88eef191.jpg'],
    description: 'Advanced mixed denomination auto bill counter with dual-screen display and full CIS/UV/MG/IR detection.',
    longDescription: "## Professional Studio Equipment & Workflow Optimization for Money Counter Mixed Denomination Auto Bill Counter\n\nWhen orchestrating professional film shoots, high-energy music videos, theatrical stage productions, and immersive live events, dependable gear and accessories are just as critical as the prop currency itself. The Money Counter Mixed Denomination Auto Bill Counter from Australia Prop Money is engineered to meet rigorous commercial standards, offering flawless reliability, intuitive operation, and authentic on-screen presence. Dispatched rapidly from our Geelong North, Victoria warehouse, this professional-grade equipment ensures your production crew operates seamlessly from setup to wrap.\n\n### Set, Stage, Event & Retail Workflow Use Cases\n\nWhether dressing an intricate bank vault set for a feature film, orchestrating a high-velocity cash blaster sequence for a hip-hop music video, or managing cash handling workflows for retail mockups and corporate training events, Money Counter Mixed Denomination Auto Bill Counter delivers exceptional performance. Designed for fast deployment and intuitive handling by prop masters, actors, and event coordinators alike, it integrates effortlessly into fast-paced production schedules without missing a beat.\n\n### Professional Operation Tips & Best Practices\n\nTo maximize performance and longevity on set:\n- **For Bill Counters & Equipment:** Utilize count-only (CNT) mode when counting prop banknotes to avoid denomination sensor mismatches with non-legal-tender prop stock. Ensure hoppers are loaded with properly fanned, uncreased stacks to prevent feeding jams.\n- **For Money Guns & Blasters:** Always load flat, uncreased prop notes. Fan stacks slightly before inserting into the hopper chamber to ensure smooth, high-velocity rapid-fire dispersion during stage or music video performances.\n- **For Storage & Display Cases:** Keep acrylic and aluminum display cases free of dust using microfiber cloths to maintain crystal-clear visibility under intense studio lighting.\n\n### Geelong North, Victoria Dispatch & Production Support\n\nAustralia Prop Money operates out of Geelong North, VIC, providing express courier dispatch across Australia and international freight options. Every piece of equipment is thoroughly inspected prior to dispatch and backed by our Australian production support guarantee.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, all equipment and accessories are designed exclusively for handling prop currency, training notes, and simulated cash workflows. Props and currency used in conjunction with this equipment must strictly bear approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY').",
        inStock: true,
    stockCount: 10,
    specs: { denomination: 'Multi-Currency', sheetCount: 500, visualVolume: '1,200 notes/min', scaleRatio: 'Commercial', finish: 'Matte Dark Slate', doubleSided: true, markings: 'Pro Counter Series', dimensions: '26cm x 24cm x 24cm' },
    features: ['Dual CIS scanning', 'Multi-currency value counting', 'Dual-screen display'],
    filmUseCases: ['Bank vault scenes', 'Cash counting rooms'],
      
    faqs: [
    {
        "q": "What are the primary use cases for Money Counter Mixed Denomination Auto Bill Counter?",
        "a": "It is engineered for professional film sets, music video productions, theatrical stage shows, and high-impact live events."
    },
    {
        "q": "Where is this equipment dispatched from?",
        "a": "All orders dispatch rapidly from our Geelong North, Victoria warehouse via StarTrack or AusPost Express."
    },
    {
        "q": "Does this item come with an Australian warranty and support?",
        "a": "Yes, all equipment is backed by our Australian production support guarantee and 30-day merchant return policy."
    },
    {
        "q": "How should bill counters be operated with prop money?",
        "a": "We recommend using count-only (CNT) mode to tally total sheet count efficiently without triggering counterfeit sensor errors."
    },
    {
        "q": "Are money guns compatible with standard 100-note prop stacks?",
        "a": "Yes, money guns are designed to hold and discharge standard-sized prop currency stacks smoothly."
    },
    {
        "q": "Is an Australian power plug supplied with electronic equipment?",
        "a": "Yes, all powered units are supplied with standard 3-pin Australian plugs or universal multi-region adapters."
    },
    {
        "q": "Are these accessories compliant with RBA and Crimes Act guidelines?",
        "a": "Yes. All equipment is intended strictly for handling prop currency and training media in compliance with Australian regulations."
    },
    {
        "q": "What tax invoice documentation is provided?",
        "a": "Every purchase includes a formal Australian tax invoice displaying our ABN for business accounting."
    },
    {
        "q": "What is the return policy if equipment is damaged in transit?",
        "a": "We provide full replacement or refund coverage for any transit-damaged or faulty equipment reported within 30 days."
    },
    {
        "q": "Can I request expedited express shipping to capital cities?",
        "a": "Yes, express overnight courier options are available at checkout for urgent production deadlines."
    }
]
  },
  {
    id: 'apm-csv-ww-hotemax-1',
    slug: 'hotemax-portable-money-counter-usd-euros',
    name: 'HoteMax Portable Money Counter and Currency Detector',
    subtitle: 'Compact currency detector for USD, Euros and international notes',
    price: 214.49,
    originalPrice: 260.00,
    category: 'accessories',
    categoryLabel: 'Accessories & Equipment',
    denomination: 'Equipment',
    useCases: ['film-tv', 'photography'],
    badge: 'Popular',
    image: '/assets/aistudio/HoteMax_Portable_Money_Counter_and_Currency_Detector_89ba447b.jpg',
    additionalImages: [
      '/assets/aistudio/HoteMax_Portable_Money_Counter_and_Currency_Detector1_d08d0adc.jpg',
      '/assets/aistudio/HoteMax_Portable_Money_Counter_and_Currency_Detector2_153513d1.jpg'
    ],
    description: 'Portable currency counter and detector optimized for international productions and travel.',
    longDescription: "## Professional Studio Equipment & Workflow Optimization for HoteMax Portable Money Counter and Currency Detector\n\nWhen orchestrating professional film shoots, high-energy music videos, theatrical stage productions, and immersive live events, dependable gear and accessories are just as critical as the prop currency itself. The HoteMax Portable Money Counter and Currency Detector from Australia Prop Money is engineered to meet rigorous commercial standards, offering flawless reliability, intuitive operation, and authentic on-screen presence. Dispatched rapidly from our Geelong North, Victoria warehouse, this professional-grade equipment ensures your production crew operates seamlessly from setup to wrap.\n\n### Set, Stage, Event & Retail Workflow Use Cases\n\nWhether dressing an intricate bank vault set for a feature film, orchestrating a high-velocity cash blaster sequence for a hip-hop music video, or managing cash handling workflows for retail mockups and corporate training events, HoteMax Portable Money Counter and Currency Detector delivers exceptional performance. Designed for fast deployment and intuitive handling by prop masters, actors, and event coordinators alike, it integrates effortlessly into fast-paced production schedules without missing a beat.\n\n### Professional Operation Tips & Best Practices\n\nTo maximize performance and longevity on set:\n- **For Bill Counters & Equipment:** Utilize count-only (CNT) mode when counting prop banknotes to avoid denomination sensor mismatches with non-legal-tender prop stock. Ensure hoppers are loaded with properly fanned, uncreased stacks to prevent feeding jams.\n- **For Money Guns & Blasters:** Always load flat, uncreased prop notes. Fan stacks slightly before inserting into the hopper chamber to ensure smooth, high-velocity rapid-fire dispersion during stage or music video performances.\n- **For Storage & Display Cases:** Keep acrylic and aluminum display cases free of dust using microfiber cloths to maintain crystal-clear visibility under intense studio lighting.\n\n### Geelong North, Victoria Dispatch & Production Support\n\nAustralia Prop Money operates out of Geelong North, VIC, providing express courier dispatch across Australia and international freight options. Every piece of equipment is thoroughly inspected prior to dispatch and backed by our Australian production support guarantee.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, all equipment and accessories are designed exclusively for handling prop currency, training notes, and simulated cash workflows. Props and currency used in conjunction with this equipment must strictly bear approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY').",
        inStock: true,
    stockCount: 14,
    specs: { denomination: 'International', sheetCount: 300, visualVolume: '1,000 notes/min', scaleRatio: 'Portable', finish: 'Charcoal Grey', doubleSided: true, markings: 'HoteMax Series', dimensions: '22cm x 20cm x 15cm' },
    features: ['Portable form factor', 'UV detection sensors'],
    filmUseCases: ['Location shoots', 'Travel scenes'],
      
    faqs: [
    {
        "q": "What are the primary use cases for HoteMax Portable Money Counter and Currency Detector?",
        "a": "It is engineered for professional film sets, music video productions, theatrical stage shows, and high-impact live events."
    },
    {
        "q": "Where is this equipment dispatched from?",
        "a": "All orders dispatch rapidly from our Geelong North, Victoria warehouse via StarTrack or AusPost Express."
    },
    {
        "q": "Does this item come with an Australian warranty and support?",
        "a": "Yes, all equipment is backed by our Australian production support guarantee and 30-day merchant return policy."
    },
    {
        "q": "How should bill counters be operated with prop money?",
        "a": "We recommend using count-only (CNT) mode to tally total sheet count efficiently without triggering counterfeit sensor errors."
    },
    {
        "q": "Are money guns compatible with standard 100-note prop stacks?",
        "a": "Yes, money guns are designed to hold and discharge standard-sized prop currency stacks smoothly."
    },
    {
        "q": "Is an Australian power plug supplied with electronic equipment?",
        "a": "Yes, all powered units are supplied with standard 3-pin Australian plugs or universal multi-region adapters."
    },
    {
        "q": "Are these accessories compliant with RBA and Crimes Act guidelines?",
        "a": "Yes. All equipment is intended strictly for handling prop currency and training media in compliance with Australian regulations."
    },
    {
        "q": "What tax invoice documentation is provided?",
        "a": "Every purchase includes a formal Australian tax invoice displaying our ABN for business accounting."
    },
    {
        "q": "What is the return policy if equipment is damaged in transit?",
        "a": "We provide full replacement or refund coverage for any transit-damaged or faulty equipment reported within 30 days."
    },
    {
        "q": "Can I request expedited express shipping to capital cities?",
        "a": "Yes, express overnight courier options are available at checkout for urgent production deadlines."
    }
]
  },
  {
    id: 'apm-csv-ww-hotemax-2',
    slug: 'hotemax-multi-currency-money-counter-au-plug',
    name: 'HoteMax Multi-Currency Money Counter with MG UV IR Detection',
    subtitle: 'Equipped with Australian plug and multi-sensor counterfeit detection',
    price: 262.89,
    originalPrice: 310.00,
    category: 'accessories',
    categoryLabel: 'Accessories & Equipment',
    denomination: 'Equipment',
    useCases: ['film-tv', 'educational'],
    badge: 'Popular',
    image: '/assets/aistudio/HoteMax_Multi-Currency_Money_Counter_with_MG_UV_IR_Detection_be1c6db6.jpg',
    additionalImages: [
      '/assets/aistudio/HoteMax_Multi-Currency_Money_Counter_with_MG_UV_IR_Detection1_ce2d5aa7.jpg',
      '/assets/aistudio/HoteMax_Multi-Currency_Money_Counter_with_MG_UV_IR_Detection2_5c5aa4ff.jpg',
      '/assets/aistudio/HoteMax_Multi-Currency_Money_Counter_with_MG_UV_IR_Detection3_9cd40866.jpg',
      '/assets/aistudio/HoteMax_Multi-Currency_Money_Counter_with_MG_UV_IR_Detection4_d04b133b.jpg'
    ],
    description: 'Multi-currency money counter equipped with MG, UV, IR detection and standard Australian power plug.',
    longDescription: "## Professional Studio Equipment & Workflow Optimization for HoteMax Multi-Currency Money Counter with MG UV IR Detection\n\nWhen orchestrating professional film shoots, high-energy music videos, theatrical stage productions, and immersive live events, dependable gear and accessories are just as critical as the prop currency itself. The HoteMax Multi-Currency Money Counter with MG UV IR Detection from Australia Prop Money is engineered to meet rigorous commercial standards, offering flawless reliability, intuitive operation, and authentic on-screen presence. Dispatched rapidly from our Geelong North, Victoria warehouse, this professional-grade equipment ensures your production crew operates seamlessly from setup to wrap.\n\n### Set, Stage, Event & Retail Workflow Use Cases\n\nWhether dressing an intricate bank vault set for a feature film, orchestrating a high-velocity cash blaster sequence for a hip-hop music video, or managing cash handling workflows for retail mockups and corporate training events, HoteMax Multi-Currency Money Counter with MG UV IR Detection delivers exceptional performance. Designed for fast deployment and intuitive handling by prop masters, actors, and event coordinators alike, it integrates effortlessly into fast-paced production schedules without missing a beat.\n\n### Professional Operation Tips & Best Practices\n\nTo maximize performance and longevity on set:\n- **For Bill Counters & Equipment:** Utilize count-only (CNT) mode when counting prop banknotes to avoid denomination sensor mismatches with non-legal-tender prop stock. Ensure hoppers are loaded with properly fanned, uncreased stacks to prevent feeding jams.\n- **For Money Guns & Blasters:** Always load flat, uncreased prop notes. Fan stacks slightly before inserting into the hopper chamber to ensure smooth, high-velocity rapid-fire dispersion during stage or music video performances.\n- **For Storage & Display Cases:** Keep acrylic and aluminum display cases free of dust using microfiber cloths to maintain crystal-clear visibility under intense studio lighting.\n\n### Geelong North, Victoria Dispatch & Production Support\n\nAustralia Prop Money operates out of Geelong North, VIC, providing express courier dispatch across Australia and international freight options. Every piece of equipment is thoroughly inspected prior to dispatch and backed by our Australian production support guarantee.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, all equipment and accessories are designed exclusively for handling prop currency, training notes, and simulated cash workflows. Props and currency used in conjunction with this equipment must strictly bear approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY').",
        inStock: true,
    stockCount: 16,
    specs: { denomination: 'AUD / Multi', sheetCount: 400, visualVolume: '1,000 notes/min', scaleRatio: 'Commercial', finish: 'Office Grey', doubleSided: true, markings: 'HoteMax Pro', dimensions: '25cm x 24cm x 18cm' },
    features: ['Australian plug included', 'MG/UV/IR sensors'],
    filmUseCases: ['Australian office sets', 'Cash office scenes'],
      
    faqs: [
    {
        "q": "What are the primary use cases for HoteMax Multi-Currency Money Counter with MG UV IR Detection?",
        "a": "It is engineered for professional film sets, music video productions, theatrical stage shows, and high-impact live events."
    },
    {
        "q": "Where is this equipment dispatched from?",
        "a": "All orders dispatch rapidly from our Geelong North, Victoria warehouse via StarTrack or AusPost Express."
    },
    {
        "q": "Does this item come with an Australian warranty and support?",
        "a": "Yes, all equipment is backed by our Australian production support guarantee and 30-day merchant return policy."
    },
    {
        "q": "How should bill counters be operated with prop money?",
        "a": "We recommend using count-only (CNT) mode to tally total sheet count efficiently without triggering counterfeit sensor errors."
    },
    {
        "q": "Are money guns compatible with standard 100-note prop stacks?",
        "a": "Yes, money guns are designed to hold and discharge standard-sized prop currency stacks smoothly."
    },
    {
        "q": "Is an Australian power plug supplied with electronic equipment?",
        "a": "Yes, all powered units are supplied with standard 3-pin Australian plugs or universal multi-region adapters."
    },
    {
        "q": "Are these accessories compliant with RBA and Crimes Act guidelines?",
        "a": "Yes. All equipment is intended strictly for handling prop currency and training media in compliance with Australian regulations."
    },
    {
        "q": "What tax invoice documentation is provided?",
        "a": "Every purchase includes a formal Australian tax invoice displaying our ABN for business accounting."
    },
    {
        "q": "What is the return policy if equipment is damaged in transit?",
        "a": "We provide full replacement or refund coverage for any transit-damaged or faulty equipment reported within 30 days."
    },
    {
        "q": "Can I request expedited express shipping to capital cities?",
        "a": "Yes, express overnight courier options are available at checkout for urgent production deadlines."
    }
]
  },
  {
    id: 'apm-csv-ww-ratiotec',
    slug: 'ratiotec-digital-coin-note-money-counter-scales',
    name: 'Ratiotec Digital Coin Note Money Counter Currency Scales',
    subtitle: 'German engineered high-precision currency scale and counter',
    price: 551.31,
    originalPrice: 650.00,
    category: 'accessories',
    categoryLabel: 'Accessories & Equipment',
    denomination: 'Equipment',
    useCases: ['film-tv', 'educational'],
    badge: 'Premium',
    image: '/assets/aistudio/Ratiotec_Digital_Coin_Note_Money_Counter_Currency_Scales_09689ca7.jpg',
    additionalImages: [
      '/assets/aistudio/Ratiotec_Digital_Coin_Note_Money_Counter_Currency_Scales1_57f669fb.jpg',
      '/assets/aistudio/Ratiotec_Digital_Coin_Note_Money_Counter_Currency_Scales2_f885f124.jpg',
      '/assets/aistudio/Ratiotec_Digital_Coin_Note_Money_Counter_Currency_Scales3_b55eee23.jpg',
      '/assets/aistudio/Ratiotec_Digital_Coin_Note_Money_Counter_Currency_Scales4_9dbf1327.jpg',
      '/assets/aistudio/Ratiotec_Digital_Coin_Note_Money_Counter_Currency_Scales5_bfc378c5.jpg',
      '/assets/aistudio/Ratiotec_Digital_Coin_Note_Money_Counter_Currency_Scales6_0ac7506d.jpg',
      '/assets/aistudio/Ratiotec_Digital_Coin_Note_Money_Counter_Currency_Scales7_d95de9f0.jpg'
    ],
    description: 'German-engineered high-precision currency scale and banknote counter for professional cash handling.',
    longDescription: "## Professional Studio Equipment & Workflow Optimization for Ratiotec Digital Coin Note Money Counter Currency Scales\n\nWhen orchestrating professional film shoots, high-energy music videos, theatrical stage productions, and immersive live events, dependable gear and accessories are just as critical as the prop currency itself. The Ratiotec Digital Coin Note Money Counter Currency Scales from Australia Prop Money is engineered to meet rigorous commercial standards, offering flawless reliability, intuitive operation, and authentic on-screen presence. Dispatched rapidly from our Geelong North, Victoria warehouse, this professional-grade equipment ensures your production crew operates seamlessly from setup to wrap.\n\n### Set, Stage, Event & Retail Workflow Use Cases\n\nWhether dressing an intricate bank vault set for a feature film, orchestrating a high-velocity cash blaster sequence for a hip-hop music video, or managing cash handling workflows for retail mockups and corporate training events, Ratiotec Digital Coin Note Money Counter Currency Scales delivers exceptional performance. Designed for fast deployment and intuitive handling by prop masters, actors, and event coordinators alike, it integrates effortlessly into fast-paced production schedules without missing a beat.\n\n### Professional Operation Tips & Best Practices\n\nTo maximize performance and longevity on set:\n- **For Bill Counters & Equipment:** Utilize count-only (CNT) mode when counting prop banknotes to avoid denomination sensor mismatches with non-legal-tender prop stock. Ensure hoppers are loaded with properly fanned, uncreased stacks to prevent feeding jams.\n- **For Money Guns & Blasters:** Always load flat, uncreased prop notes. Fan stacks slightly before inserting into the hopper chamber to ensure smooth, high-velocity rapid-fire dispersion during stage or music video performances.\n- **For Storage & Display Cases:** Keep acrylic and aluminum display cases free of dust using microfiber cloths to maintain crystal-clear visibility under intense studio lighting.\n\n### Geelong North, Victoria Dispatch & Production Support\n\nAustralia Prop Money operates out of Geelong North, VIC, providing express courier dispatch across Australia and international freight options. Every piece of equipment is thoroughly inspected prior to dispatch and backed by our Australian production support guarantee.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, all equipment and accessories are designed exclusively for handling prop currency, training notes, and simulated cash workflows. Props and currency used in conjunction with this equipment must strictly bear approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY').",
        inStock: true,
    stockCount: 8,
    specs: { denomination: 'Universal Scale', sheetCount: 1000, visualVolume: 'Full drawer weighing', scaleRatio: 'German Precision', finish: 'Brushed Charcoal', doubleSided: true, markings: 'Ratiotec Germany', dimensions: '30cm x 25cm x 12cm' },
    features: ['German engineering precision', 'Weighs coins and notes', 'Backlit LCD display'],
    filmUseCases: ['Bank audit scenes', 'High-end retail backoffice'],
      
    faqs: [
    {
        "q": "What are the primary use cases for Ratiotec Digital Coin Note Money Counter Currency Scales?",
        "a": "It is engineered for professional film sets, music video productions, theatrical stage shows, and high-impact live events."
    },
    {
        "q": "Where is this equipment dispatched from?",
        "a": "All orders dispatch rapidly from our Geelong North, Victoria warehouse via StarTrack or AusPost Express."
    },
    {
        "q": "Does this item come with an Australian warranty and support?",
        "a": "Yes, all equipment is backed by our Australian production support guarantee and 30-day merchant return policy."
    },
    {
        "q": "How should bill counters be operated with prop money?",
        "a": "We recommend using count-only (CNT) mode to tally total sheet count efficiently without triggering counterfeit sensor errors."
    },
    {
        "q": "Are money guns compatible with standard 100-note prop stacks?",
        "a": "Yes, money guns are designed to hold and discharge standard-sized prop currency stacks smoothly."
    },
    {
        "q": "Is an Australian power plug supplied with electronic equipment?",
        "a": "Yes, all powered units are supplied with standard 3-pin Australian plugs or universal multi-region adapters."
    },
    {
        "q": "Are these accessories compliant with RBA and Crimes Act guidelines?",
        "a": "Yes. All equipment is intended strictly for handling prop currency and training media in compliance with Australian regulations."
    },
    {
        "q": "What tax invoice documentation is provided?",
        "a": "Every purchase includes a formal Australian tax invoice displaying our ABN for business accounting."
    },
    {
        "q": "What is the return policy if equipment is damaged in transit?",
        "a": "We provide full replacement or refund coverage for any transit-damaged or faulty equipment reported within 30 days."
    },
    {
        "q": "Can I request expedited express shipping to capital cities?",
        "a": "Yes, express overnight courier options are available at checkout for urgent production deadlines."
    }
]
  },
  {
    id: 'apm-csv-ww-dual-cis',
    slug: 'dual-cis-money-counter-14-currency',
    name: 'Dual CIS Money Counter, 14-Currency Mixed Value Counting',
    subtitle: '3.5-inch TFT display with 2CIS/UV/MG/IR/MT detection & serial reading',
    price: 799.99,
    originalPrice: 899.00,
    category: 'accessories',
    categoryLabel: 'Accessories & Equipment',
    denomination: 'Equipment',
    useCases: ['film-tv', 'educational'],
    badge: 'Premium',
    image: '/assets/aistudio/Dual_CIS_Money_Counter__14-Currency_Mixed_Value_Counting_41e220fa.jpg',
    additionalImages: [
      '/assets/aistudio/Dual_CIS_Money_Counter__14-Currency_Mixed_Value_Counting1_b84404dc.jpg',
      '/assets/aistudio/Dual_CIS_Money_Counter__14-Currency_Mixed_Value_Counting2_a711f1a3.jpg',
      '/assets/aistudio/Dual_CIS_Money_Counter__14-Currency_Mixed_Value_Counting3_8729152e.jpg',
      '/assets/aistudio/Dual_CIS_Money_Counter__14-Currency_Mixed_Value_Counting4_704a4c08.jpg',
      '/assets/aistudio/Dual_CIS_Money_Counter__14-Currency_Mixed_Value_Counting5_c1eb6cda.jpg',
      '/assets/aistudio/Dual_CIS_Money_Counter__14-Currency_Mixed_Value_Counting6_88110ecc.jpg',
      '/assets/aistudio/Dual_CIS_Money_Counter__14-Currency_Mixed_Value_Counting7_e1909107.jpg'
    ],
    description: 'Flagship dual-CIS 14-currency mixed value counter with 3.5-inch TFT display and serial number reading.',
    longDescription: "## Professional Studio Equipment & Workflow Optimization for Dual CIS Money Counter, 14-Currency Mixed Value Counting\n\nWhen orchestrating professional film shoots, high-energy music videos, theatrical stage productions, and immersive live events, dependable gear and accessories are just as critical as the prop currency itself. The Dual CIS Money Counter, 14-Currency Mixed Value Counting from Australia Prop Money is engineered to meet rigorous commercial standards, offering flawless reliability, intuitive operation, and authentic on-screen presence. Dispatched rapidly from our Geelong North, Victoria warehouse, this professional-grade equipment ensures your production crew operates seamlessly from setup to wrap.\n\n### Set, Stage, Event & Retail Workflow Use Cases\n\nWhether dressing an intricate bank vault set for a feature film, orchestrating a high-velocity cash blaster sequence for a hip-hop music video, or managing cash handling workflows for retail mockups and corporate training events, Dual CIS Money Counter, 14-Currency Mixed Value Counting delivers exceptional performance. Designed for fast deployment and intuitive handling by prop masters, actors, and event coordinators alike, it integrates effortlessly into fast-paced production schedules without missing a beat.\n\n### Professional Operation Tips & Best Practices\n\nTo maximize performance and longevity on set:\n- **For Bill Counters & Equipment:** Utilize count-only (CNT) mode when counting prop banknotes to avoid denomination sensor mismatches with non-legal-tender prop stock. Ensure hoppers are loaded with properly fanned, uncreased stacks to prevent feeding jams.\n- **For Money Guns & Blasters:** Always load flat, uncreased prop notes. Fan stacks slightly before inserting into the hopper chamber to ensure smooth, high-velocity rapid-fire dispersion during stage or music video performances.\n- **For Storage & Display Cases:** Keep acrylic and aluminum display cases free of dust using microfiber cloths to maintain crystal-clear visibility under intense studio lighting.\n\n### Geelong North, Victoria Dispatch & Production Support\n\nAustralia Prop Money operates out of Geelong North, VIC, providing express courier dispatch across Australia and international freight options. Every piece of equipment is thoroughly inspected prior to dispatch and backed by our Australian production support guarantee.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, all equipment and accessories are designed exclusively for handling prop currency, training notes, and simulated cash workflows. Props and currency used in conjunction with this equipment must strictly bear approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY').",
        inStock: true,
    stockCount: 6,
    specs: { denomination: 'Multi-Currency 14 Profiles', sheetCount: 1000, visualVolume: '1,500 notes/min', scaleRatio: 'Bank Flagship', finish: 'Executive Obsidian Black', doubleSided: true, markings: 'Flagship Series', dimensions: '28cm x 26cm x 27cm' },
    features: ['3.5-inch full color TFT display', 'Serial number OCR reading', '14 currency profiles'],
    filmUseCases: ['Central bank vault sequences', 'High security crime thriller scenes'],
      
    faqs: [
    {
        "q": "What are the primary use cases for Dual CIS Money Counter, 14-Currency Mixed Value Counting?",
        "a": "It is engineered for professional film sets, music video productions, theatrical stage shows, and high-impact live events."
    },
    {
        "q": "Where is this equipment dispatched from?",
        "a": "All orders dispatch rapidly from our Geelong North, Victoria warehouse via StarTrack or AusPost Express."
    },
    {
        "q": "Does this item come with an Australian warranty and support?",
        "a": "Yes, all equipment is backed by our Australian production support guarantee and 30-day merchant return policy."
    },
    {
        "q": "How should bill counters be operated with prop money?",
        "a": "We recommend using count-only (CNT) mode to tally total sheet count efficiently without triggering counterfeit sensor errors."
    },
    {
        "q": "Are money guns compatible with standard 100-note prop stacks?",
        "a": "Yes, money guns are designed to hold and discharge standard-sized prop currency stacks smoothly."
    },
    {
        "q": "Is an Australian power plug supplied with electronic equipment?",
        "a": "Yes, all powered units are supplied with standard 3-pin Australian plugs or universal multi-region adapters."
    },
    {
        "q": "Are these accessories compliant with RBA and Crimes Act guidelines?",
        "a": "Yes. All equipment is intended strictly for handling prop currency and training media in compliance with Australian regulations."
    },
    {
        "q": "What tax invoice documentation is provided?",
        "a": "Every purchase includes a formal Australian tax invoice displaying our ABN for business accounting."
    },
    {
        "q": "What is the return policy if equipment is damaged in transit?",
        "a": "We provide full replacement or refund coverage for any transit-damaged or faulty equipment reported within 30 days."
    },
    {
        "q": "Can I request expedited express shipping to capital cities?",
        "a": "Yes, express overnight courier options are available at checkout for urgent production deadlines."
    }
]
  },
  {
    id: 'apm-csv-ww-carla',
    slug: 'carla-home-money-counting-machine-uv',
    name: 'Carla Home Money Counting Machine with UV Detection',
    subtitle: 'Reliable business counter with ultraviolet counterfeit screening',
    price: 166.09,
    originalPrice: 199.00,
    category: 'accessories',
    categoryLabel: 'Accessories & Equipment',
    denomination: 'Equipment',
    useCases: ['film-tv', 'events'],
    badge: 'Popular',
    image: '/assets/aistudio/Carla_Home_Money_Counting_Machine_with_UV_Detection_3dfabc12.jpg',
    additionalImages: [
      '/assets/aistudio/Carla_Home_Money_Counting_Machine_with_UV_Detection1_6843901e.jpg',
      '/assets/aistudio/Carla_Home_Money_Counting_Machine_with_UV_Detection2_ac866094.jpg',
      '/assets/aistudio/Carla_Home_Money_Counting_Machine_with_UV_Detection3_92ac134b.jpg',
      '/assets/aistudio/Carla_Home_Money_Counting_Machine_with_UV_Detection4_850b60d8.jpg',
      '/assets/aistudio/Carla_Home_Money_Counting_Machine_with_UV_Detection5_db2c02fd.jpg',
      '/assets/aistudio/Carla_Home_Money_Counting_Machine_with_UV_Detection6_ac0f1d7a.jpg'
    ],
    description: 'Reliable Carla Home business banknote counter featuring ultraviolet detection and digital LED count display.',
    longDescription: "## Professional Studio Equipment & Workflow Optimization for Carla Home Money Counting Machine with UV Detection\n\nWhen orchestrating professional film shoots, high-energy music videos, theatrical stage productions, and immersive live events, dependable gear and accessories are just as critical as the prop currency itself. The Carla Home Money Counting Machine with UV Detection from Australia Prop Money is engineered to meet rigorous commercial standards, offering flawless reliability, intuitive operation, and authentic on-screen presence. Dispatched rapidly from our Geelong North, Victoria warehouse, this professional-grade equipment ensures your production crew operates seamlessly from setup to wrap.\n\n### Set, Stage, Event & Retail Workflow Use Cases\n\nWhether dressing an intricate bank vault set for a feature film, orchestrating a high-velocity cash blaster sequence for a hip-hop music video, or managing cash handling workflows for retail mockups and corporate training events, Carla Home Money Counting Machine with UV Detection delivers exceptional performance. Designed for fast deployment and intuitive handling by prop masters, actors, and event coordinators alike, it integrates effortlessly into fast-paced production schedules without missing a beat.\n\n### Professional Operation Tips & Best Practices\n\nTo maximize performance and longevity on set:\n- **For Bill Counters & Equipment:** Utilize count-only (CNT) mode when counting prop banknotes to avoid denomination sensor mismatches with non-legal-tender prop stock. Ensure hoppers are loaded with properly fanned, uncreased stacks to prevent feeding jams.\n- **For Money Guns & Blasters:** Always load flat, uncreased prop notes. Fan stacks slightly before inserting into the hopper chamber to ensure smooth, high-velocity rapid-fire dispersion during stage or music video performances.\n- **For Storage & Display Cases:** Keep acrylic and aluminum display cases free of dust using microfiber cloths to maintain crystal-clear visibility under intense studio lighting.\n\n### Geelong North, Victoria Dispatch & Production Support\n\nAustralia Prop Money operates out of Geelong North, VIC, providing express courier dispatch across Australia and international freight options. Every piece of equipment is thoroughly inspected prior to dispatch and backed by our Australian production support guarantee.\n\n### Non-Legal-Tender Compliance & Legal Framework\n\nIn strict accordance with the Reserve Bank of Australia (RBA) reproduction guidelines and the Crimes (Currency) Act 1981, all equipment and accessories are designed exclusively for handling prop currency, training notes, and simulated cash workflows. Props and currency used in conjunction with this equipment must strictly bear approved non-legal-tender markings ('FOR MOTION PICTURE USE ONLY').",
        inStock: true,
    stockCount: 18,
    specs: { denomination: 'Standard Currency', sheetCount: 300, visualVolume: '1,000 notes/min', scaleRatio: 'Commercial', finish: 'Office White & Grey', doubleSided: true, markings: 'Carla Home Series', dimensions: '25cm x 28cm x 17cm' },
    features: ['Ultraviolet UV detection', 'Digital LED count display', 'Batch and add functions'],
    filmUseCases: ['Small business store scenes', 'Office accounting set dressing'],
      
    faqs: [
    {
        "q": "What are the primary use cases for Carla Home Money Counting Machine with UV Detection?",
        "a": "It is engineered for professional film sets, music video productions, theatrical stage shows, and high-impact live events."
    },
    {
        "q": "Where is this equipment dispatched from?",
        "a": "All orders dispatch rapidly from our Geelong North, Victoria warehouse via StarTrack or AusPost Express."
    },
    {
        "q": "Does this item come with an Australian warranty and support?",
        "a": "Yes, all equipment is backed by our Australian production support guarantee and 30-day merchant return policy."
    },
    {
        "q": "How should bill counters be operated with prop money?",
        "a": "We recommend using count-only (CNT) mode to tally total sheet count efficiently without triggering counterfeit sensor errors."
    },
    {
        "q": "Are money guns compatible with standard 100-note prop stacks?",
        "a": "Yes, money guns are designed to hold and discharge standard-sized prop currency stacks smoothly."
    },
    {
        "q": "Is an Australian power plug supplied with electronic equipment?",
        "a": "Yes, all powered units are supplied with standard 3-pin Australian plugs or universal multi-region adapters."
    },
    {
        "q": "Are these accessories compliant with RBA and Crimes Act guidelines?",
        "a": "Yes. All equipment is intended strictly for handling prop currency and training media in compliance with Australian regulations."
    },
    {
        "q": "What tax invoice documentation is provided?",
        "a": "Every purchase includes a formal Australian tax invoice displaying our ABN for business accounting."
    },
    {
        "q": "What is the return policy if equipment is damaged in transit?",
        "a": "We provide full replacement or refund coverage for any transit-damaged or faulty equipment reported within 30 days."
    },
    {
        "q": "Can I request expedited express shipping to capital cities?",
        "a": "Yes, express overnight courier options are available at checkout for urgent production deadlines."
    }
]
  }
];

export interface PackageOption {
  id: string;
  noteCount: number;
  faceValue: number;
  formattedFaceValue: string;
  label: string;
  price: number;
  stackCount: number;
}


export function getPricePerStack(stackCount: number): number {
  if (stackCount <= 2) return 99;
  if (stackCount <= 4) return 89;
  if (stackCount <= 9) return 79;
  if (stackCount <= 19) return 69;
  if (stackCount <= 49) return 59;
  return 49;
}

export function getPackagesForProduct(product: Product): PackageOption[] {
  let denomVal = 100;
  const rawDenom = product.denomination || product.specs.denomination || '';
  const numMatch = rawDenom.match(/[\d.]+/);
  if (numMatch) {
    denomVal = parseFloat(numMatch[0]);
  }

  let symbol = "$";
  let code = product.categoryLabel.includes("USD") ? "USD" :
             product.categoryLabel.includes("GBP") ? "GBP" :
             product.categoryLabel.includes("EUR") ? "EUR" :
             product.categoryLabel.includes("CAD") ? "CAD" :
             product.categoryLabel.includes("NZD") ? "NZD" :
             product.categoryLabel.includes("KWD") ? "KWD" :
             product.categoryLabel.includes("CHF") ? "CHF" : "AUD";

  if (code === "GBP") symbol = "£";
  else if (code === "EUR") symbol = "€";

  const stackTiers = [
    { stacks: 1, noteCount: 100 },
    { stacks: 2, noteCount: 200 },
    { stacks: 3, noteCount: 300 },
    { stacks: 5, noteCount: 500 },
    { stacks: 10, noteCount: 1000 },
    { stacks: 20, noteCount: 2000 },
    { stacks: 50, noteCount: 5000 },
    { stacks: 100, noteCount: 10000 },
  ];

  return stackTiers.map(tier => {
    const pricePerStack = getPricePerStack(tier.stacks);
    const totalPrice = tier.stacks * pricePerStack;
    const faceVal = denomVal * tier.noteCount;
    const formattedFace = faceVal.toLocaleString("en-US", { maximumFractionDigits: 2 });
    const discountLabel = tier.stacks >= 50 ? " (-50%)" :
                          tier.stacks >= 20 ? " (-40%)" :
                          tier.stacks >= 10 ? " (-30%)" :
                          tier.stacks >= 5 ? " (-20%)" :
                          tier.stacks >= 3 ? " (-10%)" : " (Regular)";

    return {
      id: `${tier.stacks}-stacks`,
      noteCount: tier.noteCount,
      faceValue: faceVal,
      formattedFaceValue: formattedFace,
      label: `${tier.stacks} Stack${tier.stacks > 1 ? "s" : ""} (${tier.noteCount.toLocaleString()} Notes) — ${symbol}${formattedFace} ${code} Face Value [$${totalPrice.toLocaleString()}AUD]`,
      price: totalPrice,
      stackCount: tier.stacks,
    };
  });
}
