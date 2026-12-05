'use client';

import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CopyFieldProps {
  label: string;
  value: string;
  copyable?: boolean;
}

export function CopyField({ label, value, copyable = true }: CopyFieldProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.warn('Clipboard copy error:', e);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-lg bg-slate-900/60 border border-slate-800 text-sm">
      <div className="min-w-0 flex-1 pr-2">
        <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-0.5">
          {label}
        </span>
        <span className="block font-mono text-sm text-slate-100 break-all select-all tabular-nums">
          {value}
        </span>
      </div>
      {copyable && (
        <button
          onClick={handleCopy}
          type="button"
          className={`shrink-0 self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
            copied
              ? 'bg-blue-600 text-white'
              : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
          }`}
          aria-label={`Copy ${label}`}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-white" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-slate-400" />
              <span>Copy</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}
