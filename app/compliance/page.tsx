'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, FileText, AlertTriangle, ExternalLink, Printer, Check } from 'lucide-react';
import { SITE } from '@/src/config/site';

export default function CompliancePage() {
  const handlePrintCertificate = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      
      {/* Header */}
      <div className="space-y-3 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-300 text-xs font-medium">
          <ShieldCheck className="w-4 h-4 text-blue-400" />
          <span>Statutory Compliance Guidance</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Reserve Bank of Australia (RBA) Prop Currency Compliance
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
          Federal laws strictly govern reproductions of Australian currency. Here is how PROP SHOP PTY LTD ensures all prop money manufactured for your film production is 100% compliant.
        </p>
      </div>

      {/* Statutory Authority Callout */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <FileText className="w-4 h-4 text-blue-400" />
          <span>Primary Governing Legislation</span>
        </h2>
        <p className="text-xs text-slate-300 leading-relaxed">
          The legal reproduction of Australian banknotes is regulated under the <strong>Crimes (Currency) Act 1981 (Cth)</strong>, administered by the <strong>Reserve Bank of Australia (RBA)</strong> and enforced by the <strong>Australian Federal Police (AFP)</strong>.
        </p>
        <div className="pt-2">
          <a
            href="https://www.rba.gov.au/banknotes/legal/reproducing-banknotes.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 underline underline-offset-4"
          >
            <span>Read official Reserve Bank of Australia Reproduction Guidelines</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* The 4 Mandatory Standards */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white tracking-tight">
          The Four Pillars of Lawful Prop Manufacture
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <span className="font-bold text-blue-400 uppercase text-[11px] block">
              1. Non-Genuine Scale Dimension
            </span>
            <p className="text-slate-300 leading-relaxed">
              Under RBA guidelines, prop currency reproductions must have dimensions that are either less than <strong>75%</strong> of both length and width of genuine notes, or greater than <strong>150%</strong>. Every note manufactured by {SITE.name} is scaled to ~71% genuine size.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <span className="font-bold text-blue-400 uppercase text-[11px] block">
              2. Conspicuous Disclaimers
            </span>
            <p className="text-slate-300 leading-relaxed">
              All prop banknotes feature prominent, permanent disclaimers: &quot;NOT LEGAL TENDER&quot; and &quot;FOR MOTION PICTURE USE ONLY&quot; printed in high-contrast lettering across both faces of the note.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <span className="font-bold text-blue-400 uppercase text-[11px] block">
              3. No Authentic Security Windows
            </span>
            <p className="text-slate-300 leading-relaxed">
              Genuine Australian currency uses polymer substrate with clear transparent windows, tactile micro-embossing, and multi-color holographic Optically Variable Devices (OVDs). We never replicate these features.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <span className="font-bold text-blue-400 uppercase text-[11px] block">
              4. Heavy Matte Paper Substrate
            </span>
            <p className="text-slate-300 leading-relaxed">
              Our props are printed on non-polymer 120gsm bond paper, giving actors natural handling properties while instantly signaling to any observer or law enforcement officer that the notes are non-genuine theatrical props.
            </p>
          </div>
        </div>
      </div>

      {/* Production On-Set Certificate of Prop Status */}
      <div className="p-8 rounded-2xl bg-slate-950 border-2 border-blue-800/80 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-blue-400 block">
              Official Production Clearance Form
            </span>
            <h3 className="text-xl font-bold text-white">
              Certificate of Prop Currency Status
            </h3>
          </div>
          <button
            onClick={handlePrintCertificate}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 self-start sm:self-auto"
          >
            <Printer className="w-4 h-4 text-blue-400" />
            <span>Print for Set Safety File</span>
          </button>
        </div>

        <div className="space-y-4 text-xs text-slate-300 leading-relaxed">
          <p>
            This document certifies that the accompanying prop currency was manufactured by <strong>{SITE.legalName}</strong> (ABN: {SITE.abn}) located at Geelong North, Victoria, specifically for motion picture, television, theatrical, commercial, or artistic production purposes.
          </p>

          <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800">
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Manufacturer</span>
              <span className="text-white font-medium">{SITE.legalName}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">ABN</span>
              <span className="text-white font-mono">{SITE.abn}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Governing Statute</span>
              <span className="text-white font-medium">Crimes (Currency) Act 1981</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Compliance Dimension</span>
              <span className="text-blue-400 font-semibold">&lt;75% of genuine notes</span>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 italic">
            Keep this certificate together with your production insurance papers and local filming permits when shooting on public streets or locations in Melbourne, Sydney, or regional Australia.
          </p>
        </div>
      </div>

      {/* Prohibited Conduct Warning */}
      <div className="p-5 rounded-xl bg-red-950/40 border border-red-500/30 text-xs text-red-200 space-y-2">
        <div className="flex items-center gap-2 font-bold text-red-300">
          <AlertTriangle className="w-4 h-4" />
          <span>Strict Warning on Unlawful Use</span>
        </div>
        <p className="leading-relaxed">
          Prop money may NEVER be spent, tipped, used to purchase goods, or passed off as real currency. Knowingly attempting to utter counterfeit or prop money as genuine currency is a serious federal felony under Section 6 and Section 9 of the <em>Crimes (Currency) Act 1981</em>, punishable by imprisonment for up to 14 years.
        </p>
      </div>

    </div>
  );
}
