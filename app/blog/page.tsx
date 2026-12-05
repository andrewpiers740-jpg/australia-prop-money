import type { Metadata } from 'next';
import BlogClient from './BlogClient';

export const metadata: Metadata = {
  title: 'Prop Money Insights, Guides & Laws | Australia Prop Money',
  description: 'Expert articles, RBA compliance guides, 4K lighting tips, and prop management masterclasses for Australian filmmakers.',
  keywords: [
    'what is prop money',
    'realistic movie prop money',
    'prop money australia laws',
    'how much is prop money',
    'how to make prop money look real',
    'prop money for films',
    'realistic prop money australia',
  ],
  alternates: {
    canonical: 'https://australiapropmoney.com.au/blog/',
  },
  openGraph: {
    title: 'Prop Money Insights, Guides & Laws | Australia Prop Money',
    description: 'Expert articles, RBA compliance guides, 4K lighting tips, and prop management masterclasses for Australian filmmakers.',
    url: 'https://australiapropmoney.com.au/blog/',
    type: 'website',
  },
};

export default function BlogPage() {
  return <BlogClient />;
}
