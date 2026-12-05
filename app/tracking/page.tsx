'use client';

import React, { useState, useEffect, Suspense, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Search, Package, CheckCircle2, Clock, Truck, ShieldCheck, ArrowRight, Activity } from 'lucide-react';
import { money } from '@/lib/order';
import { StatusBadge } from '@/src/components/admin/StatusBadge';
import { SITE } from '@/src/config/site';
import * as d3 from 'd3';

function D3ProgressBar({ status }: { status: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = d3.select(containerRef.current);
    container.selectAll('*').remove();

    const width = container.node()?.getBoundingClientRect().width || 650;
    const height = 95;
    const margin = { top: 25, right: 35, bottom: 25, left: 35 };
    const innerWidth = width - margin.left - margin.right;

    const svg = container.append('svg')
      .attr('width', '100%')
      .attr('height', height)
      .attr('viewBox', `0 0 ${width} ${height}`)
      .append('g')
      .attr('transform', `translate(${margin.left}, ${margin.top})`);

    const steps = [
      { key: 'placed', label: '1. Registered', pct: 0 },
      { key: 'verified', label: '2. Payment Verified', pct: 33 },
      { key: 'dispatched', label: '3. Express Dispatch', pct: 66 },
      { key: 'delivered', label: '4. Delivered', pct: 100 },
    ];

    let targetPct = 25;
    if (status === 'payment_confirmed') targetPct = 50;
    else if (status === 'dispatched') targetPct = 75;
    else if (status === 'completed' || status === 'delivered') targetPct = 100;

    const scaleX = d3.scaleLinear()
      .domain([0, 100])
      .range([0, innerWidth]);

    // Background track line
    svg.append('line')
      .attr('x1', scaleX(0))
      .attr('y1', 22)
      .attr('x2', scaleX(100))
      .attr('y2', 22)
      .attr('stroke', '#334155')
      .attr('stroke-width', 6)
      .attr('stroke-linecap', 'round');

    // Animated Progress fill line
    const progressLine = svg.append('line')
      .attr('x1', scaleX(0))
      .attr('y1', 22)
      .attr('x2', scaleX(0))
      .attr('y2', 22)
      .attr('stroke', '#10b981')
      .attr('stroke-width', 6)
      .attr('stroke-linecap', 'round');

    progressLine.transition()
      .duration(1200)
      .attr('x2', scaleX(targetPct));

    // Nodes
    const nodeGroup = svg.selectAll('.node')
      .data(steps)
      .enter()
      .append('g')
      .attr('transform', d => `translate(${scaleX(d.pct)}, 22)`);

    nodeGroup.append('circle')
      .attr('r', 11)
      .attr('fill', d => {
        let reached = false;
        if (targetPct >= 100) reached = true;
        else if (targetPct >= 75 && d.pct <= 75) reached = true;
        else if (targetPct >= 50 && d.pct <= 33) reached = true;
        else if (targetPct >= 25 && d.pct === 0) reached = true;
        return reached ? '#10b981' : '#0f172a';
      })
      .attr('stroke', d => {
        let reached = false;
        if (targetPct >= 100) reached = true;
        else if (targetPct >= 75 && d.pct <= 75) reached = true;
        else if (targetPct >= 50 && d.pct <= 33) reached = true;
        else if (targetPct >= 25 && d.pct === 0) reached = true;
        return reached ? '#34d399' : '#475569';
      })
      .attr('stroke-width', 3);

    nodeGroup.append('text')
      .attr('y', 34)
      .attr('text-anchor', 'middle')
      .attr('fill', '#cbd5e1')
      .attr('font-size', '11px')
      .attr('font-weight', '600')
      .text(d => d.label);

  }, [status]);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <span className="flex items-center gap-1.5 font-semibold text-blue-400">
          <Activity className="w-3.5 h-3.5 animate-pulse" />
          <span>D3.js Live Tracking Visualization</span>
        </span>
        <span>Warehouse: {SITE.contact.suburb}, {SITE.contact.state}</span>
      </div>
      <div ref={containerRef} className="w-full bg-slate-950 p-4 rounded-xl border border-slate-800 shadow-inner" />
    </div>
  );
}

function TrackingContent() {
  const searchParams = useSearchParams();
  const initialRef = searchParams.get('ref') || '';
  const [orderRef, setOrderRef] = useState(initialRef);
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const lookupOrder = async (ref: string) => {
    if (!ref.trim()) return;
    setLoading(true);
    setError('');

    try {
      const res = await fetch(`/api/order/payment-details/?ref=${encodeURIComponent(ref.trim())}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Order reference not found.');
      }

      setOrder(data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg);
      setOrder(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialRef) {
      lookupOrder(initialRef);
    }
  }, [initialRef]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    lookupOrder(orderRef);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      
      <div className="text-center space-y-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 block">
          Dispatch Verification Dashboard
        </span>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Track Your Prop Order
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
          Enter your order reference (e.g. <code className="text-blue-400 font-mono">APM-1048</code>) to view real-time D3 visualization progress and delivery status.
        </p>

        <form onSubmit={handleSearch} className="max-w-md mx-auto flex gap-2 pt-2">
          <input
            type="text"
            required
            value={orderRef}
            onChange={e => setOrderRef(e.target.value)}
            placeholder="Order Reference (e.g. APM-1048)"
            className="flex-1 bg-slate-900 border border-slate-750 rounded-xl px-4 py-2.5 text-xs text-white uppercase placeholder-slate-500 font-mono focus:outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2.5 rounded-xl font-semibold text-xs bg-blue-600 hover:bg-blue-500 text-white flex items-center gap-1.5 transition-colors shadow-md disabled:opacity-50 cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>Track</span>
          </button>
        </form>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/30 text-xs text-red-200 text-center">
          {error}
        </div>
      )}

      {order && (
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 space-y-6 shadow-xl">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <span className="text-[11px] text-slate-400 block">Order Reference</span>
              <h2 className="text-xl font-bold font-mono text-white">#{order.orderNumber}</h2>
              <span className="text-xs text-slate-400 mt-0.5 block">Placed on {new Date(order.createdAt).toLocaleDateString('en-AU')}</span>
            </div>
            <div>
              <StatusBadge status={order.paymentStatus} />
            </div>
          </div>

          {/* D3-Based Tracking Progress Bar Visualization Dashboard */}
          <div className="space-y-4 py-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              D3-Based Delivery Progression
            </h3>
            <D3ProgressBar status={order.paymentStatus} />
          </div>

          {/* Step Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-2">
            <div className="p-3.5 rounded-xl bg-slate-950 border border-blue-500/30 text-blue-300 space-y-1">
              <div className="flex items-center gap-1.5 font-bold">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span>1. Registered</span>
              </div>
              <p className="text-[11px] text-slate-400">Logged at {SITE.contact.suburb} warehouse.</p>
            </div>

            <div className={`p-3.5 rounded-xl bg-slate-950 border space-y-1 ${
              order.paymentStatus === 'payment_confirmed' || order.paymentStatus === 'dispatched' || order.paymentStatus === 'completed'
                ? 'border-blue-500/30 text-blue-300'
                : 'border-slate-800 text-slate-400'
            }`}>
              <div className="flex items-center gap-1.5 font-bold">
                {order.paymentStatus === 'payment_confirmed' || order.paymentStatus === 'dispatched' || order.paymentStatus === 'completed' ? (
                  <CheckCircle2 className="w-4 h-4 text-blue-400" />
                ) : (
                  <Clock className="w-4 h-4 text-amber-400" />
                )}
                <span>2. Payment Verified</span>
              </div>
              <p className="text-[11px] text-slate-400">
                {order.paymentStatus === 'payment_confirmed' ? 'Payment verified and approved.' : 'Awaiting payment confirmation.'}
              </p>
            </div>

            <div className={`p-3.5 rounded-xl bg-slate-950 border space-y-1 ${
              order.paymentStatus === 'dispatched' || order.paymentStatus === 'completed'
                ? 'border-blue-500/30 text-blue-300'
                : 'border-slate-800 text-slate-500'
            }`}>
              <div className="flex items-center gap-1.5 font-bold">
                <Truck className="w-4 h-4" />
                <span>3. Express Dispatch</span>
              </div>
              <p className="text-[11px] text-slate-400">StarTrack / AusPost priority transit.</p>
            </div>
          </div>

          {/* Quick Action if Pending Payment */}
          {order.paymentStatus !== 'payment_confirmed' && order.paymentStatus !== 'dispatched' && (
            <div className="p-4 rounded-xl bg-blue-950/40 border border-blue-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <span className="text-blue-200">
                Need to view your payment instructions or upload receipt?
              </span>
              <div className="flex gap-2">
                <Link
                  href={`/order/payment-details/?ref=${order.orderNumber}`}
                  className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 font-semibold text-white transition-colors"
                >
                  Pay Details
                </Link>
                <Link
                  href={`/order/confirm-payment/?ref=${order.orderNumber}`}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 font-semibold text-slate-200 transition-colors"
                >
                  Upload Receipt
                </Link>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}

export default function TrackingPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-slate-400">Loading tracking dashboard...</div>}>
      <TrackingContent />
    </Suspense>
  );
}
