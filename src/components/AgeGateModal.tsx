'use client';

import React, { useState, useEffect } from 'react';
import { ShieldCheck, AlertTriangle } from 'lucide-react';
import { SITE } from '@/src/config/site';

export function AgeGateModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const accepted = localStorage.getItem('apm_compliance_accepted_v1');
      if (!accepted) {
        setIsOpen(true);
      }
    } catch (e) {
      // ignore
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem('apm_compliance_accepted_v1', 'true');
    } catch (e) {
      // ignore
    }
    setIsOpen(false);
  };

  const handleDecline = () => {
    window.location.href = 'https://www.rba.gov.au/banknotes/legal/reproducing-banknotes.html';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl text-slate-100 p-6 sm:p-8 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
        
        <div className="w-14 h-14 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 flex items-center justify-center mx-auto">
          <ShieldCheck className="w-8 h-8" />
        </div>

        <div className="text-center space-y-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-400 block">
            Reserve Bank of Australia Compliance
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Cinematic Prop Verification
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed max-w-md mx-auto">
            {SITE.name} ({SITE.legalName}) manufactures replica prop banknotes strictly intended for motion picture, television, theatrical, commercial, and educational media productions.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 text-xs text-slate-300 space-y-2 leading-relaxed">
          <div className="flex items-center gap-2 text-amber-400 font-semibold text-xs">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Crimes (Currency) Act 1981 (Cth) Notice:</span>
          </div>
          <p>
            1. All notes are non-genuine scaled replicas (&lt;75% size) and marked &quot;NOT LEGAL TENDER&quot;.<br />
            2. You must be 18 years or older to purchase.<br />
            3. Knowingly attempting to utter or pass prop money as genuine currency is a federal criminal offence.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={handleAccept}
            className="flex-1 py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-blue-600 hover:bg-blue-500 active:scale-95 text-white transition-all shadow-md"
          >
            I Confirm 18+ &amp; Agree to RBA Terms
          </button>
          <button
            onClick={handleDecline}
            className="py-3 px-4 rounded-xl font-medium text-xs text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors"
          >
            Exit to RBA Guidelines
          </button>
        </div>

      </div>
    </div>
  );
}
