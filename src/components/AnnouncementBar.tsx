'use client';

import React, { useState } from 'react';
import { X, ShieldCheck, Truck, Zap } from 'lucide-react';
import { SITE } from '@/src/config/site';

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative bg-blue-950 text-blue-100 text-xs py-2 px-4 border-b border-blue-900/60 z-40">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex-1 flex items-center justify-center gap-6 overflow-x-auto py-0.5 whitespace-nowrap text-[11px] sm:text-xs">
          <span className="flex items-center gap-1.5 font-medium text-blue-300">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400 shrink-0" />
            <span>RBA Compliant &amp; Scaled Film Currency</span>
          </span>
          <span className="hidden sm:inline-block text-blue-700">·</span>
          <span className="flex items-center gap-1.5 text-blue-200">
            <Truck className="w-3.5 h-3.5 text-blue-400 shrink-0" />
            <span>Free Express StarTrack on orders over ${SITE.rules.freeShippingThreshold}</span>
          </span>
          <span className="hidden md:inline-block text-blue-700">·</span>
          <span className="hidden md:flex items-center gap-1.5 text-amber-300 font-medium">
            <Zap className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>10% Instant Crypto Discount at checkout</span>
          </span>
        </div>
        <button
          onClick={() => setVisible(false)}
          className="p-1 hover:text-white transition-colors text-blue-400 shrink-0"
          aria-label="Dismiss banner"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
