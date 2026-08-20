'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { AppImage } from '@/components/ui/AppImage';
import { Icon } from '@/components/ui/Icon';
import { FadeUp } from '@/components/animations/FadeUp';
import { EVENTS_DATA, EVENT_CATEGORIES, EventCategory, EventItem } from '@/data/eventsData';
import { cn } from '@/lib/utils';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function EventsPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroEyebrowRef = useRef<HTMLDivElement>(null);
  const heroHeadlineRef = useRef<HTMLHeadingElement>(null);
  const heroCopyRef = useRef<HTMLParagraphElement>(null);
  const heroVisualRef = useRef<HTMLDivElement>(null);

  const [activeCategory, setActiveCategory] = useState<EventCategory>('ALL');
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // GSAP Hero Entrance
  useEffect(() => {
    if (isReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      tl.fromTo(
        heroEyebrowRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.45 }
      )
        .fromTo(
          heroHeadlineRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.65 },
          '-=0.3'
        )
        .fromTo(
          heroCopyRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.55 },
          '-=0.4'
        )
        .fromTo(
          heroVisualRef.current,
          { opacity: 0, scale: 0.985, y: 14 },
          { opacity: 1, scale: 1, y: 0, duration: 0.7 },
          '-=0.45'
        );
    }, heroRef);

    return () => ctx.revert();
  }, [isReducedMotion]);

  // Featured production (The Zurich Summit)
  const featuredEvent = useMemo(() => {
    return EVENTS_DATA.find((e) => e.featured) || EVENTS_DATA[0];
  }, []);

  // Archive items (Filtered by Category)
  const filteredEvents = useMemo(() => {
    if (activeCategory === 'ALL') {
      return EVENTS_DATA;
    }
    return EVENTS_DATA.filter(
      (e) => e.type.toUpperCase() === activeCategory
    );
  }, [activeCategory]);

  return (
    <main className="w-full bg-ivory text-ink pt-16 sm:pt-20 lg:pt-24 overflow-x-hidden">
      {/* 1. SECTION 01 — ARCHIVE HERO */}
      <section ref={heroRef} className="w-full pb-10 sm:pb-14 lg:pb-16">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* LEFT: EDITORIAL COPY (7 cols) */}
            <div className="lg:col-span-7">
              <div ref={heroEyebrowRef}>
                <Eyebrow className="tracking-[0.25em] mb-2 text-[#B69A72]">
                  SELECTED ARCHIVE
                </Eyebrow>
              </div>

              <h1
                ref={heroHeadlineRef}
                className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-[3.75rem] font-light uppercase tracking-tight leading-[1.06] text-ink mb-4 sm:mb-5"
              >
                RECENT EVENT <br />
                PRODUCTIONS
              </h1>

              <p
                ref={heroCopyRef}
                className="body-lg text-muted-charcoal max-w-xl font-light leading-relaxed text-sm sm:text-base lg:text-lg mb-5 sm:mb-6"
              >
                A curated collection of extraordinary summits, galas, and private celebrations
                across Zurich, Tokyo, Paris, and beyond.
              </p>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-3 border-t border-border-subtle/60 text-xs font-mono uppercase tracking-[0.2em] text-[#B69A72]">
                <span>08 CURATED RECORDS</span>
                <span className="text-border-subtle">•</span>
                <span>2024 — 2026</span>
                <span className="text-border-subtle hidden sm:inline">•</span>
                <span className="hidden sm:inline">GLOBAL TERRITORIES</span>
              </div>
            </div>

            {/* RIGHT: CINEMATIC HERO VISUAL ANCHOR (5 cols) — Differentiated Arrival Photography */}
            <div className="lg:col-span-5">
              <div
                ref={heroVisualRef}
                className="relative w-full rounded-[4px] overflow-hidden border border-border-subtle/80 bg-ink shadow-xs flex flex-col group"
              >
                {/* Hero Photograph (Atmospheric Arrival) */}
                <div className="relative w-full h-[290px] sm:h-[360px] lg:h-[410px] overflow-hidden">
                  <AppImage
                    src={featuredEvent.heroAtmosphericImage || featuredEvent.heroImage}
                    alt={`${featuredEvent.title} — ${featuredEvent.location}, ${featuredEvent.country}`}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent pointer-events-none" />

                  {/* Top Metadata Badge */}
                  <div className="absolute top-4 left-4 sm:top-5 sm:left-5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-ivory/90 bg-ink/70 backdrop-blur-md px-2.5 py-1 rounded-[2px] border border-ivory/15">
                      ARCHIVE RECORD // {featuredEvent.number}
                    </span>
                  </div>
                </div>

                {/* Archival Metadata Strip */}
                <div className="bg-ink px-4 py-3 sm:px-5 sm:py-3.5 border-t border-ivory/10 flex items-center justify-between text-ivory">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B69A72] block">
                      {featuredEvent.location.toUpperCase()} — {featuredEvent.country.toUpperCase()}
                    </span>
                    <span className="font-serif text-sm uppercase tracking-tight text-ivory font-light">
                      {featuredEvent.title}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-ivory/60 block">
                      {featuredEvent.type.toUpperCase()}
                    </span>
                    <span className="font-mono text-xs text-[#B69A72]">
                      {featuredEvent.year}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. SECTION 02 — FEATURED EVENT CASE STUDY */}
      <section className="w-full py-12 sm:py-16 lg:py-20 border-t border-border-subtle/60 bg-[#FAF9F5]">
        <Container>
          <FadeUp>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-xs text-[#B69A72] font-medium tracking-widest">
                01 — FEATURED PRODUCTION
              </span>
              <span className="w-8 h-[1px] bg-[#B69A72]/40" />
              <span className="font-mono text-[10px] text-muted-charcoal/70 tracking-widest uppercase">
                CASE STUDY PREVIEW
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end mb-6 sm:mb-8">
              <div className="lg:col-span-8">
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-ink mb-2">
                  {featuredEvent.title}
                </h2>
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-widest text-[#B69A72]">
                  <span>{featuredEvent.location} / {featuredEvent.country}</span>
                  <span className="text-border-subtle">•</span>
                  <span>{featuredEvent.type} Summit</span>
                  <span className="text-border-subtle">•</span>
                  <span>{featuredEvent.year}</span>
                  {featuredEvent.guestCount && (
                    <>
                      <span className="text-border-subtle">•</span>
                      <span className="text-muted-charcoal">{featuredEvent.guestCount}</span>
                    </>
                  )}
                </div>
              </div>

              <div className="lg:col-span-4 lg:text-right">
                <Link
                  href={`/events/${featuredEvent.slug}`}
                  className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] font-medium text-ink hover:text-[#B69A72] transition-colors relative py-1 group/btn"
                >
                  <span className="relative">
                    VIEW CASE STUDY
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#B69A72] transition-all duration-300 ease-out group-hover/btn:w-full" />
                  </span>
                  <Icon
                    name="ArrowRight"
                    size={14}
                    className="transition-transform duration-300 group-hover/btn:translate-x-1 text-[#B69A72]"
                  />
                </Link>
              </div>
            </div>
          </FadeUp>

          {/* Large Heroic Keynote Stage Showcase */}
          <FadeUp delay={0.1}>
            <div className="relative w-full h-[320px] sm:h-[440px] lg:h-[540px] rounded-[4px] overflow-hidden border border-border-subtle/80 bg-ink shadow-xs group">
              <AppImage
                src={featuredEvent.heroImage}
                alt={featuredEvent.title}
                fill
                className="object-cover transition-transform duration-800 ease-out group-hover:scale-103"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent pointer-events-none" />

              {/* Overlay Brief Context */}
              <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 text-ivory flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="max-w-2xl">
                  <p className="font-serif text-lg sm:text-xl lg:text-2xl font-light leading-relaxed text-ivory/95 mb-2">
                    &ldquo;{featuredEvent.shortDescription}&rdquo;
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {featuredEvent.scopeTags?.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 bg-ivory/10 backdrop-blur-sm rounded-[2px] border border-ivory/15 text-[10px] font-mono uppercase tracking-wider text-ivory/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/events/${featuredEvent.slug}`}
                  className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-ivory text-ink rounded-[2px] font-sans text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#B69A72] hover:text-ivory transition-all duration-300 shrink-0"
                >
                  <span>EXPLORE EVENT</span>
                  <Icon name="ArrowRight" size={13} />
                </Link>
              </div>
            </div>
          </FadeUp>
        </Container>
      </section>

      {/* 3 & 4. SECTION 03 & 04 — EDITORIAL FILTERS & ASYMMETRIC EVENT ARCHIVE */}
      <section className="w-full py-12 sm:py-16 lg:py-20 border-t border-border-subtle/60 bg-ivory">
        <Container>
          {/* ARCHIVE HEADER & EDITORIAL FILTERS */}
          <FadeUp>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-border-subtle/70 mb-8 sm:mb-12">
              <div>
                <Eyebrow className="tracking-[0.25em] mb-1.5 text-[#B69A72]">
                  ARCHIVE CATALOGUE
                </Eyebrow>
                <Heading
                  level={2}
                  display="h2"
                  className="text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-ink"
                >
                  CURATED PRODUCTIONS.
                </Heading>
              </div>

              {/* EDITORIAL TAXONOMY FILTER LIST */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-4 overflow-x-auto pb-1" role="tablist" aria-label="Event Categories">
                {EVENT_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat;
                  const count =
                    cat === 'ALL'
                      ? EVENTS_DATA.length
                      : EVENTS_DATA.filter((e) => e.type.toUpperCase() === cat).length;

                  return (
                    <button
                      key={cat}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(cat)}
                      className={cn(
                        'font-mono text-xs uppercase tracking-[0.18em] py-1.5 px-2 transition-all duration-300 focus:outline-none relative select-none cursor-pointer',
                        isActive
                          ? 'text-ink font-medium'
                          : 'text-muted-charcoal/70 hover:text-ink'
                      )}
                    >
                      <span>
                        {cat} <span className="text-[10px] text-[#B69A72]">({count})</span>
                      </span>

                      {/* Active Underline Indicator */}
                      {isActive && (
                        <motion.div
                          layoutId="activeFilterUnderline"
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#B69A72]"
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </FadeUp>

          {/* ASYMMETRICAL EDITORIAL ARCHIVE GRID */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 lg:gap-12">
            <AnimatePresence mode="popLayout">
              {filteredEvents.map((event, idx) => {
                // Editorial Asymmetry Rhythm:
                // idx % 4 === 0: 7 cols (prominent)
                // idx % 4 === 1: 5 cols (offset)
                // idx % 4 === 2: 6 cols
                // idx % 4 === 3: 6 cols
                const colSpanClass =
                  idx % 4 === 0
                    ? 'md:col-span-7'
                    : idx % 4 === 1
                    ? 'md:col-span-5'
                    : 'md:col-span-6';

                return (
                  <motion.article
                    key={event.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className={cn('flex flex-col group', colSpanClass)}
                  >
                    <Link
                      href={`/events/${event.slug}`}
                      className="block focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B69A72]"
                    >
                      {/* ARCHIVE IMAGE CONTAINER */}
                      <div className="relative w-full h-[260px] sm:h-[320px] lg:h-[370px] rounded-[4px] overflow-hidden border border-border-subtle/80 bg-ink shadow-xs mb-4">
                        <AppImage
                          src={event.heroImage}
                          alt={`${event.title} — ${event.location}, ${event.country}`}
                          fill
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-104"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent pointer-events-none" />

                        {/* Top Tag */}
                        <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-ivory/90 bg-ink/75 backdrop-blur-md px-2.5 py-1 rounded-[2px] border border-ivory/15">
                            {event.number} // {event.type.toUpperCase()}
                          </span>
                        </div>

                        {/* Bottom Year Indicator */}
                        <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4">
                          <span className="font-mono text-[10px] uppercase tracking-widest text-[#B69A72] bg-ink/80 backdrop-blur-md px-2.5 py-1 rounded-[2px]">
                            {event.year}
                          </span>
                        </div>
                      </div>

                      {/* STRENGTHENED ARCHIVAL METADATA LAYER */}
                      <div className="border-t border-border-subtle/60 pt-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-mono text-xs text-[#B69A72] font-medium tracking-widest">
                            {event.number}
                          </span>
                          <span className="font-mono text-[10px] text-muted-charcoal/80 uppercase tracking-widest">
                            {event.type} · {event.year}
                          </span>
                        </div>

                        <h3 className="font-serif text-xl sm:text-2xl lg:text-[1.65rem] uppercase tracking-tight text-ink group-hover:text-[#B69A72] transition-colors duration-300 mb-1">
                          {event.title}
                        </h3>

                        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-charcoal/70 mb-2">
                          {event.location} / {event.country}
                        </div>

                        <p className="body-xs text-muted-charcoal font-light leading-relaxed text-xs sm:text-sm line-clamp-2 mb-3">
                          {event.shortDescription}
                        </p>

                        <div className="inline-flex items-center gap-1.5 font-sans text-xs uppercase tracking-[0.2em] font-medium text-ink group-hover:text-[#B69A72] transition-colors">
                          <span className="relative">
                            VIEW EVENT
                            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#B69A72] transition-all duration-300 ease-out group-hover:w-full" />
                          </span>
                          <Icon
                            name="ArrowRight"
                            size={13}
                            className="transition-transform duration-300 group-hover:translate-x-1 text-[#B69A72]"
                          />
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>

          {/* SUBTLE ARCHIVE COMPLETION TRANSITION DIVIDER */}
          <div className="mt-16 sm:mt-20 pt-8 border-t border-border-subtle/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono uppercase tracking-[0.25em] text-muted-charcoal/60">
            <span>THE ARCHIVE CONTINUES</span>
            <span className="text-[#B69A72]">08 SELECTED PRODUCTIONS ON RECORD</span>
          </div>
        </Container>
      </section>

      {/* 5. SECTION 05 — CLOSING EDITORIAL CTA */}
      <section
        className="w-full text-ink py-16 sm:py-20 lg:py-24 border-t border-border-subtle/50 relative overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 95% 75% at 50% 35%, #C2A780 0%, #B69A72 65%, #A88B63 100%)',
        }}
      >
        <div className="absolute inset-0 bg-ink/[0.025] mix-blend-multiply pointer-events-none" />

        <Container className="relative z-10 text-center max-w-3xl mx-auto">
          <FadeUp>
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-ink/75 block mb-2 font-medium">
              PRODUCTION COMMISSION
            </span>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-normal uppercase tracking-tight leading-[1.08] text-ink mb-3.5">
              YOUR NEXT EVENT <br />
              BELONGS HERE.
            </h2>

            <p className="body-base text-ink/90 max-w-xl mx-auto mb-7 font-light leading-relaxed text-sm sm:text-base lg:text-lg">
              Let&apos;s discuss the date, atmosphere, and ambition of your upcoming production.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              {/* PRIMARY CTA */}
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 bg-ink text-ivory px-7 py-3.5 rounded-[2px] font-sans text-xs font-medium tracking-[0.2em] uppercase hover:bg-ink/90 transition-all duration-300 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                <span>START A CONVERSATION</span>
                <Icon
                  name="ArrowRight"
                  size={14}
                  strokeWidth={1.75}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              {/* SECONDARY CTA */}
              <Link
                href="/services"
                className="group inline-flex items-center gap-1.5 font-sans text-xs font-medium tracking-[0.22em] uppercase text-ink transition-colors duration-300 focus:outline-none relative py-1"
              >
                <span className="relative">
                  EXPLORE SERVICES
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-ink transition-all duration-300 ease-out group-hover:w-full" />
                </span>
                <Icon
                  name="ArrowUpRight"
                  size={14}
                  strokeWidth={1.75}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>

            <div className="mt-10 sm:mt-12">
              <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-ink/45 select-none">
                ELAN EVENTS — ARCHIVE RECORD
              </span>
            </div>
          </FadeUp>
        </Container>
      </section>
    </main>
  );
}
