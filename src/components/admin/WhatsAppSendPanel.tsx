'use client';

import React, { useState } from 'react';
import { MessageSquare, Copy, Check, ExternalLink } from 'lucide-react';
import { waLink } from '@/lib/whatsapp';

interface WhatsAppSendPanelProps {
  recipientPhone: string;
  recipientName: string;
  messageText: string;
}

export function WhatsAppSendPanel({
  recipientPhone,
  recipientName,
  messageText,
}: WhatsAppSendPanelProps) {
  const [copied, setCopied] = useState(false);

  const cleanPhone = recipientPhone.replace(/[^0-9]/g, '');
  const targetLink = waLink(cleanPhone, messageText);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.warn('Copy error:', e);
    }
  };

  return (
    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold text-blue-400">
          <MessageSquare className="w-4 h-4" />
          <span>Direct WhatsApp Communication</span>
        </div>
        <span className="text-[11px] text-slate-400">{recipientName} ({recipientPhone})</span>
      </div>

      <div className="bg-slate-950 p-3 rounded-lg border border-slate-800/80 font-mono text-xs text-slate-300 whitespace-pre-wrap max-h-40 overflow-y-auto leading-relaxed">
        {messageText}
      </div>

      <div className="flex flex-wrap gap-2.5 pt-1">
        <a
          href={targetLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Send via WhatsApp</span>
          <ExternalLink className="w-3 h-3 ml-0.5" />
        </a>

        <button
          onClick={handleCopy}
          type="button"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-blue-400" />
              <span>Copied to Clipboard</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-slate-400" />
              <span>Copy Message</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
