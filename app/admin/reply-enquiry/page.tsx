'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { MessageSquare, Send, Check, AlertCircle, ArrowLeft, Eye } from 'lucide-react';
import { useAdminAuth } from '@/src/components/admin/AdminPasscodeContext';
import { SITE } from '@/src/config/site';
import { WhatsAppSendPanel } from '@/src/components/admin/WhatsAppSendPanel';

function ReplyEnquiryContent() {
  const searchParams = useSearchParams();
  const prefillId = searchParams.get('id') || '';
  const { passcode } = useAdminAuth();

  const [enquiryId, setEnquiryId] = useState(prefillId);
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [selectedEnquiry, setSelectedEnquiry] = useState<any>(null);
  const [replyText, setReplyText] = useState('');
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/admin/enquiries/', {
      headers: { 'X-Admin-Passcode': passcode },
    })
      .then(res => res.json())
      .then(data => {
        if (data.enquiries) {
          setEnquiries(data.enquiries);
          if (prefillId) {
            const found = data.enquiries.find((e: any) => e.id === prefillId);
            if (found) {
              setSelectedEnquiry(found);
              setReplyText(`Hi ${found.name},\n\nThank you for reaching out to ${SITE.name}. In regards to your production inquiry regarding ${found.subject}:\n\nWe have this available in our Geelong North warehouse for immediate dispatch.`);
            }
          } else if (data.enquiries.length > 0) {
            setEnquiryId(data.enquiries[0].id);
            setSelectedEnquiry(data.enquiries[0]);
          }
        }
      })
      .catch(e => console.warn(e));
  }, [passcode, prefillId]);

  const handleEnquirySelect = (id: string) => {
    setEnquiryId(id);
    const found = enquiries.find(e => e.id === id);
    if (found) {
      setSelectedEnquiry(found);
      setReplyText(`Hi ${found.name},\n\nThank you for reaching out to ${SITE.name}. In regards to your enquiry regarding ${found.subject}:\n\n`);
    }
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enquiryId || !replyText.trim()) {
      setError('Enquiry and reply text are required.');
      return;
    }

    setSending(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch('/api/admin/reply-enquiry/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Admin-Passcode': passcode,
        },
        body: JSON.stringify({
          enquiryId,
          replyText: replyText.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to dispatch reply.');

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
      
      <div>
        <Link
          href="/admin/enquiries/"
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors mb-2"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Enquiries</span>
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
          <MessageSquare className="w-6 h-6 text-blue-400" />
          <span>Enquiry Reply Composer</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1 max-w-xl">
          Respond to film production quotes, set inquiries, or client questions with light-email HTML templates and WhatsApp replies.
        </p>
      </div>

      {result && (
        <div className="p-5 rounded-2xl bg-blue-950/60 border border-blue-500/40 text-xs space-y-3">
          <div className="flex items-center gap-2 font-bold text-blue-300">
            <Check className="w-4 h-4 text-blue-400" />
            <span>{result.message}</span>
          </div>

          {result.waText && selectedEnquiry && selectedEnquiry.phone && (
            <div className="pt-2">
              <WhatsAppSendPanel
                recipientPhone={selectedEnquiry.phone}
                recipientName={selectedEnquiry.name}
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
        
        {/* Reply Form */}
        <form onSubmit={handleSendReply} className="lg:col-span-7 p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-5">
          
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Select Enquiry
            </label>
            <select
              value={enquiryId}
              onChange={e => handleEnquirySelect(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
            >
              {enquiries.map(enq => (
                <option key={enq.id} value={enq.id}>
                  [{enq.type.toUpperCase()}] {enq.name} — {enq.subject}
                </option>
              ))}
            </select>
          </div>

          {selectedEnquiry && (
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Client:</span>
                <span className="font-semibold text-white">{selectedEnquiry.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Email:</span>
                <span className="text-slate-200">{selectedEnquiry.email}</span>
              </div>
              {selectedEnquiry.phone && (
                <div className="flex justify-between">
                  <span className="text-slate-400">Phone:</span>
                  <span className="text-slate-200">{selectedEnquiry.phone}</span>
                </div>
              )}
              {selectedEnquiry.company && (
                <div className="flex justify-between">
                  <span className="text-slate-400">Production / Agency:</span>
                  <span className="text-blue-400 font-medium">{selectedEnquiry.company}</span>
                </div>
              )}
              <div className="pt-2 border-t border-slate-800">
                <span className="text-slate-500 block mb-1 font-semibold uppercase text-[10px]">
                  Original Message:
                </span>
                <p className="text-slate-300 whitespace-pre-wrap bg-slate-900/60 p-2.5 rounded-lg border border-slate-850">
                  {selectedEnquiry.message}
                </p>
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Your Response
            </label>
            <textarea
              rows={8}
              required
              value={replyText}
              onChange={e => setReplyText(e.target.value)}
              placeholder="Type your reply to the film client..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-xs text-white focus:outline-none focus:border-blue-500 leading-relaxed"
            />
          </div>

          <button
            type="submit"
            disabled={sending}
            className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>{sending ? 'Dispatching Reply...' : 'Send Official Email Reply'}</span>
          </button>
        </form>

        {/* Live Preview (5 cols) */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-400">
            <Eye className="w-4 h-4" />
            <span>Outbound Email Preview</span>
          </div>

          <div className="bg-white rounded-xl p-4 text-slate-900 text-xs shadow-lg space-y-3 font-sans border border-slate-200">
            <div className="bg-[#042f2e] text-white p-3 rounded-lg text-center">
              <span className="font-bold text-sm block">{SITE.name}</span>
              <span className="text-[10px] text-slate-300">{SITE.legalName} · ABN {SITE.abn}</span>
            </div>

            <div className="font-semibold text-slate-900">
              Re: {selectedEnquiry?.subject || 'Production Inquiry'}
            </div>

            <div className="p-3 bg-slate-50 border-l-3 border-[#0f766e] rounded text-slate-800 whitespace-pre-wrap leading-relaxed text-[11px]">
              {replyText || 'Your message will appear here in the email preview.'}
            </div>

            <div className="text-[10px] text-slate-400 pt-2 border-t border-slate-100 text-center">
              {SITE.contact.location} · {SITE.contact.phoneDisplay}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

export default function ReplyEnquiryPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-slate-400">Loading reply composer...</div>}>
      <ReplyEnquiryContent />
    </Suspense>
  );
}
