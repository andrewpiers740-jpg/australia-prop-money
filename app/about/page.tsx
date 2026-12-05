import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShieldCheck, MapPin, ExternalLink, Film, CheckCircle2 } from 'lucide-react';
import { SITE } from '@/src/config/site';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      
      <div className="space-y-3 text-center sm:text-left">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 block">
          Behind the Screen
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          About {SITE.legalName}
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
          Australia&apos;s specialist manufacturer of Reserve Bank of Australia compliant prop banknotes for motion picture, television, theatrical, commercial, and artistic media.
        </p>
      </div>



      <div className="prose prose-invert max-w-none text-xs sm:text-sm text-slate-300 space-y-4 leading-relaxed">
        <h2 className="text-xl font-bold text-white tracking-tight">Our Mission &amp; Origins</h2>
        <p>
          Founded in Geelong North, Victoria, <strong>{SITE.legalName}</strong> was established to solve a critical dilemma faced by Australian art directors, cinematographers, and prop masters: achieving photorealistic, tactile cash visual volume on camera without infringing federal counterfeiting statutes.
        </p>
        <p>
          Genuine Australian currency is printed on patented polymer substrate. On modern cinema cameras (such as ARRI Alexa, RED, and Sony Venice), genuine polymer notes create intense high-key specular reflections and glare that wash out on-camera detail. Moreover, having large sums of genuine cash on set creates massive security, insurance, and liability headaches.
        </p>

        <h2 className="text-xl font-bold text-white tracking-tight pt-4">Legal Foundation &amp; RBA Strict Adherence</h2>
        <p>
          Every prop banknote produced by <strong>{SITE.name}</strong> strictly honors the guidelines established by the <strong>Reserve Bank of Australia (RBA)</strong> and the <strong>Crimes (Currency) Act 1981 (Cth)</strong>.
        </p>
        
        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3 my-6">
          <h3 className="text-sm font-semibold text-blue-400">Verified Business Registration:</h3>
          <ul className="list-disc pl-5 space-y-1 text-xs text-slate-300">
            <li><strong>Entity:</strong> {SITE.legalName}</li>
            <li>
              <strong>ABN:</strong>{' '}
              <a
                href={SITE.abnUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline font-mono inline-flex items-center gap-1"
              >
                <span>{SITE.abn}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </li>
            <li><strong>Headquarters &amp; Dispatch:</strong> {SITE.contact.location}</li>
            <li><strong>Governing Statute:</strong> Crimes (Currency) Act 1981</li>
          </ul>
        </div>

        <p>
          Our prop banknotes feature non-genuine scaling (&lt;75% size), high-contrast dual-sided disclaimers stating &quot;NOT LEGAL TENDER&quot; and &quot;FOR MOTION PICTURE USE ONLY&quot;, and omit all authentic security features (no polymer windows, no holograms, non-genuine serial numbers).
        </p>
      </div>

      <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          href="/shop/"
          className="px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-md"
        >
          Explore Prop Catalog
        </Link>
        <Link
          href="/contact/"
          className="text-xs text-slate-400 hover:text-white"
        >
          Contact Geelong North Headquarters &rarr;
        </Link>
      </div>

    </div>
  );
}
