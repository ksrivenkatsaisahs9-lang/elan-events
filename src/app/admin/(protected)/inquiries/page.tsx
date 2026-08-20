'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Icon } from '@/components/ui/Icon';

interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  phone?: string;
  event_type: string;
  event_date?: string;
  location?: string;
  guest_count?: string;
  budget_range?: string;
  message: string;
  referral_source?: string;
  status: 'NEW' | 'IN_PROGRESS' | 'CONTACTED' | 'QUALIFIED' | 'CLOSED';
  notes?: string;
  created_at: string;
  updated_at?: string;
}

const STATUS_OPTIONS: Array<InquiryRecord['status']> = [
  'NEW',
  'IN_PROGRESS',
  'CONTACTED',
  'QUALIFIED',
  'CLOSED',
];

export default function AdminInquiriesPage() {
  const supabase = createClient();

  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>('ALL');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Selected Inquiry Modal
  const [selectedInquiry, setSelectedInquiry] = useState<InquiryRecord | null>(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  const loadInquiries = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const { data, error } = await supabase
        .from('inquiries')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        setErrorMessage(error.message);
      } else if (data) {
        setInquiries(data);
      }
    } catch {
      setErrorMessage('Failed to connect to inquiries database.');
    } finally {
      setIsLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    loadInquiries();
  }, [loadInquiries]);

  // Update Status
  const handleUpdateStatus = async (inquiryId: string, nextStatus: InquiryRecord['status']) => {
    setIsUpdatingStatus(true);
    try {
      const { error } = await supabase
        .from('inquiries')
        .update({ status: nextStatus, updated_at: new Date().toISOString() })
        .eq('id', inquiryId);

      if (error) {
        setErrorMessage(error.message);
      } else {
        setInquiries((prev) =>
          prev.map((inq) => (inq.id === inquiryId ? { ...inq, status: nextStatus } : inq))
        );
        if (selectedInquiry?.id === inquiryId) {
          setSelectedInquiry((prev) => prev ? { ...prev, status: nextStatus } : null);
        }
        setSuccessMessage(`Updated status to ${nextStatus}`);
      }
    } catch {
      setErrorMessage('Failed to update status.');
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  // Save Internal Notes
  const handleSaveNotes = async () => {
    if (!selectedInquiry) return;
    try {
      const { error } = await supabase
        .from('inquiries')
        .update({ notes: notesDraft, updated_at: new Date().toISOString() })
        .eq('id', selectedInquiry.id);

      if (error) {
        setErrorMessage(error.message);
      } else {
        setInquiries((prev) =>
          prev.map((inq) => (inq.id === selectedInquiry.id ? { ...inq, notes: notesDraft } : inq))
        );
        setSelectedInquiry((prev) => prev ? { ...prev, notes: notesDraft } : null);
        setSuccessMessage('Saved internal inquiry notes.');
      }
    } catch {
      setErrorMessage('Failed to save notes.');
    }
  };

  // Delete Inquiry
  const handleDeleteInquiry = async (id: string, name: string) => {
    if (!window.confirm(`Permanently delete inquiry from "${name}"?`)) return;

    setIsDeleting(id);
    try {
      const { error } = await supabase.from('inquiries').delete().eq('id', id);
      if (error) {
        setErrorMessage(error.message);
      } else {
        setSuccessMessage(`Deleted inquiry from "${name}"`);
        setInquiries((prev) => prev.filter((i) => i.id !== id));
        if (selectedInquiry?.id === id) {
          setSelectedInquiry(null);
        }
      }
    } catch {
      setErrorMessage('Failed to delete inquiry.');
    } finally {
      setIsDeleting(null);
    }
  };

  const filteredInquiries = activeFilter === 'ALL'
    ? inquiries
    : inquiries.filter((i) => i.status === activeFilter);

  const getStatusBadgeClass = (status: InquiryRecord['status']) => {
    switch (status) {
      case 'NEW':
        return 'bg-amber-950/50 text-amber-300 border-amber-500/30';
      case 'IN_PROGRESS':
        return 'bg-blue-950/50 text-blue-300 border-blue-500/30';
      case 'CONTACTED':
        return 'bg-indigo-950/50 text-indigo-300 border-indigo-500/30';
      case 'QUALIFIED':
        return 'bg-emerald-950/50 text-emerald-300 border-emerald-500/30';
      case 'CLOSED':
        return 'bg-zinc-900 text-zinc-400 border-zinc-700/30';
      default:
        return 'bg-zinc-900 text-zinc-400 border-zinc-700/30';
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#B69A72] block mb-1 font-semibold">
            COMMISSION INBOX
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#F3EFE6]">
            Client Inquiries
          </h2>
          <p className="font-sans text-xs text-[#F3EFE6]/60 font-light">
            Inbound commission inquiries received securely via the public website.
          </p>
        </div>

        <button
          onClick={loadInquiries}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[2px] bg-white/[0.04] hover:bg-white/[0.08] text-[#F3EFE6]/80 font-mono text-[10px] uppercase tracking-wider border border-white/[0.08] transition-colors cursor-pointer"
        >
          <Icon name="RefreshCw" size={12} className={isLoading ? 'animate-spin' : ''} />
          <span>REFRESH INBOX</span>
        </button>
      </div>

      {/* Alerts */}
      {errorMessage && (
        <div className="p-3.5 bg-red-950/40 border border-red-500/30 rounded-[2px] text-red-200 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon name="Info" size={16} className="text-red-400 shrink-0" />
            <span>{errorMessage}</span>
          </div>
          <button onClick={() => setErrorMessage(null)} className="text-red-300 hover:text-white">
            <Icon name="X" size={14} />
          </button>
        </div>
      )}

      {successMessage && (
        <div className="p-3.5 bg-emerald-950/40 border border-emerald-500/30 rounded-[2px] text-emerald-200 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon name="Check" size={16} className="text-emerald-400 shrink-0" />
            <span>{successMessage}</span>
          </div>
          <button onClick={() => setSuccessMessage(null)} className="text-emerald-300 hover:text-white">
            <Icon name="X" size={14} />
          </button>
        </div>
      )}

      {/* 2. STATUS TABS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-white/[0.06]">
        {['ALL', ...STATUS_OPTIONS].map((status) => {
          const count = status === 'ALL'
            ? inquiries.length
            : inquiries.filter((i) => i.status === status).length;

          return (
            <button
              key={status}
              onClick={() => setActiveFilter(status)}
              className={`px-3 py-1.5 rounded-[2px] font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer shrink-0 ${
                activeFilter === status
                  ? 'bg-[#B69A72] text-[#080B0E] font-medium'
                  : 'bg-white/[0.02] text-[#F3EFE6]/60 hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              {status} ({count})
            </button>
          );
        })}
      </div>

      {/* 3. INQUIRIES LIST / TABLE */}
      <div className="bg-[#0D1217] border border-white/[0.08] rounded-[3px] overflow-hidden">
        {isLoading ? (
          <div className="p-12 text-center font-mono text-xs text-[#B69A72]">
            FETCHING INQUIRIES FROM SUPABASE...
          </div>
        ) : filteredInquiries.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-white/[0.03] border border-white/[0.08] flex items-center justify-center mx-auto mb-2 text-[#B69A72]">
              <Icon name="Mail" size={20} />
            </div>
            <p className="font-serif text-lg font-light text-[#F3EFE6]">
              No {activeFilter !== 'ALL' ? activeFilter.toLowerCase() : ''} inquiries found.
            </p>
            <p className="font-sans text-xs text-[#F3EFE6]/50">
              New submissions via /contact or homepage will appear here in real-time.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-[#F3EFE6]">
              <thead className="bg-white/[0.02] border-b border-white/[0.08] font-mono text-[10px] uppercase tracking-[0.2em] text-[#F3EFE6]/50">
                <tr>
                  <th className="p-4 pl-6">PROSPECT / CONTACT</th>
                  <th className="p-4">DISCIPLINE</th>
                  <th className="p-4">LOCATION & TIMEFRAME</th>
                  <th className="p-4">STATUS</th>
                  <th className="p-4">DATE RECEIVED</th>
                  <th className="p-4 pr-6 text-right">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {filteredInquiries.map((inquiry) => (
                  <tr key={inquiry.id} className="hover:bg-white/[0.01] transition-colors">
                    <td className="p-4 pl-6">
                      <div className="font-serif text-sm text-[#F3EFE6] font-medium">
                        {inquiry.name}
                      </div>
                      <div className="font-mono text-[10px] text-[#B69A72]">
                        {inquiry.email}
                      </div>
                    </td>
                    <td className="p-4 font-sans text-[#F3EFE6]/80">
                      {inquiry.event_type}
                    </td>
                    <td className="p-4 font-sans text-[#F3EFE6]/70">
                      <div>{inquiry.location || 'Undisclosed'}</div>
                      <div className="font-mono text-[10px] text-[#F3EFE6]/40">
                        {inquiry.event_date || 'Flexible'}
                      </div>
                    </td>
                    <td className="p-4">
                      <select
                        value={inquiry.status}
                        onChange={(e) => handleUpdateStatus(inquiry.id, e.target.value as InquiryRecord['status'])}
                        className={`px-2.5 py-1 rounded-[2px] font-mono text-[9px] uppercase tracking-wider border cursor-pointer ${getStatusBadgeClass(
                          inquiry.status
                        )}`}
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#0D1217] text-[#F3EFE6]">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-4 font-mono text-[10px] text-[#F3EFE6]/50">
                      {new Date(inquiry.created_at).toLocaleDateString()}
                    </td>
                    <td className="p-4 pr-6 text-right space-x-3">
                      <button
                        onClick={() => {
                          setSelectedInquiry(inquiry);
                          setNotesDraft(inquiry.notes || '');
                        }}
                        className="font-mono text-[10px] uppercase tracking-widest text-[#B69A72] hover:text-white transition-colors cursor-pointer"
                      >
                        INSPECT
                      </button>
                      <button
                        onClick={() => handleDeleteInquiry(inquiry.id, inquiry.name)}
                        disabled={isDeleting === inquiry.id}
                        className="font-mono text-[10px] uppercase tracking-widest text-red-400 hover:text-red-300 transition-colors cursor-pointer"
                      >
                        {isDeleting === inquiry.id ? '...' : 'DELETE'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 4. INQUIRY INSPECTOR MODAL */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6 overflow-y-auto">
          <div className="bg-[#0F1419] border border-white/[0.1] rounded-[3px] max-w-2xl w-full max-h-[90vh] flex flex-col justify-between shadow-2xl">
            <div className="p-5 border-b border-white/[0.08] flex items-center justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B69A72] block">
                  COMMISSION BRIEF
                </span>
                <h3 className="font-serif text-lg font-light text-[#F3EFE6]">
                  {selectedInquiry.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="text-[#F3EFE6]/60 hover:text-[#F3EFE6] p-1.5 cursor-pointer"
              >
                <Icon name="X" size={18} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              {/* Key Parameters */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-3 bg-white/[0.02] border border-white/[0.06] rounded-[2px]">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[#F3EFE6]/50 block mb-0.5">
                    EMAIL
                  </span>
                  <a href={`mailto:${selectedInquiry.email}`} className="font-mono text-xs text-[#B69A72] hover:underline truncate block">
                    {selectedInquiry.email}
                  </a>
                </div>

                <div className="p-3 bg-white/[0.02] border border-white/[0.06] rounded-[2px]">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[#F3EFE6]/50 block mb-0.5">
                    PHONE
                  </span>
                  <span className="font-mono text-xs text-[#F3EFE6]">
                    {selectedInquiry.phone || 'N/A'}
                  </span>
                </div>

                <div className="p-3 bg-white/[0.02] border border-white/[0.06] rounded-[2px]">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[#F3EFE6]/50 block mb-0.5">
                    EVENT OCCASION
                  </span>
                  <span className="font-sans text-xs text-[#F3EFE6]">
                    {selectedInquiry.event_type}
                  </span>
                </div>

                <div className="p-3 bg-white/[0.02] border border-white/[0.06] rounded-[2px]">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[#F3EFE6]/50 block mb-0.5">
                    TARGET TIMEFRAME
                  </span>
                  <span className="font-sans text-xs text-[#F3EFE6]">
                    {selectedInquiry.event_date || 'Flexible'}
                  </span>
                </div>

                <div className="p-3 bg-white/[0.02] border border-white/[0.06] rounded-[2px]">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[#F3EFE6]/50 block mb-0.5">
                    LOCATION
                  </span>
                  <span className="font-sans text-xs text-[#F3EFE6]">
                    {selectedInquiry.location || 'Undisclosed'}
                  </span>
                </div>

                <div className="p-3 bg-white/[0.02] border border-white/[0.06] rounded-[2px]">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[#F3EFE6]/50 block mb-0.5">
                    GUEST SCALE / BUDGET
                  </span>
                  <span className="font-mono text-xs text-[#F3EFE6]">
                    {selectedInquiry.guest_count || 'N/A'} · {selectedInquiry.budget_range || 'N/A'}
                  </span>
                </div>
              </div>

              {/* Inbound Message */}
              <div>
                <span className="block font-mono text-[9px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1.5 font-medium">
                  CLIENT VISION & NARRATIVE
                </span>
                <div className="p-4 bg-[#080B0E] border border-white/[0.08] rounded-[2px] font-sans text-xs text-[#F3EFE6]/90 leading-relaxed whitespace-pre-wrap">
                  {selectedInquiry.message}
                </div>
              </div>

              {/* Status Update & Internal Notes */}
              <div className="space-y-3 pt-2 border-t border-white/[0.08]">
                <div className="flex items-center justify-between">
                  <label className="font-mono text-[9px] uppercase tracking-wider text-[#B69A72] font-semibold">
                    INQUIRY STATUS
                  </label>
                  <select
                    value={selectedInquiry.status}
                    onChange={(e) => handleUpdateStatus(selectedInquiry.id, e.target.value as InquiryRecord['status'])}
                    disabled={isUpdatingStatus}
                    className={`px-3 py-1 rounded-[2px] font-mono text-[10px] uppercase tracking-wider border cursor-pointer ${getStatusBadgeClass(
                      selectedInquiry.status
                    )}`}
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#0D1217] text-[#F3EFE6]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[9px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    INTERNAL EXECUTIVE NOTES (PRIVATE TO ADMINS)
                  </label>
                  <textarea
                    rows={3}
                    value={notesDraft}
                    onChange={(e) => setNotesDraft(e.target.value)}
                    placeholder="Add private director notes, follow-up timelines, or commission thoughts..."
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] p-3 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={handleSaveNotes}
                      className="px-3 py-1.5 rounded-[2px] bg-white/[0.05] hover:bg-[#B69A72] text-[#F3EFE6] hover:text-[#080B0E] border border-white/[0.1] font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      SAVE NOTES
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 border-t border-white/[0.08] flex items-center justify-between">
              <button
                onClick={() => handleDeleteInquiry(selectedInquiry.id, selectedInquiry.name)}
                className="px-4 py-2 rounded-[2px] bg-red-950/40 hover:bg-red-900/60 text-red-300 border border-red-500/30 font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
              >
                DELETE INQUIRY
              </button>

              <button
                onClick={() => setSelectedInquiry(null)}
                className="px-4 py-2 text-xs font-mono uppercase text-[#F3EFE6]/60 hover:text-[#F3EFE6] cursor-pointer"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
