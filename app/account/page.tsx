'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { User, Package, ShieldCheck, Search, ArrowRight, FileText } from 'lucide-react';
import { SITE } from '@/src/config/site';

export default function AccountPage() {
  const [lookupRef, setLookupRef] = useState('');

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      
      <div className="space-y-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 block">
          Client Portal
        </span>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Production Accounts &amp; Order Lookup
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
          Access your orders, view itemized tax invoices, and retrieve official RBA compliance certificates for film permits.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Quick Order Lookup Card */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
            <Package className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Find Your Order</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Enter your Order Reference to view dispatch status or payment info.
            </p>
          </div>

          <div className="flex gap-2 pt-2">
            <input
              type="text"
              placeholder="e.g. APM-1048"
              value={lookupRef}
              onChange={e => setLookupRef(e.target.value)}
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white uppercase font-mono focus:outline-none focus:border-blue-500"
            />
            <Link
              href={lookupRef ? `/tracking/?ref=${encodeURIComponent(lookupRef.trim())}` : '#'}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold text-xs text-white flex items-center gap-1 transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Track</span>
            </Link>
          </div>
        </div>

        {/* Legal Certificate Card */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">On-Set Compliance Pack</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Official declaration of non-genuine scale under Crimes (Currency) Act 1981.
            </p>
          </div>

          <div className="pt-2">
            <Link
              href="/compliance/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              <span>View &amp; Print Certificate</span>
            </Link>
          </div>
        </div>

      </div>

      <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3 text-xs">
        <h3 className="font-bold text-white uppercase tracking-wider text-[11px]">
          Corporate Account Support
        </h3>
        <p className="text-slate-400 leading-relaxed">
          Need a corporate line of credit, 30-day payment terms for a major studio production, or purchase orders (PO) integration? Please contact our finance department at <a href={`mailto:${SITE.contact.ordersEmail}`} className="text-blue-400 underline">{SITE.contact.ordersEmail}</a>.
        </p>
      </div>

    </div>
  );
}
