'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ShieldCheck, ChevronRight, ArrowLeft, ArrowRight } from 'lucide-react';
import { PRODUCTS, CATEGORIES, AUD_SUBCATEGORIES, Category } from '@/src/data/products';
import { ProductCard } from '@/src/components/ProductCard';
import { SITE } from '@/src/config/site';

const SLUG_ALIASES: Record<string, string> = {
  'production-packs': 'full-stacks-briefcases',
  'single-stacks': '100-dollar',
  'sample-packs': 'mixed-packs',
  'film-tv': 'use-film-tv',
  'photography': 'use-photography',
  'events': 'use-events',
  'educational': 'use-educational',
};

export default function CategoryClient({ category: rawCategory }: { category: string }) {
  const resolvedCategory = SLUG_ALIASES[rawCategory] || rawCategory;

  const allCategories = [...CATEGORIES, ...AUD_SUBCATEGORIES];
  const currentCategory = allCategories.find(c => c.slug === resolvedCategory);

  if (!currentCategory && resolvedCategory !== 'all') {
    notFound();
  }

  const isUseCase = resolvedCategory.startsWith('use-');
  const useCaseKey = resolvedCategory.replace('use-', '');

  const isMainAud = resolvedCategory === 'aud';

  const filteredProducts =
    resolvedCategory === 'all'
      ? PRODUCTS
      : isUseCase
      ? PRODUCTS.filter(p => p.useCases.includes(useCaseKey as any))
      : isMainAud
      ? PRODUCTS.filter(p => ['new-aud', 'old-aud', 'bulk-aud', 'aud'].includes(p.category))
      : PRODUCTS.filter(p => p.category === resolvedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-slate-400">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <Link href="/shop/" className="hover:text-white transition-colors">Shop</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <span className="text-white font-medium">{currentCategory?.name || 'Category'}</span>
      </nav>

      {/* Category Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-300 text-xs font-medium">
          <ShieldCheck className="w-4 h-4 text-blue-400" />
          <span>RBA Lawful Non-Genuine Props</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          {currentCategory?.name}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
          {currentCategory?.description} All items manufactured by {SITE.legalName} strictly adhere to Reserve Bank of Australia non-genuine scale requirements under the <em>Crimes (Currency) Act 1981</em>.
        </p>
      </div>

      {/* If main AUD category, display the 2 Subcategories prominently */}
      {isMainAud && (
        <div className="space-y-6 pt-4">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">Australian Dollar Series</h2>
            <p className="text-xs text-slate-400 mt-1">Select a subcategory below to explore specific prop banknote collections.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {AUD_SUBCATEGORIES.map(subcat => (
              <Link
                key={subcat.slug}
                href={`/shop/${subcat.slug}/`}
                className="group flex flex-col justify-between p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-600/50 transition-all hover:-translate-y-1 shadow-md hover:shadow-xl"
              >
                <div className="space-y-4">
                  <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
                    <Image
                      src={subcat.image}
                      alt={subcat.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-x-0 bottom-0 py-1 bg-slate-950/85 backdrop-blur-xs text-center border-t border-blue-500/30 z-10">
                      <span className="text-[9px] uppercase tracking-widest font-extrabold text-blue-400">
                        PROP MONEY • NOT LEGAL TENDER
                      </span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white group-hover:text-blue-300 transition-colors">
                      {subcat.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                      {subcat.description}
                    </p>
                  </div>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-800 flex items-center justify-between text-xs font-semibold text-blue-400">
                  <span>Browse {subcat.name}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Navigation for Subcategories */}
      {!isMainAud && (
        <div className="space-y-3 p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-slate-400">
            <span className="font-semibold text-white">Showing {filteredProducts.length} items in {currentCategory?.name}</span>
            <Link href="/shop/aud/" className="text-blue-400 hover:underline flex items-center gap-1">
              <ArrowLeft className="w-3 h-3" />
              <span>Back to Australian Dollars</span>
            </Link>
          </div>
        </div>
      )}

      {/* Products Grid or Clean Empty State */}
      <div className="space-y-6 pt-6">
        <h3 className="text-lg font-bold text-white">
          {isMainAud ? 'All Australian Prop Banknotes' : `${currentCategory?.name} Inventory`}
        </h3>
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center space-y-4 rounded-2xl bg-slate-900 border border-slate-800 p-8 shadow-xl">
            <div className="w-16 h-16 mx-auto rounded-full bg-blue-950/80 border border-blue-500/30 flex items-center justify-center text-blue-400 text-2xl font-bold">
              📦
            </div>
            <h3 className="text-xl font-bold text-white">New studio accessories and equipment coming soon</h3>
            <p className="text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
              We are preparing our next shipment of professional cash cannons, money guns, and commercial currency counting machines. Check back shortly or contact our team for custom inquiries.
            </p>
            <div className="pt-4">
              <Link href="/shop/" className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors shadow-lg shadow-blue-600/25">
                Browse All Available Prop Money
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* Compliance Note */}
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
