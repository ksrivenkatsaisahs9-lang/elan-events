'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { createClient } from '@/lib/supabase/client';
import { uploadMedia } from '@/lib/services/mediaService';
import { Icon } from '@/components/ui/Icon';
import { SERVICES_DATA } from '@/data/servicesData';

interface ServiceRecord {
  id: string;
  number: string;
  title: string;
  slug: string;
  short_description?: string;
  description?: string;
  capabilities: string[];
  image?: string;
  order_num: number;
  published: boolean;
  created_at?: string;
  updated_at?: string;
}

interface FaqRecord {
  id: string;
  number: string;
  question: string;
  answer: string;
  category: string;
  order_num: number;
  published: boolean;
  created_at?: string;
  updated_at?: string;
}

const DEFAULT_FAQS = [
  { number: '01', question: 'How far ahead should we book?', answer: 'For weddings and large productions, 6 to 12 months is recommended. For private parties, 3 months is often sufficient. We also accommodate rapid-response projects subject to calendar availability.', category: 'BOOKING', order_num: 1, published: true },
  { number: '02', question: 'What budgets do you work with?', answer: 'We work with budgets that respect the scale and ambition of the event. We provide transparent, itemized proposals with zero hidden markups or compromised standards.', category: 'BUDGET', order_num: 2, published: true },
  { number: '03', question: 'Can you manage destination events?', answer: 'Yes. We have produced high-profile events across twenty-five cities globally, managing international travel, municipal permits, and elite local vendor networks.', category: 'DESTINATION', order_num: 3, published: true },
  { number: '04', question: 'Do you provide decoration and entertainment?', answer: 'Both are core to our practice. We concept and build the spatial architecture, lighting, florals, and directly manage world-class artist booking and stage direction.', category: 'PRODUCTION', order_num: 4, published: true },
  { number: '05', question: 'What if we only have a vague idea?', answer: 'That is where our creative direction begins. We ask the right questions to extract your vision, shaping a complete sensory concept from your initial feeling.', category: 'CREATIVE', order_num: 5, published: true },
];

export default function AdminContentPage() {
  const supabase = createClient();

  const [activeTab, setActiveTab] = useState<'services' | 'faqs'>('services');

  // Services State
  const [services, setServices] = useState<ServiceRecord[]>([]);
  const [isServicesLoading, setIsServicesLoading] = useState(true);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [isEditingService, setIsEditingService] = useState(false);
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [isUploadingServiceImg, setIsUploadingServiceImg] = useState(false);
  const serviceFileInputRef = useRef<HTMLInputElement>(null);

  const [serviceFormData, setServiceFormData] = useState({
    number: '05',
    title: '',
    slug: '',
    short_description: '',
    description: '',
    capabilitiesText: '',
    image: '',
    order_num: 5,
    published: true,
  });

  // FAQs State
  const [faqs, setFaqs] = useState<FaqRecord[]>([]);
  const [isFaqsLoading, setIsFaqsLoading] = useState(true);
  const [isFaqModalOpen, setIsFaqModalOpen] = useState(false);
  const [isEditingFaq, setIsEditingFaq] = useState(false);
  const [editingFaqId, setEditingFaqId] = useState<string | null>(null);

  const [faqFormData, setFaqFormData] = useState({
    number: '06',
    question: '',
    answer: '',
    category: 'GENERAL',
    order_num: 6,
    published: true,
  });

  // Global State
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Load Services
  const loadServices = useCallback(async () => {
    setIsServicesLoading(true);
    try {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .order('order_num', { ascending: true });

      if (!error && data && data.length > 0) {
        setServices(data);
      } else {
        setServices(
          SERVICES_DATA.map((s) => ({
            id: s.id,
            number: s.number,
            title: s.title,
            slug: s.slug,
            short_description: s.shortDescription,
            description: s.description,
            capabilities: s.capabilities,
            image: s.image,
            order_num: s.order,
            published: s.published,
          }))
        );
      }
    } catch {
      // Fallback
    } finally {
      setIsServicesLoading(false);
    }
  }, [supabase]);

  // Load FAQs
  const loadFaqs = useCallback(async () => {
    setIsFaqsLoading(true);
    try {
      const { data, error } = await supabase
        .from('faqs')
        .select('*')
        .order('order_num', { ascending: true });

      if (!error && data && data.length > 0) {
        setFaqs(data);
      } else {
        setFaqs(
          DEFAULT_FAQS.map((f, i) => ({
            id: `faq-${i + 1}`,
            ...f,
          }))
        );
      }
    } catch {
      // Fallback
    } finally {
      setIsFaqsLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    loadServices();
    loadFaqs();
  }, [loadServices, loadFaqs]);

  // Seed Services
  const handleSeedServices = async () => {
    setIsSaving(true);
    setErrorMessage(null);
    setSuccessMessage(null);
    try {
      const payload = SERVICES_DATA.map((s) => ({
        number: s.number,
        title: s.title,
        slug: s.slug,
        short_description: s.shortDescription,
        description: s.description,
        capabilities: s.capabilities,
        image: s.image,
        order_num: s.order,
        published: s.published,
      }));

      const { error } = await supabase.from('services').upsert(payload, { onConflict: 'slug' });
      if (error) {
        setErrorMessage(error.message);
      } else {
        setSuccessMessage('Successfully seeded 4 services to Supabase.');
        await loadServices();
      }
    } catch {
      setErrorMessage('Failed to seed services.');
    } finally {
      setIsSaving(false);
    }
  };

  // Seed FAQs
  const handleSeedFaqs = async () => {
    setIsSaving(true);
    setErrorMessage(null);
    setSuccessMessage(null);
    try {
      const { error } = await supabase.from('faqs').upsert(DEFAULT_FAQS, { onConflict: 'question' });
      if (error) {
        setErrorMessage(error.message);
      } else {
        setSuccessMessage('Successfully seeded 5 FAQs to Supabase.');
        await loadFaqs();
      }
    } catch {
      setErrorMessage('Failed to seed FAQs.');
    } finally {
      setIsSaving(false);
    }
  };

  // Save Service
  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    const cleanSlug = serviceFormData.slug
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9-]/g, '-')
      .replace(/-+/g, '-');

    const capabilitiesArray = serviceFormData.capabilitiesText
      .split('\n')
      .map((c) => c.trim())
      .filter((c) => c.length > 0);

    const payload = {
      number: serviceFormData.number,
      title: serviceFormData.title,
      slug: cleanSlug,
      short_description: serviceFormData.short_description,
      description: serviceFormData.description,
      capabilities: capabilitiesArray,
      image: serviceFormData.image,
      order_num: serviceFormData.order_num,
      published: serviceFormData.published,
      updated_at: new Date().toISOString(),
    };

    try {
      if (isEditingService && editingServiceId) {
        const { error } = await supabase
          .from('services')
          .update(payload)
          .eq('id', editingServiceId);
        if (error) {
          setErrorMessage(error.message);
          setIsSaving(false);
          return;
        }
        setSuccessMessage(`Updated discipline "${serviceFormData.title}"`);
      } else {
        const { error } = await supabase.from('services').insert([payload]);
        if (error) {
          setErrorMessage(error.message);
          setIsSaving(false);
          return;
        }
        setSuccessMessage(`Created discipline "${serviceFormData.title}"`);
      }

      setIsServiceModalOpen(false);
      await loadServices();
    } catch {
      setErrorMessage('Failed to save service record.');
    } finally {
      setIsSaving(false);
    }
  };

  // Save FAQ
  const handleSaveFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    const payload = {
      number: faqFormData.number,
      question: faqFormData.question,
      answer: faqFormData.answer,
      category: faqFormData.category,
      order_num: faqFormData.order_num,
      published: faqFormData.published,
      updated_at: new Date().toISOString(),
    };

    try {
      if (isEditingFaq && editingFaqId) {
        const { error } = await supabase
          .from('faqs')
          .update(payload)
          .eq('id', editingFaqId);
        if (error) {
          setErrorMessage(error.message);
          setIsSaving(false);
          return;
        }
        setSuccessMessage('Updated FAQ item.');
      } else {
        const { error } = await supabase.from('faqs').insert([payload]);
        if (error) {
          setErrorMessage(error.message);
          setIsSaving(false);
          return;
        }
        setSuccessMessage('Created FAQ item.');
      }

      setIsFaqModalOpen(false);
      await loadFaqs();
    } catch {
      setErrorMessage('Failed to save FAQ record.');
    } finally {
      setIsSaving(false);
    }
  };

  // Toggle Service Published
  const handleToggleServicePublish = async (service: ServiceRecord) => {
    const nextPublished = !service.published;
    try {
      const { error } = await supabase
        .from('services')
        .update({ published: nextPublished, updated_at: new Date().toISOString() })
        .eq('id', service.id);
      if (error) {
        setErrorMessage(error.message);
      } else {
        setServices((prev) =>
          prev.map((s) => (s.id === service.id ? { ...s, published: nextPublished } : s))
        );
      }
    } catch {
      setErrorMessage('Failed to update published state.');
    }
  };

  // Toggle FAQ Published
  const handleToggleFaqPublish = async (faq: FaqRecord) => {
    const nextPublished = !faq.published;
    try {
      const { error } = await supabase
        .from('faqs')
        .update({ published: nextPublished, updated_at: new Date().toISOString() })
        .eq('id', faq.id);
      if (error) {
        setErrorMessage(error.message);
      } else {
        setFaqs((prev) =>
          prev.map((f) => (f.id === faq.id ? { ...f, published: nextPublished } : f))
        );
      }
    } catch {
      setErrorMessage('Failed to update FAQ published state.');
    }
  };

  // Delete Service
  const handleDeleteService = async (id: string, title: string) => {
    if (!window.confirm(`Permanently delete discipline "${title}"?`)) return;
    setIsDeleting(id);
    try {
      const { error } = await supabase.from('services').delete().eq('id', id);
      if (error) {
        setErrorMessage(error.message);
      } else {
        setSuccessMessage(`Deleted service "${title}"`);
        setServices((prev) => prev.filter((s) => s.id !== id));
      }
    } catch {
      setErrorMessage('Failed to delete service.');
    } finally {
      setIsDeleting(null);
    }
  };

  // Delete FAQ
  const handleDeleteFaq = async (id: string, question: string) => {
    if (!window.confirm(`Permanently delete FAQ: "${question}"?`)) return;
    setIsDeleting(id);
    try {
      const { error } = await supabase.from('faqs').delete().eq('id', id);
      if (error) {
        setErrorMessage(error.message);
      } else {
        setSuccessMessage('Deleted FAQ item.');
        setFaqs((prev) => prev.filter((f) => f.id !== id));
      }
    } catch {
      setErrorMessage('Failed to delete FAQ.');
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
            EDITORIAL CMS MODULE
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#F3EFE6]">
            Content Architecture
          </h2>
          <p className="font-sans text-xs text-[#F3EFE6]/60 font-light">
            Manage core production capabilities, capabilities taxonomies, and integrated FAQ knowledge.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {activeTab === 'services' ? (
            <>
              <button
                onClick={handleSeedServices}
                disabled={isSaving}
                className="px-3.5 py-2 rounded-[2px] bg-white/[0.04] hover:bg-white/[0.08] text-[#F3EFE6]/80 font-mono text-[10px] uppercase tracking-wider border border-white/[0.08] transition-colors cursor-pointer"
              >
                SEED 4 SERVICES
              </button>
              <button
                onClick={() => {
                  const nextOrder = services.length + 1;
                  setServiceFormData({
                    number: String(nextOrder).padStart(2, '0'),
                    title: '',
                    slug: '',
                    short_description: '',
                    description: '',
                    capabilitiesText: 'Full planning\nVendor coordination\nLogistics & Guest flow',
                    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1400&auto=format&fit=crop',
                    order_num: nextOrder,
                    published: true,
                  });
                  setIsEditingService(false);
                  setEditingServiceId(null);
                  setIsServiceModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[2px] bg-[#B69A72] text-[#080B0E] font-sans text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#C5AA82] transition-colors cursor-pointer shadow-sm"
              >
                <Icon name="Plus" size={14} />
                <span>NEW DISCIPLINE</span>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={handleSeedFaqs}
                disabled={isSaving}
                className="px-3.5 py-2 rounded-[2px] bg-white/[0.04] hover:bg-white/[0.08] text-[#F3EFE6]/80 font-mono text-[10px] uppercase tracking-wider border border-white/[0.08] transition-colors cursor-pointer"
              >
                SEED 5 FAQS
              </button>
              <button
                onClick={() => {
                  const nextOrder = faqs.length + 1;
                  setFaqFormData({
                    number: String(nextOrder).padStart(2, '0'),
                    question: '',
                    answer: '',
                    category: 'GENERAL',
                    order_num: nextOrder,
                    published: true,
                  });
                  setIsEditingFaq(false);
                  setEditingFaqId(null);
                  setIsFaqModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[2px] bg-[#B69A72] text-[#080B0E] font-sans text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#C5AA82] transition-colors cursor-pointer shadow-sm"
              >
                <Icon name="Plus" size={14} />
                <span>NEW FAQ</span>
              </button>
            </>
          )}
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

      {/* 2. SUB-NAVIGATION TABS */}
      <div className="flex items-center gap-2 border-b border-white/[0.08]">
        <button
          onClick={() => setActiveTab('services')}
          className={`px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer border-b-2 ${
            activeTab === 'services'
              ? 'border-[#B69A72] text-[#F3EFE6] font-semibold bg-white/[0.02]'
              : 'border-transparent text-[#F3EFE6]/50 hover:text-[#F3EFE6]'
          }`}
        >
          SERVICES & DISCIPLINES ({services.length})
        </button>

        <button
          onClick={() => setActiveTab('faqs')}
          className={`px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer border-b-2 ${
            activeTab === 'faqs'
              ? 'border-[#B69A72] text-[#F3EFE6] font-semibold bg-white/[0.02]'
              : 'border-transparent text-[#F3EFE6]/50 hover:text-[#F3EFE6]'
          }`}
        >
          FREQUENTLY ASKED QUESTIONS ({faqs.length})
        </button>
      </div>

      {/* 3. SERVICES CONTENT */}
      {activeTab === 'services' && (
        <div className="bg-[#0D1217] border border-white/[0.08] rounded-[3px] overflow-hidden">
          {isServicesLoading ? (
            <div className="p-12 text-center font-mono text-xs text-[#B69A72]">
              FETCHING SERVICES FROM SUPABASE...
            </div>
          ) : services.length === 0 ? (
            <div className="p-12 text-center space-y-3">
              <p className="font-serif text-lg font-light text-[#F3EFE6]">
                No services found.
              </p>
              <p className="font-sans text-xs text-[#F3EFE6]/50">
                Click &quot;Seed 4 Services&quot; or &quot;New Discipline&quot; to initialize records.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-white/[0.04]">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="p-5 hover:bg-white/[0.01] transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4 max-w-2xl">
                    {service.image && (
                      <div className="relative w-16 h-16 rounded-[2px] overflow-hidden shrink-0 bg-black/40 border border-white/[0.08]">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}

                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-[#B69A72]">
                          {service.number}
                        </span>
                        <span className="font-serif text-base text-[#F3EFE6] font-medium">
                          {service.title}
                        </span>
                        <span className="font-mono text-[10px] text-[#F3EFE6]/40">
                          /services#{service.slug}
                        </span>
                      </div>
                      <p className="font-sans text-xs text-[#F3EFE6]/70 line-clamp-2">
                        {service.short_description}
                      </p>
                      {service.capabilities && service.capabilities.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {service.capabilities.slice(0, 4).map((cap) => (
                            <span
                              key={cap}
                              className="px-1.5 py-0.5 rounded-xs font-mono text-[8px] uppercase tracking-wider bg-white/[0.03] text-[#F3EFE6]/60 border border-white/[0.06]"
                            >
                              {cap}
                            </span>
                          ))}
                          {service.capabilities.length > 4 && (
                            <span className="font-mono text-[8px] text-[#B69A72] self-center">
                              +{service.capabilities.length - 4} more
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
                    <span className="font-mono text-[10px] text-[#F3EFE6]/40">
                      ORD: {service.order_num}
                    </span>

                    <button
                      onClick={() => handleToggleServicePublish(service)}
                      className={`px-2.5 py-0.5 rounded-[2px] font-mono text-[9px] uppercase tracking-widest cursor-pointer border ${
                        service.published
                          ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/20'
                          : 'bg-zinc-900/60 text-zinc-400 border-zinc-700/30'
                      }`}
                    >
                      {service.published ? 'PUBLISHED' : 'DRAFT'}
                    </button>

                    <button
                      onClick={() => {
                        setServiceFormData({
                          number: service.number || '',
                          title: service.title,
                          slug: service.slug,
                          short_description: service.short_description || '',
                          description: service.description || '',
                          capabilitiesText: (service.capabilities || []).join('\n'),
                          image: service.image || '',
                          order_num: service.order_num,
                          published: service.published,
                        });
                        setIsEditingService(true);
                        setEditingServiceId(service.id);
                        setIsServiceModalOpen(true);
                      }}
                      className="font-mono text-[10px] uppercase tracking-widest text-[#B69A72] hover:text-white transition-colors cursor-pointer"
                    >
                      EDIT
                    </button>

                    <button
                      onClick={() => handleDeleteService(service.id, service.title)}
                      disabled={isDeleting === service.id}
                      className="font-mono text-[10px] uppercase tracking-widest text-red-400 hover:text-red-300 transition-colors cursor-pointer"
                    >
                      {isDeleting === service.id ? '...' : 'DELETE'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 4. FAQS CONTENT */}
      {activeTab === 'faqs' && (
        <div className="bg-[#0D1217] border border-white/[0.08] rounded-[3px] overflow-hidden">
          {isFaqsLoading ? (
            <div className="p-12 text-center font-mono text-xs text-[#B69A72]">
              FETCHING FAQS FROM SUPABASE...
            </div>
          ) : faqs.length === 0 ? (
            <div className="p-12 text-center space-y-3">
              <p className="font-serif text-lg font-light text-[#F3EFE6]">
                No FAQ items found.
              </p>
              <p className="font-sans text-xs text-[#F3EFE6]/50">
                Click &quot;Seed 5 FAQs&quot; or &quot;New FAQ&quot; to initialize knowledge records.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-white/[0.04]">
              {faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="p-5 hover:bg-white/[0.01] transition-colors flex flex-col md:flex-row md:items-start justify-between gap-4"
                >
                  <div className="space-y-1.5 max-w-3xl">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-[#B69A72]">
                        {faq.number}
                      </span>
                      <span className="font-serif text-sm text-[#F3EFE6] font-medium">
                        {faq.question}
                      </span>
                      <span className="px-1.5 py-0.5 rounded-xs font-mono text-[8px] uppercase tracking-wider bg-white/[0.03] text-[#B69A72] border border-[#B69A72]/20">
                        {faq.category}
                      </span>
                    </div>
                    <p className="font-sans text-xs text-[#F3EFE6]/70 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 self-end md:self-start">
                    <span className="font-mono text-[10px] text-[#F3EFE6]/40">
                      ORD: {faq.order_num}
                    </span>

                    <button
                      onClick={() => handleToggleFaqPublish(faq)}
                      className={`px-2.5 py-0.5 rounded-[2px] font-mono text-[9px] uppercase tracking-widest cursor-pointer border ${
                        faq.published
                          ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/20'
                          : 'bg-zinc-900/60 text-zinc-400 border-zinc-700/30'
                      }`}
                    >
                      {faq.published ? 'PUBLISHED' : 'DRAFT'}
                    </button>

                    <button
                      onClick={() => {
                        setFaqFormData({
                          number: faq.number || '',
                          question: faq.question,
                          answer: faq.answer,
                          category: faq.category || 'GENERAL',
                          order_num: faq.order_num,
                          published: faq.published,
                        });
                        setIsEditingFaq(true);
                        setEditingFaqId(faq.id);
                        setIsFaqModalOpen(true);
                      }}
                      className="font-mono text-[10px] uppercase tracking-widest text-[#B69A72] hover:text-white transition-colors cursor-pointer"
                    >
                      EDIT
                    </button>

                    <button
                      onClick={() => handleDeleteFaq(faq.id, faq.question)}
                      disabled={isDeleting === faq.id}
                      className="font-mono text-[10px] uppercase tracking-widest text-red-400 hover:text-red-300 transition-colors cursor-pointer"
                    >
                      {isDeleting === faq.id ? '...' : 'DELETE'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 5. SERVICE MODAL */}
      {isServiceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto">
          <div className="bg-[#0F1419] border border-white/[0.1] rounded-[3px] max-w-xl w-full max-h-[90vh] flex flex-col justify-between shadow-2xl">
            <div className="p-5 border-b border-white/[0.08] flex items-center justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B69A72] block">
                  {isEditingService ? 'UPDATE DISCIPLINE' : 'NEW DISCIPLINE'}
                </span>
                <h3 className="font-serif text-lg font-light text-[#F3EFE6]">
                  {isEditingService ? serviceFormData.title || 'Edit Service' : 'Create Production Capability'}
                </h3>
              </div>
              <button
                onClick={() => setIsServiceModalOpen(false)}
                className="text-[#F3EFE6]/60 hover:text-[#F3EFE6] p-1.5 cursor-pointer"
              >
                <Icon name="X" size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveService} id="service-form" className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    SERVICE TITLE *
                  </label>
                  <input
                    type="text"
                    required
                    value={serviceFormData.title}
                    onChange={(e) => {
                      const val = e.target.value;
                      setServiceFormData((prev) => ({
                        ...prev,
                        title: val,
                        slug: !isEditingService ? val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') : prev.slug,
                      }));
                    }}
                    placeholder="e.g. WEDDING PLANNING"
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    URL SLUG *
                  </label>
                  <input
                    type="text"
                    required
                    value={serviceFormData.slug}
                    onChange={(e) => setServiceFormData({ ...serviceFormData, slug: e.target.value })}
                    placeholder="e.g. wedding-planning"
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    NUMBER
                  </label>
                  <input
                    type="text"
                    value={serviceFormData.number}
                    onChange={(e) => setServiceFormData({ ...serviceFormData, number: e.target.value })}
                    placeholder="01"
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    ORDER
                  </label>
                  <input
                    type="number"
                    value={serviceFormData.order_num}
                    onChange={(e) => setServiceFormData({ ...serviceFormData, order_num: parseInt(e.target.value) || 1 })}
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                <div className="sm:col-span-2 space-y-2">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    HERO IMAGE URL (OR UPLOAD DIRECT)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={serviceFormData.image}
                      onChange={(e) => setServiceFormData({ ...serviceFormData, image: e.target.value })}
                      placeholder="https://images.unsplash.com/..."
                      className="flex-1 bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                    />
                    <input
                      type="file"
                      ref={serviceFileInputRef}
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        setIsUploadingServiceImg(true);
                        const res = await uploadMedia(file, { folder: 'services' });
                        if (res.success && res.asset) {
                          setServiceFormData((prev) => ({ ...prev, image: res.asset!.url }));
                        }
                        setIsUploadingServiceImg(false);
                      }}
                      accept="image/*"
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => serviceFileInputRef.current?.click()}
                      disabled={isUploadingServiceImg}
                      className="px-3 py-2 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] rounded-[2px] text-xs font-mono text-[#B69A72] uppercase tracking-wider cursor-pointer shrink-0"
                    >
                      {isUploadingServiceImg ? '...' : 'UPLOAD'}
                    </button>
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    SHORT POSITIONING STATEMENT *
                  </label>
                  <input
                    type="text"
                    required
                    value={serviceFormData.short_description}
                    onChange={(e) => setServiceFormData({ ...serviceFormData, short_description: e.target.value })}
                    placeholder="A ceremony of restraint and beauty..."
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    FULL EDITORIAL DESCRIPTION *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={serviceFormData.description}
                    onChange={(e) => setServiceFormData({ ...serviceFormData, description: e.target.value })}
                    placeholder="Complete narrative description..."
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    CAPABILITIES (ONE PER LINE)
                  </label>
                  <textarea
                    rows={3}
                    value={serviceFormData.capabilitiesText}
                    onChange={(e) => setServiceFormData({ ...serviceFormData, capabilitiesText: e.target.value })}
                    placeholder="Full planning&#10;Destination weddings&#10;Vendor coordination"
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                <div className="flex items-center gap-6 sm:col-span-2 pt-1">
                  <label className="flex items-center gap-2 text-xs font-mono text-[#F3EFE6]/80 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={serviceFormData.published}
                      onChange={(e) => setServiceFormData({ ...serviceFormData, published: e.target.checked })}
                      className="rounded-xs accent-[#B69A72]"
                    />
                    <span>PUBLISHED (LIVE ON /SERVICES)</span>
                  </label>
                </div>
              </div>
            </form>

            <div className="p-5 border-t border-white/[0.08] flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsServiceModalOpen(false)}
                className="px-4 py-2 text-xs font-mono uppercase text-[#F3EFE6]/60 hover:text-[#F3EFE6] cursor-pointer"
              >
                CANCEL
              </button>
              <button
                type="submit"
                form="service-form"
                disabled={isSaving}
                className="px-5 py-2.5 rounded-[2px] bg-[#B69A72] text-[#080B0E] font-sans text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#C5AA82] transition-colors cursor-pointer disabled:opacity-50"
              >
                {isSaving ? 'SAVING...' : isEditingService ? 'UPDATE DISCIPLINE' : 'CREATE DISCIPLINE'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. FAQ MODAL */}
      {isFaqModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto">
          <div className="bg-[#0F1419] border border-white/[0.1] rounded-[3px] max-w-xl w-full max-h-[90vh] flex flex-col justify-between shadow-2xl">
            <div className="p-5 border-b border-white/[0.08] flex items-center justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B69A72] block">
                  {isEditingFaq ? 'UPDATE FAQ' : 'NEW FAQ'}
                </span>
                <h3 className="font-serif text-lg font-light text-[#F3EFE6]">
                  {isEditingFaq ? 'Edit Question & Answer' : 'Add Integrated FAQ Item'}
                </h3>
              </div>
              <button
                onClick={() => setIsFaqModalOpen(false)}
                className="text-[#F3EFE6]/60 hover:text-[#F3EFE6] p-1.5 cursor-pointer"
              >
                <Icon name="X" size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveFaq} id="faq-form" className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    QUESTION *
                  </label>
                  <input
                    type="text"
                    required
                    value={faqFormData.question}
                    onChange={(e) => setFaqFormData({ ...faqFormData, question: e.target.value })}
                    placeholder="e.g. How far ahead should we book?"
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    ANSWER STATEMENT *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={faqFormData.answer}
                    onChange={(e) => setFaqFormData({ ...faqFormData, answer: e.target.value })}
                    placeholder="Comprehensive response..."
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    CATEGORY
                  </label>
                  <input
                    type="text"
                    value={faqFormData.category}
                    onChange={(e) => setFaqFormData({ ...faqFormData, category: e.target.value })}
                    placeholder="BOOKING"
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1">
                    ORDER
                  </label>
                  <input
                    type="number"
                    value={faqFormData.order_num}
                    onChange={(e) => setFaqFormData({ ...faqFormData, order_num: parseInt(e.target.value) || 1 })}
                    className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                <div className="flex items-center gap-6 sm:col-span-2 pt-1">
                  <label className="flex items-center gap-2 text-xs font-mono text-[#F3EFE6]/80 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={faqFormData.published}
                      onChange={(e) => setFaqFormData({ ...faqFormData, published: e.target.checked })}
                      className="rounded-xs accent-[#B69A72]"
                    />
                    <span>PUBLISHED (LIVE ON /CONTACT#FAQ)</span>
                  </label>
                </div>
              </div>
            </form>

            <div className="p-5 border-t border-white/[0.08] flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsFaqModalOpen(false)}
                className="px-4 py-2 text-xs font-mono uppercase text-[#F3EFE6]/60 hover:text-[#F3EFE6] cursor-pointer"
              >
                CANCEL
              </button>
              <button
                type="submit"
                form="faq-form"
                disabled={isSaving}
                className="px-5 py-2.5 rounded-[2px] bg-[#B69A72] text-[#080B0E] font-sans text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#C5AA82] transition-colors cursor-pointer disabled:opacity-50"
              >
                {isSaving ? 'SAVING...' : isEditingFaq ? 'UPDATE FAQ' : 'CREATE FAQ'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
