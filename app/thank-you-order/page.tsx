import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail, CheckCircle2, ArrowRight } from 'lucide-react';
import { SITE } from '@/src/config/site';

export const metadata: Metadata = {
  title: `Order Received | ${SITE.name}`,
  robots: {
    index: false,
    follow: true,
  },
};

export default function ThankYouOrderPage() {
  return (
    <div className="max-w-md mx-auto px-4 py-20 sm:py-28 text-center space-y-6">
      
      <div className="w-16 h-16 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center mx-auto">
        <Mail className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 block">
          Order Successfully Placed
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Watch for Your Payment Details Email
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Thank you for choosing {SITE.name}. We have received your order details and an official confirmation email has been dispatched to your inbox.
        </p>
      </div>

      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-400 space-y-2 text-left leading-relaxed">
        <strong className="text-white block">Next Steps:</strong>
        <p>1. Check your email for your itemized invoice and secure payment instructions.</p>
        <p>2. Complete your PayID, direct transfer, or crypto payment as detailed.</p>
        <p>3. Once confirmed, your prop currency package will be sealed and handed to StarTrack Express.</p>
      </div>

      <div className="pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-xs uppercase tracking-wider bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-md"
        >
          <span>Return to Storefront</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

    </div>
  );
}
