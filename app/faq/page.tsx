'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';
import { SITE } from '@/src/config/site';

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqList = [
    {
      cat: 'Legalities & RBA Rules',
      q: 'Is it legal to buy and use prop money in Australia?',
      a: 'Yes, provided the reproductions comply with the Crimes (Currency) Act 1981 (Cth) and Reserve Bank of Australia (RBA) guidelines. All notes sold by Australia Prop Money are non-genuine scaled replicas (<75% size), clearly stamped with "NOT LEGAL TENDER", and manufactured on matte bond paper without polymer windows or holograms.',
    },
    {
      cat: 'Legalities & RBA Rules',
      q: 'Can these notes be spent or passed in shops?',
      a: 'NO. NEVER. Prop money is strictly for motion picture, television, theatrical, training, and media production use. Attempting to pass prop money in commercial trade or transactions is a federal criminal offense under Australian law.',
    },
    {
      cat: 'Orders & Payments',
      q: `What is the minimum order threshold?`,
      a: `Our minimum order threshold is $${SITE.rules.minOrder}. This ensures every order is packaged with professional care, sealed currency bands, and tracked courier dispatch.`,
    },
    {
      cat: 'Orders & Payments',
      q: 'What payment methods do you accept?',
      a: 'We accept Cryptocurrency (USDT TRC20/ERC20, Bitcoin, Solana), Australian PayID (instant mobile/email bank transfer), and Direct Bank Transfer (BSB and Account deposit).',
    },
    {
      cat: 'Orders & Payments',
      q: 'How does the 10% Crypto discount work?',
      a: 'When you choose Cryptocurrency at checkout, our system automatically deducts 10% from your order total. You can pay via USDT, BTC, ETH, BNB, or SOL.',
    },
    {
      cat: 'Orders & Payments',
      q: 'Is there a discount code for new productions?',
      a: `Yes! Enter code "${SITE.rules.defaultCouponCode}" during checkout to receive an instant 5% discount on your order.`,
    },
    {
      cat: 'Shipping & Delivery',
      q: 'How fast is dispatch and shipping?',
      a: 'We dispatch all orders from Geelong North, Victoria. Orders placed before 2:00 PM AEST dispatch same business day via StarTrack Express Courier or AusPost Express with tracking and signature. Orders over $1,000 ship completely free of charge.',
    },
    {
      cat: 'Studios & Wholesale',
      q: 'Do you offer bulk studio discounts for large film sets?',
      a: 'Yes! For feature films, television series, or large commercial productions needing bank vault fillers, half-bricks, or briefcases, submit a quote on our Wholesale Studio page or contact us on WhatsApp.',
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqList.map((item) => ({
      '@type': 'Question',
      'name': item.q,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': item.a,
      },
    })),
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      
      <div className="text-center space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
          Everything you need to know about purchasing, RBA compliance, payment methods, and delivery of cinematic Australian prop currency.
        </p>
      </div>

      <div className="space-y-4">
        {faqList.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden"
            >
              <button
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full p-4 sm:p-5 text-left font-semibold text-sm text-white flex items-center justify-between gap-4 hover:bg-slate-850 transition-colors"
              >
                <div>
                  <span className="text-[10px] text-blue-400 uppercase tracking-wider block font-bold mb-0.5">
                    {item.cat}
                  </span>
                  <span>{item.q}</span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-blue-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-4 pb-5 sm:px-5 sm:pb-5 text-xs text-slate-300 leading-relaxed border-t border-slate-800/60 pt-3">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <h3 className="text-sm font-bold text-white">Have a question not listed here?</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Our Geelong North prop department is available via WhatsApp or phone.
          </p>
        </div>
        <Link
          href="/contact/"
          className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 font-semibold text-xs text-white transition-colors"
        >
          Contact Prop Department
        </Link>
      </div>

    </div>
  );
}
