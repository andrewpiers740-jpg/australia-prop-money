'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, Plus, Minus, Trash2, ArrowRight, ShieldAlert, Sparkles, Check } from 'lucide-react';
import { useCart } from '@/src/context/CartContext';
import { SITE } from '@/src/config/site';
import { money } from '@/lib/order';

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    removeItem,
    updateQuantity,
    subtotal,
    itemCount,
    minOrderMet,
    freeShippingMet,
    distanceToMinOrder,
    distanceToFreeShipping,
    setIsCheckoutOpen,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState('');

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    if (!couponInput.trim()) return;

    if (couponInput.trim().toUpperCase() === SITE.rules.defaultCouponCode.toUpperCase()) {
      setAppliedCoupon(SITE.rules.defaultCouponCode);
      setCouponInput('');
    } else {
      setCouponError('Invalid coupon code. Try "Newbie" for 5% off.');
    }
  };

  const discountAmount = appliedCoupon ? subtotal * 0.05 : 0;
  const shippingFee = freeShippingMet || subtotal === 0 ? 0 : SITE.rules.standardShippingFee;
  const estimatedTotal = subtotal - discountAmount + shippingFee;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-slate-900 border-l border-slate-800 text-slate-100 flex flex-col shadow-2xl">
          
          {/* Header */}
          <div className="p-5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">Your Production Bag</h2>
              <span className="text-xs text-slate-400">({itemCount} items)</span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close bag"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Alerts: Min Order & Free Shipping */}
          <div className="px-5 py-3 bg-slate-950/60 border-b border-slate-800/80 space-y-2 text-xs">
            {/* Min order check ($200) */}
            {!minOrderMet ? (
              <div className="p-2.5 rounded-lg bg-amber-950/40 border border-amber-500/30 text-amber-200 flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block">Minimum Order: ${SITE.rules.minOrder}</span>
                  Add <strong className="text-white">{money(distanceToMinOrder)}</strong> more to fulfill minimum film dispatch threshold.
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between text-blue-400 font-medium">
                <span className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5" />
                  <span>Minimum order requirement met (${SITE.rules.minOrder})</span>
                </span>
              </div>
            )}

            {/* Free shipping check ($1000) */}
            {minOrderMet && (
              <div>
                <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                  <span>Free Express StarTrack Delivery</span>
                  <span>{freeShippingMet ? 'UNLOCKED' : `${money(distanceToFreeShipping)} away`}</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-blue-500 h-full rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(100, (subtotal / SITE.rules.freeShippingThreshold) * 100)}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-16 text-slate-400 space-y-3">
                <div className="text-4xl">🎬</div>
                <p className="text-sm">Your production bag is currently empty.</p>
                <Link
                  href="/shop/"
                  onClick={() => setIsCartOpen(false)}
                  className="inline-block px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors"
                >
                  Browse Prop Banknotes
                </Link>
              </div>
            ) : (
              items.map(item => (
                <div
                  key={item.id}
                  className="flex gap-4 p-3 rounded-lg bg-slate-950/40 border border-slate-800/80"
                >
                  <div className="relative w-18 h-18 rounded bg-slate-900 overflow-hidden shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-semibold text-white line-clamp-1">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-slate-500 hover:text-red-400 transition-colors p-0.5"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-[11px] text-slate-400 block mt-0.5">
                        {item.categoryLabel}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-slate-700 rounded bg-slate-900">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-0.5 text-slate-400 hover:text-white"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-medium tabular-nums text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-0.5 text-slate-400 hover:text-white"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-xs font-bold text-blue-400 tabular-nums">
                        {money(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout */}
          {items.length > 0 && (
            <div className="p-5 border-t border-slate-800 bg-slate-950/80 space-y-3">
              
              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Discount code (e.g. Newbie)"
                  value={couponInput}
                  onChange={e => setCouponInput(e.target.value)}
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors"
                >
                  Apply
                </button>
              </form>

              {appliedCoupon && (
                <div className="text-[11px] text-blue-400 flex items-center justify-between">
                  <span>Coupon &quot;{appliedCoupon}&quot; (5% discount applied)</span>
                  <button
                    onClick={() => setAppliedCoupon(null)}
                    className="text-slate-400 hover:text-red-400 text-[10px] underline"
                  >
                    Remove
                  </button>
                </div>
              )}

              {couponError && (
                <div className="text-[11px] text-red-400">{couponError}</div>
              )}

              {/* Totals Table */}
              <div className="space-y-1.5 text-xs pt-2">
                <div className="flex justify-between text-slate-400">
                  <span>Subtotal</span>
                  <span className="text-white tabular-nums">{money(subtotal)}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-blue-400">
                    <span>Discount (5%)</span>
                    <span className="tabular-nums">-{money(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-400">
                  <span>Estimated Shipping</span>
                  <span className="text-white">
                    {shippingFee === 0 ? 'FREE' : money(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-slate-800">
                  <span>Estimated Total</span>
                  <span className="text-blue-400 tabular-nums">
                    {money(estimatedTotal)}
                  </span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                disabled={!minOrderMet}
                onClick={() => {
                  setIsCartOpen(false);
                  setIsCheckoutOpen(true);
                }}
                className={`w-full py-3 px-4 rounded-lg font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md ${
                  minOrderMet
                    ? 'bg-blue-600 hover:bg-blue-500 active:scale-[0.99] text-white cursor-pointer'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                }`}
              >
                <span>{minOrderMet ? 'Proceed to Order Checkout' : `Min Order $${SITE.rules.minOrder} Required`}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center text-[10px] text-slate-500">
                Supports PayID, Direct Bank Transfer &amp; Crypto (10% off).
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
