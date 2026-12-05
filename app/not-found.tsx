import Link from 'next/link';
import { ShieldAlert, ArrowRight } from 'lucide-react';
import { SITE } from '@/src/config/site';

export const metadata = {
  title: `Page Not Found | ${SITE.name}`,
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="max-w-md mx-auto px-4 py-24 sm:py-32 text-center space-y-6">
      <div className="w-16 h-16 rounded-full bg-slate-900 text-amber-400 border border-slate-800 flex items-center justify-center mx-auto">
        <ShieldAlert className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-mono text-blue-400 font-bold">404 ERROR</span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Page Not Found
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          The requested prop page or resource does not exist or has been relocated.
        </p>
      </div>

      <div className="pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs bg-blue-600 hover:bg-blue-500 text-white transition-colors"
        >
          <span>Return to Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
