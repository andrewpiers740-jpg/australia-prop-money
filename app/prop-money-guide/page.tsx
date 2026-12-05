import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Film, Award, CheckCircle2, ChevronRight, HelpCircle } from 'lucide-react';
import { SITE } from '@/src/config/site';

export const metadata = {
  title: `Ultimate Guide to Film & Stage Prop Money in Australia | ${SITE.name}`,
  description: 'Comprehensive authoritative guide on RBA regulations, Crimes (Currency) Act 1981 compliance, cinematic camera fidelity, and selecting prop banknotes for Australian film, TV, and media productions.',
};

export default function PropMoneyGuidePage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12 text-[#0F2544] bg-[#F9FAFB]">
      
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-600 font-medium">
        <Link href="/" className="hover:text-[#C58B2A]">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-[#0F2544] font-bold">Prop Money Guide</span>
      </nav>

      {/* Header Banner */}
      <header className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#09172E] via-[#0F2544] to-[#14325C] text-white space-y-4 shadow-xl border border-amber-500/30">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4 text-amber-400" />
          <span>Official Production Handbook</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          The Definitive Australian Prop Currency Guide
        </h1>
        <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
          Everything directors, cinematographers, prop masters, and indie filmmakers need to know about lawful currency reproduction, camera lighting performance, visual mass calculation, and RBA compliance in Australia.
        </p>
      </header>

      {/* Article Content */}
      <article className="bg-white p-8 sm:p-12 rounded-3xl border border-[#E5E7EB] shadow-sm space-y-8 text-slate-700 text-sm sm:text-base leading-relaxed">
        
        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-[#0F2544] tracking-tight">
            1. Legal Framework: RBA Regulations &amp; the Crimes (Currency) Act 1981
          </h2>
          <p>
            When producing films, television series, theatrical plays, or commercial photography in Australia, acquiring realistic currency is essential for narrative credibility. However, Australian federal law strictly regulates the reproduction of banknotes to prevent counterfeiting and fraud.
          </p>
          <p>
            Manufactured and supplied by <strong>{SITE.legalName}</strong> (ABN: {SITE.abn}) in Geelong North, Victoria, our prop currency strictly adheres to the guidelines established by the <strong>Reserve Bank of Australia (RBA)</strong> and the <strong>Crimes (Currency) Act 1981 (Cth)</strong>. Under federal legislation, reproducing currency is entirely lawful provided specific compliance criteria are met:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-800 font-medium">
            <li><strong>Dimensional Scaling:</strong> All replica banknotes must be scaled significantly smaller (&lt;75% of genuine length and width) or larger (&gt;150%) than official circulating Australian banknotes.</li>
            <li><strong>Explicit Markings:</strong> Every note must feature prominent, high-contrast &ldquo;NOT LEGAL TENDER&rdquo; and &ldquo;FOR MOTION PICTURE USE ONLY&rdquo; inscriptions.</li>
            <li><strong>Substrate &amp; Security Distinction:</strong> Prop notes must omit authentic security features such as clear transparent polymer windows, holographic Optically Variable Devices (OVDs), and counterfeit-grade microprinting.</li>
          </ul>
          <p>
            By complying with these federal standards, {SITE.name} provides Australian production crews with complete legal peace of mind. Every order includes a Certificate of Prop Status for your on-set safety officer.
          </p>
        </section>

        <hr className="border-[#E5E7EB]" />

        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-[#0F2544] tracking-tight">
            2. Engineered for the Lens: Why Matte Stock Beats Real Polymer
          </h2>
          <p>
            A common mistake made by inexperienced prop buyers is attempting to use real currency or glossy counterfeit novelties on set. Real Australian polymer banknotes are engineered with specular surfaces designed to reflect light and resist wear. Under high-key studio lighting, film spotlights, and 4K digital sensors, real currency acts like a mirror, bouncing harsh white hotspots and ruining takes.
          </p>
          <p>
            {SITE.name} prop banknotes are printed on specialized heavy-weight (120gsm) matte non-glare paper stock. This specific formulation absorbs directional studio lighting naturally, allowing actors to handle, fan, count, and toss cash stacks without sensor clipping or glare blowouts. Furthermore, our stock provides authentic tactile feedback (&ldquo;slip and snap&rdquo;) when fanned in close-up shots.
          </p>
        </section>

        <hr className="border-[#E5E7EB]" />

        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-[#0F2544] tracking-tight">
            3. Calculating Visual Fill: Choosing the Right Stacks &amp; Briefcases
          </h2>
          <p>
            Different scenes require vastly different amounts of cash on screen. Understanding visual mass ensures your budget matches your script requirements:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-5 rounded-2xl bg-[#FBF7EF] border border-[#C58B2A]/30 space-y-2">
              <h3 className="font-bold text-[#0F2544]">Wallet &amp; Pocket Stash (1–2 Stacks)</h3>
              <p className="text-xs text-slate-600">
                Perfect for quick close-ups of characters paying for coffee, showing a wallet during a traffic stop, or casual pocket cash.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#FBF7EF] border border-[#C58B2A]/30 space-y-2">
              <h3 className="font-bold text-[#0F2544]">Music Video &amp; Till Drops (5–10 Stacks)</h3>
              <p className="text-xs text-slate-600">
                Ideal for table spreads, retail till registers, and hip-hop music video sequences requiring vibrant fanned color arrays.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#FBF7EF] border border-[#C58B2A]/30 space-y-2">
              <h3 className="font-bold text-[#0F2544]">Half Million Brick ($500,000 / 50 Stacks)</h3>
              <p className="text-xs text-slate-600">
                Substantial physical mass for safe-house caches, syndicate drops, and dramatic duffel bag reveals.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#FBF7EF] border border-[#C58B2A]/30 space-y-2">
              <h3 className="font-bold text-[#0F2544]">1 Million Heist Briefcase ($1,000,000 / 100 Stacks)</h3>
              <p className="text-xs text-slate-600">
                The ultimate turnkey cinematic centerpiece featuring 100 banded stacks packed inside a custom aluminum hardcase.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-[#E5E7EB]" />

        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-[#0F2544] tracking-tight">
            4. On-Set Care, Handling &amp; Storage Tips
          </h2>
          <p>
            To keep your prop currency looking pristine across multi-day shooting schedules, follow these professional prop department guidelines:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-800 font-medium">
            <li><strong>Keep Dry and Clean:</strong> Matte paper stock can absorb moisture or oils from hands over extended handling. Store stacks in zip-lock humidity bags between takes.</li>
            <li><strong>Maintain Bank Wrapper Integrity:</strong> Keep paper belly bands intact until shooting begins to preserve crisp stack edges.</li>
            <li><strong>Secure Storage:</strong> Between shooting days, store prop briefcases and bulk bricks in secure production lockups, as realistic prop money can easily be mistaken for genuine currency if left unattended in public view.</li>
          </ul>
        </section>

        <div className="pt-6 border-t border-[#E5E7EB] flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50 p-6 rounded-2xl">
          <div>
            <h3 className="font-bold text-[#0F2544]">Ready to equip your next production?</h3>
            <p className="text-xs text-slate-600">Explore our complete catalog of RBA-compliant prop banknotes with rapid express dispatch from Victoria.</p>
          </div>
          <Link
            href="/shop/"
            className="px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider bg-[#C58B2A] hover:bg-[#b07b22] text-[#0F2544] transition-all shadow-md shrink-0"
          >
            Browse Catalog
          </Link>
        </div>

      </article>

    </main>
  );
}
