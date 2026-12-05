import type { Metadata } from 'next';
import HomePageClient from './HomePageClient';

export const metadata: Metadata = {
  title: 'Australia Prop Money | Realistic Film & Stage Prop Banknotes',
  description: 'Australia’s leading manufacturer of RBA-compliant, high-end matte film prop currency, briefcases, and money counters.',
  keywords: [
    'prop money australia',
    'realistic prop money australia',
    'australian polymer prop money',
    'realistic movie prop money',
    'prop money for sale',
    'prop money gun',
  ],
  alternates: {
    canonical: 'https://australiapropmoney.com.au/',
  },
  openGraph: {
    title: 'Australia Prop Money | Realistic Film & Stage Prop Banknotes',
    description: 'Australia’s leading manufacturer of RBA-compliant, high-end matte film prop currency, briefcases, and money counters.',
    url: 'https://australiapropmoney.com.au/',
    type: 'website',
  },
};

export default function Page() {
  return <HomePageClient />;
}
