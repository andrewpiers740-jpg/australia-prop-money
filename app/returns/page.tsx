import React from 'react';
import Link from 'next/link';
import { RefreshCw, ShieldCheck, CheckCircle2, ChevronRight, ArrowRight } from 'lucide-react';
import { SITE } from '@/src/config/site';

export const metadata = {
  title: `Returns & Refunds Policy | ${SITE.name}`,
  description: 'Production quality guarantees and hassle-free returns for unused prop banknote bundles from PROP SHOP PTY LTD.',
};

export default function ReturnsPolicyPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12 text-[#0F2544] bg-[#F9FAFB]">
      
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-600 font-medium">
        <Link href="/" className="hover:text-[#C58B2A]">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-[#0F2544] font-bold">Returns &amp; Refunds</span>
      </nav>

      {/* Header Banner */}
      <header className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#09172E] via-[#0F2544] to-[#14325C] text-white space-y-4 shadow-xl border border-amber-500/30">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-semibold">
          <RefreshCw className="w-4 h-4 text-amber-400" />
          <span>Customer Guarantees</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          Returns &amp; Exchanges Policy
        </h1>
        <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
          Guaranteed production quality and hassle-free returns for unused prop banknote bundles from {SITE.legalName} in Geelong North, Victoria.
        </p>
      </header>

      {/* Article Content */}
      <article className="bg-white p-8 sm:p-12 rounded-3xl border border-[#E5E7EB] shadow-sm space-y-8 text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
        
        <div className="p-6 rounded-2xl bg-white border border-[#E5E7EB] space-y-3 shadow-sm">
          <h2 className="text-lg font-extrabold text-[#0F2544]">1. 14-Day Unopened Return Guarantee</h2>
          <p className="text-slate-700">
            If you need to return unopened, unsealed prop currency bundles within 14 days of delivery, we provide full store credit or refunds minus initial shipping costs. Because prop currency is strictly audited for film set integrity and chain-of-custody compliance, opened, unbanded, or used stacks cannot be returned once taken onto active film sets.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-[#E5E7EB] space-y-3 shadow-sm">
          <h2 className="text-lg font-extrabold text-[#0F2544]">2. Damaged or Defective Transit Items</h2>
          <p className="text-slate-700">
            In the rare event that your package sustains transit damage, water exposure, or crushing during courier delivery, notify our prop support team within 48 hours of receipt with photographic evidence. We will dispatch immediate replacement stacks via Express Priority courier at zero additional cost.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#FBF7EF] border border-[#C58B2A]/30 space-y-3">
          <h2 className="text-lg font-extrabold text-[#0F2544]">3. How to Initiate a Return or Replacement</h2>
          <p className="text-slate-700">
            To lodge a return request, please contact our Geelong North production desk via email at <a href={`mailto:${SITE.contact.email}`} className="text-[#C58B2A] font-bold hover:underline">{SITE.contact.email}</a> or WhatsApp at <span className="font-bold text-[#0F2544]">{SITE.contact.whatsappDisplay}</span> quoting your Order Reference number. Our team will supply a prepaid return authorization label where applicable.
          </p>
        </div>

        <div className="pt-6 border-t border-[#E5E7EB] flex items-center justify-between">
          <Link href="/contact/" className="text-xs font-bold text-[#C58B2A] hover:underline flex items-center gap-1">
            <span>Contact support team for assistance</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </article>

    </main>
  );
}
