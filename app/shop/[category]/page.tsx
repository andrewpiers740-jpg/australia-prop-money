import type { Metadata } from 'next';
import { CATEGORIES, AUD_SUBCATEGORIES } from '@/src/data/products';
import CategoryClient from './CategoryClient';

const CATEGORY_KEYWORDS: Record<string, { primary: string; secondary: string[] }> = {
  'new-aud': { primary: 'australian polymer prop money', secondary: ['5 dollar prop money aud', 'prop money 10 dollar bills', 'prop money 20 dollar bills', 'prop money 50', 'prop money $100', 'prop money australia'] },
  'old-aud': { primary: 'realistic aged prop money', secondary: ['aged prop money', 'real aged prop money', 'prop money aged', 'old money props', 'vintage australian prop notes'] },
  'bulk-aud': { primary: '1 million dollars prop money', secondary: ['1 million dollars in prop money', 'bulk prop money', '100k prop money', 'heist prop money', 'prop money stacks'] },
  'usd': { primary: 'us dollar prop money', secondary: ['5 dollar prop money usd', '10 dollar prop money usd', 'prop us money', 'us prop money', 'prop money usd'] },
  'gbp': { primary: 'uk prop money', secondary: ['5 pound prop money gbp', '10 pound prop money gbp', 'prop british money', '100 pound uk prop notes', 'british pound prop money'] },
  'cad': { primary: 'canadian prop money', secondary: ['5 canadian dollar prop money', '10 canadian dollar prop money', '20 canadian dollar prop money', 'realistic prop money for sale', 'real prop money for sale'] },
  'eur': { primary: 'euro prop money', secondary: ['5 euro prop money', '10 euro prop money', '20 euro prop money', '50 euro prop money', 'prop money euro realistic', '200 euro prop money', 'prop money full print'] },
  'nzd': { primary: 'nz prop money', secondary: ['5 nzd prop money', '10 nzd prop money', '20 nzd prop money', '50 nzd prop money', '100 nzd prop money'] },
  'accessories': { primary: 'prop money gun', secondary: ['prop money bag', 'prop money counter', 'money props for movies', 'prop money display case', 'prop money stickers', 'mixed denomination money counter', 'portable money counter', 'multi currency money counter', 'coin and note money counter', 'dual cis money counter', 'money counting machine uv'] },
};

interface PageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  const all = [...CATEGORIES, ...AUD_SUBCATEGORIES];
  return all.map(c => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const kw = CATEGORY_KEYWORDS[category] || { primary: 'prop money australia', secondary: ['prop money for sale', 'realistic prop money australia'] };
  const canonicalUrl = `https://australiapropmoney.com.au/shop/${category}/`;
  return {
    title: `${kw.primary.toUpperCase()} | Australia Prop Money`,
    description: `Shop professional ${kw.primary} for film, television, and events. Dispatched from Geelong North, VIC.`,
    keywords: [kw.primary, ...kw.secondary],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${kw.primary.toUpperCase()} | Australia Prop Money`,
      description: `Shop professional ${kw.primary} for film, television, and events. Dispatched from Geelong North, VIC.`,
      url: canonicalUrl,
      type: 'website',
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { category } = await params;
  return <CategoryClient category={category} />;
}
