'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Send, Sparkles, Check, AlertCircle, Eye, ArrowLeft, MessageSquare, Copy } from 'lucide-react';
import { useAdminAuth } from '@/src/components/admin/AdminPasscodeContext';
import { SITE } from '@/src/config/site';
import { parsePaymentDetail, money } from '@/lib/order';
import { WhatsAppSendPanel } from '@/src/components/admin/WhatsAppSendPanel';

function SendPaymentEmailContent() {
  const searchParams = useSearchParams();
  const prefillOrder = searchParams.get('order') || '';
  const { passcode } = useAdminAuth();

  const [orderNumber, setOrderNumber] = useState(prefillOrder);
  const [orders, setOrders] = useState<any[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  // Payment text
  const [paymentText, setPaymentText] = useState(
    SITE.reply.paymentMethodsDetail.crypto.placeholderDetail.replace('APM-XXXX', prefillOrder || 'APM-1048')
  );
  const [customNote, setCustomNote] = useState('');

  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  // Fetch available orders for quick dropdown
  useEffect(() => {
    fetch('/api/admin/orders/', {
      headers: { 'X-Admin-Passcode': passcode },
    })
      .then(res => res.json())
      .then(data => {
        if (data.orders) {
          setOrders(data.orders);
          if (prefillOrder) {
            const found = data.orders.find((o: any) => o.orderNumber === prefillOrder);
            if (found) setSelectedOrder(found);
          } else if (data.orders.length > 0) {
            setOrderNumber(data.orders[0].orderNumber);
            setSelectedOrder(data.orders[0]);
          }
        }
      })
      .catch(e => console.warn(e));
  }, [passcode, prefillOrder]);

  // When order changes, update selectedOrder and placeholder
  const handleOrderChange = (ref: string) => {
    setOrderNumber(ref);
    const found = orders.find(o => o.orderNumber === ref);
    if (found) {
      setSelectedOrder(found);
      const m = found.paymentMethod.toLowerCase();
      if (m.includes('payid')) {
        setPaymentText(SITE.reply.paymentMethodsDetail.payid.placeholderDetail.replace('APM-XXXX', found.orderNumber));
      } else if (m.includes('bank') || m.includes('eft')) {
        setPaymentText(SITE.reply.paymentMethodsDetail.bank_transfer.placeholderDetail.replace('APM-XXXX', found.orderNumber));
      } else {
        setPaymentText(SITE.reply.paymentMethodsDetail.crypto.placeholderDetail.replace('APM-XXXX', found.orderNumber));
      }
    }
  };

  // Live parsed fields
  const parsedFields = parsePaymentDetail(paymentText);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderNumber.trim() || !paymentText.trim()) {
      setError('Please provide an order reference and payment details.');
      return;
    }

    setSending(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch('/api/admin/send-payment-email/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Admin-Passcode': passcode,
        },
        body: JSON.stringify({
          orderNumber: orderNumber.trim(),
          paymentDetailText: paymentText.trim(),
          customMessage: customNote.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to dispatch payment details.');

      setResult(data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* Header */}
      <div>
        <Link
          href="/admin/"
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors mb-2"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Hub</span>
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
          <Send className="w-6 h-6 text-blue-400" />
          <span>Payment Details Composer</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1 max-w-xl">
          Paste your payment details once. The system automatically splits it into click-to-copy fields for the customer portal and prepares an email and WhatsApp message.
        </p>
      </div>

      {result && (
        <div className="p-5 rounded-2xl bg-blue-950/60 border border-blue-500/40 text-xs space-y-3">
          <div className="flex items-center gap-2 font-bold text-blue-300">
            <Check className="w-4 h-4 text-blue-400" />
            <span>{result.message}</span>
          </div>
          {result.unconfiguredSmtp && (
            <p className="text-amber-300 text-[11px]">
              Note: SMTP environment variables are pending. Please use the WhatsApp panel below to deliver the payment details directly to the customer.
            </p>
          )}

          {/* WhatsApp Panel */}
          {result.waText && selectedOrder && (
            <div className="pt-2">
              <WhatsAppSendPanel
                recipientPhone={selectedOrder.customerPhone}
                recipientName={selectedOrder.customerName}
                messageText={result.waText}
              />
            </div>
          )}
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/30 text-xs text-red-200 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Form (7 cols) */}
        <form onSubmit={handleSend} className="lg:col-span-7 p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-5">
          
          {/* Order Selector */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Select Production Order
            </label>
            <select
              value={orderNumber}
              onChange={e => handleOrderChange(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
            >
              {orders.map(o => (
                <option key={o.id} value={o.orderNumber}>
                  #{o.orderNumber} — {o.customerName} ({money(o.total)}) [{o.paymentMethod}]
                </option>
              ))}
            </select>
          </div>

          {selectedOrder && (
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-400">Customer:</span>
                <span className="text-white font-medium">{selectedOrder.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Email:</span>
                <span className="text-slate-200">{selectedOrder.customerEmail}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Total Payable:</span>
                <span className="text-blue-400 font-bold tabular-nums">{money(selectedOrder.total)}</span>
              </div>
            </div>
          )}

          {/* Payment Detail Blob Input */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Paste Payment Details Blob
              </label>
              <div className="flex items-center gap-1.5 text-[11px] text-blue-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Auto-Split Parser Active</span>
              </div>
            </div>
            <textarea
              rows={6}
              required
              value={paymentText}
              onChange={e => setPaymentText(e.target.value)}
              placeholder="Paste Bank BSB & Account, PayID email/phone, or Crypto Addresses..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-white focus:outline-none focus:border-blue-500 leading-relaxed"
            />
            <span className="text-[11px] text-slate-500 block mt-1">
              Works for bank BSB/Account, PayID, BTC/USDT/SOL addresses. Key: Value lines are split automatically.
            </span>
          </div>

          {/* Quick presets */}
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="text-[11px] text-slate-400 self-center">Presets:</span>
            <button
              type="button"
              onClick={() => setPaymentText(SITE.reply.paymentMethodsDetail.crypto.placeholderDetail.replace('APM-XXXX', orderNumber))}
              className="px-2.5 py-1 text-[11px] rounded bg-slate-800 hover:bg-slate-700 text-slate-300"
            >
              Crypto
            </button>
            <button
              type="button"
              onClick={() => setPaymentText(SITE.reply.paymentMethodsDetail.payid.placeholderDetail.replace('APM-XXXX', orderNumber))}
              className="px-2.5 py-1 text-[11px] rounded bg-slate-800 hover:bg-slate-700 text-slate-300"
            >
              PayID
            </button>
            <button
              type="button"
              onClick={() => setPaymentText(SITE.reply.paymentMethodsDetail.bank_transfer.placeholderDetail.replace('APM-XXXX', orderNumber))}
              className="px-2.5 py-1 text-[11px] rounded bg-slate-800 hover:bg-slate-700 text-slate-300"
            >
              Bank BSB
            </button>
          </div>

          {/* Custom Note */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Personalized Dispatch Note (Optional)
            </label>
            <input
              type="text"
              value={customNote}
              onChange={e => setCustomNote(e.target.value)}
              placeholder="e.g. Your heist briefcase is already boxed and awaiting dispatch scan."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={sending}
            className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>{sending ? 'Sending...' : 'Dispatch Payment Details Email'}</span>
          </button>
        </form>

        {/* Right: Live Customer-Facing CopyField Preview (5 cols) */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-400">
            <Eye className="w-4 h-4" />
            <span>Customer Copy Portal Preview</span>
          </div>

          <p className="text-[11px] text-slate-400 leading-normal">
            This is exactly how the customer will see and tap each field on{' '}
            <code className="text-slate-300">/order/payment-details/</code>:
          </p>

          <div className="space-y-2.5 pt-1">
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs">
              <span className="text-[10px] uppercase font-bold text-slate-500 block">Payment Reference</span>
              <span className="font-mono text-blue-400 font-bold">{orderNumber}</span>
            </div>

            {parsedFields.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-500">
                Paste payment details on the left to see auto-split fields.
              </div>
            ) : (
              parsedFields.map((field, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs flex items-center justify-between">
                  <div className="min-w-0 pr-2">
                    <span className="text-[10px] uppercase font-semibold text-slate-400 block">{field.label}</span>
                    <span className="font-mono text-slate-200 text-xs truncate block">{field.value}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] text-slate-400">Tap to Copy</span>
                </div>
              ))
            )}
          </div>

        </div>

      </div>

    </div>
  );
}

export default function SendPaymentEmailPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-slate-400">Loading composer...</div>}>
      <SendPaymentEmailContent />
    </Suspense>
  );
}
