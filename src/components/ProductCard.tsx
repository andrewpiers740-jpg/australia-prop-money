'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Plus, Minus, Check } from 'lucide-react';
import { Product } from '@/src/data/products';
import { useCart } from '@/src/context/CartContext';
import { money } from '@/lib/order';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="group flex flex-col bg-white rounded-2xl border border-[#E5E7EB] hover:border-[#C58B2A] hover:shadow-xl transition-all duration-300 overflow-hidden shadow-sm">
      
      {/* Product Image Box */}
      <Link
        href={`/shop/${product.category}/${product.slug}/`}
        className="relative block w-full bg-white overflow-hidden"
      >
        <div className="w-full bg-white overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-60 object-contain bg-white"
            onError={(e) => {
              console.warn("Failed to load product image URL:", product.image);
              e.currentTarget.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='450' viewBox='0 0 600 450'><rect width='600' height='450' fill='%23FFFFFF'/><rect x='150' y='140' width='300' height='220' rx='16' fill='%230F172A' stroke='%23C58B2A' stroke-width='4'/><text x='300' y='235' font-family='monospace' font-size='20' fill='%2338BDF8' font-weight='bold' text-anchor='middle'>STUDIO EQUIPMENT</text></svg>";
            }}
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Prop Money Watermark or Equipment Badge Overlay */}
        {product.category !== 'accessories' ? (
          <div className="absolute inset-x-0 bottom-0 py-1 bg-black/80 backdrop-blur-xs text-center border-t border-amber-500/40 z-10">
            <span className="text-[9px] uppercase tracking-widest font-extrabold text-amber-400">
              PROP MONEY • NOT LEGAL TENDER
            </span>
          </div>
        ) : (
          <div className="absolute inset-x-0 bottom-0 py-1 bg-[#0F2544]/90 backdrop-blur-xs text-center border-t border-amber-500/40 z-10">
            <span className="text-[9px] uppercase tracking-widest font-extrabold text-amber-300">
              STUDIO EQUIPMENT • IN STOCK
            </span>
          </div>
        )}

        {/* Minimal text badge top-left */}
        {product.badge && (
          <div className="absolute top-3 left-3 bg-[#0F2544] text-amber-300 border border-amber-500/40 text-[11px] font-bold px-2.5 py-0.5 rounded-md z-10 shadow-sm">
            {product.badge}
          </div>
        )}
      </Link>

      {/* Content & Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Metadata line: Category & Sheet Count */}
          <div className="flex items-center gap-1.5 text-xs text-slate-600 font-semibold mb-2">
            <span>{product.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{product.specs.sheetCount} Notes</span>
          </div>

          <Link href={`/shop/${product.category}/${product.slug}/`}>
            <h3 className="font-bold text-base text-[#0F2544] group-hover:text-[#C58B2A] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-slate-700 font-medium mt-1.5 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Price, Quantity Stepper & Add to Cart */}
        <div className="pt-4 mt-4 border-t border-[#E5E7EB] space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] text-slate-500 font-semibold">Price (AUD)</div>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-extrabold text-[#0F2544] tabular-nums">
                  {money(product.price * qty)}
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-slate-400 font-semibold line-through tabular-nums">
                    {money(product.originalPrice * qty)}
                  </span>
                )}
              </div>
            </div>

            {/* Quantity Stepper */}
            <div className="flex items-center border border-[#E5E7EB] rounded-lg bg-slate-50 overflow-hidden">
              <button
                onClick={(e) => { e.preventDefault(); setQty(Math.max(1, qty - 1)); }}
                className="px-2 py-1 text-slate-600 hover:bg-slate-200 transition-colors text-xs font-bold cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="px-2 py-1 text-xs font-bold text-[#0F2544] tabular-nums min-w-[24px] text-center">
                {qty}
              </span>
              <button
                onClick={(e) => { e.preventDefault(); setQty(qty + 1); }}
                className="px-2 py-1 text-slate-600 hover:bg-slate-200 transition-colors text-xs font-bold cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>

          <button
            onClick={(e) => { e.preventDefault(); handleAdd(); }}
            className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer ${
              added
                ? 'bg-emerald-600 text-white'
                : 'bg-[#C58B2A] hover:bg-[#b07b22] text-[#0F2544]'
            }`}
            aria-label={`Add ${qty} of ${product.name} to bag`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" />
                <span>Added to Bag!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
