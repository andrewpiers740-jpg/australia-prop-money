import { NextRequest, NextResponse } from 'next/server';
import { PRODUCTS } from '@/src/data/products';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get('q') || '').toLowerCase().trim();

  if (!q) {
    return NextResponse.json({ query: '', results: [] });
  }

  const results = PRODUCTS.filter(
    p =>
      p.name.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      p.specs.denomination.toLowerCase().includes(q) ||
      p.filmUseCases.some(c => c.toLowerCase().includes(q))
  );

  return NextResponse.json({
    query: q,
    results,
    count: results.length,
  });
}
