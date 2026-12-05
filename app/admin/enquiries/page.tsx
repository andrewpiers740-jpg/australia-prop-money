'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { MessageSquare, Search, Trash2, Send, RefreshCw } from 'lucide-react';
import { useAdminAuth } from '@/src/components/admin/AdminPasscodeContext';
import { StatusBadge } from '@/src/components/admin/StatusBadge';

export default function AdminEnquiriesPage() {
  const { passcode } = useAdminAuth();
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchEnquiries = async () => {
    try {
      const res = await fetch('/api/admin/enquiries/', {
        headers: { 'X-Admin-Passcode': passcode },
      });
      const data = await res.json();
      if (data.enquiries) setEnquiries(data.enquiries);
    } catch (e) {
      console.warn('Error:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, [passcode]);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this enquiry?')) return;
    try {
      await fetch(`/api/admin/enquiries/${id}/`, {
        method: 'DELETE',
        headers: { 'X-Admin-Passcode': passcode },
      });
      setEnquiries(prev => prev.filter(e => e.id !== id));
    } catch (e) {
      alert('Delete failed.');
    }
  };

  let filtered = enquiries;
  if (filter === 'wholesale') {
    filtered = filtered.filter(e => e.type === 'wholesale');
  } else if (filter === 'contact') {
    filtered = filtered.filter(e => e.type === 'contact');
  } else if (filter === 'new') {
    filtered = filtered.filter(e => e.status === 'new');
  } else if (filter === 'replied') {
    filtered = filtered.filter(e => e.status === 'replied');
  }

  if (searchTerm.trim()) {
    const term = searchTerm.toLowerCase();
    filtered = filtered.filter(
      e =>
        e.name.toLowerCase().includes(term) ||
        e.email.toLowerCase().includes(term) ||
        e.subject.toLowerCase().includes(term) ||
        (e.company && e.company.toLowerCase().includes(term))
    );
  }

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-blue-400" />
            <span>Studio Enquiries &amp; Quotes</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage quote requests from film directors, art departments, and general contacts.
          </p>
        </div>

        <button
          onClick={fetchEnquiries}
          className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg text-xs flex items-center gap-1.5 border border-slate-800 self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search by client name, email, company, subject..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 pl-9 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all', label: 'All' },
            { id: 'new', label: 'New' },
            { id: 'wholesale', label: 'Wholesale' },
            { id: 'contact', label: 'General' },
            { id: 'replied', label: 'Replied' },
          ].map(st => (
            <button
              key={st.id}
              onClick={() => setFilter(st.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filter === st.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {/* Enquiries List Table */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/80 text-slate-400 font-semibold border-b border-slate-800 uppercase tracking-wider text-[11px]">
              <tr>
                <th className="p-4">Client</th>
                <th className="p-4">Company</th>
                <th className="p-4">Subject</th>
                <th className="p-4">Type</th>
                <th className="p-4">Status</th>
                <th className="p-4">Date</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-500">
                    No enquiries match criteria.
                  </td>
                </tr>
              ) : (
                filtered.map(enq => (
                  <tr key={enq.id} className="hover:bg-slate-850/60 transition-colors">
                    <td className="p-4 font-medium text-white">
                      <div>{enq.name}</div>
                      <div className="text-[11px] text-slate-400">{enq.email}</div>
                    </td>
                    <td className="p-4 text-slate-300">
                      {enq.company || '—'}
                    </td>
                    <td className="p-4 font-medium text-slate-200 max-w-xs truncate">
                      {enq.subject}
                    </td>
                    <td className="p-4 text-[11px] uppercase text-blue-400 font-semibold">
                      {enq.type}
                    </td>
                    <td className="p-4">
                      <StatusBadge status={enq.status} />
                    </td>
                    <td className="p-4 text-[11px] text-slate-400">
                      {new Date(enq.createdAt).toLocaleDateString('en-AU')}
                    </td>
                    <td className="p-4 text-right space-x-2 whitespace-nowrap">
                      <Link
                        href={`/admin/reply-enquiry/?id=${enq.id}`}
                        className="px-2.5 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-medium"
                      >
                        Reply
                      </Link>
                      <button
                        onClick={() => handleDelete(enq.id)}
                        className="p-1 text-slate-500 hover:text-red-400"
                        title="Delete"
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
