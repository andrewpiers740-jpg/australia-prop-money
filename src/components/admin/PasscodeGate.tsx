'use client';

import React, { useState } from 'react';
import { Lock, ArrowRight, ShieldCheck, KeyRound } from 'lucide-react';
import { useAdminAuth } from './AdminPasscodeContext';
import { SITE } from '@/src/config/site';

export function PasscodeGate({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, login } = useAdminAuth();
  const [inputCode, setInputCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!inputCode.trim()) {
      setError('Please enter the admin passcode.');
      return;
    }

    setLoading(true);
    const success = login(inputCode.trim());
    setLoading(false);

    if (!success) {
      setError('Invalid passcode.');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-4 text-slate-100">
        <div className="w-full max-w-md p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6">
          
          <div className="w-12 h-12 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>

          <div className="text-center space-y-1">
            <h1 className="text-xl font-bold text-white tracking-tight">
              {SITE.name} Reply Portal
            </h1>
            <p className="text-xs text-slate-400">
              Passcode-gated dispatch &amp; payment communication hub
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Admin Passcode
              </label>
              <div className="relative">
                <input
                  type="password"
                  autoFocus
                  placeholder="Enter passcode..."
                  value={inputCode}
                  onChange={e => setInputCode(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                />
                <KeyRound className="absolute right-3.5 top-3 w-4 h-4 text-slate-500" />
              </div>
            </div>

            {error && (
              <div className="text-xs text-red-400 text-center">{error}</div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-xl font-semibold text-xs uppercase tracking-wider bg-blue-600 hover:bg-blue-500 active:scale-[0.99] text-white flex items-center justify-center gap-2 transition-all shadow-md"
            >
              <span>Unlock Reply Portal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-2 border-t border-slate-800/80 text-center">
            <span className="text-[11px] text-slate-500">
              Default passcode: <code className="text-blue-400 font-mono">propshop2026</code>
            </span>
          </div>

        </div>
      </div>
    );
  }

  return <>{children}</>;
}
