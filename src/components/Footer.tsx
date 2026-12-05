import React from 'react';
import Link from 'next/link';
import { ShieldCheck, ExternalLink, MapPin, Phone, Mail, FileText, Lock } from 'lucide-react';
import { SITE } from '@/src/config/site';
import { TransparentLogo } from '@/src/components/TransparentLogo';

export function Footer() {
  return (
    <footer className="bg-white text-[#0F2544] border-t border-[#E5E7EB] pt-16 pb-12 text-sm shadow-inner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#E5E7EB]">
          
          {/* Column 1: Company & ABN */}
          <div className="space-y-4">
            <Link href="/" className="inline-block group">
              <TransparentLogo src="/images/logo.jfif" alt={SITE.name} height={110} />
            </Link>
            <p className="text-slate-600 text-xs leading-relaxed">
              Prop currency manufacture and supply for Australian film productions, TV series, theatre, commercials, and training simulations.
            </p>
            <div className="pt-2 text-xs space-y-1.5 text-slate-600">
              <div className="font-bold text-[#0F2544]">
                {SITE.legalName}
              </div>
              <div className="flex items-center gap-1.5">
                <span>ABN:</span>
                <a
                  href={SITE.abnUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C58B2A] hover:underline font-mono inline-flex items-center gap-1"
                >
                  <span>{SITE.abn}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="flex items-center gap-1 text-slate-600">
                <MapPin className="w-3.5 h-3.5 text-[#C58B2A] shrink-0" />
                <span>{SITE.contact.location}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Information */}
          <div>
            <h4 className="text-[#0F2544] font-bold text-xs uppercase tracking-wider mb-4">
              Information &amp; Guides
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 font-medium">
              <li>
                <Link href="/about/" className="hover:text-[#C58B2A] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/prop-money-info/" className="hover:text-[#C58B2A] transition-colors">
                  Prop Money Guide
                </Link>
              </li>
              <li>
                <Link href="/faqs/" className="hover:text-[#C58B2A] transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/blog/" className="hover:text-[#C58B2A] transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-[#C58B2A] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/wholesale/" className="hover:text-[#C58B2A] transition-colors font-bold text-[#0F2544]">
                  Studio Wholesale Quotes
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Service */}
          <div>
            <h4 className="text-[#0F2544] font-bold text-xs uppercase tracking-wider mb-4">
              Customer Service
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 font-medium">
              <li>
                <Link href="/reviews/" className="hover:text-[#C58B2A] transition-colors font-bold text-[#0F2544] flex items-center gap-1">
                  <span>Trustpilot Reviews (412)</span>
                </Link>
              </li>
              <li>
                <Link href="/shipping/" className="hover:text-[#C58B2A] transition-colors">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/returns/" className="hover:text-[#C58B2A] transition-colors">
                  Returns &amp; Refunds
                </Link>
              </li>
              <li>
                <Link href="/payment/" className="hover:text-[#C58B2A] transition-colors">
                  Payment Information
                </Link>
              </li>
              <li>
                <Link href="/tracking/" className="hover:text-[#C58B2A] transition-colors">
                  Track Order Status
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal & Contact */}
          <div className="space-y-4">
            <h4 className="text-[#0F2544] font-bold text-xs uppercase tracking-wider mb-4">
              Legal &amp; Direct Line
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 font-medium">
              <li>
                <Link href="/privacy/" className="hover:text-[#C58B2A] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms/" className="hover:text-[#C58B2A] transition-colors">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/responsible-use/" className="hover:text-[#C58B2A] transition-colors">
                  Responsible Use
                </Link>
              </li>
              <li>
                <Link href="/compliance/" className="hover:text-[#C58B2A] transition-colors flex items-center gap-1 font-semibold text-[#0F2544]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C58B2A]" />
                  <span>RBA Reproduction Rules</span>
                </Link>
              </li>
              <li>
                <Link href="/admin/" className="hover:text-[#C58B2A] transition-colors flex items-center gap-1 font-semibold text-[#0F2544]">
                  <Lock className="w-3 h-3 text-[#C58B2A]" />
                  <span>Admin Reply Portal</span>
                </Link>
              </li>
            </ul>
            <div className="pt-2 space-y-1.5 text-xs text-slate-600">
              <a href={`tel:${SITE.contact.phone}`} className="flex items-center gap-2 hover:text-[#C58B2A] transition-colors">
                <Phone className="w-3.5 h-3.5 text-[#C58B2A]" />
                <span>{SITE.contact.phoneDisplay}</span>
              </a>
              <a href={`mailto:${SITE.contact.email}`} className="flex items-center gap-2 hover:text-[#C58B2A] transition-colors truncate">
                <Mail className="w-3.5 h-3.5 text-[#C58B2A]" />
                <span>{SITE.contact.email}</span>
              </a>
            </div>
          </div>

        </div>

        {/* Legal Disclaimer & RBA Compliance Strip */}
        <div className="py-8 border-b border-[#E5E7EB] text-[11px] text-slate-500 leading-relaxed space-y-2">
          <div className="flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-[#C58B2A] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#0F2544]">LEGAL COMPLIANCE NOTICE:</strong> All replica notes manufactured and distributed by {SITE.name} ({SITE.legalName}) strictly adhere to the provisions of the <em>Crimes (Currency) Act 1981 (Cth)</em> and the official reproduction guidelines issued by the Reserve Bank of Australia (RBA). Notes are produced on heavy matte paper stock with non-genuine scaling (&lt;75% of genuine banknote dimensions), explicit high-contrast &quot;NOT LEGAL TENDER&quot; and &quot;FOR MOTION PICTURE USE ONLY&quot; markings, and omit all authentic polymer security devices. These products are strictly intended for motion picture, television, theatrical, educational, and media production use. Knowingly attempting to utter or pass prop money as genuine currency is a severe federal criminal offence.
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} {SITE.legalName} (ABN {SITE.abn}). All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-[11px]">
            <span>Currency: AUD ($)</span>
            <span>·</span>
            <span>Geelong North VIC 3215</span>
            <span>·</span>
            <Link href="/compliance/" className="hover:text-[#C58B2A] underline">RBA Protocol</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
