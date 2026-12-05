import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Zap, Truck, CheckCircle2, ChevronRight, Lock, CreditCard } from 'lucide-react';
import { SITE } from '@/src/config/site';
import { money } from '@/lib/order';

export const metadata = {
  title: `Secure Payment Information & Invoicing | ${SITE.name}`,
  description: 'Detailed information on accepted payment methods (Cryptocurrency, PayID, Bank Transfer), 10% crypto discount, checkout security, and official tax invoices for film productions.',
};

export default function PaymentInformationPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12 text-[#0F2544] bg-[#F9FAFB]">
      
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-600 font-medium">
        <Link href="/" className="hover:text-[#C58B2A]">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-[#0F2544] font-bold">Payment Information</span>
      </nav>

      {/* Header Banner */}
      <header className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#09172E] via-[#0F2544] to-[#14325C] text-white space-y-4 shadow-xl border border-amber-500/30">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-semibold">
          <CreditCard className="w-4 h-4 text-amber-400" />
          <span>Secure Checkout &amp; Billing</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          Payment Information &amp; Studio Invoicing
        </h1>
        <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
          Learn about our secure payment rails, instant PayID transfers, direct bank deposits, the 10% cryptocurrency discount, and official ABN tax invoices for corporate production accounting.
        </p>
      </header>

      {/* Content Article */}
      <article className="bg-white p-8 sm:p-12 rounded-3xl border border-[#E5E7EB] shadow-sm space-y-8 text-slate-700 text-sm sm:text-base leading-relaxed">
        
        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-[#0F2544] tracking-tight">
            1. Accepted Payment Methods &amp; Rails
          </h2>
          <p>
            To ensure rapid verification and immediate dispatch from our Geelong North, Victoria warehouse, <strong>{SITE.name}</strong> ({SITE.legalName}) supports three streamlined payment methods tailored for film studios, production accountants, and independent creators:
          </p>

          <div className="grid grid-cols-1 gap-4 pt-2">
            
            {/* Crypto */}
            <div className="p-6 rounded-2xl bg-[#FBF7EF] border border-[#C58B2A]/30 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg text-[#0F2544] flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-500" />
                  <span>Cryptocurrency (10% Automatic Discount)</span>
                </h3>
                <span className="px-2.5 py-1 rounded-md bg-amber-200 text-[#0F2544] text-xs font-bold">
                  Best Value
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700">
                Enjoy an automatic 10% instant discount applied directly at checkout when paying with USDT (TRC20/ERC20), Bitcoin (BTC), or Solana (SOL). Fast, secure, and discreet international processing.
              </p>
            </div>

            {/* PayID */}
            <div className="p-6 rounded-2xl bg-white border border-[#E5E7EB] space-y-2 shadow-sm">
              <h3 className="font-bold text-lg text-[#0F2544] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#C58B2A]" />
                <span>PayID Instant Transfer</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-700">
                Instant Australian bank-to-bank transfer using our business mobile or email PayID. Transfers clear within seconds 24/7, enabling same-day express dispatch before 2:00 PM AEST.
              </p>
            </div>

            {/* Bank Transfer */}
            <div className="p-6 rounded-2xl bg-white border border-[#E5E7EB] space-y-2 shadow-sm">
              <h3 className="font-bold text-lg text-[#0F2544] flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#C58B2A]" />
                <span>Direct Bank Transfer (EFT / Osko)</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-700">
                Traditional BSB and Account Number deposit to our official business account with Commonwealth Bank of Australia. Please include your Order Reference (e.g. APM-XXXX) in the transaction description.
              </p>
            </div>

          </div>
        </section>

        <hr className="border-[#E5E7EB]" />

        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-[#0F2544] tracking-tight">
            2. Corporate Invoicing &amp; ABN Tax Compliance
          </h2>
          <p>
            Every order placed with {SITE.name} is issued an official Australian Tax Invoice featuring our registered business name <strong>{SITE.legalName}</strong> and ABN <strong>{SITE.abn}</strong>.
          </p>
          <p>
            Our invoices are fully compliant with Screen Australia grant acquittals, production company accounting standards, and business expense claims. If your production office requires a custom purchase order (PO) number included on the tax invoice, simply enter it during checkout or notify our Geelong prop desk via WhatsApp or email.
          </p>
        </section>

        <hr className="border-[#E5E7EB]" />

        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-[#0F2544] tracking-tight">
            3. Order Verification &amp; Payment Portal
          </h2>
          <p>
            Once you place an order, you will instantly receive an order confirmation email containing your secure order tracking link and access to our no-auth client portal at <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs font-mono font-bold text-[#0F2544]">/order/payment-details/</code>.
          </p>
          <p>
            On this portal, you can tap-to-copy our exact payment coordinates, view your total amount due, and upload your payment receipt screenshot. Once verified by our dispatch team, your order is immediately packed and handed to StarTrack or Australia Post with tracking.
          </p>
        </section>

        <div className="pt-6 border-t border-[#E5E7EB] flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50 p-6 rounded-2xl">
          <div>
            <h3 className="font-bold text-[#0F2544]">Need a custom studio quote or purchase order?</h3>
            <p className="text-xs text-slate-600">Contact our Geelong North production desk for priority invoicing and bulk volume arrangements.</p>
          </div>
          <Link
            href="/contact/"
            className="px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider bg-[#0F2544] hover:bg-[#14325C] text-white transition-all shadow-md shrink-0"
          >
            Contact Prop Desk
          </Link>
        </div>

      </article>

    </main>
  );
}
