'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, ShoppingCart, MessageSquare, Send, LogOut, ExternalLink, Shield } from 'lucide-react';
import { useAdminAuth } from './AdminPasscodeContext';
import { SITE } from '@/src/config/site';

export function AdminNav() {
  const pathname = usePathname();
  const { logout } = useAdminAuth();

  const links = [
    { label: 'Hub', href: '/admin/', icon: LayoutDashboard },
    { label: 'Orders', href: '/admin/orders/', icon: ShoppingCart },
    { label: 'Enquiries', href: '/admin/enquiries/', icon: MessageSquare },
    { label: 'Send Payment Info', href: '/admin/send-payment-email/', icon: Send },
  ];

  return (
    <header className="bg-slate-950 border-b border-slate-800 text-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        
        {/* Brand Lockup */}
        <div className="flex items-center gap-3">
          <Link
            href="/admin/"
            className="flex items-center gap-2 font-bold text-white text-sm hover:text-blue-400 transition-colors"
          >
            <div className="w-7 h-7 rounded bg-blue-600/30 text-blue-400 flex items-center justify-center border border-blue-500/40">
              <Shield className="w-3.5 h-3.5" />
            </div>
            <span>Reply Portal</span>
          </Link>
          <span className="text-xs text-slate-500 hidden sm:inline">|</span>
          <span className="text-xs text-slate-400 hidden sm:inline">{SITE.legalName}</span>
        </div>

        {/* Links */}
        <nav className="flex items-center gap-1 sm:gap-2">
          {links.map(item => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Link
            href="/"
            target="_blank"
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg text-xs flex items-center gap-1"
            title="Open Public Storefront"
          >
            <span className="hidden md:inline">Store</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={logout}
            className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-slate-900 rounded-lg text-xs flex items-center gap-1 transition-colors"
            title="Sign out of Admin Portal"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Lock</span>
          </button>
        </div>

      </div>
    </header>
  );
}
