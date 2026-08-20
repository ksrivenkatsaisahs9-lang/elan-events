'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { Icon } from '@/components/ui/Icon';
import { EVENTS_DATA } from '@/data/eventsData';

interface EventRecord {
  id: string;
  number: string;
  title: string;
  slug: string;
  category: string;
  location: string;
  country: string;
  date: string;
  year: string;
  short_description: string;
  description: string;
  hero_image: string;
  featured: boolean;
  published: boolean;
  order_num: number;
  guest_count?: string;
  created_at?: string;
  updated_at?: string;
}

const CATEGORIES = [
  'CORPORATE SUMMITS',
  'GALAS & BANQUETS',
  'LUXURY WEDDINGS',
  'BRAND ACTIVATIONS',
  'PRIVATE AFFAIRS',
  'CULTURAL FESTIVALS',
  'LIVE PRODUCTIONS',
];

export default function AdminEventsPage() {
  const supabase = createClient();

  const [events, setEvents] = useState<EventRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  // Form Fields
  const [formData, setFormData] = useState({
    number: '09',
    title: '',
    slug: '',
    category: 'CORPORATE SUMMITS',
    location: '',
    country: '',
    date: '',
    year: '2026',
    short_description: '',
    description: '',
    hero_image: '',
    featured: false,
    published: true,
    order_num: 9,
    guest_count: '',
  });

  // Fetch real events from Supabase
  const loadEvents = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('order_num', { ascending: true });

      if (error) {
        setErrorMessage(error.message);
        // Fallback to static data if tables not yet created or connection offline
        setEvents(
          EVENTS_DATA.map((e) => ({
            id: e.id,
            number: e.number,
            title: e.title,
            slug: e.slug,
            category: e.type,
            location: e.location,
            country: e.country,
            date: e.year,
            year: e.year,
            short_description: e.shortDescription,
            description: e.overviewParagraphs ? e.overviewParagraphs.join('\n\n') : e.positioningStatement,
            hero_image: e.heroImage,
            featured: e.featured,
            published: e.published,
            order_num: e.order,
            guest_count: e.guestCount || '',
          }))
        );
      } else if (data) {
        setEvents(data);
      }
    } catch {
      setErrorMessage('Failed to connect to database.');
    } finally {
      setIsLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  // Seed Initial 8 Events into Supabase
  const handleSeedDatabase = async () => {
    setIsSaving(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const seedPayload = EVENTS_DATA.map((e) => ({
        number: e.number,
        title: e.title,
        slug: e.slug,
        category: e.type,
        location: e.location,
        country: e.country,
        date: e.year,
        year: e.year,
        short_description: e.shortDescription,
        description: e.overviewParagraphs ? e.overviewParagraphs.join('\n\n') : e.positioningStatement,
        hero_image: e.heroImage,
        featured: e.featured,
        published: e.published,
        order_num: e.order,
        guest_count: e.guestCount || '',
        scope_tags: e.scopeTags || [],
      }));

      const { error } = await supabase
        .from('events')
        .upsert(seedPayload, { onConflict: 'slug' });

      if (error) {
        setErrorMessage(error.message);
      } else {
        setSuccessMessage('Successfully seeded 8 signature productions to Supabase.');
        await loadEvents();
      }
    } catch {
      setErrorMessage('Failed to execute seed operation.');
    } finally {
      setIsSaving(false);
    }
  };

  // Open Create Modal
  const openCreateModal = () => {
    const nextOrder = events.length + 1;
    setFormData({
      number: String(nextOrder).padStart(2, '0'),
      title: '',
      slug: '',
      category: 'CORPORATE SUMMITS',
      location: '',
      country: '',
      date: 'OCTOBER 2026',
      year: '2026',
      short_description: '',
      description: '',
      hero_image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2000&auto=format&fit=crop',
      featured: false,
      published: true,
      order_num: nextOrder,
      guest_count: '250 GUESTS',
    });
    setIsEditing(false);
    setEditingId(null);
    setErrorMessage(null);
    setIsModalOpen(true);
  };

  // Open Edit Modal
  const openEditModal = (event: EventRecord) => {
    setFormData({
      number: event.number || '',
      title: event.title,
      slug: event.slug,
      category: event.category,
      location: event.location,
      country: event.country,
      date: event.date || '',
      year: event.year,
      short_description: event.short_description,
      description: event.description,
      hero_image: event.hero_image,
      featured: event.featured,
      published: event.published,
      order_num: event.order_num,
      guest_count: event.guest_count || '',
    });
    setIsEditing(true);
    setEditingId(event.id);
    setErrorMessage(null);
    setIsModalOpen(true);
  };

  // Save Event (Create or Update with Slug Uniqueness Validation)
  const handleSaveEvent = async (e: React.FormEvent) => {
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
      // 1. Slug Uniqueness Check
      const { data: existing, error: checkError } = await supabase
        .from('events')
        .select('id')
        .eq('slug', cleanSlug);

      if (!checkError && existing) {
        const isDuplicate = existing.some((item) => (isEditing ? item.id !== editingId : true));
        if (isDuplicate) {
          setErrorMessage(`The slug "${cleanSlug}" is already in use by another event.`);
          setIsSaving(false);
          return;
        }
      }

      const payload = {
        ...formData,
        slug: cleanSlug,
        updated_at: new Date().toISOString(),
      };

      if (isEditing && editingId) {
        // Update
        const { error } = await supabase
          .from('events')
          .update(payload)
          .eq('id', editingId);

        if (error) {
          setErrorMessage(error.message);
          setIsSaving(false);
          return;
        }
        setSuccessMessage(`Updated event: "${formData.title}"`);
      } else {
        // Create
        const { error } = await supabase.from('events').insert([payload]);

        if (error) {
          setErrorMessage(error.message);
          setIsSaving(false);
          return;
        }
        setSuccessMessage(`Created event: "${formData.title}"`);
      }

      setIsModalOpen(false);
      await loadEvents();
    } catch {
      setErrorMessage('A network or database error occurred while saving.');
    } finally {
      setIsSaving(false);
    }
  };

  // Toggle Publish Status
  const handleTogglePublish = async (event: EventRecord) => {
    const nextPublished = !event.published;
    try {
      const { error } = await supabase
        .from('events')
        .update({ published: nextPublished, updated_at: new Date().toISOString() })
        .eq('id', event.id);

      if (error) {
        setErrorMessage(error.message);
      } else {
        setEvents((prev) =>
          prev.map((e) => (e.id === event.id ? { ...e, published: nextPublished } : e))
        );
      }
    } catch {
      setErrorMessage('Failed to update publish state.');
    }
  };

  // Delete Event
  const handleDeleteEvent = async (id: string, title: string) => {
    if (!window.confirm(`Are you sure you want to permanently delete "${title}"?`)) {
      return;
    }

    setIsDeleting(id);
    setErrorMessage(null);

    try {
      const { error } = await supabase.from('events').delete().eq('id', id);

      if (error) {
        setErrorMessage(error.message);
      } else {
        setSuccessMessage(`Deleted event: "${title}"`);
        setEvents((prev) => prev.filter((e) => e.id !== id));
      }
    } catch {
      setErrorMessage('Failed to delete event record.');
    } finally {
      setIsDeleting(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#B69A72] block mb-1 font-semibold">
            REAL SUPABASE CRUD MODULE
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#F3EFE6]">
            Events & Productions
          </h2>
          <p className="font-sans text-xs text-[#F3EFE6]/60 font-light">
            Create, edit, publish, and delete production records with unique slug routing.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleSeedDatabase}
            disabled={isSaving}
            className="px-3.5 py-2 rounded-[2px] bg-white/[0.04] hover:bg-white/[0.08] text-[#F3EFE6]/80 font-mono text-[10px] uppercase tracking-wider border border-white/[0.08] transition-colors cursor-pointer"
          >
            SEED 8 EVENTS
          </button>

          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[2px] bg-[#B69A72] text-[#080B0E] font-sans text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#C5AA82] transition-colors cursor-pointer shadow-sm"
          >
            <Icon name="Plus" size={14} />
            <span>NEW EVENT</span>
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

      {/* 2. REAL SUPABASE EVENTS TABLE */}
      <div className="bg-[#0D1217] border border-white/[0.08] rounded-[3px] overflow-hidden">
        {isLoading ? (
          <div className="p-12 text-center font-mono text-xs text-[#B69A72]">
            FETCHING PRODUCTIONS FROM DATABASE...
          </div>
        ) : events.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <p className="font-serif text-lg font-light text-[#F3EFE6]">
              No event records found in database.
            </p>
            <p className="font-sans text-xs text-[#F3EFE6]/50">
              Click &quot;Seed 8 Events&quot; or &quot;New Event&quot; to initialize records.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-[#F3EFE6]">
              <thead className="bg-white/[0.02] border-b border-white/[0.08] font-mono text-[10px] uppercase tracking-[0.2em] text-[#F3EFE6]/50">
                <tr>
                  <th className="p-4 pl-6">NO</th>
                  <th className="p-4">PRODUCTION TITLE</th>
                  <th className="p-4">DISCIPLINE</th>
                  <th className="p-4">DESTINATION</th>
                  <th className="p-4">YEAR</th>
                  <th className="p-4">STATUS</th>
                  <th className="p-4 pr-6 text-right">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {events.map((event) => (
                  <tr key={event.id} className="hover:bg-white/[0.01] transition-colors">
                    <td className="p-4 pl-6 font-mono text-[11px] text-[#B69A72]">
                      {event.number}
                    </td>
                    <td className="p-4">
                      <div className="font-serif text-sm text-[#F3EFE6] font-medium">
                        {event.title}
                      </div>
                      <div className="font-mono text-[10px] text-[#F3EFE6]/40">
                        /events/{event.slug}
                      </div>
                    </td>
                    <td className="p-4 font-sans text-[#F3EFE6]/80">
                      {event.category}
                    </td>
                    <td className="p-4 font-sans text-[#F3EFE6]/70">
                      {event.location}, {event.country}
                    </td>
                    <td className="p-4 font-mono text-[11px] text-[#F3EFE6]/60">
                      {event.year}
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => handleTogglePublish(event)}
                        className={`px-2.5 py-0.5 rounded-[2px] font-mono text-[9px] uppercase tracking-widest transition-colors cursor-pointer border ${
                          event.published
                            ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/20 hover:bg-emerald-900/50'
                            : 'bg-zinc-900/60 text-zinc-400 border-zinc-700/30 hover:bg-zinc-800'
                        }`}
                        title="Click to toggle publish state"
                      >
                        {event.published ? 'PUBLISHED' : 'DRAFT'}
                      </button>
                    </td>
                    <td className="p-4 pr-6 text-right space-x-3">
                      <button
                        onClick={() => openEditModal(event)}
                        className="font-mono text-[10px] uppercase tracking-widest text-[#B69A72] hover:text-white transition-colors cursor-pointer"
                      >
                        EDIT
                      </button>

                      <button
                        onClick={() => handleDeleteEvent(event.id, event.title)}
                        disabled={isDeleting === event.id}
                        className="font-mono text-[10px] uppercase tracking-widest text-red-400 hover:text-red-300 transition-colors cursor-pointer"
                      >
                        {isDeleting === event.id ? '...' : 'DELETE'}
                      </button>

                      <Link
                        href={`/events/${event.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-[#F3EFE6]/50 hover:text-white transition-colors"
                      >
                        <span>VIEW</span>
                        <Icon name="ArrowUpRight" size={10} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 3. CREATE / EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto">
          <div className="bg-[#0F1419] border border-white/[0.1] rounded-[3px] max-w-2xl w-full max-h-[90vh] flex flex-col justify-between shadow-2xl">
            {/* Modal Header */}
            <div className="p-6 border-b border-white/[0.08] flex items-center justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B69A72] block">
                  {isEditing ? 'UPDATE EVENT RECORD' : 'CREATE PRODUCTION'}
                </span>
                <h3 className="font-serif text-xl font-light text-[#F3EFE6]">
                  {isEditing ? formData.title || 'Edit Event' : 'New Signature Event'}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-[#F3EFE6]/60 hover:text-[#F3EFE6] p-1.5 cursor-pointer"
              >
                <Icon name="X" size={18} />
              </button>
            </div>

            {/* Modal Body / Form */}
            <form onSubmit={handleSaveEvent} id="event-form" className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Title */}
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    PRODUCTION TITLE *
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
                    placeholder="e.g. Symphony at Chantilly"
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                {/* Slug */}
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    URL SLUG * (Unique Public Route: /events/:slug)
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    placeholder="e.g. symphony-at-chantilly"
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    DISCIPLINE / CATEGORY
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

                {/* City Location */}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    CITY LOCATION *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. Zurich"
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                {/* Country */}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    COUNTRY *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    placeholder="e.g. Switzerland"
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                {/* Year */}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    PRODUCTION YEAR
                  </label>
                  <input
                    type="text"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    placeholder="2026"
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                {/* Guest Scale */}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    SCALE / GUEST COUNT
                  </label>
                  <input
                    type="text"
                    value={formData.guest_count}
                    onChange={(e) => setFormData({ ...formData, guest_count: e.target.value })}
                    placeholder="e.g. 500 DELEGATES"
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                {/* Hero Image */}
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    HERO IMAGE URL *
                  </label>
                  <input
                    type="url"
                    required
                    value={formData.hero_image}
                    onChange={(e) => setFormData({ ...formData, hero_image: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                {/* Short Description */}
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    EXECUTIVE SUMMARY (Short Description) *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={formData.short_description}
                    onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                    placeholder="A brief 1-2 sentence positioning summary..."
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                {/* Description */}
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    FULL OVERVIEW NARRATIVE *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Complete editorial narrative of the production..."
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                {/* Checkboxes */}
                <div className="flex items-center gap-6 sm:col-span-2 pt-2">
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

            {/* Modal Footer */}
            <div className="p-6 border-t border-white/[0.08] flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-xs font-mono uppercase text-[#F3EFE6]/60 hover:text-[#F3EFE6] cursor-pointer"
              >
                CANCEL
              </button>
              <button
                type="submit"
                form="event-form"
                disabled={isSaving}
                className="px-5 py-2.5 rounded-[2px] bg-[#B69A72] text-[#080B0E] font-sans text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#C5AA82] transition-colors cursor-pointer disabled:opacity-50"
              >
                {isSaving ? 'SAVING...' : isEditing ? 'UPDATE EVENT' : 'CREATE EVENT'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
