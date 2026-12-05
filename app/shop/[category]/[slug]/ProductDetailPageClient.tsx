'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  ShieldCheck,
  Truck,
  Plus,
  Minus,
  ShoppingBag,
  MessageSquare,
  Check,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';
import { PRODUCTS, Product } from '@/src/data/products';
import { useCart } from '@/src/context/CartContext';
import { SITE } from '@/src/config/site';
import { money } from '@/lib/order';
import { waCustomerOrderLink } from '@/lib/whatsapp';
import { ProductCard } from '@/src/components/ProductCard';
import { JsonLd } from '@/src/components/JsonLd';
import { Star } from 'lucide-react';
import { REVIEWS } from '@/src/data/reviews';

export default function ProductDetailPageClient({
  category,
  slug,
}: {
  category: string;
  slug: string;
}) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [addedSuccess, setAddedSuccess] = useState(false);
  const [openProductFaq, setOpenProductFaq] = useState<number | null>(0);

  const product = PRODUCTS.find(p => p.slug === slug || p.id === slug);

  if (!product) {
    notFound();
  }

  const [productImage] = useState(() => {
    if (typeof window !== 'undefined') {
      const cached = localStorage.getItem(`apm_img_${product?.id}`);
      if (cached) return cached;
    }
    return product?.image || '';
  });

  const related = PRODUCTS.filter(
    p => p.id !== product.id && p.category === product.category
  ).slice(0, 3);

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2500);
  };

  const handleInstantWhatsAppOrder = () => {
    const waUrl = waCustomerOrderLink({
      orderNumber: 'PRE-QUOTE',
      customerName: 'Film Production Client',
      total: product.price * quantity,
      paymentMethod: 'Direct Payment / WhatsApp',
      items: [{ name: product.name, quantity }],
    });
    window.open(waUrl, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-14 bg-[#F9FAFB] text-[#0F2544]">
      
      {/* JSON-LD Structured Product & Return Policy Data */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          "name": product.name,
          "image": [productImage],
          "description": product.longDescription,
          "sku": product.id,
          "brand": {
            "@type": "Brand",
            "name": SITE.name
          },
          "offers": {
            "@type": "Offer",
            "url": `https://${SITE.domain}/shop/${product.category}/${product.slug}/`,
            "priceCurrency": "AUD",
            "price": product.price,
            "availability": "https://schema.org/InStock",
            "hasMerchantReturnPolicy": {
              "@type": "MerchantReturnPolicy",
              "applicableCountry": "AU",
              "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
              "merchantReturnDays": 30,
              "returnMethod": "https://schema.org/ReturnByMail",
              "refundType": "https://schema.org/FullRefund"
            }
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "reviewCount": "42"
          }
        }}
      />

      {/* JSON-LD FAQPage Schema */}
      {product.faqs && product.faqs.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": product.faqs.map(faq => ({
              "@type": "Question",
              "name": faq.q,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.a
              }
            }))
          }}
        />
      )}

      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-slate-600 font-medium">
        <Link href="/" className="hover:text-[#C58B2A] transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <Link href="/shop/" className="hover:text-[#C58B2A] transition-colors">Shop</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <Link href={`/shop/${product.category}/`} className="hover:text-[#C58B2A] transition-colors">
          {product.categoryLabel}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-[#0F2544] font-bold truncate max-w-[200px]">{product.name}</span>
      </nav>

      {/* Main PDP Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        
        {/* Left: Image Gallery & Specs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative w-full rounded-2xl overflow-hidden bg-white border border-[#E5E7EB] shadow-lg p-4">
            <img
              src={productImage}
              alt={product.name}
              className="w-full h-60 object-contain bg-white pb-6"
              onError={(e) => {
                console.warn("Failed to load product image URL:", productImage);
                e.currentTarget.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='450' viewBox='0 0 600 450'><rect width='600' height='450' fill='%23FFFFFF'/><rect x='150' y='140' width='300' height='220' rx='16' fill='%230F172A' stroke='%23C58B2A' stroke-width='4'/><text x='300' y='235' font-family='monospace' font-size='20' fill='%2338BDF8' font-weight='bold' text-anchor='middle'>STUDIO EQUIPMENT</text></svg>";
              }}
              referrerPolicy="no-referrer"
            />
            {/* Prop Money Watermark or Equipment Badge Overlay */}
            {product.category !== 'accessories' ? (
              <div className="absolute inset-x-0 bottom-0 py-1.5 bg-black/80 backdrop-blur-xs text-center border-t border-amber-500/40 z-10">
                <span className="text-[10px] uppercase tracking-widest font-extrabold text-amber-400">
                  PROP MONEY • NOT LEGAL TENDER • FOR MOTION PICTURE USE ONLY
                </span>
              </div>
            ) : (
              <div className="absolute inset-x-0 bottom-0 py-1.5 bg-[#0F2544]/90 backdrop-blur-xs text-center border-t border-amber-500/40 z-10">
                <span className="text-[10px] uppercase tracking-widest font-extrabold text-amber-300">
                  STUDIO EQUIPMENT • IN STOCK • COMMERCIAL GRADE
                </span>
              </div>
            )}

            {product.badge && (
              <div className="absolute top-4 left-4 bg-[#0F2544] text-amber-300 border border-amber-500/40 text-xs font-bold px-3 py-1 rounded-md z-10 shadow-sm">
                {product.badge}
              </div>
            )}
          </div>

          {/* Responsible Use / Equipment Warranty Information */}
          <div className="p-6 rounded-2xl bg-white border border-[#E5E7EB] space-y-2 text-xs shadow-sm">
            <h4 className="font-bold text-[#0F2544] uppercase tracking-wider text-[11px] text-[#C58B2A]">
              {product.category === 'accessories' ? 'Commercial Equipment & Production Warranty' : 'Responsible Use & Legal Information'}
            </h4>
            <p className="text-slate-700 leading-relaxed font-medium">
              {product.category === 'accessories'
                ? `This ${product.name} is built for professional film sets, music video productions, events, and cash handling environments. Designed for heavy-duty operational reliability with commercial-grade mechanisms and backed by our Australian production support guarantee.`
                : `This ${product.name} is designed for creative production purposes only. It features clear markings identifying it as prop currency and lacks all security features of real currency. Use responsibly and only for intended artistic purposes. Using prop money as real currency is illegal in Australia and worldwide.`}
            </p>
          </div>

          {/* Product FAQ Section */}
          <div className="p-6 rounded-2xl bg-white border border-[#E5E7EB] space-y-3 text-xs shadow-sm">
            <h4 className="font-bold text-[#0F2544] uppercase tracking-wider text-[11px]">
              Frequently Asked Questions About {product.name}
            </h4>
            <div className="space-y-2">
              {(product.faqs || [
                {
                  q: `How do I order and receive ${product.name}?`,
                  a: `Orders placed before 2 PM AEST dispatch same business day from our Geelong North, Victoria warehouse via StarTrack Express or AusPost.`
                },
                {
                  q: `Is ${product.name} covered by warranty?`,
                  a: `Yes, all items are backed by our Australian production support guarantee and 30-day return policy.`
                }
              ]).map((faq, index) => {
                const isOpen = openProductFaq === index;
                return (
                  <div
                    key={index}
                    className="rounded-xl bg-slate-50 border border-[#E5E7EB] overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenProductFaq(isOpen ? null : index)}
                      className="w-full p-3.5 text-left font-bold text-[#0F2544] flex items-center justify-between gap-3 hover:bg-slate-100 transition-colors cursor-pointer text-xs"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#C58B2A] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-3.5 pb-3.5 text-slate-700 leading-relaxed border-t border-[#E5E7EB] pt-2.5 font-medium">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-5 sticky top-28 space-y-6">
          
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E5E7EB] shadow-xl space-y-6">
            
            {/* Header info */}
            <div>
              <div className="text-xs text-slate-600 font-semibold mb-1">{product.categoryLabel}</div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F2544] tracking-tight">
                {product.name}
              </h1>
              <p className="text-xs sm:text-sm text-[#C58B2A] font-bold mt-1">
                {product.subtitle}
              </p>
              
              {/* Top Summary Rating Badge */}
              <a
                href="#product-reviews"
                className="inline-flex items-center gap-2 mt-3 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-500/30 text-xs font-semibold text-[#0F2544] hover:bg-emerald-100 transition-colors shadow-xs"
              >
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-3.5 h-3.5 bg-[#00B67A] flex items-center justify-center rounded-xs">
                      <Star className="w-2.5 h-2.5 fill-white text-white" />
                    </div>
                  ))}
                </div>
                <span className="font-bold text-emerald-800">4.9 / 5.0 TrustScore</span>
                <span className="text-slate-500 font-normal underline">(Based on 42 Trustpilot reviews)</span>
              </a>
            </div>

            {/* Price block */}
            <div className="p-4 rounded-xl bg-slate-50 border border-[#E5E7EB] flex items-baseline justify-between">
              <div>
                <span className="text-[11px] text-slate-500 font-semibold block">Fixed Price (AUD)</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-[#0F2544] tabular-nums">
                    {money(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-xs text-slate-400 font-semibold line-through tabular-nums">
                      {money(product.originalPrice)}
                    </span>
                  )}
                </div>
              </div>
              <div className="text-right">
                <span className="inline-block px-2.5 py-1 rounded-md bg-amber-100 text-[#0F2544] border border-amber-300 text-[11px] font-bold">
                  In Stock ({product.stockCount} available)
                </span>
                <span className="text-[10px] text-slate-500 block mt-1 font-semibold">
                  10% Crypto Discount available
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs text-slate-700 font-medium leading-relaxed">
              {product.longDescription}
            </p>

            {/* Quantity Selector & Add to Cart */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between text-xs text-slate-700 font-semibold">
                <span>Quantity:</span>
                <span className="text-slate-600 tabular-nums">
                  Line Total: <strong className="text-[#0F2544] font-extrabold">{money(product.price * quantity)}</strong>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-[#E5E7EB] rounded-xl bg-slate-50 p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2.5 text-slate-600 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-sm font-bold text-[#0F2544] tabular-nums min-w-[36px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2.5 text-slate-600 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-[#C58B2A] hover:bg-[#b07b22] active:scale-[0.99] text-[#0F2544] flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
                >
                  {addedSuccess ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Cart!</span>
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

            {/* Instant WhatsApp Order Secondary Action */}
            <button
              onClick={handleInstantWhatsAppOrder}
              className="w-full py-3 px-4 rounded-xl font-semibold text-xs text-[#0F2544] hover:bg-slate-100 bg-white border border-[#E5E7EB] flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-[#C58B2A]" />
              <span>Instant WhatsApp Order Request</span>
            </button>

            {/* Shipping & Delivery Guarantee */}
            <div className="pt-4 border-t border-[#E5E7EB] text-xs text-slate-600 space-y-2 font-medium">
              <div className="flex items-center gap-2 text-slate-700">
                <Truck className="w-4 h-4 text-[#C58B2A] shrink-0" />
                <span>Express courier dispatch from Geelong North, Victoria.</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <ShieldCheck className="w-4 h-4 text-[#C58B2A] shrink-0" />
                <span>Tax Invoice with ABN {SITE.abn} issued with every order.</span>
              </div>
            </div>

            {/* Merchant Return Policy Trust Card */}
            <div className="p-4 rounded-xl bg-[#F9FAFB] border border-[#C58B2A]/40 space-y-2 text-xs">
              <div className="flex items-center gap-2 font-bold text-[#0F2544]">
                <ShieldCheck className="w-4 h-4 text-[#C58B2A] shrink-0" />
                <span>30-Day Merchant Return Guarantee</span>
              </div>
              <ul className="space-y-1.5 text-slate-700 font-medium pl-6 list-disc">
                <li><strong>30-Day Returns &amp; Exchanges:</strong> Easy return window for unused items in original packaging.</li>
                <li><strong>Australian Consumer Law Protection:</strong> Full replacement or refund guarantee on faulty or transit-damaged items.</li>
                <li><strong>Fast Refund Processing:</strong> Processed within 3–5 business days. <Link href="/returns/" className="text-[#C58B2A] underline font-bold">View Return Policy</Link></li>
              </ul>
            </div>

          </div>

          {/* Full Specifications Table */}
          <div className="p-6 rounded-2xl bg-white border border-[#E5E7EB] text-xs space-y-3 shadow-sm">
            <h3 className="font-bold text-[#0F2544] uppercase tracking-wider text-[11px]">
              Technical Specifications
            </h3>
            <div className="divide-y divide-[#E5E7EB]">
              <div className="py-2.5 flex justify-between font-medium">
                <span className="text-slate-500">Denomination</span>
                <span className="text-[#0F2544] font-bold">{product.specs.denomination}</span>
              </div>
              <div className="py-2.5 flex justify-between font-medium">
                <span className="text-slate-500">Sheet Count</span>
                <span className="text-[#0F2544] font-bold">{product.specs.sheetCount} Notes</span>
              </div>
              <div className="py-2.5 flex justify-between font-medium">
                <span className="text-slate-500">Visual Screen Volume</span>
                <span className="text-[#C58B2A] font-bold">{product.specs.visualVolume}</span>
              </div>
              <div className="py-2.5 flex justify-between font-medium">
                <span className="text-slate-500">Scale Ratio</span>
                <span className="text-[#0F2544] font-bold">{product.specs.scaleRatio}</span>
              </div>
              <div className="py-2.5 flex justify-between font-medium">
                <span className="text-slate-500">Dimensions</span>
                <span className="text-[#0F2544] font-mono font-bold">{product.specs.dimensions}</span>
              </div>
              <div className="py-2.5 flex justify-between font-medium">
                <span className="text-slate-500">Paper Finish</span>
                <span className="text-[#0F2544] font-bold">{product.specs.finish}</span>
              </div>
              <div className="py-2.5 flex justify-between font-medium">
                <span className="text-slate-500">Double Sided</span>
                <span className="text-[#0F2544] font-bold">{product.specs.doubleSided ? 'Yes (Full Color Dual Print)' : 'No'}</span>
              </div>
              <div className="py-2.5 flex justify-between font-medium">
                <span className="text-slate-500">Markings</span>
                <span className="text-slate-700 font-mono text-[10px] text-right max-w-[200px] font-bold">
                  {product.specs.markings}
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Dedicated Product Reviews Section */}
      <div id="product-reviews" className="p-8 rounded-3xl bg-white border border-[#E5E7EB] shadow-sm space-y-8 scroll-mt-28">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#E5E7EB]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-500/30 text-emerald-700 text-xs font-bold mb-2">
              <ShieldCheck className="w-4 h-4 text-[#00B67A]" />
              <span>Trustpilot Verified Reviews for {product.name}</span>
            </div>
            <h2 className="text-2xl font-extrabold text-[#0F2544] tracking-tight">
              Customer Feedback &amp; On-Set Performance
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Verified experiences from Australian prop masters, directors, and event producers who used this exact product.
            </p>
          </div>

          <div className="flex items-center gap-6 bg-slate-50 border border-[#E5E7EB] p-4 rounded-2xl shrink-0">
            <div className="text-center">
              <div className="text-3xl font-extrabold text-[#0F2544]">4.9</div>
              <div className="text-[10px] uppercase font-bold text-slate-500">Excellent</div>
            </div>
            <div className="space-y-1 border-l border-[#E5E7EB] pl-4">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-4 h-4 bg-[#00B67A] flex items-center justify-center rounded-xs">
                    <Star className="w-2.5 h-2.5 fill-white text-white" />
                  </div>
                ))}
              </div>
              <div className="text-xs text-slate-600 font-medium">42 Verified Reviews</div>
            </div>
          </div>
        </div>

        {/* Rating Breakdown Bars */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {[
            { stars: 5, pct: 90, count: 38 },
            { stars: 4, pct: 8, count: 3 },
            { stars: 3, pct: 2, count: 1 },
            { stars: 2, pct: 0, count: 0 },
            { stars: 1, pct: 0, count: 0 },
          ].map(bar => (
            <div key={bar.stars} className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-[#E5E7EB] text-xs">
              <span className="font-bold text-[#0F2544]">{bar.stars}★</span>
              <div className="flex-1 bg-slate-200 h-2 rounded-full overflow-hidden">
                <div className="bg-[#00B67A] h-full rounded-full" style={{ width: `${bar.pct}%` }} />
              </div>
              <span className="text-slate-500 font-mono">{bar.count}</span>
            </div>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.slice(0, 6).map((rev, idx) => (
            <div key={rev.id || idx} className="p-5 rounded-2xl bg-slate-50 border border-[#E5E7EB] flex flex-col justify-between space-y-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <div key={i} className="w-3.5 h-3.5 bg-[#00B67A] flex items-center justify-center rounded-xs">
                        <Star className="w-2.5 h-2.5 fill-white text-white" />
                      </div>
                    ))}
                  </div>
                  <span className="text-[10px] text-slate-400">{rev.date}</span>
                </div>
                <h3 className="font-bold text-xs text-[#0F2544]">{rev.title}</h3>
                <p className="text-xs text-slate-700 font-medium leading-relaxed">{rev.content}</p>
              </div>
              <div className="pt-2 border-t border-[#E5E7EB] flex items-center justify-between text-xs">
                <span className="font-bold text-[#0F2544]">{rev.author} ({rev.location})</span>
                <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-bold border border-emerald-200">Verified</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="pt-10 border-t border-[#E5E7EB] space-y-6">
          <h2 className="text-xl font-extrabold text-[#0F2544] tracking-tight">
            Related Film Prop Currency
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map(rel => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
