'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  Truck,
  Film,
  Zap,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Lock,
  ChevronDown,
  Sparkles,
  Award,
  Layers,
  Briefcase,
  History,
  Camera,
} from 'lucide-react';
import { SITE } from '@/src/config/site';
import { PRODUCTS, CATEGORIES } from '@/src/data/products';
import { ProductCard } from '@/src/components/ProductCard';
import { money } from '@/lib/order';
import { Star } from 'lucide-react';
import { REVIEWS } from '@/src/data/reviews';
import { TrustpilotCarousel } from '@/src/components/TrustpilotCarousel';

export default function HomePageClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const featuredProducts = PRODUCTS.slice(0, 6);
  const briefcaseProduct = PRODUCTS.find(p => p.id === 'apm-heist-briefcase') || PRODUCTS[0];

  const faqs = [
    {
      q: 'Are these prop notes legal to purchase and possess in Australia?',
      a: 'Yes, 100%. Under the Crimes (Currency) Act 1981 (Cth) and Reserve Bank of Australia (RBA) guidelines, currency reproductions are fully lawful provided they are scaled significantly smaller (<75%) or larger (>150%) than genuine notes, feature prominent "NOT LEGAL TENDER" disclaimers, and omit authentic security devices such as polymer windows and holograms. All products manufactured by PROP SHOP PTY LTD strictly adhere to these federal standards.',
    },
    {
      q: 'What is the minimum order threshold?',
      a: `Our minimum order threshold is $${SITE.rules.minOrder}. This ensures our warehouse team can carefully inspect, wrap, and safely dispatch every film prop batch with tracking and signature on delivery.`,
    },
    {
      q: 'How does the 10% Cryptocurrency discount work?',
      a: 'Select "Cryptocurrency" as your payment method at checkout. A 10% discount is automatically deducted from your order total. We accept USDT (TRC20/ERC20), Bitcoin (BTC), and Solana (SOL).',
    },
    {
      q: 'How quickly do orders dispatch to Melbourne, Sydney, and other states?',
      a: 'Orders confirmed before 2:00 PM AEST from our Geelong North warehouse are dispatched same business day via Australia Post Express or StarTrack Priority Courier. Orders over $1,000 receive complimentary Express courier with signature on delivery.',
    },
    {
      q: 'Do you supply formal tax invoices with your ABN for film production accounting?',
      a: `Yes. Every order is issued an official Australian Tax Invoice from ${SITE.legalName} (ABN: ${SITE.abn}) suitable for film grant acquittals, Screen Australia productions, and corporate media accounts.`,
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSliderImages = [
    {
      src: '/images/hero_prop_money_stacks_1795796967549.jpg',
      title: 'Cinematic Fanned Prop Stacks',
      desc: 'High-definition sensor tested prop currency without strobe glare',
    },
    {
      src: '/images/prop_aud_100_white_1795801732504.jpg',
      title: 'Australian $100 Polymer Stacks',
      desc: 'RBA compliant polymer texture and security design layout',
    },
    {
      src: '/images/prop_usd_100_stack_1795801244796.jpg',
      title: 'US Dollar Benjamin Franklin Series',
      desc: 'New-Gen 3D ribbon aesthetic for Hollywood heist scenes',
    },
    {
      src: '/images/prop_heist_briefcase_white_1795801763884.jpg',
      title: 'Lockable Heist Briefcase Bundle',
      desc: 'Turnkey $100,000 visual fill in heavy-duty aluminum case',
    },
    {
      src: '/images/prop_aud_sample_stepped_stacks_1795798990477.jpg',
      title: 'Stepped Production Bundles',
      desc: 'Multi-denomination stacked arrays for cashier registers and drops',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSliderImages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [heroSliderImages.length]);

  return (
    <div className="space-y-16 pb-20 bg-[#F9FAFB] text-[#0F2544]">
      
      {/* 1. HERO SECTION (Rich Deep Navy Gradient) */}
      <section className="relative pt-12 sm:pt-20 pb-16 sm:pb-24 overflow-hidden bg-gradient-to-br from-[#09172E] via-[#0F2544] to-[#14325C] text-white border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Text & CTAs */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-semibold">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>Reserve Bank of Australia (RBA) Compliant</span>
                </div>
                <Link
                  href="/reviews/"
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/40 text-xs font-medium text-white shadow-sm hover:border-emerald-400 transition-colors"
                >
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-3.5 h-3.5 bg-[#00B67A] flex items-center justify-center rounded-xs">
                        <Star className="w-2.5 h-2.5 fill-white text-white" />
                      </div>
                    ))}
                  </div>
                  <span className="font-bold text-emerald-400">Trustpilot 4.9 / 5</span>
                </Link>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Australia Prop Money
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                Realistic cinematic prop banknotes engineered specifically for Australian television, feature film, theatre, music videos, and media productions. Manufactured on heavy matte non-glare film stock by <strong className="text-white font-bold">{SITE.legalName}</strong> (ABN: {SITE.abn}).
              </p>

              {/* Quick Feature Proof List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-200 pt-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Strictly &lt;75% Scaled (RBA Lawful)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Non-glare paper avoids studio flash reflections</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Double-sided motion picture markings</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Dispatched from Geelong North, VIC</span>
                </div>
              </div>

              {/* Primary CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link
                  href="/shop/"
                  className="px-7 py-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-[#C58B2A] hover:bg-[#b07b22] active:scale-95 text-[#0F2544] transition-all shadow-lg shadow-amber-950/20 flex items-center justify-center gap-2 text-center"
                >
                  <span>Browse Prop Banknotes</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/wholesale/"
                  className="px-7 py-4 rounded-xl font-semibold text-xs text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors flex items-center justify-center gap-2 text-center backdrop-blur-md"
                >
                  <Film className="w-4 h-4 text-amber-400" />
                  <span>Studio Wholesale Quotes</span>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-slate-300 border-t border-white/10">
                <div className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-amber-400" />
                  <span>Free Express Over ${SITE.rules.freeShippingThreshold}</span>
                </div>
                <div className="flex items-center gap-1.5 text-amber-300 font-semibold">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>10% Crypto Discount</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-slate-300">Min Order:</span>
                  <span>${SITE.rules.minOrder}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Embedded Production Video */}
            <div className="lg:col-span-5">
              <div className="p-3 sm:p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-200 px-1">
                  <span className="font-semibold text-amber-300 flex items-center gap-1.5">
                    <Film className="w-3.5 h-3.5" />
                    <span>On-Set Production Reel &amp; Detail Preview</span>
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-slate-300 font-mono">4K Matte Finish</span>
                </div>
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-white/20 bg-black shadow-2xl">
                  <video
                    src="/assets/aistudio/australia_prop_money_hero_video_f06fdef8.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 py-1.5 bg-black/80 backdrop-blur-xs text-center border-t border-amber-500/40 z-20 pointer-events-none">
                    <span className="text-[10px] uppercase tracking-widest font-extrabold text-amber-400">
                      PROP MONEY • NOT LEGAL TENDER • FOR MOTION PICTURE USE ONLY
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. SHOP BY CATEGORY (Warm-White Alabaster Background) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#C58B2A] block mb-1">
              Store Directory
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2544] tracking-tight">
              Shop By Category
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl">
              Explore professional cinematic prop banknotes organized by currency and region.
            </p>
          </div>

          <Link
            href="/shop/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C58B2A] hover:text-[#0F2544] transition-colors self-start sm:self-auto"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map(cat => (
            <Link
              key={cat.slug}
              href={`/shop/${cat.slug}/`}
              className="group flex flex-col justify-between p-5 rounded-2xl bg-white border border-[#E5E7EB] hover:border-[#C58B2A] transition-all hover:-translate-y-1 shadow-sm hover:shadow-lg"
            >
              <div className="space-y-3">
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-slate-100 border border-[#E5E7EB]">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {cat.slug === 'accessories' ? (
                    <div className="absolute inset-x-0 bottom-0 py-1 bg-[#0F2544]/90 backdrop-blur-xs text-center border-t border-amber-500/40 z-10">
                      <span className="text-[9px] uppercase tracking-widest font-extrabold text-amber-300">
                        STUDIO EQUIPMENT • IN STOCK • COMMERCIAL GRADE
                      </span>
                    </div>
                  ) : (
                    <div className="absolute inset-x-0 bottom-0 py-1 bg-black/80 backdrop-blur-xs text-center border-t border-amber-500/40 z-10">
                      <span className="text-[9px] uppercase tracking-widest font-extrabold text-amber-400">
                        PROP MONEY • NOT LEGAL TENDER
                      </span>
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-lg text-[#0F2544] group-hover:text-[#C58B2A] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed line-clamp-2">
                    {cat.description}
                  </p>
                </div>
              </div>
              <div className="pt-4 mt-4 border-t border-[#E5E7EB] flex items-center justify-between text-xs font-bold text-[#C58B2A]">
                <span>View {cat.name}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. RBA COMPLIANCE REPRODUCTION BANNER (Soft Gold-Tinted Cream) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-8 rounded-2xl bg-[#FBF7EF] border border-[#C58B2A]/30 relative overflow-hidden shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            <div className="md:col-span-8 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C58B2A]">
                <ShieldCheck className="w-4 h-4 text-[#C58B2A]" />
                <span>RBA Currency Reproduction Standards</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F2544] tracking-tight">
                Designed for Cameras. 100% Lawful under the Crimes (Currency) Act 1981.
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Genuine Australian banknotes utilize patented polymer substrate and complex optical variable devices (OVDs). Our props are deliberately printed on high-grade non-polymer matte cardstock, scaled under 75% of genuine dimensions, and stamped with conspicuous legal disclaimers. They look indistinguishable on camera while fully protecting production crews and directors.
              </p>
            </div>

            <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-3 justify-center">
              <Link
                href="/compliance/"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0F2544] hover:bg-[#14325C] font-bold text-xs text-white transition-colors shadow-sm"
              >
                <span>Read Full RBA Legal Protocol</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href={SITE.abnUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-white hover:bg-slate-50 border border-[#E5E7EB] text-xs font-semibold text-[#0F2544] transition-colors"
              >
                <span>Verify ABN: {SITE.abn}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#C58B2A]" />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#C58B2A] block mb-1">
              Production Catalog
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2544] tracking-tight">
              Featured Prop Currency Stacks
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl">
              100-note banded bundles, heist briefcases, and aged film stock ready for immediate Australian dispatch.
            </p>
          </div>

          <Link
            href="/shop/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C58B2A] hover:text-[#0F2544] transition-colors self-start sm:self-auto"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. PRODUCTION PACK SPOTLIGHT: THE HEIST BRIEFCASE (Deep Navy Banner) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-br from-[#09172E] via-[#0F2544] to-[#14325C] border border-amber-500/30 p-8 sm:p-12 overflow-hidden shadow-2xl text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-amber-400/20 text-amber-300 border border-amber-500/40 text-xs font-bold">
                <Award className="w-3.5 h-3.5" />
                <span>Feature Film Special</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {briefcaseProduct.name}
              </h2>

              <p className="text-sm text-slate-200 leading-relaxed">
                {briefcaseProduct.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-slate-200 pt-2">
                <div className="p-3 rounded-lg bg-black/40 border border-white/10">
                  <span className="block text-slate-400 text-[10px] uppercase font-bold">Volume</span>
                  <span className="font-semibold text-white">10,000 Prop Notes</span>
                </div>
                <div className="p-3 rounded-lg bg-black/40 border border-white/10">
                  <span className="block text-slate-400 text-[10px] uppercase font-bold">On-Screen Value</span>
                  <span className="font-bold text-amber-400">$1,000,000 Fill</span>
                </div>
                <div className="p-3 rounded-lg bg-black/40 border border-white/10">
                  <span className="block text-slate-400 text-[10px] uppercase font-bold">Case</span>
                  <span className="font-semibold text-white">Lockable Aluminum</span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  href={`/shop/${briefcaseProduct.category}/${briefcaseProduct.slug}/`}
                  className="px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-[#C58B2A] hover:bg-[#b07b22] text-[#0F2544] transition-all shadow-md flex items-center gap-2"
                >
                  <span>Order Briefcase ({money(briefcaseProduct.price)})</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/wholesale/"
                  className="px-5 py-3.5 rounded-xl font-semibold text-xs text-white hover:text-amber-300 bg-white/10 hover:bg-white/20 transition-colors border border-white/20"
                >
                  Request Multi-Case Studio Bulk Quote
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <Link href={`/shop/${briefcaseProduct.category}/${briefcaseProduct.slug}/`} className="block relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-black group">
                <Image
                  src={briefcaseProduct.image}
                  alt={briefcaseProduct.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* 6. CRAFTSMANSHIP & CAMERA FIDELITY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pt-4">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#C58B2A]">
            Engineered For The Lens
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2544] tracking-tight">
            Why Australian Cinematographers Rely on Prop Shop
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-[#E5E7EB] shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#0F2544] border border-[#C58B2A]/30 flex items-center justify-center font-bold">
              01
            </div>
            <h3 className="font-bold text-base text-[#0F2544]">Non-Reflective Matte Texture</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Real Australian polymer banknotes bounce high-key studio strobes into harsh white hotspots. Our matte paper reproduces rich Australian banknote ink without lens flare or sensor clipping.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E5E7EB] shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#0F2544] border border-[#C58B2A]/30 flex items-center justify-center font-bold">
              02
            </div>
            <h3 className="font-bold text-base text-[#0F2544]">Authentic Weight &amp; Fan Feel</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Heavily weighted 120gsm bond paper gives actors authentic tactile feedback when flicking, counting, or tossing stacks across tables during dramatic close-ups.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E5E7EB] shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#0F2544] border border-[#C58B2A]/30 flex items-center justify-center font-bold">
              03
            </div>
            <h3 className="font-bold text-base text-[#0F2544]">Legal Protection Certificate</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every production pack includes a printed Certificate of Prop Currency Status citing the Crimes (Currency) Act 1981 to file with your on-set production safety officer.
            </p>
          </div>
        </div>
      </section>

      {/* 6.5 TRUSTPILOT REVIEWS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pt-6">
        <TrustpilotCarousel />
        
        <div className="text-center pt-2">
          <Link
            href="/reviews/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0F2544] hover:bg-[#14325C] text-white text-xs font-bold shadow-md transition-all"
          >
            <span>Read All 412 Trustpilot Reviews</span>
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </Link>
        </div>
      </section>

      {/* 7. FAQ ACCORDION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#C58B2A]">
            Clear Answers
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2544] tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="rounded-xl bg-white border border-[#E5E7EB] overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full p-4 sm:p-5 text-left font-bold text-sm text-[#0F2544] flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C58B2A] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-5 sm:px-5 sm:pb-5 text-xs text-slate-600 leading-relaxed border-t border-[#E5E7EB] pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. BOTTOM BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#0F2544] border border-amber-500/30 text-center space-y-6 text-white shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Equip Your Scene with Lawful, High-Impact Prop Currency
          </h2>
          <p className="text-xs sm:text-sm text-slate-200 max-w-xl mx-auto leading-relaxed">
            From single $50 stacks for actor wallets to full $100k heist payloads. Dispatched rapidly across Victoria, NSW, Queensland, and nationwide.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href="/shop/"
              className="px-7 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-[#C58B2A] hover:bg-[#b07b22] text-[#0F2544] transition-all shadow-md"
            >
              Order Prop Banknotes Now
            </Link>
            <Link
              href="/contact/"
              className="px-7 py-3.5 rounded-xl font-semibold text-xs text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors"
            >
              Contact Geelong Prop Desk
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
