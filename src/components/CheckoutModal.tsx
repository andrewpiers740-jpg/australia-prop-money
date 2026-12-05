'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { X, ShieldCheck, CheckCircle2, ArrowRight, MessageSquare, AlertCircle } from 'lucide-react';
import { useCart } from '@/src/context/CartContext';
import { SITE } from '@/src/config/site';
import { money } from '@/lib/order';

export function CheckoutModal() {
  const router = useRouter();
  const {
    items,
    subtotal,
    isCheckoutOpen,
    setIsCheckoutOpen,
    clearCart,
    freeShippingMet,
  } = useCart();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [orderComplete, setOrderComplete] = useState<any>(null);

  // Form State
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [shippingCity, setShippingCity] = useState('');
  const [shippingState, setShippingState] = useState('VIC');
  const [shippingPostcode, setShippingPostcode] = useState('');
  const [shippingOption, setShippingOption] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'crypto' | 'payid' | 'bank_transfer'>('crypto');
  const [couponCode, setCouponCode] = useState('');
  const [notes, setNotes] = useState('');
  const [complianceChecked, setComplianceChecked] = useState(true);

  if (!isCheckoutOpen) return null;

  // Pricing calculations
  // Crypto gives 10% automatic discount
  const isCrypto = paymentMethod === 'crypto';
  const cryptoDiscount = isCrypto ? subtotal * 0.10 : 0;
  const couponDiscount = couponCode.trim().toUpperCase() === 'NEWBIE' ? subtotal * 0.05 : 0;
  const totalDiscount = cryptoDiscount + couponDiscount;

  const baseShippingFee = freeShippingMet
    ? 0
    : shippingOption === 'express'
    ? SITE.rules.expressShippingFee
    : SITE.rules.standardShippingFee;

  const finalTotal = Math.max(0, subtotal - totalDiscount + baseShippingFee);

  const handleSubmitOrder = async (channel: 'online' | 'whatsapp') => {
    setError('');

    // Form validations
    if (!customerName.trim() || !customerEmail.trim() || !customerPhone.trim() || !shippingAddress.trim()) {
      setError('Please complete all required fields (Name, Email, Phone, Shipping Address).');
      return;
    }

    if (!complianceChecked) {
      setError('You must confirm compliance with the RBA motion picture prop regulations to proceed.');
      return;
    }

    if (subtotal < SITE.rules.minOrder) {
      setError(`Minimum order amount is $${SITE.rules.minOrder}.`);
      return;
    }

    setLoading(true);

    try {
      const payload = {
        formName: 'order',
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
        customerPhone: customerPhone.trim(),
        companyName: companyName.trim(),
        shippingAddress: shippingAddress.trim(),
        shippingCity: shippingCity.trim(),
        shippingState,
        shippingPostcode: shippingPostcode.trim(),
        items,
        subtotal,
        discount: totalDiscount,
        discountCode: [
          isCrypto ? 'CRYPTO10' : null,
          couponDiscount > 0 ? 'NEWBIE' : null,
        ].filter(Boolean).join(' + '),
        shippingFee: baseShippingFee,
        shippingMethod: freeShippingMet
          ? 'Free Express StarTrack Courier'
          : shippingOption === 'express'
          ? 'StarTrack Express Courier'
          : 'Standard AusPost Tracked',
        total: finalTotal,
        paymentMethod:
          paymentMethod === 'crypto'
            ? 'Cryptocurrency (BTC/USDT/ETH/SOL) - 10% Off'
            : paymentMethod === 'payid'
            ? 'PayID'
            : 'Direct Bank Transfer (EFT)',
        channel,
        notes: notes.trim(),
      };

      const res = await fetch('/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to place order.');
      }

      setOrderComplete(data);
      clearCart();

      // If customer chose WhatsApp channel, open their WhatsApp link immediately
      if (channel === 'whatsapp' && data.waLink) {
        window.open(data.waLink, '_blank');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl text-slate-100 shadow-2xl overflow-hidden my-6">
        
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <span>Production Order Checkout</span>
              <ShieldCheck className="w-4 h-4 text-blue-400" />
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              PROP SHOP PTY LTD · Geelong North, VIC · ABN {SITE.abn}
            </p>
          </div>
          <button
            onClick={() => setIsCheckoutOpen(false)}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Order Success State */}
        {orderComplete ? (
          <div className="p-6 sm:p-8 space-y-6 text-center">
            <div className="w-16 h-16 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center mx-auto border border-blue-500/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 block mb-1">
                Order Placed Successfully
              </span>
              <h3 className="text-2xl font-bold text-white">
                Reference #{orderComplete.orderNumber}
              </h3>
              <p className="text-sm text-slate-400 mt-2 max-w-md mx-auto leading-relaxed">
                We have registered your order in our Geelong North warehouse. A confirmation email has been dispatched to{' '}
                <strong className="text-white">{customerEmail}</strong>.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 max-w-md mx-auto text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Order Reference:</span>
                <span className="font-mono font-bold text-white">#{orderComplete.orderNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Total Payable:</span>
                <span className="font-bold text-blue-400">{money(orderComplete.order?.total || finalTotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Payment Channel:</span>
                <span className="text-slate-200">{orderComplete.order?.paymentMethod}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  setIsCheckoutOpen(false);
                  router.push(`/order/payment-details/?ref=${orderComplete.orderNumber}`);
                }}
                className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 font-semibold text-xs text-white transition-colors"
              >
                View Payment Instructions &amp; Pay
              </button>

              {orderComplete.waLink && (
                <a
                  href={orderComplete.waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 font-semibold text-xs text-slate-200 flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-blue-400" />
                  <span>Send on WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        ) : (
          /* Checkout Form */
          <div className="p-5 sm:p-6 max-h-[75vh] overflow-y-auto space-y-6">
            
            {error && (
              <div className="p-3.5 rounded-lg bg-red-950/50 border border-red-500/30 text-red-200 text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* 1. Customer Information */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                1. Customer &amp; Production Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-300 mb-1">
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={e => setCustomerName(e.target.value)}
                    placeholder="e.g. John Miller"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-300 mb-1">
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={e => setCustomerEmail(e.target.value)}
                    placeholder="e.g. john@filmaustralia.com.au"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-300 mb-1">
                    Phone / Mobile Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={e => setCustomerPhone(e.target.value)}
                    placeholder="e.g. 0412 345 678"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-300 mb-1">
                    Production / Company Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={e => setCompanyName(e.target.value)}
                    placeholder="e.g. Screen Victoria / Studio Co."
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* 2. Shipping Address */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                2. Australian Delivery Address
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-slate-300 mb-1">
                    Street Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingAddress}
                    onChange={e => setShippingAddress(e.target.value)}
                    placeholder="e.g. Suite 4, 120 Collins Street"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs text-slate-300 mb-1">Suburb / City</label>
                    <input
                      type="text"
                      value={shippingCity}
                      onChange={e => setShippingCity(e.target.value)}
                      placeholder="e.g. Melbourne"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-300 mb-1">State</label>
                    <select
                      value={shippingState}
                      onChange={e => setShippingState(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                    >
                      <option value="VIC">Victoria (VIC)</option>
                      <option value="NSW">New South Wales (NSW)</option>
                      <option value="QLD">Queensland (QLD)</option>
                      <option value="WA">Western Australia (WA)</option>
                      <option value="SA">South Australia (SA)</option>
                      <option value="TAS">Tasmania (TAS)</option>
                      <option value="ACT">Australian Capital Territory (ACT)</option>
                      <option value="NT">Northern Territory (NT)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-slate-300 mb-1">Postcode</label>
                    <input
                      type="text"
                      value={shippingPostcode}
                      onChange={e => setShippingPostcode(e.target.value)}
                      placeholder="e.g. 3000"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Shipping Method */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                3. Courier Shipping Option
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  onClick={() => setShippingOption('standard')}
                  className={`p-3.5 rounded-xl border cursor-pointer flex flex-col justify-between transition-all ${
                    shippingOption === 'standard'
                      ? 'bg-blue-950/30 border-blue-500 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="font-semibold text-xs flex items-center justify-between">
                    <span>AusPost Express Tracked</span>
                    <span className="text-blue-400 tabular-nums">
                      {freeShippingMet ? 'FREE' : `$${SITE.rules.standardShippingFee}`}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400 mt-1">
                    2–4 business days delivery nationwide.
                  </span>
                </label>

                <label
                  onClick={() => setShippingOption('express')}
                  className={`p-3.5 rounded-xl border cursor-pointer flex flex-col justify-between transition-all ${
                    shippingOption === 'express'
                      ? 'bg-blue-950/30 border-blue-500 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="font-semibold text-xs flex items-center justify-between">
                    <span>StarTrack Priority Courier</span>
                    <span className="text-blue-400 tabular-nums">
                      {freeShippingMet ? 'FREE' : `$${SITE.rules.expressShippingFee}`}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400 mt-1">
                    Next-day priority to metro Sydney, Melbourne, Brisbane.
                  </span>
                </label>
              </div>
            </div>

            {/* 4. Payment Method Selection */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                4. Select Payment Method
              </h3>
              <div className="space-y-2.5">
                
                {/* Crypto Option (10% Discount) */}
                <label
                  onClick={() => setPaymentMethod('crypto')}
                  className={`p-3.5 rounded-xl border cursor-pointer block transition-all ${
                    paymentMethod === 'crypto'
                      ? 'bg-blue-950/40 border-blue-500 text-white shadow-sm'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-xs">Cryptocurrency (BTC, USDT, ETH, SOL)</span>
                      <span className="bg-amber-400/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold px-2 py-0.5 rounded">
                        10% OFF
                      </span>
                    </div>
                    {isCrypto && (
                      <span className="text-xs font-semibold text-blue-400">
                        -{money(cryptoDiscount)}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Instant 10% deduction applied automatically. Send USDT (TRC20/ERC20), BTC, or SOL.
                  </p>
                </label>

                {/* PayID */}
                <label
                  onClick={() => setPaymentMethod('payid')}
                  className={`p-3.5 rounded-xl border cursor-pointer block transition-all ${
                    paymentMethod === 'payid'
                      ? 'bg-blue-950/40 border-blue-500 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="font-semibold text-xs">PayID (Australian Instant Transfer)</div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Instant bank-to-bank mobile/email transfer to PROP SHOP PTY LTD.
                  </p>
                </label>

                {/* Direct Bank Transfer */}
                <label
                  onClick={() => setPaymentMethod('bank_transfer')}
                  className={`p-3.5 rounded-xl border cursor-pointer block transition-all ${
                    paymentMethod === 'bank_transfer'
                      ? 'bg-blue-950/40 border-blue-500 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="font-semibold text-xs">Direct Bank Deposit (EFT / BSB &amp; Account)</div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Official Commonwealth Bank of Australia business account deposit.
                  </p>
                </label>
              </div>
            </div>

            {/* Optional Coupon & Production Notes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div>
                <label className="block text-xs text-slate-300 mb-1">Promo Code (e.g. Newbie)</label>
                <input
                  type="text"
                  value={couponCode}
                  onChange={e => setCouponCode(e.target.value)}
                  placeholder="Enter code"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">Set Delivery Notes (Optional)</label>
                <input
                  type="text"
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="e.g. Leave with security at gate"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* RBA Compliance Acknowledgement Checkbox */}
            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-start gap-3">
              <input
                type="checkbox"
                id="compliance-check"
                checked={complianceChecked}
                onChange={e => setComplianceChecked(e.target.checked)}
                className="mt-1 w-4 h-4 rounded text-blue-600 bg-slate-900 border-slate-700 focus:ring-blue-500"
              />
              <label htmlFor="compliance-check" className="text-xs text-slate-300 leading-relaxed cursor-pointer">
                I certify that these prop currency items are purchased strictly for motion picture, TV, theatrical, educational, or training production purposes and will never be used in attempted trade as legal tender under the <em>Crimes (Currency) Act 1981</em>.
              </label>
            </div>

            {/* Order Summary Recap */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-2">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal ({items.length} items):</span>
                <span className="text-white tabular-nums">{money(subtotal)}</span>
              </div>
              {cryptoDiscount > 0 && (
                <div className="flex justify-between text-amber-400">
                  <span>Crypto 10% Automatic Discount:</span>
                  <span className="tabular-nums">-{money(cryptoDiscount)}</span>
                </div>
              )}
              {couponDiscount > 0 && (
                <div className="flex justify-between text-blue-400">
                  <span>Newbie 5% Discount:</span>
                  <span className="tabular-nums">-{money(couponDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-400">
                <span>Shipping ({shippingOption === 'express' ? 'StarTrack Priority' : 'AusPost Express'}):</span>
                <span className="text-white tabular-nums">{baseShippingFee === 0 ? 'FREE' : money(baseShippingFee)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-slate-800">
                <span>Total Due:</span>
                <span className="text-blue-400 text-base tabular-nums">{money(finalTotal)}</span>
              </div>
            </div>

            {/* Action Buttons: 2 Channels */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                disabled={loading}
                onClick={() => handleSubmitOrder('online')}
                className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-blue-600 hover:bg-blue-500 active:scale-[0.99] text-white flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-50"
              >
                <span>{loading ? 'Processing...' : 'Place Order & Pay'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                disabled={loading}
                onClick={() => handleSubmitOrder('whatsapp')}
                className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                <MessageSquare className="w-4 h-4 text-blue-400" />
                <span>Order via WhatsApp</span>
              </button>
            </div>

            <p className="text-[11px] text-center text-slate-500">
              Both buttons confirm your order and immediately send a receipt to your email.
            </p>

          </div>
        )}

      </div>
    </div>
  );
}
