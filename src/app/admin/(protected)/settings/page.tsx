'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { BRAND_CONFIG } from '@/lib/brand';
import { CONTACT_CONFIG } from '@/data/contactConfig';
import { Icon } from '@/components/ui/Icon';

interface SiteSettingsData {
  brand_name: string;
  contact_email: string;
  contact_phone: string;
  studio_address: string;
  social_links: {
    instagram?: string;
    facebook?: string;
    linkedin?: string;
    youtube?: string;
  };
  seo_defaults: {
    title?: string;
    description?: string;
  };
}

interface NavItemRecord {
  id: string;
  label: string;
  href: string;
  order_num: number;
  is_external: boolean;
  enabled: boolean;
}

const DEFAULT_NAV: NavItemRecord[] = [
  { id: 'nav-1', label: 'HOME', href: '/', order_num: 1, is_external: false, enabled: true },
  { id: 'nav-2', label: 'ABOUT', href: '/about', order_num: 2, is_external: false, enabled: true },
  { id: 'nav-3', label: 'SERVICES', href: '/services', order_num: 3, is_external: false, enabled: true },
  { id: 'nav-4', label: 'EVENTS', href: '/events', order_num: 4, is_external: false, enabled: true },
  { id: 'nav-5', label: 'GALLERY', href: '/gallery', order_num: 5, is_external: false, enabled: true },
  { id: 'nav-6', label: 'REVIEWS', href: '/reviews', order_num: 6, is_external: false, enabled: true },
  { id: 'nav-7', label: 'CONTACT', href: '/contact', order_num: 7, is_external: false, enabled: true },
];

export default function AdminSettingsPage() {
  const supabase = createClient();

  const [settings, setSettings] = useState<SiteSettingsData>({
    brand_name: BRAND_CONFIG.name,
    contact_email: CONTACT_CONFIG.email,
    contact_phone: CONTACT_CONFIG.phone,
    studio_address: CONTACT_CONFIG.studio.address,
    social_links: {
      instagram: 'https://instagram.com',
      facebook: 'https://facebook.com',
      linkedin: 'https://linkedin.com',
      youtube: 'https://youtube.com',
    },
    seo_defaults: {
      title: 'ELAN EVENTS | Bespoke Luxury Events & Architectural Productions',
      description: 'Creating extraordinary celebrations, experiences and productions worth remembering.',
    },
  });

  const [navItems, setNavItems] = useState<NavItemRecord[]>(DEFAULT_NAV);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const loadSettingsAndNav = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      // 1. Fetch site_settings
      const { data: settingsData } = await supabase
        .from('site_settings')
        .select('*')
        .eq('id', 'default')
        .single();

      if (settingsData) {
        setSettings({
          brand_name: settingsData.brand_name || BRAND_CONFIG.name,
          contact_email: settingsData.contact_email || CONTACT_CONFIG.email,
          contact_phone: settingsData.contact_phone || CONTACT_CONFIG.phone,
          studio_address: settingsData.studio_address || CONTACT_CONFIG.studio.address,
          social_links: settingsData.social_links || {},
          seo_defaults: settingsData.seo_defaults || {},
        });
      }

      // 2. Fetch navigation_items
      const { data: navData } = await supabase
        .from('navigation_items')
        .select('*')
        .order('order_num', { ascending: true });

      if (navData && navData.length > 0) {
        setNavItems(navData);
      }
    } catch {
      // Fallback
    } finally {
      setIsLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    loadSettingsAndNav();
  }, [loadSettingsAndNav]);

  // Seed Default Settings & Navigation
  const handleSeedDefaults = async () => {
    setIsSaving(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      await supabase.from('site_settings').upsert({
        id: 'default',
        brand_name: BRAND_CONFIG.name,
        contact_email: CONTACT_CONFIG.email,
        contact_phone: CONTACT_CONFIG.phone,
        studio_address: CONTACT_CONFIG.studio.address,
        social_links: {
          instagram: 'https://instagram.com',
          facebook: 'https://facebook.com',
          linkedin: 'https://linkedin.com',
          youtube: 'https://youtube.com',
        },
        seo_defaults: {
          title: 'ELAN EVENTS | Bespoke Luxury Events & Architectural Productions',
          description: 'Creating extraordinary celebrations, experiences and productions worth remembering.',
        },
        updated_at: new Date().toISOString(),
      });

      const navPayload = DEFAULT_NAV.map((n) => ({
        label: n.label,
        href: n.href,
        order_num: n.order_num,
        is_external: n.is_external,
        enabled: n.enabled,
      }));

      await supabase.from('navigation_items').upsert(navPayload, { onConflict: 'label' });

      setSuccessMessage('Successfully initialized default site settings and navigation.');
      await loadSettingsAndNav();
    } catch {
      setErrorMessage('Failed to seed settings.');
    } finally {
      setIsSaving(false);
    }
  };

  // Save Settings
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const { error: settingsError } = await supabase.from('site_settings').upsert({
        id: 'default',
        brand_name: settings.brand_name,
        contact_email: settings.contact_email,
        contact_phone: settings.contact_phone,
        studio_address: settings.studio_address,
        social_links: settings.social_links,
        seo_defaults: settings.seo_defaults,
        updated_at: new Date().toISOString(),
      });

      if (settingsError) {
        setErrorMessage(settingsError.message);
        setIsSaving(false);
        return;
      }

      setSuccessMessage('Site settings updated successfully.');
    } catch {
      setErrorMessage('A database error occurred while saving.');
    } finally {
      setIsSaving(false);
    }
  };

  // Toggle Nav Item Enabled
  const handleToggleNav = async (item: NavItemRecord) => {
    const nextEnabled = !item.enabled;
    try {
      const { error } = await supabase
        .from('navigation_items')
        .update({ enabled: nextEnabled })
        .eq('id', item.id);

      if (!error) {
        setNavItems((prev) =>
          prev.map((n) => (n.id === item.id ? { ...n, enabled: nextEnabled } : n))
        );
      }
    } catch {
      // Non-fatal
    }
  };

  return (
    <div className="space-y-8">
      {/* 1. HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#B69A72] block mb-1 font-semibold">
            GLOBAL CONFIGURATION
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#F3EFE6]">
            System & Brand Settings
          </h2>
          <p className="font-sans text-xs text-[#F3EFE6]/60 font-light">
            Core brand parameters, contact channels, social networks, and navigation items.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleSeedDefaults}
            disabled={isSaving}
            className="px-3.5 py-2 rounded-[2px] bg-white/[0.04] hover:bg-white/[0.08] text-[#F3EFE6]/80 font-mono text-[10px] uppercase tracking-wider border border-white/[0.08] transition-colors cursor-pointer"
          >
            SEED DEFAULTS
          </button>

          <button
            type="submit"
            form="settings-form"
            disabled={isSaving}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[2px] bg-[#B69A72] text-[#080B0E] font-sans text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#C5AA82] transition-colors cursor-pointer shadow-sm disabled:opacity-50"
          >
            <Icon name="Check" size={14} />
            <span>{isSaving ? 'SAVING...' : 'SAVE CHANGES'}</span>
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

      {/* Form Grid */}
      <form onSubmit={handleSaveSettings} id="settings-form" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Brand Information */}
        <div className="bg-[#0D1217] border border-white/[0.08] rounded-[3px] p-6 space-y-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B69A72] block font-semibold pb-3 border-b border-white/[0.08]">
            BRAND IDENTITY & SEO
          </span>

          <div className="space-y-4">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1.5">
                BRAND NAME
              </label>
              <input
                type="text"
                value={settings.brand_name}
                onChange={(e) => setSettings({ ...settings, brand_name: e.target.value })}
                className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1.5">
                GLOBAL SEO DEFAULT TITLE
              </label>
              <input
                type="text"
                value={settings.seo_defaults.title || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    seo_defaults: { ...settings.seo_defaults, title: e.target.value },
                  })
                }
                className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1.5">
                GLOBAL META DESCRIPTION
              </label>
              <textarea
                rows={3}
                value={settings.seo_defaults.description || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    seo_defaults: { ...settings.seo_defaults, description: e.target.value },
                  })
                }
                className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
              />
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-[#0D1217] border border-white/[0.08] rounded-[3px] p-6 space-y-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B69A72] block font-semibold pb-3 border-b border-white/[0.08]">
            DIRECT CONTACT CHANNELS
          </span>

          <div className="space-y-4">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1.5">
                DIRECT INQUIRY EMAIL
              </label>
              <input
                type="email"
                value={settings.contact_email}
                onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
                className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1.5">
                DIRECT PHONE
              </label>
              <input
                type="text"
                value={settings.contact_phone}
                onChange={(e) => setSettings({ ...settings, contact_phone: e.target.value })}
                className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1.5">
                PRIMARY STUDIO ADDRESS
              </label>
              <input
                type="text"
                value={settings.studio_address}
                onChange={(e) => setSettings({ ...settings, studio_address: e.target.value })}
                className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
              />
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="bg-[#0D1217] border border-white/[0.08] rounded-[3px] p-6 space-y-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B69A72] block font-semibold pb-3 border-b border-white/[0.08]">
            SOCIAL PRESENCE & PLATFORMS
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1.5">
                INSTAGRAM
              </label>
              <input
                type="url"
                value={settings.social_links.instagram || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    social_links: { ...settings.social_links, instagram: e.target.value },
                  })
                }
                placeholder="https://instagram.com/..."
                className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1.5">
                LINKEDIN
              </label>
              <input
                type="url"
                value={settings.social_links.linkedin || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    social_links: { ...settings.social_links, linkedin: e.target.value },
                  })
                }
                placeholder="https://linkedin.com/company/..."
                className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1.5">
                FACEBOOK
              </label>
              <input
                type="url"
                value={settings.social_links.facebook || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    social_links: { ...settings.social_links, facebook: e.target.value },
                  })
                }
                placeholder="https://facebook.com/..."
                className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/70 mb-1.5">
                YOUTUBE
              </label>
              <input
                type="url"
                value={settings.social_links.youtube || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    social_links: { ...settings.social_links, youtube: e.target.value },
                  })
                }
                placeholder="https://youtube.com/..."
                className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-3.5 py-2.5 text-xs text-[#F3EFE6] focus:outline-none focus:border-[#B69A72]"
              />
            </div>
          </div>
        </div>

        {/* Navigation Items Manager */}
        <div className="bg-[#0D1217] border border-white/[0.08] rounded-[3px] p-6 space-y-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B69A72] block font-semibold pb-3 border-b border-white/[0.08]">
            CONTROLLED NAVIGATION ITEMS
          </span>

          <div className="divide-y divide-white/[0.04]">
            {navItems.map((item) => (
              <div key={item.id} className="py-2.5 flex items-center justify-between gap-4 text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-[#B69A72] w-4">
                    {item.order_num}
                  </span>
                  <span className="font-serif text-sm text-[#F3EFE6]">
                    {item.label}
                  </span>
                  <span className="font-mono text-[10px] text-[#F3EFE6]/40">
                    {item.href}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleNav(item)}
                  className={`px-2.5 py-0.5 rounded-[2px] font-mono text-[9px] uppercase tracking-wider cursor-pointer border ${
                    item.enabled
                      ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/20'
                      : 'bg-zinc-900 text-zinc-500 border-zinc-700/30'
                  }`}
                >
                  {item.enabled ? 'ENABLED' : 'DISABLED'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </form>
    </div>
  );
}
