'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ShieldCheck, ArrowRight, MessageSquare, AlertCircle, FileCheck2 } from 'lucide-react';
import { CopyField } from '@/src/components/CopyField';
import { SITE } from '@/src/config/site';
import { money } from '@/lib/order';
import { waCustomerPaymentConfirmationLink } from '@/lib/whatsapp';

function PaymentDetailsContent() {
  const searchParams = useSearchParams();
  const ref = searchParams.get('ref') || '';
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!ref) {
      setError('No order reference provided.');
      setLoading(false);
      return;
    }

    fetch(`/api/order/payment-details/?ref=${encodeURIComponent(ref)}`)
      .then(res => res.json())
      .then(resData => {
        if (resData.error) {
          setError(resData.error);
        } else {
          setData(resData);
        }
      })
      .catch(err => {
        setError('Failed to load payment instructions.');
      })
      .finally(() => setLoading(false));
  }, [ref]);

  if (loading) {
    return (
      <div className="max-w-xl mx-auto py-24 text-center text-xs text-slate-400">
        Loading payment portal...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="max-w-md mx-auto py-20 px-4 text-center space-y-4">
        <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/30 text-xs text-red-200">
          {error || 'Order not found.'}
        </div>
        <Link
          href="/"
          className="inline-block px-4 py-2 text-xs font-semibold rounded-lg bg-slate-800 text-white"
        >
          Return to Storefront
        </Link>
      </div>
    );
  }

  const waConfirmLink = waCustomerPaymentConfirmationLink({
    orderNumber: data.orderNumber,
    customerName: data.customerName,
    total: data.total,
  });

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-300 text-xs font-medium">
          <ShieldCheck className="w-4 h-4 text-blue-400" />
          <span>Official Payment Portal</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Payment Details for Order #{data.orderNumber}
        </h1>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          Tap each field below to copy the exact account or wallet details. Once paid, notify our dispatch desk for same-day packing.
        </p>
      </div>

      {/* Order Summary Pill */}
      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
        <div>
          <span className="text-slate-400 block text-[11px]">Customer:</span>
          <span className="font-semibold text-white">{data.customerName}</span>
        </div>
        <div>
          <span className="text-slate-400 block text-[11px]">Method:</span>
          <span className="text-slate-200">{data.paymentMethod}</span>
        </div>
        <div className="text-right">
          <span className="text-slate-400 block text-[11px]">Total Payable:</span>
          <span className="font-bold text-blue-400 text-sm tabular-nums">
            {money(data.total)}
          </span>
        </div>
      </div>

      {/* Copy Fields List */}
      <div className="space-y-3">
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Click-to-Copy Payment Fields
        </div>

        {/* Order Reference is always the first copy field */}
        <CopyField label="Payment Reference / Description" value={data.orderNumber} copyable={true} />

        {/* Parsed Fields */}
        {data.fields && data.fields.length > 0 ? (
          data.fields.map((field: any, idx: number) => (
            <CopyField
              key={idx}
              label={field.label}
              value={field.value}
              copyable={field.copyable}
            />
          ))
        ) : (
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-slate-200 whitespace-pre-wrap">
            {data.rawText}
          </div>
        )}
      </div>

      {/* Actions: Upload Receipt or WhatsApp */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-white">
          Completed Your Transfer?
        </h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          Upload your payment screenshot or reference number so our dispatch manager can immediately queue your order for StarTrack express courier delivery.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <Link
            href={`/order/confirm-payment/?ref=${data.orderNumber}`}
            className="py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center gap-2 transition-all shadow-md text-center"
          >
            <FileCheck2 className="w-4 h-4" />
            <span>Upload Receipt / Note</span>
          </Link>

          <a
            href={waConfirmLink}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 flex items-center justify-center gap-2 transition-all text-center"
          >
            <MessageSquare className="w-4 h-4 text-blue-400" />
            <span>Send Receipt on WhatsApp</span>
          </a>
        </div>
      </div>

      <div className="text-center text-[11px] text-slate-500">
        Dispatched by {SITE.legalName} · Geelong North VIC · ABN {SITE.abn}
      </div>

    </div>
  );
}

export default function OrderPaymentDetailsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-slate-400">Loading payment details...</div>}>
      <PaymentDetailsContent />
    </Suspense>
  );
}
