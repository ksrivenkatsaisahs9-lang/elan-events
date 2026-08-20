'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { Icon } from '@/components/ui/Icon';
import { EVENTS_DATA } from '@/data/eventsData';
import { GALLERY_DATA } from '@/data/galleryData';
import { REVIEWS_DATA } from '@/data/reviewsData';

interface DashboardStats {
  eventsCount: number;
  publishedEventsCount: number;
  galleryCount: number;
  publishedGalleryCount: number;
  reviewsCount: number;
  publishedReviewsCount: number;
  inquiriesCount: number;
}

export default function AdminDashboardPage() {
  const supabase = createClient();

  const [stats, setStats] = useState<DashboardStats>({
    eventsCount: 0,
    publishedEventsCount: 0,
    galleryCount: 0,
    publishedGalleryCount: 0,
    reviewsCount: 0,
    publishedReviewsCount: 0,
    inquiriesCount: 0,
  });

  const [recentEvents, setRecentEvents] = useState<Array<{ id: string; title: string; category: string; location: string; published: boolean }>>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadDashboardMetrics() {
      setIsLoading(true);
      try {
        // 1. Events Count Query
        const { count: eventsTotal, error: eventsError } = await supabase
          .from('events')
          .select('*', { count: 'exact', head: true });

        const { count: eventsPublished } = await supabase
          .from('events')
          .select('*', { count: 'exact', head: true })
          .eq('published', true);

        // 2. Gallery Images Count Query
        const { count: galleryTotal, error: galleryError } = await supabase
          .from('gallery_images')
          .select('*', { count: 'exact', head: true });

        const { count: galleryPublished } = await supabase
          .from('gallery_images')
          .select('*', { count: 'exact', head: true })
          .eq('published', true);

        // 3. Reviews Count Query
        const { count: reviewsTotal, error: reviewsError } = await supabase
          .from('reviews')
          .select('*', { count: 'exact', head: true });

        const { count: reviewsPublished } = await supabase
          .from('reviews')
          .select('*', { count: 'exact', head: true })
          .eq('published', true);

        // 4. Inquiries Count Query
        const { count: inquiriesTotal } = await supabase
          .from('inquiries')
          .select('*', { count: 'exact', head: true });

        // 5. Recent Events
        const { data: latestEvents } = await supabase
          .from('events')
          .select('id, title, category, location, published')
          .order('order_num', { ascending: true })
          .limit(4);

        if (eventsError && galleryError && reviewsError) {
          // If Supabase tables are not yet initialized, load from static repository
          setStats({
            eventsCount: EVENTS_DATA.length,
            publishedEventsCount: EVENTS_DATA.filter((e) => e.published).length,
            galleryCount: GALLERY_DATA.length,
            publishedGalleryCount: GALLERY_DATA.filter((g) => g.published).length,
            reviewsCount: REVIEWS_DATA.length,
            publishedReviewsCount: REVIEWS_DATA.filter((r) => r.published).length,
            inquiriesCount: 0,
          });
          setRecentEvents(
            EVENTS_DATA.slice(0, 4).map((e) => ({
              id: e.id,
              title: e.title,
              category: e.type,
              location: e.location,
              published: e.published,
            }))
          );
        } else {
          setStats({
            eventsCount: eventsTotal ?? 0,
            publishedEventsCount: eventsPublished ?? 0,
            galleryCount: galleryTotal ?? 0,
            publishedGalleryCount: galleryPublished ?? 0,
            reviewsCount: reviewsTotal ?? 0,
            publishedReviewsCount: reviewsPublished ?? 0,
            inquiriesCount: inquiriesTotal ?? 0,
          });
          if (latestEvents && latestEvents.length > 0) {
            setRecentEvents(latestEvents);
          }
        }
      } catch {
        // Graceful error fallback
      } finally {
        setIsLoading(false);
      }
    }

    loadDashboardMetrics();
  }, [supabase]);

  const statCards = [
    {
      label: 'PRODUCTIONS & EVENTS',
      count: stats.eventsCount,
      subtext: `${stats.publishedEventsCount} active in archive`,
      href: '/admin/events',
      icon: 'Calendar',
    },
    {
      label: 'GALLERY ASSETS',
      count: stats.galleryCount,
      subtext: `${stats.publishedGalleryCount} published frames`,
      href: '/admin/gallery',
      icon: 'Image',
    },
    {
      label: 'CLIENT PERSPECTIVES',
      count: stats.reviewsCount,
      subtext: `${stats.publishedReviewsCount} published reviews`,
      href: '/admin/reviews',
      icon: 'Star',
    },
    {
      label: 'NEW INQUIRIES',
      count: stats.inquiriesCount,
      subtext: stats.inquiriesCount === 0 ? 'No pending submissions' : `${stats.inquiriesCount} pending review`,
      href: '/admin/inquiries',
      icon: 'Mail',
    },
  ];

  return (
    <div className="space-y-8">
      {/* 1. STATUS BANNER */}
      <div className="bg-[#0D1217] border border-white/[0.08] rounded-[3px] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#B69A72] block mb-1 font-semibold">
            REAL SUPABASE REPOSITORY
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-light tracking-tight text-[#F3EFE6] mb-1">
            Executive Control Center
          </h2>
          <p className="font-sans text-xs text-[#F3EFE6]/60 font-light">
            Live database queries powered by Supabase PostgreSQL and Row Level Security.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/events"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[2px] bg-[#B69A72] text-[#080B0E] font-sans text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#C5AA82] transition-colors shadow-sm"
          >
            <span>MANAGE EVENTS</span>
            <Icon name="ArrowRight" size={13} />
          </Link>
        </div>
      </div>

      {/* 2. REAL METRIC TILES */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {statCards.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="group bg-[#0D1217] border border-white/[0.08] hover:border-[#B69A72]/50 rounded-[3px] p-6 transition-all duration-300 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F3EFE6]/50 group-hover:text-[#F3EFE6]/80 transition-colors">
                {stat.label}
              </span>
              <Icon
                name={stat.icon}
                size={16}
                className="text-[#B69A72] transition-transform duration-300 group-hover:scale-110"
              />
            </div>

            <div>
              <div className="font-serif text-3xl sm:text-4xl font-light text-[#F3EFE6] mb-1">
                {isLoading ? '...' : stat.count}
              </div>
              <div className="font-sans text-xs text-[#F3EFE6]/50 font-light">
                {stat.subtext}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* 3. RECENT DATABASE RECORDS & DIRECT SHORTCUTS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Events (7 cols) */}
        <div className="lg:col-span-7 bg-[#0D1217] border border-white/[0.08] rounded-[3px] p-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B69A72] font-semibold">
              CURATED PRODUCTIONS
            </span>
            <Link
              href="/admin/events"
              className="font-mono text-[10px] uppercase tracking-widest text-[#F3EFE6]/50 hover:text-[#B69A72] transition-colors"
            >
              VIEW ALL ({stats.eventsCount}) →
            </Link>
          </div>

          <div className="divide-y divide-white/[0.04]">
            {recentEvents.length === 0 ? (
              <p className="py-6 text-center text-xs text-[#F3EFE6]/40 font-mono">
                No events found in database.
              </p>
            ) : (
              recentEvents.map((event) => (
                <div key={event.id} className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-serif text-sm text-[#F3EFE6]">
                      {event.title}
                    </div>
                    <div className="font-sans text-[11px] text-[#F3EFE6]/50 font-light">
                      {event.category} · {event.location}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded-xs font-mono text-[9px] uppercase tracking-widest border ${
                        event.published
                          ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/20'
                          : 'bg-zinc-900 text-zinc-400 border-zinc-700/30'
                      }`}
                    >
                      {event.published ? 'PUBLISHED' : 'DRAFT'}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick System Shortcuts (5 cols) */}
        <div className="lg:col-span-5 bg-[#0D1217] border border-white/[0.08] rounded-[3px] p-6 space-y-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B69A72] block font-semibold pb-4 border-b border-white/[0.08]">
            DIRECT MODULE ACCESS
          </span>

          <div className="space-y-2">
            {[
              { label: 'Events CRUD Manager', href: '/admin/events', desc: 'Create, edit, publish & delete productions' },
              { label: 'Brand & Contact Settings', href: '/admin/settings', desc: 'Manage email, studio address, and production scope' },
              { label: 'Client Inquiries', href: '/admin/inquiries', desc: 'Inspect inbound commission inquiries' },
              { label: 'Gallery Asset Manager', href: '/admin/gallery', desc: 'Organize high-resolution architectural captures' },
              { label: 'Administrative Users', href: '/admin/users', desc: 'Review authorized executive credentials & roles' },
            ].map((module) => (
              <Link
                key={module.href}
                href={module.href}
                className="group block p-3 rounded-[2px] bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.04] hover:border-[#B69A72]/40 transition-colors"
              >
                <div className="font-sans text-xs font-medium text-[#F3EFE6] group-hover:text-[#B69A72] transition-colors flex items-center justify-between">
                  <span>{module.label}</span>
                  <Icon name="ArrowRight" size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="font-sans text-[11px] text-[#F3EFE6]/40 font-light mt-0.5">
                  {module.desc}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
