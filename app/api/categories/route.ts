import { NextResponse } from 'next/server';
import { CATEGORIES } from '@/src/data/products';

export async function GET() {
  return NextResponse.json({
    categories: CATEGORIES,
    total: CATEGORIES.length,
  });
}
