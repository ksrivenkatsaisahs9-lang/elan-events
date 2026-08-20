'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { createClient } from '@/lib/supabase/client';
import { uploadMedia } from '@/lib/services/mediaService';
import { Icon } from '@/components/ui/Icon';
import { REVIEWS_DATA } from '@/data/reviewsData';

interface ReviewRecord {
  id: string;
  number: string;
  quote: string;
  short_quote?: string;
  client_name: string;
  client_role?: string;
  event_type: string;
  category: string;
  location: string;
  country: string;
  year: string;
  event_slug?: string;
  event_title?: string;
  image?: string;
  featured: boolean;
  order_num: number;
  published: boolean;
  created_at?: string;
  updated_at?: string;
}

const CATEGORIES = [
  'CORPORATE',
  'GALAS',
  'WEDDING',
  'BRAND',
  'PRIVATE',
  'CULTURAL',
  'LIVE',
];

export default function AdminReviewsPage() {
  const supabase = createClient();

  const [reviews, setReviews] = useState<ReviewRecord[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  // Form State
  const [formData, setFormData] = useState({
    number: '09',
    quote: '',
    short_quote: '',
    client_name: '',
    client_role: '',
    event_type: 'Corporate Summit',
    category: 'CORPORATE',
    location: 'Geneva',
    country: 'Switzerland',
    year: '2026',
    event_slug: '',
    event_title: '',
    image: '',
    featured: false,
    published: true,
    order_num: 9,
  });

  const loadReviews = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .order('order_num', { ascending: true });

      if (error) {
        setErrorMessage(error.message);
        setReviews(
          REVIEWS_DATA.map((r) => ({
            id: r.id,
            number: r.number,
            quote: r.quote,
            short_quote: r.shortQuote,
            client_name: r.clientName,
            client_role: r.clientRole,
            event_type: r.eventType,
            category: r.category,
            location: r.location,
            country: r.country,
            year: r.year,
            event_slug: r.eventSlug,
            event_title: r.eventTitle,
            image: r.image,
            featured: r.featured,
            order_num: r.order,
            published: r.published,
          }))
        );
      } else if (data) {
        setReviews(data);
      }
    } catch {
      setErrorMessage('Failed to connect to database.');
    } finally {
      setIsLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    loadReviews();
  }, [loadReviews]);

  // Seed 8 Reviews to Supabase
  const handleSeedReviews = async () => {
    setIsSaving(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const payload = REVIEWS_DATA.map((r) => ({
        number: r.number,
        quote: r.quote,
        short_quote: r.shortQuote || null,
        client_name: r.clientName,
        client_role: r.clientRole || null,
        event_type: r.eventType,
        category: r.category,
        location: r.location,
        country: r.country,
        year: r.year,
        event_slug: r.eventSlug || null,
        event_title: r.eventTitle || null,
        image: r.image || null,
        featured: r.featured,
        order_num: r.order,
        published: r.published,
      }));

      const { error } = await supabase.from('reviews').upsert(payload, { onConflict: 'quote' });

      if (error) {
        setErrorMessage(error.message);
      } else {
        setSuccessMessage('Successfully seeded 8 client perspectives to Supabase.');
        await loadReviews();
      }
    } catch {
      setErrorMessage('Failed to seed reviews records.');
    } finally {
      setIsSaving(false);
    }
  };

  const openCreateModal = () => {
    const nextOrder = reviews.length + 1;
    setFormData({
      number: String(nextOrder).padStart(2, '0'),
      quote: '',
      short_quote: '',
      client_name: '',
      client_role: '',
      event_type: 'Corporate Summit',
      category: 'CORPORATE',
      location: 'Geneva',
      country: 'Switzerland',
      year: '2026',
      event_slug: '',
      event_title: '',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
      featured: false,
      published: true,
      order_num: nextOrder,
    });
    setIsEditing(false);
    setEditingId(null);
    setErrorMessage(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item: ReviewRecord) => {
    setFormData({
      number: item.number || '',
      quote: item.quote,
      short_quote: item.short_quote || '',
      client_name: item.client_name,
      client_role: item.client_role || '',
      event_type: item.event_type,
      category: item.category,
      location: item.location,
      country: item.country,
      year: item.year,
      event_slug: item.event_slug || '',
      event_title: item.event_title || '',
      image: item.image || '',
      featured: item.featured,
      published: item.published,
      order_num: item.order_num,
    });
    setIsEditing(true);
    setEditingId(item.id);
    setErrorMessage(null);
    setIsModalOpen(true);
  };

  // Handle Avatar Upload
  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingAvatar(true);
    setErrorMessage(null);

    const result = await uploadMedia(file, { folder: 'reviews' });
    if (result.success && result.asset) {
      setFormData((prev) => ({
        ...prev,
        image: result.asset!.url,
      }));
    } else {
      setErrorMessage(result.error || 'Failed to upload avatar to elan-media storage.');
    }
    setIsUploadingAvatar(false);
  };

  // Save Review
  const handleSaveReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const payload = {
        ...formData,
        updated_at: new Date().toISOString(),
      };

      if (isEditing && editingId) {
        const { error } = await supabase
          .from('reviews')
          .update(payload)
          .eq('id', editingId);

        if (error) {
          setErrorMessage(error.message);
          setIsSaving(false);
          return;
        }
        setSuccessMessage(`Updated perspective from "${formData.client_name}"`);
      } else {
        const { error } = await supabase.from('reviews').insert([payload]);
        if (error) {
          setErrorMessage(error.message);
          setIsSaving(false);
          return;
        }
        setSuccessMessage(`Created perspective from "${formData.client_name}"`);
      }

      setIsModalOpen(false);
      await loadReviews();
    } catch {
      setErrorMessage('A database error occurred while saving.');
    } finally {
      setIsSaving(false);
    }
  };

  // Toggle Published
  const handleTogglePublish = async (review: ReviewRecord) => {
    const nextPublished = !review.published;
    try {
      const { error } = await supabase
        .from('reviews')
        .update({ published: nextPublished, updated_at: new Date().toISOString() })
        .eq('id', review.id);

      if (error) {
        setErrorMessage(error.message);
      } else {
        setReviews((prev) =>
          prev.map((r) => (r.id === review.id ? { ...r, published: nextPublished } : r))
        );
      }
    } catch {
      setErrorMessage('Failed to update publish state.');
    }
  };

  // Delete Review
  const handleDeleteReview = async (id: string, name: string) => {
    if (!window.confirm(`Permanently delete review by "${name}"?`)) {
      return;
    }

    setIsDeleting(id);
    setErrorMessage(null);

    try {
      const { error } = await supabase.from('reviews').delete().eq('id', id);
      if (error) {
        setErrorMessage(error.message);
      } else {
        setSuccessMessage(`Deleted review by "${name}"`);
        setReviews((prev) => prev.filter((r) => r.id !== id));
      }
    } catch {
      setErrorMessage('Failed to delete review record.');
    } finally {
      setIsDeleting(null);
    }
  };

  const filteredReviews = activeCategory === 'ALL'
    ? reviews
    : reviews.filter((r) => r.category === activeCategory);

  return (
    <div className="space-y-6">
      {/* 1. HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#B69A72] block mb-1 font-semibold">
            TESTIMONIALS & PRESS
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#F3EFE6]">
            Client Perspectives
          </h2>
          <p className="font-sans text-xs text-[#F3EFE6]/60 font-light">
            Manage verified client testimonials, patron quotes, and press statements across all production disciplines.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleSeedReviews}
            disabled={isSaving}
            className="px-3.5 py-2 rounded-[2px] bg-white/[0.04] hover:bg-white/[0.08] text-[#F3EFE6]/80 font-mono text-[10px] uppercase tracking-wider border border-white/[0.08] transition-colors cursor-pointer"
          >
            SEED 8 REVIEWS
          </button>

          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[2px] bg-[#B69A72] text-[#080B0E] font-sans text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#C5AA82] transition-colors cursor-pointer shadow-sm"
          >
            <Icon name="Plus" size={14} />
            <span>NEW PERSPECTIVE</span>
          </button>
        </div>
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

      {/* 2. CATEGORY TABS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-white/[0.06]">
        {['ALL', ...CATEGORIES].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded-[2px] font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer shrink-0 ${
              activeCategory === cat
                ? 'bg-[#B69A72] text-[#080B0E] font-medium'
                : 'bg-white/[0.02] text-[#F3EFE6]/60 hover:text-white hover:bg-white/[0.05]'
            }`}
          >
            {cat} {cat === 'ALL' ? `(${reviews.length})` : `(${reviews.filter((r) => r.category === cat).length})`}
          </button>
        ))}
      </div>

      {/* 3. REVIEWS LIST */}
      <div className="bg-[#0D1217] border border-white/[0.08] rounded-[3px] overflow-hidden">
        {isLoading ? (
          <div className="p-12 text-center font-mono text-xs text-[#B69A72]">
            FETCHING PERSPECTIVES FROM SUPABASE...
          </div>
        ) : filteredReviews.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <p className="font-serif text-lg font-light text-[#F3EFE6]">
              No client perspectives found.
            </p>
            <p className="font-sans text-xs text-[#F3EFE6]/50">
              Click &quot;Seed 8 Reviews&quot; or &quot;New Perspective&quot; to initialize review records.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-white/[0.04]">
            {filteredReviews.map((review) => (
              <div
                key={review.id}
                className="p-5 hover:bg-white/[0.01] transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4 max-w-3xl">
                  {review.image && (
                    <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-[#B69A72]/30">
                      <Image
                        src={review.image}
                        alt={review.client_name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] text-[#B69A72]">
                        {review.number}
                      </span>
                      <span className="font-serif text-sm text-[#F3EFE6] font-medium">
                        {review.client_name}
                      </span>
                      {review.client_role && (
                        <>
                          <span className="text-white/20">·</span>
                          <span className="font-sans text-xs text-[#F3EFE6]/50">
                            {review.client_role}
                          </span>
                        </>
                      )}
                      <span className="text-white/20">·</span>
                      <span className="font-sans text-xs text-[#F3EFE6]/60">
                        {review.event_type} ({review.location}, {review.country})
                      </span>
                    </div>

                    <p className="font-serif text-xs text-[#F3EFE6]/80 italic leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
                  <button
                    onClick={() => handleTogglePublish(review)}
                    className={`px-2.5 py-0.5 rounded-[2px] font-mono text-[9px] uppercase tracking-widest cursor-pointer border ${
                      review.published
                        ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/20'
                        : 'bg-zinc-900/60 text-zinc-400 border-zinc-700/30'
                    }`}
                  >
                    {review.published ? 'PUBLISHED' : 'DRAFT'}
                  </button>

                  <button
                    onClick={() => openEditModal(review)}
                    className="font-mono text-[10px] uppercase tracking-widest text-[#B69A72] hover:text-white transition-colors cursor-pointer"
                  >
                    EDIT
                  </button>

                  <button
                    onClick={() => handleDeleteReview(review.id, review.client_name)}
                    disabled={isDeleting === review.id}
                    className="font-mono text-[10px] uppercase tracking-widest text-red-400 hover:text-red-300 transition-colors cursor-pointer"
                  >
                    {isDeleting === review.id ? '...' : 'DELETE'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 4. CREATE / EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto">
          <div className="bg-[#0F1419] border border-white/[0.1] rounded-[3px] max-w-xl w-full max-h-[90vh] flex flex-col justify-between shadow-2xl">
            <div className="p-5 border-b border-white/[0.08] flex items-center justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B69A72] block">
                  {isEditing ? 'UPDATE PERSPECTIVE' : 'NEW PERSPECTIVE'}
                </span>
                <h3 className="font-serif text-lg font-light text-[#F3EFE6]">
                  {isEditing ? formData.client_name || 'Edit Review' : 'Add Client Perspective'}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-[#F3EFE6]/60 hover:text-[#F3EFE6] p-1.5 cursor-pointer"
              >
                <Icon name="X" size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveReview} id="review-form" className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Client Name */}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    CLIENT NAME *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.client_name}
                    onChange={(e) => setFormData({ ...formData, client_name: e.target.value })}
                    placeholder="e.g. Ambassador H. von Berg"
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                {/* Client Role */}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    ROLE / ORGANIZATION
                  </label>
                  <input
                    type="text"
                    value={formData.client_role}
                    onChange={(e) => setFormData({ ...formData, client_role: e.target.value })}
                    placeholder="e.g. Swiss Federal Chancellery"
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                {/* Event Type */}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    EVENT OCCASION
                  </label>
                  <input
                    type="text"
                    value={formData.event_type}
                    onChange={(e) => setFormData({ ...formData, event_type: e.target.value })}
                    placeholder="e.g. Intergovernmental Forum"
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    CATEGORY
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Location */}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    CITY
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="Zurich"
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                {/* Country */}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    COUNTRY
                  </label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    placeholder="Switzerland"
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                {/* Year */}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    YEAR
                  </label>
                  <input
                    type="text"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    placeholder="2026"
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                {/* Order */}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    DISPLAY ORDER
                  </label>
                  <input
                    type="number"
                    value={formData.order_num}
                    onChange={(e) => setFormData({ ...formData, order_num: parseInt(e.target.value) || 1 })}
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                {/* Avatar Image URL & Upload */}
                <div className="sm:col-span-2 space-y-2">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    CLIENT AVATAR IMAGE URL (OPTIONAL)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      placeholder="https://images.unsplash.com/..."
                      className="flex-1 bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                    />
                    <input
                      type="file"
                      ref={avatarInputRef}
                      onChange={handleAvatarUpload}
                      accept="image/*"
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => avatarInputRef.current?.click()}
                      disabled={isUploadingAvatar}
                      className="px-3 py-2 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] rounded-[2px] text-xs font-mono text-[#B69A72] uppercase tracking-wider cursor-pointer shrink-0"
                    >
                      {isUploadingAvatar ? '...' : 'UPLOAD'}
                    </button>
                  </div>
                </div>

                {/* Short Quote */}
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    HIGHLIGHT SHORT QUOTE
                  </label>
                  <input
                    type="text"
                    value={formData.short_quote}
                    onChange={(e) => setFormData({ ...formData, short_quote: e.target.value })}
                    placeholder="A breathtaking architectural statement."
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                {/* Full Quote */}
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    FULL TESTIMONIAL STATEMENT *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.quote}
                    onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
                    placeholder="Complete client perspective..."
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                {/* Checkboxes */}
                <div className="flex items-center gap-6 sm:col-span-2 pt-1">
                  <label className="flex items-center gap-2 text-xs font-mono text-[#F3EFE6]/80 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.published}
                      onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                      className="rounded-xs accent-[#B69A72]"
                    />
                    <span>PUBLISHED (LIVE ON SITE)</span>
                  </label>

                  <label className="flex items-center gap-2 text-xs font-mono text-[#F3EFE6]/80 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.featured}
                      onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                      className="rounded-xs accent-[#B69A72]"
                    />
                    <span>FEATURED ON HOMEPAGE</span>
                  </label>
                </div>
              </div>
            </form>

            <div className="p-5 border-t border-white/[0.08] flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-xs font-mono uppercase text-[#F3EFE6]/60 hover:text-[#F3EFE6] cursor-pointer"
              >
                CANCEL
              </button>
              <button
                type="submit"
                form="review-form"
                disabled={isSaving}
                className="px-5 py-2.5 rounded-[2px] bg-[#B69A72] text-[#080B0E] font-sans text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#C5AA82] transition-colors cursor-pointer disabled:opacity-50"
              >
                {isSaving ? 'SAVING...' : isEditing ? 'UPDATE PERSPECTIVE' : 'CREATE PERSPECTIVE'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
