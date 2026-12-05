'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, ShieldCheck } from 'lucide-react';
import { PRODUCTS, Product } from '@/src/data/products';
import { ProductCard } from '@/src/components/ProductCard';

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);

  const filtered = query.trim()
    ? PRODUCTS.filter(
        p =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase()) ||
          p.specs.denomination.toLowerCase().includes(query.toLowerCase()) ||
          p.categoryLabel.toLowerCase().includes(query.toLowerCase())
      )
    : PRODUCTS;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      
      <div className="max-w-xl mx-auto text-center space-y-3">
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Search Prop Banknotes
        </h1>
        <p className="text-xs text-slate-400">
          Search by denomination ($20, $50, $100), series, or production pack style.
        </p>

        <div className="relative mt-4">
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search prop notes (e.g. $100 stack, briefcase, aged)..."
            className="w-full bg-slate-900 border border-slate-750 rounded-xl px-4 py-3 pl-10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 shadow-md"
          />
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-3">
        <span>
          Showing <strong className="text-white">{filtered.length}</strong> {filtered.length === 1 ? 'product' : 'products'}
        </span>
        {query && (
          <button
            onClick={() => setQuery('')}
            className="text-blue-400 hover:underline"
          >
            Clear Search
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-slate-400 space-y-3">
          <p className="text-sm">No prop banknotes matched &quot;{query}&quot;.</p>
          <button
            onClick={() => setQuery('')}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filtered.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-slate-400">Loading search...</div>}>
      <SearchContent />
    </Suspense>
  );
}
