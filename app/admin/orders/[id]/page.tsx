'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ShoppingCart, Send, ExternalLink, ShieldCheck, Check, Trash2 } from 'lucide-react';
import { useAdminAuth } from '@/src/components/admin/AdminPasscodeContext';
import { StatusBadge } from '@/src/components/admin/StatusBadge';
import { money } from '@/lib/order';
import { SITE } from '@/src/config/site';

export default function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { passcode } = useAdminAuth();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [statusUpdating, setStatusUpdating] = useState(false);

  const fetchOrder = async () => {
    try {
      const res = await fetch(`/api/admin/orders/${id}/`, {
        headers: { 'X-Admin-Passcode': passcode },
      });
      const data = await res.json();
      if (data.order) setOrder(data.order);
    } catch (e) {
      console.warn('Error fetching order:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id, passcode]);

  const handleUpdateStatus = async (newStatus: string) => {
    setStatusUpdating(true);
    try {
      const res = await fetch(`/api/admin/orders/${id}/`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'X-Admin-Passcode': passcode,
        },
        body: JSON.stringify({ paymentStatus: newStatus }),
      });
      const data = await res.json();
      if (data.order) setOrder(data.order);
    } catch (e) {
      alert('Failed to update status.');
    } finally {
      setStatusUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this order?')) return;
    try {
      await fetch(`/api/admin/orders/${id}/`, {
        method: 'DELETE',
        headers: { 'X-Admin-Passcode': passcode },
      });
      router.push('/admin/orders/');
    } catch (e) {
      alert('Delete failed.');
    }
  };

  if (loading) {
    return <div className="py-20 text-center text-xs text-slate-400">Loading order details...</div>;
  }

  if (!order) {
    return (
      <div className="py-20 text-center space-y-3">
        <p className="text-sm text-slate-400">Order #{id} not found.</p>
        <Link href="/admin/orders/" className="text-xs text-blue-400 underline">
          Back to Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Back button */}
      <Link
        href="/admin/orders/"
        className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Orders List</span>
      </Link>

      {/* Main Order Card */}
      <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold font-mono text-white">
                #{order.orderNumber}
              </h1>
              <StatusBadge status={order.paymentStatus} />
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Placed on {new Date(order.createdAt).toLocaleDateString('en-AU', { dateStyle: 'full' })} via {order.channel.toUpperCase()}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/admin/send-payment-email/?order=${order.orderNumber}`}
              className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold text-xs text-white flex items-center gap-1.5 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Compose Payment Details</span>
            </Link>

            <Link
              href={`/order/payment-details/?ref=${order.orderNumber}`}
              target="_blank"
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 flex items-center gap-1.5 border border-slate-700 transition-colors"
            >
              <span>Public Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={handleDelete}
              className="p-2 text-slate-500 hover:text-red-400 rounded-lg hover:bg-slate-800"
              title="Delete Order"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Status Changer */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div>
            <span className="font-semibold text-white block">Update Order Status:</span>
            <span className="text-slate-400 text-[11px]">Keep internal records and fulfillment synchronized.</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'pending_payment', label: 'Pending Payment' },
              { id: 'payment_confirmed', label: 'Payment Confirmed' },
              { id: 'dispatched', label: 'Dispatched' },
              { id: 'completed', label: 'Completed' },
            ].map(st => (
              <button
                key={st.id}
                disabled={statusUpdating || order.paymentStatus === st.id}
                onClick={() => handleUpdateStatus(st.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  order.paymentStatus === st.id
                    ? 'bg-blue-600 text-white font-bold'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Col Details: Customer & Shipping */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-2">
            <h3 className="font-bold text-white uppercase text-[11px] tracking-wider text-slate-400">
              Customer Information
            </h3>
            <div className="text-slate-300 space-y-1">
              <div><strong className="text-white">{order.customerName}</strong></div>
              {order.companyName && <div>Company: {order.companyName}</div>}
              <div>Email: <a href={`mailto:${order.customerEmail}`} className="text-blue-400 underline">{order.customerEmail}</a></div>
              <div>Phone: <a href={`tel:${order.customerPhone}`} className="text-slate-200">{order.customerPhone}</a></div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-2">
            <h3 className="font-bold text-white uppercase text-[11px] tracking-wider text-slate-400">
              Shipping &amp; Delivery Destination
            </h3>
            <div className="text-slate-300 space-y-1">
              <div>{order.shippingAddress}</div>
              <div>{order.shippingCity} {order.shippingState} {order.shippingPostcode}</div>
              <div>Country: Australia</div>
              <div className="text-blue-400 font-medium pt-1">
                Method: {order.shippingMethod}
              </div>
            </div>
          </div>
        </div>

        {/* Ordered Items Table */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Items in Order ({order.items?.length || 0})
          </h3>
          <div className="rounded-xl border border-slate-800 overflow-hidden">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase text-[10px]">
                <tr>
                  <th className="p-3">Product Name</th>
                  <th className="p-3 text-center">Quantity</th>
                  <th className="p-3 text-right">Unit Price</th>
                  <th className="p-3 text-right">Line Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {order.items?.map((item: any, idx: number) => (
                  <tr key={idx} className="hover:bg-slate-850">
                    <td className="p-3 font-medium text-white">{item.name}</td>
                    <td className="p-3 text-center tabular-nums">{item.quantity}</td>
                    <td className="p-3 text-right tabular-nums">{money(item.price)}</td>
                    <td className="p-3 text-right font-bold text-white tabular-nums">
                      {money(item.price * item.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Financial Recap Table */}
        <div className="max-w-xs ml-auto text-xs space-y-2 pt-2 border-t border-slate-800">
          <div className="flex justify-between text-slate-400">
            <span>Subtotal:</span>
            <span className="text-white tabular-nums">{money(order.subtotal)}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-blue-400">
              <span>Discount ({order.discountCode || 'Applied'}):</span>
              <span className="tabular-nums">-{money(order.discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-slate-400">
            <span>Shipping:</span>
            <span className="text-white">{order.shippingFee === 0 ? 'FREE' : money(order.shippingFee)}</span>
          </div>
          <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-slate-800">
            <span>Total Payable:</span>
            <span className="text-blue-400 tabular-nums">{money(order.total)}</span>
          </div>
        </div>

        {/* Notes if any */}
        {order.notes && (
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs">
            <span className="text-slate-400 font-bold block mb-1">Production Notes:</span>
            <p className="text-slate-300">{order.notes}</p>
          </div>
        )}

      </div>

    </div>
  );
}
