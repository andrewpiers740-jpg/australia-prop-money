'use client';

import React, { useState } from 'react';
import { Film, CheckCircle2, ShieldCheck, Send, Check } from 'lucide-react';
import { SITE } from '@/src/config/site';

export default function WholesalePage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [productionType, setProductionType] = useState('Feature Film');
  const [requiredDate, setRequiredDate] = useState('');
  const [estimatedBudget, setEstimatedBudget] = useState('$1,000 - $3,000');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const fullMessage = [
        `Production Type: ${productionType}`,
        `Required On Set By: ${requiredDate || 'TBD'}`,
        `Estimated Budget: ${estimatedBudget}`,
        `Specific Scene & Prop Requirements:`,
        message,
      ].join('\n');

      const res = await fetch('/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formName: 'wholesale',
          name,
          email,
          phone,
          company,
          subject: `Wholesale Studio Quote: ${company || name} (${productionType})`,
          message: fullMessage,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send quote request.');

      setSuccess(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      
      <div className="space-y-3 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-300 text-xs font-medium">
          <Film className="w-4 h-4 text-blue-400" />
          <span>Film, TV &amp; Theatrical Departments</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Film Studio Bulk &amp; Wholesale Quotes
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
          Shooting a feature film heist, music video, or drama series requiring high-volume prop cash, custom briefcases, or distressed bills? Get tier-1 volume pricing and certified RBA clearances.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
          <span className="font-bold text-white block">Volume Tier Discounts</span>
          <p className="text-slate-400">Save up to 35% on orders exceeding 5,000 prop sheets or multi-briefcase packs.</p>
        </div>
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
          <span className="font-bold text-white block">Official Tax Invoice (ABN)</span>
          <p className="text-slate-400">Invoice issued under {SITE.legalName} (ABN {SITE.abn}) with GST breakdown for production accounts.</p>
        </div>
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
          <span className="font-bold text-white block">On-Set Compliance Pack</span>
          <p className="text-slate-400">Includes signed manufacturer certificate referencing the Crimes (Currency) Act 1981.</p>
        </div>
      </div>

      {success ? (
        <div className="p-8 rounded-2xl bg-slate-900 border border-blue-500/40 text-center space-y-4">
          <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center mx-auto">
            <Check className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-white">Quote Request Received</h2>
          <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
            Thank you, {name}. Our Geelong North production prop desk will review your requirements and provide an itemized quote within 2–4 business hours.
          </p>
          <button
            onClick={() => setSuccess(false)}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-white"
          >
            Submit Another Request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 space-y-5">
          <h2 className="text-base font-bold text-white border-b border-slate-800 pb-3">
            Production Quote Request Form
          </h2>

          {error && <div className="text-xs text-red-400 bg-red-950/40 p-3 rounded-lg border border-red-500/30">{error}</div>}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Contact Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Sarah Jenkins (Prop Master)"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Email Address <span className="text-red-400">*</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="e.g. props@productionco.com.au"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="e.g. 0400 123 456"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Production / Agency Name
              </label>
              <input
                type="text"
                value={company}
                onChange={e => setCompany(e.target.value)}
                placeholder="e.g. Madman Entertainment / ABC Series"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Project Format
              </label>
              <select
                value={productionType}
                onChange={e => setProductionType(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
              >
                <option value="Feature Film">Feature Film</option>
                <option value="Television Series">Television Series</option>
                <option value="Music Video">Music Video</option>
                <option value="Commercial / Advertising">Commercial / Advertising</option>
                <option value="Theatre / Stage">Theatre / Stage</option>
                <option value="Corporate / Training">Corporate / Training Simulation</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Target Shoot Date
              </label>
              <input
                type="date"
                value={requiredDate}
                onChange={e => setRequiredDate(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Estimated Budget Range
            </label>
            <select
              value={estimatedBudget}
              onChange={e => setEstimatedBudget(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
            >
              <option value="$500 - $1,000">$500 – $1,000 (Small shoot / actor fillers)</option>
              <option value="$1,000 - $3,000">$1,000 – $3,000 (Briefcases / medium scene)</option>
              <option value="$3,000 - $10,000">$3,000 – $10,000 (Bank vault / series run)</option>
              <option value="$10,000+">$10,000+ (Feature film full production supply)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Scene Specifics &amp; Prop Needs <span className="text-red-400">*</span>
            </label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Describe required denominations, quantities, special weathering (aged/clean), packaging (e.g. banded stacks, half-bricks, bags, briefcases), and delivery location..."
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>{loading ? 'Submitting...' : 'Send Wholesale Quote Request'}</span>
          </button>
        </form>
      )}

    </div>
  );
}
