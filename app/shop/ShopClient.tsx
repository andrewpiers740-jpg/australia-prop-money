'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { ShieldCheck, ArrowUpDown, X, Filter, CheckCircle2 } from 'lucide-react';
import { PRODUCTS, CATEGORIES, AUD_SUBCATEGORIES, Product } from '@/src/data/products';
import { ProductCard } from '@/src/components/ProductCard';
import { SITE } from '@/src/config/site';

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCat = searchParams.get('category') || 'all';
  const initialUseCase = searchParams.get('useCase') || 'all';

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCat);
  const [selectedUseCase, setSelectedUseCase] = useState<string>(initialUseCase);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  // Sync state if URL search params change
  useEffect(() => {
    const cat = searchParams.get('category') || 'all';
    const uc = searchParams.get('useCase') || 'all';
    setSelectedCategory(cat);
    setSelectedUseCase(uc);
  }, [searchParams]);

  // Production use cases
  const useCases = [
    { id: 'film-tv', name: 'Film, TV & Music Videos' },
    { id: 'photography', name: 'Photography & Editorial' },
    { id: 'events', name: 'Events & Novelty' },
    { id: 'educational', name: 'Educational & Retail' },
  ];

  const handleCategorySelect = (slug: string) => {
    setSelectedCategory(slug);
    setSelectedUseCase('all');
    const params = new URLSearchParams();
    if (slug !== 'all') params.set('category', slug);
    router.replace(`/shop/${params.toString() ? `?${params.toString()}` : ''}`, { scroll: false });
  };

  const handleUseCaseSelect = (ucId: string) => {
    setSelectedUseCase(ucId);
    setSelectedCategory('all');
    const params = new URLSearchParams();
    if (ucId !== 'all') params.set('useCase', ucId);
    router.replace(`/shop/${params.toString() ? `?${params.toString()}` : ''}`, { scroll: false });
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedUseCase('all');
    router.replace('/shop/', { scroll: false });
  };

  // Filter products
  const filtered = useMemo(() => {
    let result = [...PRODUCTS];

    if (selectedCategory !== 'all') {
      if (selectedCategory === 'aud') {
        result = result.filter(p => p.category === 'new-aud' || p.category === 'old-aud' || p.category === 'aud');
      } else {
        result = result.filter(p => p.category === selectedCategory);
      }
    }

    if (selectedUseCase !== 'all') {
      result = result.filter(p => p.useCases.includes(selectedUseCase as any));
    }

    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [selectedCategory, selectedUseCase, sortBy]);

  const isFiltered = selectedCategory !== 'all' || selectedUseCase !== 'all';

  // Get active filter label
  const activeLabel = useMemo(() => {
    if (selectedCategory !== 'all') {
      const allCats = [...CATEGORIES, ...AUD_SUBCATEGORIES];
      const match = allCats.find(c => c.slug === selectedCategory);
      return match ? match.name : selectedCategory;
    }
    if (selectedUseCase !== 'all') {
      const match = useCases.find(u => u.id === selectedUseCase);
      return match ? `Use Case: ${match.name}` : selectedUseCase;
    }
    return 'All Prop Currency';
  }, [selectedCategory, selectedUseCase, useCases]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      
      {/* Page Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-300 text-xs font-medium">
          <ShieldCheck className="w-4 h-4 text-blue-400" />
          <span>RBA Lawful Scale Props</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Australian Prop Currency Catalog
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-3xl leading-relaxed">
          Order 100% compliant prop banknotes manufactured by {SITE.legalName} (ABN {SITE.abn}). Engineered exclusively for Australian television, cinema, photography, and training sets. Minimum order ${SITE.rules.minOrder}. Orders over ${SITE.rules.freeShippingThreshold} ship free via StarTrack Express.
        </p>
      </div>

      {/* Main Filter Section */}
      <div className="space-y-4 p-5 sm:p-6 rounded-2xl bg-slate-900 border border-slate-800">
        
        {/* Category Filters */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
              Filter by Currency Category
            </span>
            {isFiltered && (
              <button
                onClick={handleResetFilters}
                className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Reset all filters</span>
              </button>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => handleCategorySelect('all')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                selectedCategory === 'all' && selectedUseCase === 'all'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white bg-slate-950 border border-slate-800 hover:border-slate-700'
              }`}
            >
              All Products ({PRODUCTS.length})
            </button>
            {CATEGORIES.map(cat => {
              const isActive = selectedCategory === cat.slug || (cat.slug === 'aud' && (selectedCategory === 'new-aud' || selectedCategory === 'old-aud'));
              return (
                <button
                  key={cat.slug}
                  onClick={() => handleCategorySelect(cat.slug)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-300 hover:text-white bg-slate-950 border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>

          {/* Subcategories bar for Australian Dollars */}
          {(selectedCategory === 'aud' || selectedCategory === 'new-aud' || selectedCategory === 'old-aud') && (
            <div className="flex flex-wrap items-center gap-2 pt-3 pl-3 border-t border-slate-800/80 bg-slate-950/60 rounded-xl p-3">
              <span className="text-[11px] uppercase tracking-wider font-bold text-blue-400 mr-2 flex items-center gap-1">
                <span>AUD Subcategories:</span>
              </span>
              <button
                onClick={() => handleCategorySelect('aud')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  selectedCategory === 'aud'
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'text-slate-300 hover:text-white bg-slate-900 border border-slate-800'
                }`}
              >
                All AUD Notes
              </button>
              {AUD_SUBCATEGORIES.map(subcat => {
                const isActive = selectedCategory === subcat.slug;
                return (
                  <button
                    key={subcat.slug}
                    onClick={() => handleCategorySelect(subcat.slug)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-700 text-white shadow-sm'
                        : 'text-slate-300 hover:text-white bg-slate-900 border border-slate-800'
                    }`}
                  >
                    {subcat.name}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Row 3: By Use Case */}
        <div className="space-y-2 pt-2 border-t border-slate-800/60">
          <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400 block">
            3. By Production Use Case
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {useCases.map(uc => {
              const isActive = selectedUseCase === uc.id;
              return (
                <button
                  key={uc.id}
                  onClick={() => handleUseCaseSelect(uc.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-300 hover:text-white bg-slate-950 border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {uc.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Status Bar: Results count & Sort */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-800/80 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-white">Showing {filtered.length} prop items</span>
            <span aria-hidden="true">·</span>
            <span className="text-blue-400">{activeLabel}</span>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
            <span>Sort:</span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as any)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

      </div>

      {/* Products Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filtered.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="p-12 text-center rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <p className="text-base text-slate-300">No prop items found matching your current filter.</p>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-lg"
          >
            Show All Products
          </button>
        </div>
      )}

      {/* Compliance Guarantee */}
      <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 space-y-2">
        <span className="text-blue-400 font-bold block uppercase text-[11px] tracking-wider">
          Compliance Guarantee
        </span>
        <p className="leading-relaxed">
          Every note manufactured by {SITE.name} is printed with conspicuous disclaimers reading &quot;NOT LEGAL TENDER&quot; and &quot;FOR MOTION PICTURE USE ONLY&quot; on both sides, scaled strictly under 75% of genuine dimensions in accordance with the <em>Crimes (Currency) Act 1981</em>.
        </p>
      </div>

    </div>
  );
}

export default function ShopIndexPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto p-12 text-center text-slate-400">Loading catalog...</div>}>
      <ShopContent />
    </Suspense>
  );
}
