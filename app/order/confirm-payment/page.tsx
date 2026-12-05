'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, MessageSquare, ArrowRight, ShieldCheck, UploadCloud } from 'lucide-react';
import { SITE } from '@/src/config/site';
import { waCustomerPaymentConfirmationLink } from '@/lib/whatsapp';

function ConfirmPaymentContent() {
  const searchParams = useSearchParams();
  const initialRef = searchParams.get('ref') || '';
  const [orderNumber, setOrderNumber] = useState(initialRef);
  const [customerNote, setCustomerNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderNumber.trim()) {
      setError('Please provide your order reference.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/order/confirm-payment/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderNumber: orderNumber.trim(),
          proofNote: customerNote.trim() || 'Customer confirmed transfer.',
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit payment confirmation.');

      setSuccess(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const waLink = waCustomerPaymentConfirmationLink({
    orderNumber: orderNumber || 'APM-XXXX',
    customerName: 'Customer',
    total: 0,
  });

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-8">
      
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-300 text-xs font-medium">
          <ShieldCheck className="w-4 h-4 text-blue-400" />
          <span>Payment Verification</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Confirm Your Transfer
        </h1>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          Notify our Geelong North dispatch team that your PayID, Bank Transfer, or Crypto transaction has been sent.
        </p>
      </div>

      {success ? (
        <div className="p-8 rounded-2xl bg-slate-900 border border-blue-500/40 text-center space-y-5">
          <div className="w-14 h-14 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider block mb-1">
              Receipt Registered
            </span>
            <h2 className="text-xl font-bold text-white">Payment Notification Received</h2>
            <p className="text-xs text-slate-300 mt-2 max-w-sm mx-auto leading-relaxed">
              Our dispatch team has been notified. As soon as funds clear, your prop currency will be packaged and dispatched with Express tracking.
            </p>
          </div>
          <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
            <Link
              href={`/tracking/?ref=${orderNumber}`}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold text-xs text-white transition-colors"
            >
              Track Order Status
            </Link>
            <Link
              href="/"
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors"
            >
              Back to Store
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 space-y-5">
          
          {error && <div className="text-xs text-red-400 bg-red-950/40 p-3 rounded-lg border border-red-500/30">{error}</div>}

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Order Reference <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              required
              value={orderNumber}
              onChange={e => setOrderNumber(e.target.value)}
              placeholder="e.g. APM-1048"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white uppercase font-mono focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Payment Reference / Transaction Hash / Receipt Note
            </label>
            <textarea
              rows={3}
              value={customerNote}
              onChange={e => setCustomerNote(e.target.value)}
              placeholder="e.g. Transferred $220 from CommBank account ending in 4102, or paste crypto TXID hash..."
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 text-xs text-slate-400 space-y-2">
            <div className="font-semibold text-slate-200 flex items-center gap-1.5">
              <UploadCloud className="w-4 h-4 text-blue-400" />
              <span>Have a payment screenshot?</span>
            </div>
            <p className="text-[11px] leading-relaxed">
              You can also send your screenshot directly to our dispatch manager on WhatsApp for immediate confirmation.
            </p>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 font-semibold pt-1"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Send Receipt via WhatsApp (+61 489 989 442)</span>
            </a>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-50"
          >
            <span>{loading ? 'Submitting...' : 'Submit Payment Confirmation'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      )}

    </div>
  );
}

export default function ConfirmPaymentPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-slate-400">Loading...</div>}>
      <ConfirmPaymentContent />
    </Suspense>
  );
}
