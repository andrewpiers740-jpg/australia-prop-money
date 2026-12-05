'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingCart, Search, Filter, Trash2, Send, ExternalLink, RefreshCw } from 'lucide-react';
import { useAdminAuth } from '@/src/components/admin/AdminPasscodeContext';
import { StatusBadge } from '@/src/components/admin/StatusBadge';
import { money } from '@/lib/order';

export default function AdminOrdersPage() {
  const { passcode } = useAdminAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/admin/orders/', {
        headers: { 'X-Admin-Passcode': passcode },
      });
      const data = await res.json();
      if (data.orders) setOrders(data.orders);
    } catch (e) {
      console.warn('Error:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [passcode]);

  const handleDelete = async (id: string) => {
    if (!confirm(`Delete order ${id}? This cannot be undone.`)) return;
    try {
      await fetch(`/api/admin/orders/${id}/`, {
        method: 'DELETE',
        headers: { 'X-Admin-Passcode': passcode },
      });
      setOrders(prev => prev.filter(o => o.id !== id));
    } catch (e) {
      alert('Failed to delete order.');
    }
  };

  let filtered = orders;
  if (filter !== 'all') {
    filtered = filtered.filter(o => o.paymentStatus === filter);
  }
  if (searchTerm.trim()) {
    const term = searchTerm.toLowerCase();
    filtered = filtered.filter(
      o =>
        o.orderNumber.toLowerCase().includes(term) ||
        o.customerName.toLowerCase().includes(term) ||
        o.customerEmail.toLowerCase().includes(term) ||
        o.customerPhone.toLowerCase().includes(term)
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <ShoppingCart className="w-6 h-6 text-blue-400" />
            <span>Orders Management</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            View customer deliveries, update fulfillment status, and send payment details.
          </p>
        </div>

        <button
          onClick={fetchOrders}
          className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg text-xs flex items-center gap-1.5 border border-slate-800 self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search by order #, customer name, email, phone..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 pl-9 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {['all', 'pending_payment', 'payment_confirmed', 'dispatched'].map(st => (
            <button
              key={st}
              onClick={() => setFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filter === st
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {st === 'all'
                ? 'All Orders'
                : st === 'pending_payment'
                ? 'Pending Payment'
                : st === 'payment_confirmed'
                ? 'Confirmed'
                : 'Dispatched'}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/80 text-slate-400 font-semibold border-b border-slate-800 uppercase tracking-wider text-[11px]">
              <tr>
                <th className="p-4">Order Ref</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Total</th>
                <th className="p-4">Payment Method</th>
                <th className="p-4">Status</th>
                <th className="p-4">Date</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-500">
                    No orders match your filter criteria.
                  </td>
                </tr>
              ) : (
                filtered.map(order => (
                  <tr key={order.id} className="hover:bg-slate-850/60 transition-colors">
                    <td className="p-4 font-mono font-bold text-white">
                      <Link href={`/admin/orders/${order.orderNumber}/`} className="hover:text-blue-400">
                        #{order.orderNumber}
                      </Link>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-white">{order.customerName}</div>
                      <div className="text-[11px] text-slate-400">{order.customerPhone}</div>
                    </td>
                    <td className="p-4 font-bold text-blue-400 tabular-nums">
                      {money(order.total)}
                    </td>
                    <td className="p-4 text-[11px]">
                      <span className="text-slate-300">{order.paymentMethod}</span>
                      <span className="text-slate-500 block">via {order.channel}</span>
                    </td>
                    <td className="p-4">
                      <StatusBadge status={order.paymentStatus} />
                    </td>
                    <td className="p-4 text-[11px] text-slate-400">
                      {new Date(order.createdAt).toLocaleDateString('en-AU')}
                    </td>
                    <td className="p-4 text-right space-x-2 whitespace-nowrap">
                      <Link
                        href={`/admin/orders/${order.orderNumber}/`}
                        className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-medium"
                      >
                        Detail
                      </Link>
                      <Link
                        href={`/admin/send-payment-email/?order=${order.orderNumber}`}
                        className="px-2.5 py-1 rounded bg-blue-950 text-blue-300 border border-blue-500/30 text-[11px] font-medium hover:bg-blue-900"
                        title="Send Payment Details"
                      >
                        Pay Info
                      </Link>
                      <button
                        onClick={() => handleDelete(order.id)}
                        className="p-1 text-slate-500 hover:text-red-400"
                        title="Delete order"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
