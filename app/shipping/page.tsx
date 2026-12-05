import React from 'react';
import Link from 'next/link';
import { Truck, ShieldCheck, Clock, CheckCircle2, ChevronRight, ArrowRight } from 'lucide-react';
import { SITE } from '@/src/config/site';

export const metadata = {
  title: `Shipping & Delivery Policy | ${SITE.name}`,
  description: 'Fast, secure, and discreet courier dispatch from Geelong North, Victoria for film and television productions.',
};

export default function ShippingPolicyPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12 text-[#0F2544] bg-[#F9FAFB]">
      
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-600 font-medium">
        <Link href="/" className="hover:text-[#C58B2A]">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-[#0F2544] font-bold">Shipping Policy</span>
      </nav>

      {/* Header Banner */}
      <header className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#09172E] via-[#0F2544] to-[#14325C] text-white space-y-4 shadow-xl border border-amber-500/30">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-semibold">
          <Truck className="w-4 h-4 text-amber-400" />
          <span>Fulfilment &amp; Logistics</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          Shipping &amp; Delivery Policy
        </h1>
        <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
          Fast, discreet domestic and international dispatch for Australian film, television, and media productions from our Geelong North, Victoria warehouse facility.
        </p>
      </header>

      {/* Article Content */}
      <article className="bg-white p-8 sm:p-12 rounded-3xl border border-[#E5E7EB] shadow-sm space-y-8 text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
        
        <div className="p-6 rounded-2xl bg-white border border-[#E5E7EB] space-y-3 shadow-sm">
          <h2 className="text-lg font-extrabold text-[#0F2544] flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#C58B2A]" />
            <span>Processing &amp; Dispatch Times</span>
          </h2>
          <p className="text-slate-700">
            Most orders confirmed before 2:00 PM AEST are processed and dispatched within <strong>24 hours</strong> on normal business days (Monday to Friday) from our secure warehouse in Geelong North, Victoria. Orders placed over weekends or public holidays are dispatched on the next business day.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-[#E5E7EB] space-y-4 shadow-sm">
          <h2 className="text-lg font-extrabold text-[#0F2544]">Shipping Options &amp; Rates (Australia)</h2>
          <div className="divide-y divide-[#E5E7EB] text-xs sm:text-sm">
            <div className="py-3.5 flex items-center justify-between">
              <div>
                <strong className="text-[#0F2544] block font-bold">Standard Shipping (3–5 Business Days)</strong>
                <span className="text-slate-600">Australia Post / StarTrack Standard with tracking</span>
              </div>
              <span className="text-[#C58B2A] font-extrabold">$15.00 AUD (FREE over ${SITE.rules.freeShippingThreshold})</span>
            </div>
            <div className="py-3.5 flex items-center justify-between">
              <div>
                <strong className="text-[#0F2544] block font-bold">Express Priority Shipping (1–2 Business Days)</strong>
                <span className="text-slate-600">StarTrack Express with signature on delivery</span>
              </div>
              <span className="text-[#C58B2A] font-extrabold">$25.00 AUD</span>
            </div>
            <div className="py-3.5 flex items-center justify-between">
              <div>
                <strong className="text-[#0F2544] block font-bold">Ultra-Fast Same Day Delivery (Metro Victoria)</strong>
                <span className="text-slate-600">Direct courier dispatch for urgent on-set needs</span>
              </div>
              <span className="text-[#C58B2A] font-extrabold">$80.00 AUD</span>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#FBF7EF] border border-[#C58B2A]/30 space-y-3">
          <h2 className="text-lg font-extrabold text-[#0F2544]">Discreet Packaging Guarantee</h2>
          <p className="text-slate-700">
            All prop currency orders are packaged in plain, unmarked, tamper-evident courier satchels or reinforced heavy-duty boxes. There are zero outer labels, logos, or descriptions referencing cash, banknotes, or monetary value, ensuring complete discretion and safety for your production warehouse.
          </p>
        </div>

        <div className="pt-6 border-t border-[#E5E7EB] flex items-center justify-between">
          <Link href="/contact/" className="text-xs font-bold text-[#C58B2A] hover:underline flex items-center gap-1">
            <span>Have a custom courier inquiry? Contact our team</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </article>

    </main>
  );
}
