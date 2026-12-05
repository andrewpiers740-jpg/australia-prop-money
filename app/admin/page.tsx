'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingCart, MessageSquare, DollarSign, Clock, CheckCircle2, ArrowRight, Send, AlertCircle, RefreshCw } from 'lucide-react';
import { useAdminAuth } from '@/src/components/admin/AdminPasscodeContext';
import { StatusBadge } from '@/src/components/admin/StatusBadge';
import { money } from '@/lib/order';
import { SITE } from '@/src/config/site';

export default function AdminHubPage() {
  const { passcode } = useAdminAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    setRefreshing(true);
    try {
      const [ordersRes, enqRes] = await Promise.all([
        fetch('/api/admin/orders/', {
          headers: { 'X-Admin-Passcode': passcode },
        }),
        fetch('/api/admin/enquiries/', {
          headers: { 'X-Admin-Passcode': passcode },
        }),
      ]);

      const ordersData = await ordersRes.json();
      const enqData = await enqRes.json();

      if (ordersData.orders) setOrders(ordersData.orders);
      if (enqData.enquiries) setEnquiries(enqData.enquiries);
    } catch (e) {
      console.warn('Error fetching admin data:', e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [passcode]);

  const pendingCount = orders.filter(o => o.paymentStatus === 'pending_payment').length;
  const confirmedCount = orders.filter(o => o.paymentStatus === 'payment_confirmed').length;
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const newEnquiriesCount = enquiries.filter(e => e.status === 'new').length;

  return (
    <div className="space-y-8">
      
      {/* Hub Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 block">
            Command Dashboard
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Reply Portal &amp; Dispatch Hub
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time management for orders, customer payment dispatches, and studio enquiries.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchData}
            disabled={refreshing}
            className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg text-xs flex items-center gap-1.5 border border-slate-800 transition-colors"
            title="Refresh portal data"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin text-blue-400' : ''}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>

          <Link
            href="/admin/send-payment-email/"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Compose Payment Details</span>
          </Link>
        </div>
      </div>

      {/* KPI Stats Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Total Orders</span>
            <ShoppingCart className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
            {orders.length}
          </div>
          <span className="text-[11px] text-slate-500 block">
            Volume: {money(totalRevenue)}
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Pending Payment</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-300 tabular-nums">
            {pendingCount}
          </div>
          <span className="text-[11px] text-slate-500 block">
            Awaiting customer transfer
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Payment Confirmed</span>
            <CheckCircle2 className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-blue-400 tabular-nums">
            {confirmedCount}
          </div>
          <span className="text-[11px] text-slate-500 block">
            Ready for StarTrack pickup
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>New Enquiries</span>
            <MessageSquare className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
            {newEnquiriesCount}
          </div>
          <span className="text-[11px] text-slate-500 block">
            Studio quotes &amp; contacts
          </span>
        </div>

      </div>

      {/* 2-Column Split: Recent Orders & Recent Enquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Recent Orders (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <ShoppingCart className="w-4 h-4 text-blue-400" />
              <span>Recent Production Orders</span>
            </h2>
            <Link
              href="/admin/orders/"
              className="text-xs text-blue-400 hover:underline flex items-center gap-1 font-semibold"
            >
              <span>View All ({orders.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {orders.slice(0, 5).map(order => (
              <div
                key={order.id}
                className="p-4 rounded-xl bg-slate-900 border border-slate-800/80 hover:border-slate-700 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-white text-sm">
                      #{order.orderNumber}
                    </span>
                    <StatusBadge status={order.paymentStatus} />
                    <span className="text-[11px] text-slate-500 uppercase">
                      via {order.channel}
                    </span>
                  </div>
                  <div className="text-slate-300 font-medium">
                    {order.customerName} {order.companyName ? `(${order.companyName})` : ''}
                  </div>
                  <div className="text-slate-400 text-[11px]">
                    {order.items?.length || 0} items · {order.shippingCity}, {order.shippingState}
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2">
                  <span className="font-bold text-blue-400 text-sm tabular-nums">
                    {money(order.total)}
                  </span>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/admin/orders/${order.orderNumber}/`}
                      className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-medium"
                    >
                      View
                    </Link>
                    <Link
                      href={`/admin/send-payment-email/?order=${order.orderNumber}`}
                      className="px-2.5 py-1 rounded bg-blue-950 text-blue-300 border border-blue-500/30 text-[11px] font-medium hover:bg-blue-900"
                    >
                      Pay Info
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Enquiries (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-blue-400" />
              <span>Studio Enquiries</span>
            </h2>
            <Link
              href="/admin/enquiries/"
              className="text-xs text-blue-400 hover:underline flex items-center gap-1 font-semibold"
            >
              <span>View All ({enquiries.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {enquiries.slice(0, 5).map(enq => (
              <div
                key={enq.id}
                className="p-4 rounded-xl bg-slate-900 border border-slate-800/80 space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-white truncate max-w-[160px]">
                    {enq.name}
                  </span>
                  <StatusBadge status={enq.status} />
                </div>
                <div className="text-[11px] text-blue-400 font-medium">
                  {enq.subject}
                </div>
                <p className="text-slate-400 text-[11px] line-clamp-2">
                  {enq.message}
                </p>
                <div className="pt-1 flex items-center justify-between">
                  <span className="text-[10px] text-slate-500">
                    {new Date(enq.createdAt).toLocaleDateString('en-AU')}
                  </span>
                  <Link
                    href={`/admin/reply-enquiry/?id=${enq.id}`}
                    className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-medium"
                  >
                    Reply
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
