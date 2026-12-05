import type { Metadata } from 'next';
import ShopClient from './ShopClient';

export const metadata: Metadata = {
  title: 'Prop Money for Sale | Cinematic Banknotes & Currency Props',
  description: 'Shop RBA-compliant polymer prop banknotes, vintage aged notes, bulk briefcases, international currencies, and professional bill counters.',
  keywords: [
    'prop money for sale',
    'prop money australia',
    'realistic prop money for sale',
    'real prop money for sale',
    'australian polymer prop money',
    'prop money counter',
  ],
  alternates: {
    canonical: 'https://australiapropmoney.com.au/shop/',
  },
  openGraph: {
    title: 'Prop Money for Sale | Cinematic Banknotes & Currency Props',
    description: 'Shop RBA-compliant polymer prop banknotes, vintage aged notes, bulk briefcases, international currencies, and professional bill counters.',
    url: 'https://australiapropmoney.com.au/shop/',
    type: 'website',
  },
};

export default function ShopPage() {
  return <ShopClient />;
}
