'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Search, Menu, X, Shield, Film, Lock, ChevronDown, Sparkles } from 'lucide-react';
import { useCart } from '@/src/context/CartContext';
import { SITE } from '@/src/config/site';
import { TransparentLogo } from '@/src/components/TransparentLogo';

export function Nav() {
  const pathname = usePathname();
  const { itemCount, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const categoriesList = [
    { label: 'All Products', href: '/shop/' },
    { label: 'Australian Dollars', href: '/shop/aud/' },
    { label: 'US Dollars', href: '/shop/usd/' },
    { label: 'Euro', href: '/shop/eur/' },
    { label: 'New Zealand Dollars', href: '/shop/nzd/' },
    { label: 'Great British Pounds', href: '/shop/gbp/' },
    { label: 'Canadian Dollars', href: '/shop/cad/' },
    { label: 'Accessories & Equipment', href: '/shop/accessories/' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E5E7EB] text-[#0F2544] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-28 flex items-center justify-between gap-8 py-2">
        
        {/* Zone 1: Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 text-lg sm:text-xl font-bold tracking-tight text-[#0F2544] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
        >
          <TransparentLogo src="/images/logo.jfif" alt={SITE.name} height={78} />
        </Link>

        {/* Zone 2: Navigation Links with Categories Dropdown */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#0F2544]">
          
          {/* Categories Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('categories')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              className="flex items-center gap-1.5 py-2 hover:text-[#C58B2A] transition-colors whitespace-nowrap cursor-pointer text-[#0F2544]"
            >
              <span>Categories</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#0F2544]/60" />
            </button>

            {openDropdown === 'categories' && (
              <div className="absolute top-full left-0 w-64 p-2 bg-white border border-[#E5E7EB] rounded-xl shadow-xl space-y-1 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-3 py-1.5 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                  Shop By Category
                </div>
                {categoriesList.map(item => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-3 py-2 rounded-lg hover:bg-amber-50 transition-colors text-xs font-semibold text-[#0F2544] hover:text-[#C58B2A]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* 4. Wholesale */}
          <Link
            href="/wholesale/"
            className={`whitespace-nowrap transition-colors hover:text-[#C58B2A] ${
              pathname === '/wholesale/' ? 'text-[#C58B2A] font-bold underline underline-offset-4' : 'text-[#0F2544]'
            }`}
          >
            Studio Wholesale
          </Link>

          {/* About Us */}
          <Link
            href="/about/"
            className={`whitespace-nowrap transition-colors hover:text-[#C58B2A] ${
              pathname === '/about/' ? 'text-[#C58B2A] font-bold underline underline-offset-4' : 'text-[#0F2544]'
            }`}
          >
            About Us
          </Link>

          {/* Contact Us */}
          <Link
            href="/contact/"
            className={`whitespace-nowrap transition-colors hover:text-[#C58B2A] ${
              pathname === '/contact/' ? 'text-[#C58B2A] font-bold underline underline-offset-4' : 'text-[#0F2544]'
            }`}
          >
            Contact Us
          </Link>

          {/* 6. Tracking */}
          <Link
            href="/tracking/"
            className={`whitespace-nowrap transition-colors hover:text-[#C58B2A] ${
              pathname === '/tracking/' ? 'text-[#C58B2A] font-bold underline underline-offset-4' : 'text-[#0F2544]'
            }`}
          >
            Track Order
          </Link>

        </nav>

        {/* Zone 3: Actions (Search, Admin link, Cart Drawer trigger) */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/search/"
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800/80 rounded-lg transition-colors"
            aria-label="Search prop banknotes"
          >
            <Search className="w-4 h-4" />
          </Link>

          <Link
            href="/admin/"
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 rounded-md border border-slate-800 transition-colors"
            title="Passcode-gated Admin Reply Portal"
          >
            <Lock className="w-3 h-3 text-blue-500" />
            <span>Portal</span>
          </Link>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium text-white bg-blue-700 hover:bg-blue-600 active:scale-95 rounded-lg transition-all shadow-sm"
            aria-label="View Cart"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Bag</span>
            {itemCount > 0 && (
              <span className="inline-flex items-center justify-center bg-amber-400 text-slate-950 text-[11px] font-bold rounded-full h-5 min-w-[20px] px-1 tabular-nums">
                {itemCount}
              </span>
            )}
          </button>

          {/* Mobile hamburger menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-900/98 px-5 py-5 space-y-4 max-h-[80vh] overflow-y-auto">
          
          {/* Categories */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-blue-400 mb-1.5">
              Shop Categories
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {categoriesList.map(cat => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block p-2 rounded-lg bg-slate-950/60 border border-slate-800/80 text-xs text-slate-200 hover:text-blue-300 font-medium"
                >
                  {cat.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Static Links */}
          <div className="pt-2 border-t border-slate-800 space-y-1">
            <Link
              href="/wholesale/"
              onClick={() => setMobileMenuOpen(false)}
              className="block p-2 text-xs font-medium text-slate-200 hover:text-blue-400"
            >
              Studio Wholesale Quotes
            </Link>
            <Link
              href="/about/"
              onClick={() => setMobileMenuOpen(false)}
              className="block p-2 text-xs font-medium text-slate-200 hover:text-blue-400"
            >
              About Us
            </Link>
            <Link
              href="/contact/"
              onClick={() => setMobileMenuOpen(false)}
              className="block p-2 text-xs font-medium text-slate-200 hover:text-blue-400"
            >
              Contact Us
            </Link>
            <Link
              href="/tracking/"
              onClick={() => setMobileMenuOpen(false)}
              className="block p-2 text-xs font-medium text-slate-200 hover:text-blue-400"
            >
              Track Order Status
            </Link>
          </div>

          <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <Link
              href="/admin/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-1.5 py-1.5 px-3 bg-slate-800/80 rounded border border-slate-700 text-slate-300"
            >
              <Lock className="w-3.5 h-3.5 text-blue-400" />
              <span>Admin Reply Portal</span>
            </Link>
            <span className="text-[11px] text-slate-500">ABN {SITE.abn}</span>
          </div>

        </div>
      )}
    </header>
  );
}
