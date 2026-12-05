import type { Metadata } from 'next';
import { PRODUCTS } from '@/src/data/products';
import ProductDetailPageClient from './ProductDetailPageClient';

interface PageProps {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map(product => ({
    category: product.category,
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find(p => p.slug === slug || p.id === slug);
  if (!product) return {};
  const keywords = [product.primaryKeyword || 'prop money australia', ...(product.secondaryKeywords || [])].filter(Boolean) as string[];
  const canonicalUrl = `https://australiapropmoney.com.au/shop/${product.category}/${product.slug}/`;
  return {
    title: product.name,
    description: product.description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${product.name} | Australia Prop Money`,
      description: product.description,
      url: canonicalUrl,
      images: [{ url: product.image }],
      type: 'website',
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { category, slug } = await params;
  return <ProductDetailPageClient category={category} slug={slug} />;
}
