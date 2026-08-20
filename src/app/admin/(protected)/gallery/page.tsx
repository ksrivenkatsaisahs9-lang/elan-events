'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { createClient } from '@/lib/supabase/client';
import { uploadMedia } from '@/lib/services/mediaService';
import { Icon } from '@/components/ui/Icon';
import { GALLERY_DATA } from '@/data/galleryData';

interface GalleryRecord {
  id: string;
  number: string;
  title: string;
  slug: string;
  image: string;
  category: string;
  event_slug?: string;
  event_title?: string;
  caption?: string;
  alt?: string;
  aspect_ratio: string;
  featured: boolean;
  order_num: number;
  published: boolean;
  created_at?: string;
  updated_at?: string;
}

const CATEGORIES = [
  'WEDDINGS',
  'GALAS',
  'CORPORATE',
  'BRAND',
  'PRIVATE',
  'CULTURAL',
  'LIVE',
];

export default function AdminGalleryPage() {
  const supabase = createClient();

  const [frames, setFrames] = useState<GalleryRecord[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form State
  const [formData, setFormData] = useState({
    number: '13',
    title: '',
    slug: '',
    image: '',
    category: 'WEDDINGS',
    event_slug: '',
    event_title: '',
    caption: '',
    alt: '',
    aspect_ratio: 'landscape',
    featured: false,
    published: true,
    order_num: 13,
  });

  const loadGallery = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const { data, error } = await supabase
        .from('gallery_images')
        .select('*')
        .order('order_num', { ascending: true });

      if (error) {
        setErrorMessage(error.message);
        // Static fallback
        setFrames(
          GALLERY_DATA.map((g) => ({
            id: g.id,
            number: g.number,
            title: g.title,
            slug: g.slug,
            image: g.image,
            category: g.category,
            event_slug: g.eventSlug,
            event_title: g.eventTitle,
            caption: g.caption,
            alt: g.alt,
            aspect_ratio: g.aspectRatio,
            featured: g.featured,
            order_num: g.order,
            published: g.published,
          }))
        );
      } else if (data) {
        setFrames(data);
      }
    } catch {
      setErrorMessage('Failed to connect to database.');
    } finally {
      setIsLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    loadGallery();
  }, [loadGallery]);

  // Seed 12 Frames to Supabase
  const handleSeedGallery = async () => {
    setIsSaving(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const payload = GALLERY_DATA.map((g) => ({
        number: g.number,
        title: g.title,
        slug: g.slug,
        image: g.image,
        category: g.category,
        event_slug: g.eventSlug || null,
        event_title: g.eventTitle || null,
        caption: g.caption || null,
        alt: g.alt || g.title,
        aspect_ratio: g.aspectRatio || 'landscape',
        featured: g.featured,
        order_num: g.order,
        published: g.published,
      }));

      const { error } = await supabase
        .from('gallery_images')
        .upsert(payload, { onConflict: 'slug' });

      if (error) {
        setErrorMessage(error.message);
      } else {
        setSuccessMessage('Successfully seeded 12 gallery frames to Supabase.');
        await loadGallery();
      }
    } catch {
      setErrorMessage('Failed to seed gallery records.');
    } finally {
      setIsSaving(false);
    }
  };

  const openCreateModal = () => {
    const nextOrder = frames.length + 1;
    setFormData({
      number: String(nextOrder).padStart(2, '0'),
      title: '',
      slug: '',
      image: '',
      category: 'WEDDINGS',
      event_slug: '',
      event_title: '',
      caption: '',
      alt: '',
      aspect_ratio: 'landscape',
      featured: false,
      published: true,
      order_num: nextOrder,
    });
    setIsEditing(false);
    setEditingId(null);
    setErrorMessage(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item: GalleryRecord) => {
    setFormData({
      number: item.number || '',
      title: item.title,
      slug: item.slug,
      image: item.image,
      category: item.category,
      event_slug: item.event_slug || '',
      event_title: item.event_title || '',
      caption: item.caption || '',
      alt: item.alt || '',
      aspect_ratio: item.aspect_ratio || 'landscape',
      featured: item.featured,
      published: item.published,
      order_num: item.order_num,
    });
    setIsEditing(true);
    setEditingId(item.id);
    setErrorMessage(null);
    setIsModalOpen(true);
  };

  // Direct image file upload integration with Supabase Storage
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingImage(true);
    setErrorMessage(null);

    const result = await uploadMedia(file, { folder: 'gallery' });
    if (result.success && result.asset) {
      setFormData((prev) => ({
        ...prev,
        image: result.asset!.url,
        title: prev.title || file.name.replace(/\.[^/.]+$/, ''),
        alt: prev.alt || file.name,
      }));
    } else {
      setErrorMessage(result.error || 'Failed to upload image to elan-media storage.');
    }
    setIsUploadingImage(false);
  };

  // Save Frame
  const handleSaveFrame = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    const cleanSlug = formData.slug
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9-]/g, '-')
      .replace(/-+/g, '-');

    if (!cleanSlug) {
      setErrorMessage('Please provide a valid URL slug.');
      setIsSaving(false);
      return;
    }

    try {
      const payload = {
        ...formData,
        slug: cleanSlug,
        updated_at: new Date().toISOString(),
      };

      if (isEditing && editingId) {
        const { error } = await supabase
          .from('gallery_images')
          .update(payload)
          .eq('id', editingId);

        if (error) {
          setErrorMessage(error.message);
          setIsSaving(false);
          return;
        }
        setSuccessMessage(`Updated gallery frame "${formData.title}"`);
      } else {
        const { error } = await supabase.from('gallery_images').insert([payload]);
        if (error) {
          setErrorMessage(error.message);
          setIsSaving(false);
          return;
        }
        setSuccessMessage(`Created gallery frame "${formData.title}"`);
      }

      setIsModalOpen(false);
      await loadGallery();
    } catch {
      setErrorMessage('A database error occurred while saving.');
    } finally {
      setIsSaving(false);
    }
  };

  // Toggle Published
  const handleTogglePublish = async (frame: GalleryRecord) => {
    const nextPublished = !frame.published;
    try {
      const { error } = await supabase
        .from('gallery_images')
        .update({ published: nextPublished, updated_at: new Date().toISOString() })
        .eq('id', frame.id);

      if (error) {
        setErrorMessage(error.message);
      } else {
        setFrames((prev) =>
          prev.map((f) => (f.id === frame.id ? { ...f, published: nextPublished } : f))
        );
      }
    } catch {
      setErrorMessage('Failed to update publish state.');
    }
  };

  // Delete Frame
  const handleDeleteFrame = async (id: string, title: string) => {
    if (!window.confirm(`Permanently delete "${title}" from the gallery?`)) {
      return;
    }

    setIsDeleting(id);
    setErrorMessage(null);

    try {
      const { error } = await supabase.from('gallery_images').delete().eq('id', id);
      if (error) {
        setErrorMessage(error.message);
      } else {
        setSuccessMessage(`Deleted frame "${title}"`);
        setFrames((prev) => prev.filter((f) => f.id !== id));
      }
    } catch {
      setErrorMessage('Failed to delete gallery record.');
    } finally {
      setIsDeleting(null);
    }
  };

  const filteredFrames = activeCategory === 'ALL'
    ? frames
    : frames.filter((f) => f.category === activeCategory);

  return (
    <div className="space-y-6">
      {/* 1. HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#B69A72] block mb-1 font-semibold">
            VISUAL ASSET CMS
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#F3EFE6]">
            Gallery Management
          </h2>
          <p className="font-sans text-xs text-[#F3EFE6]/60 font-light">
            Upload high-resolution photography, assign discipline categories, and curate architectural captures.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleSeedGallery}
            disabled={isSaving}
            className="px-3.5 py-2 rounded-[2px] bg-white/[0.04] hover:bg-white/[0.08] text-[#F3EFE6]/80 font-mono text-[10px] uppercase tracking-wider border border-white/[0.08] transition-colors cursor-pointer"
          >
            SEED 12 FRAMES
          </button>

          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[2px] bg-[#B69A72] text-[#080B0E] font-sans text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#C5AA82] transition-colors cursor-pointer shadow-sm"
          >
            <Icon name="Plus" size={14} />
            <span>NEW FRAME</span>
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

      {/* 2. CATEGORY FILTER TABS */}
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
            {cat} {cat === 'ALL' ? `(${frames.length})` : `(${frames.filter((f) => f.category === cat).length})`}
          </button>
        ))}
      </div>

      {/* 3. GALLERY ASSETS GRID */}
      {isLoading ? (
        <div className="p-12 text-center font-mono text-xs text-[#B69A72]">
          FETCHING GALLERY FRAMES FROM SUPABASE...
        </div>
      ) : filteredFrames.length === 0 ? (
        <div className="bg-[#0D1217] border border-white/[0.08] rounded-[3px] p-12 text-center space-y-3">
          <p className="font-serif text-lg font-light text-[#F3EFE6]">
            No gallery frames found.
          </p>
          <p className="font-sans text-xs text-[#F3EFE6]/50">
            Click &quot;Seed 12 Frames&quot; or &quot;New Frame&quot; to initialize gallery records.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredFrames.map((frame) => (
            <div
              key={frame.id}
              className="bg-[#0D1217] border border-white/[0.08] hover:border-white/[0.2] rounded-[3px] overflow-hidden group flex flex-col justify-between transition-colors"
            >
              <div className="relative aspect-[16/10] bg-black/40 overflow-hidden">
                <Image
                  src={frame.image}
                  alt={frame.alt || frame.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded-xs font-mono text-[9px] uppercase tracking-widest bg-black/70 text-[#B69A72] backdrop-blur-xs">
                  {frame.number}
                </span>

                <button
                  onClick={() => handleTogglePublish(frame)}
                  className={`absolute top-2 right-2 px-2 py-0.5 rounded-xs font-mono text-[8px] uppercase tracking-widest cursor-pointer border ${
                    frame.published
                      ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/30'
                      : 'bg-zinc-900/80 text-zinc-400 border-zinc-700/30'
                  }`}
                >
                  {frame.published ? 'PUBLISHED' : 'DRAFT'}
                </button>
              </div>

              <div className="p-3.5 space-y-3">
                <div>
                  <div className="font-serif text-sm text-[#F3EFE6] font-normal truncate" title={frame.title}>
                    {frame.title}
                  </div>
                  <div className="font-mono text-[10px] text-[#B69A72] mt-0.5">
                    {frame.category}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] text-xs">
                  <span className="font-mono text-[10px] text-[#F3EFE6]/40">
                    ORD: {frame.order_num}
                  </span>

                  <div className="space-x-3">
                    <button
                      onClick={() => openEditModal(frame)}
                      className="font-mono text-[10px] uppercase tracking-widest text-[#B69A72] hover:text-white transition-colors cursor-pointer"
                    >
                      EDIT
                    </button>
                    <button
                      onClick={() => handleDeleteFrame(frame.id, frame.title)}
                      disabled={isDeleting === frame.id}
                      className="font-mono text-[10px] uppercase tracking-widest text-red-400 hover:text-red-300 transition-colors cursor-pointer"
                    >
                      {isDeleting === frame.id ? '...' : 'DELETE'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 4. CREATE / EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto">
          <div className="bg-[#0F1419] border border-white/[0.1] rounded-[3px] max-w-xl w-full max-h-[90vh] flex flex-col justify-between shadow-2xl">
            <div className="p-5 border-b border-white/[0.08] flex items-center justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B69A72] block">
                  {isEditing ? 'UPDATE GALLERY FRAME' : 'NEW GALLERY FRAME'}
                </span>
                <h3 className="font-serif text-lg font-light text-[#F3EFE6]">
                  {isEditing ? formData.title || 'Edit Frame' : 'Curate Architectural Capture'}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-[#F3EFE6]/60 hover:text-[#F3EFE6] p-1.5 cursor-pointer"
              >
                <Icon name="X" size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveFrame} id="frame-form" className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Title */}
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    FRAME TITLE *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => {
                      const val = e.target.value;
                      setFormData((prev) => ({
                        ...prev,
                        title: val,
                        slug: !isEditing ? val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') : prev.slug,
                      }));
                    }}
                    placeholder="e.g. Grand Canal Marquee"
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                {/* Slug */}
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    URL SLUG *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    placeholder="e.g. grand-canal-marquee"
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                {/* Image Upload / URL */}
                <div className="sm:col-span-2 space-y-2">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    IMAGE URL (OR UPLOAD DIRECT TO ELAN-MEDIA STORAGE) *
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      required
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      placeholder="https://images.unsplash.com/... or Supabase CDN URL"
                      className="flex-1 bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                    />
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleImageUpload}
                      accept="image/*"
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploadingImage}
                      className="px-3 py-2 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] rounded-[2px] text-xs font-mono text-[#B69A72] uppercase tracking-wider cursor-pointer shrink-0"
                    >
                      {isUploadingImage ? 'UPLOADING...' : 'UPLOAD'}
                    </button>
                  </div>
                </div>

                {/* Category */}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    DISCIPLINE CATEGORY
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

                {/* Number */}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    ARCHIVE NUMBER
                  </label>
                  <input
                    type="text"
                    value={formData.number}
                    onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                    placeholder="01"
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                {/* Aspect Ratio */}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    ASPECT RATIO
                  </label>
                  <select
                    value={formData.aspect_ratio}
                    onChange={(e) => setFormData({ ...formData, aspect_ratio: e.target.value })}
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  >
                    <option value="landscape">Landscape (16:10)</option>
                    <option value="portrait">Portrait (4:5)</option>
                    <option value="square">Square (1:1)</option>
                    <option value="wide">Panoramic (21:9)</option>
                  </select>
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

                {/* Caption */}
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    EDITORIAL CAPTION
                  </label>
                  <textarea
                    rows={2}
                    value={formData.caption}
                    onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
                    placeholder="Archival description of the moment..."
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                {/* Alt Text */}
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    ACCESSIBILITY ALT TEXT
                  </label>
                  <input
                    type="text"
                    value={formData.alt}
                    onChange={(e) => setFormData({ ...formData, alt: e.target.value })}
                    placeholder="Descriptive text for screen readers..."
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
                    <span>PUBLISHED (LIVE IN GALLERY)</span>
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
                form="frame-form"
                disabled={isSaving}
                className="px-5 py-2.5 rounded-[2px] bg-[#B69A72] text-[#080B0E] font-sans text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#C5AA82] transition-colors cursor-pointer disabled:opacity-50"
              >
                {isSaving ? 'SAVING...' : isEditing ? 'UPDATE FRAME' : 'CREATE FRAME'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
