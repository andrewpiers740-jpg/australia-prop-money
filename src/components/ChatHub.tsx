'use client';

import React, { useState } from 'react';
import { MessageSquare, Phone, Mail, X, Shield, ExternalLink, HelpCircle } from 'lucide-react';
import { SITE } from '@/src/config/site';
import { waCustomerGeneralChatLink } from '@/lib/whatsapp';

export function ChatHub() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40">
      
      {/* Floating Launcher Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs shadow-xl shadow-blue-950/40 active:scale-95 transition-all"
          aria-label="Open production support chat"
        >
          <MessageSquare className="w-4 h-4" />
          <span className="hidden sm:inline">Prop Support</span>
        </button>
      )}

      {/* Expanded Hub Card */}
      {isOpen && (
        <div className="w-80 sm:w-90 rounded-2xl bg-slate-900 border border-slate-800 text-slate-100 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          
          {/* Card Header */}
          <div className="p-4 bg-blue-950/80 border-b border-blue-900/60 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-blue-600/30 flex items-center justify-center text-blue-400">
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white leading-tight">{SITE.name}</h3>
                <span className="text-[11px] text-blue-300">Geelong North Dispatch Line</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-blue-400 hover:text-white rounded hover:bg-blue-900/50"
              aria-label="Close chat hub"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Contact Links */}
          <div className="p-4 space-y-2.5 text-xs">
            <p className="text-slate-400 text-[11px] mb-3">
              Need custom prop denominations, rush courier dispatch, or legal clearance advice for a film set?
            </p>

            {/* WhatsApp Link - opens Hi Australia Prop Money, ... */}
            <a
              href={waCustomerGeneralChatLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-blue-500/50 transition-all text-white group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-xs">Chat on WhatsApp</div>
                  <div className="text-[11px] text-slate-400">{SITE.contact.whatsappDisplay}</div>
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-400" />
            </a>

            {/* Direct Phone Call */}
            <a
              href={`tel:${SITE.contact.phone}`}
              className="flex items-center justify-between p-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-blue-500/50 transition-all text-white group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-xs">Call Production Desk</div>
                  <div className="text-[11px] text-slate-400">{SITE.contact.phoneDisplay}</div>
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-400" />
            </a>

            {/* Email Us */}
            <a
              href={`mailto:${SITE.contact.email}`}
              className="flex items-center justify-between p-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-blue-500/50 transition-all text-white group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-600/20 text-amber-400 flex items-center justify-center">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-xs">Email Enquiries</div>
                  <div className="text-[11px] text-slate-400 truncate max-w-[150px]">{SITE.contact.email}</div>
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400" />
            </a>

            <div className="pt-2 text-center">
              <span className="text-[10px] text-slate-500">
                Operated by {SITE.legalName} · ABN {SITE.abn}
              </span>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
