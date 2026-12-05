import type { Metadata } from 'next';
import Link from 'next/link';
import { Film, CheckCircle2, ArrowRight } from 'lucide-react';
import { SITE } from '@/src/config/site';

export const metadata: Metadata = {
  title: `Quote Request Received | ${SITE.name}`,
  robots: {
    index: false,
    follow: true,
  },
};

export default function ThankYouWholesalePage() {
  return (
    <div className="max-w-md mx-auto px-4 py-20 sm:py-28 text-center space-y-6">
      <div className="w-16 h-16 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center mx-auto">
        <Film className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Wholesale Quote Logged
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Your production specifications have reached our studio quoting team. We will review volume schedules and email a formal itemized quote.
        </p>
      </div>

      <div className="pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs bg-blue-600 hover:bg-blue-500 text-white transition-colors"
        >
          <span>Return to Storefront</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
