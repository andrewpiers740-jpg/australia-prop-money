import { NextRequest, NextResponse } from 'next/server';
import { PRODUCTS } from '@/src/data/products';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const product = PRODUCTS.find(p => p.slug === slug || p.id === slug);

  if (!product) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }

  const related = PRODUCTS.filter(
    p => p.id !== product.id && p.category === product.category
  ).slice(0, 3);

  return NextResponse.json({ product, related });
}
