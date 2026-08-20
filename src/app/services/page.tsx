'use client';

import React, { useState, useEffect, useRef } from 'react';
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
import { SERVICES_DATA, ServiceItem } from '@/data/servicesData';
import { cn } from '@/lib/utils';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ServicesPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroEyebrowRef = useRef<HTMLDivElement>(null);
  const heroHeadlineRef = useRef<HTMLHeadingElement>(null);
  const heroCopyRef = useRef<HTMLParagraphElement>(null);
  const heroVisualRef = useRef<HTMLDivElement>(null);

  // 1. Single Shared Active State for Service Index & Interactive Showcase
  const [servicesList, setServicesList] = useState<ServiceItem[]>(SERVICES_DATA);
  const [activeServiceIdx, setActiveServiceIdx] = useState<number>(0);
  const activeService: ServiceItem = servicesList[activeServiceIdx] || servicesList[0] || SERVICES_DATA[0];

  // Active Scale Category State for Destination & Scale
  const [activeScaleIdx, setActiveScaleIdx] = useState<number>(0);

  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    async function loadPublishedServices() {
      try {
        const { createClient } = await import('@/lib/supabase/client');
        const supabase = createClient();
        const { data, error } = await supabase
          .from('services')
          .select('*')
          .eq('published', true)
          .order('order_num', { ascending: true });

        if (!error && data && data.length > 0) {
          setServicesList(
            data.map((s) => ({
              id: s.id,
              number: s.number || '01',
              title: s.title,
              slug: s.slug,
              shortDescription: s.short_description || '',
              description: s.description || '',
              capabilities: Array.isArray(s.capabilities) ? s.capabilities : [],
              image: s.image || 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1400&auto=format&fit=crop',
              accent: '#B69A72',
              published: s.published,
              order: s.order_num,
            }))
          );
        }
      } catch {
        // Fallback
      }
    }
    loadPublishedServices();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // GSAP Hero Entrance (Restrained & Immediate)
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

  const processSteps = [
    {
      step: '01',
      title: 'DISCOVER',
      desc: 'Deep briefing to understand your strategic objectives, guest demographics, and aesthetic sensibilities.',
    },
    {
      step: '02',
      title: 'DESIGN',
      desc: 'Developing spatial floorplans, 3D renderings, acoustic palettes, and tailored sensory narratives.',
    },
    {
      step: '03',
      title: 'PRODUCE',
      desc: 'Engineering technical staging, negotiating high-grade vendor riders, and managing municipal logistics.',
    },
    {
      step: '04',
      title: 'DELIVER',
      desc: 'Executing flawless on-site direction, broadcast cueing, and white-glove guest protocol.',
    },
  ];

  const editorialCapabilities = [
    {
      id: '01',
      name: 'CREATIVE DIRECTION',
      category: 'Concept & Scenography',
      desc: 'Narrative world-building, sensory scripting, and bespoke visual identity.',
    },
    {
      id: '02',
      name: 'EVENT ARCHITECTURE',
      category: 'Spatial & Staging',
      desc: 'Custom pavilion construction, dimensional floorplans, and flow engineering.',
    },
    {
      id: '03',
      name: 'TECHNICAL PRODUCTION',
      category: 'Lighting & Acoustic',
      desc: 'Broadcast-grade AV engineering, atmospheric light mapping, and power grids.',
    },
    {
      id: '04',
      name: 'VENUE PROCUREMENT',
      category: 'Heritage & Private',
      desc: 'Sourcing off-market estates, private islands, and historic cultural monuments.',
    },
    {
      id: '05',
      name: 'HOSPITALITY & PROTOCOL',
      category: 'VIP & Diplomatic',
      desc: 'White-glove guest protocol, high-security choreography, and bespoke hospitality.',
    },
    {
      id: '06',
      name: 'GUEST EXPERIENCE',
      category: 'Concierge & Journey',
      desc: 'Turnkey arrivals, personalized gifting, and frictionless attendee management.',
    },
    {
      id: '07',
      name: 'DESTINATION LOGISTICS',
      category: 'Transcontinental Transit',
      desc: 'Air charter coordination, cross-border freight, and municipal permitting.',
    },
    {
      id: '08',
      name: 'ARTIST MANAGEMENT',
      category: 'Talent & Riders',
      desc: 'Headline booking, hospitality rider fulfillment, and green room curation.',
    },
    {
      id: '09',
      name: 'LIVE SHOW CALLING',
      category: 'Stage Management',
      desc: 'Precision cueing, multi-camera broadcast direction, and timekeeping.',
    },
    {
      id: '10',
      name: 'SCENIC FABRICATION',
      category: 'Custom Builds',
      desc: 'In-house bespoke millwork, architectural drapery, and floral installations.',
    },
  ];

  const scaleCategories = [
    {
      id: 'private',
      number: '01',
      title: 'PRIVATE',
      scope: '20 — 150 GUESTS',
      summary: 'Intimate estate dinners, multi-day milestones, and secluded celebrations.',
      details:
        'Crafted with absolute discretion and warmth. We orchestrate private villa takeovers, bespoke culinary experiences, and personal atmospheric narratives that feel completely effortless.',
      complexities: ['Estate Takeovers', 'Discreet Protocol', 'Bespoke Scenography'],
    },
    {
      id: 'corporate',
      number: '02',
      title: 'CORPORATE',
      scope: '200 — 5,000 DELEGATES',
      summary: 'Executive summits, global product launches, and brand environments.',
      details:
        'High-stakes environments requiring flawless technical staging, broadcast-level audiovisual systems, and structured crowd choreography that commands authority and elevates brand prestige.',
      complexities: ['Keynote Stages', 'Broadcast AV & Staging', 'Executive Flow Management'],
    },
    {
      id: 'destination',
      number: '03',
      title: 'DESTINATION',
      scope: 'TRANSCONTINENTAL LOGISTICS',
      summary: 'Multi-day global gatherings across Europe, the Americas, and Asia.',
      details:
        'End-to-end management of cross-border customs, private air transit, foreign municipal permits, and international vendor alignment across remote estates and historic monuments.',
      complexities: ['Cross-Border Freight', 'Charter Coordination', 'Municipal Permitting'],
    },
    {
      id: 'live-production',
      number: '04',
      title: 'LIVE PRODUCTION',
      scope: '1,000 — 15,000 ATTENDEES',
      summary: 'Arena concerts, headline artist showcases, and festival-scale stages.',
      details:
        'Full structural stage rigging, lighting grids, acoustic engineering, artist rider fulfillment, and precision live show calling for world-renowned talent and large audiences.',
      complexities: ['Acoustic Engineering', 'Artist Hospitality & Riders', 'Live Show Calling'],
    },
  ];

  return (
    <main className="w-full bg-ivory text-ink pt-16 sm:pt-20 lg:pt-24 overflow-x-hidden">
      {/* 1. SERVICES HERO — TIGHTENED EDITORIAL COMPOSITION */}
      <section ref={heroRef} className="w-full pb-8 sm:pb-10 lg:pb-12">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
            {/* TEXT COLUMN (7 cols) */}
            <div className="lg:col-span-7">
              <div ref={heroEyebrowRef}>
                <Eyebrow className="tracking-[0.25em] mb-1.5 text-[#B69A72]">
                  FULL-SPECTRUM CAPABILITIES
                </Eyebrow>
              </div>

              <h1
                ref={heroHeadlineRef}
                className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-light uppercase tracking-tight leading-[1.06] text-ink mb-3 sm:mb-4"
              >
                BESPOKE EVENT <br />
                SERVICES
              </h1>

              <p
                ref={heroCopyRef}
                className="body-lg text-muted-charcoal max-w-xl font-light leading-relaxed text-sm sm:text-base lg:text-lg mb-4 sm:mb-5"
              >
                From creative concept design and technical production to global venue procurement
                and guest experience, ELAN orchestrates every element with uncompromising precision.
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-5 pt-3 border-t border-border-subtle/60 text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-[#B69A72]">
                <span>4 CORE DISCIPLINES</span>
                <span className="text-border-subtle">•</span>
                <span>END-TO-END EXECUTION</span>
                <span className="text-border-subtle hidden sm:inline">•</span>
                <span className="hidden sm:inline">GLOBAL REACH</span>
              </div>
            </div>

            {/* HERO VISUAL (5 cols) — COHERENT FRAMED COMPOSITION */}
            <div className="lg:col-span-5">
              <div
                ref={heroVisualRef}
                className="relative w-full rounded-[4px] overflow-hidden border border-border-subtle/80 bg-ink shadow-xs flex flex-col group"
              >
                {/* Image Frame */}
                <div className="relative w-full h-[280px] sm:h-[340px] lg:h-[390px] overflow-hidden">
                  <AppImage
                    src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1600&auto=format&fit=crop"
                    alt="ELAN precision staging and design architecture"
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Editorial Metadata Caption Bar */}
                <div className="bg-ink px-4 py-2.5 sm:px-5 sm:py-3 border-t border-ivory/10 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-ivory/90 font-medium">
                    PRECISION STAGING & DESIGN
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#B69A72]">
                    ELAN // ARCHITECTURE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2 & 3. SERVICE INDEX & CINEMATIC INTERACTIVE SHOWCASE */}
      <section className="w-full py-10 sm:py-14 lg:py-16 border-t border-border-subtle/60 bg-[#FAF9F5]">
        <Container>
          <FadeUp>
            <div className="max-w-3xl mb-6 sm:mb-8">
              <Eyebrow className="tracking-[0.25em] mb-1.5 text-[#B69A72]">SERVICE INDEX</Eyebrow>
              <Heading
                level={2}
                display="h2"
                className="text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-ink mb-2"
              >
                EXPLORE BY DISCIPLINE.
              </Heading>
              <p className="body-base text-muted-charcoal font-light leading-relaxed text-sm sm:text-base">
                Select a service chapter below to preview our dedicated production scope.
              </p>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-stretch">
            {/* LEFT: EDITORIAL SELECTOR LIST (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-center divide-y divide-border-subtle/70 border-t border-b border-border-subtle/70">
              {SERVICES_DATA.map((service, idx) => {
                const isActive = activeServiceIdx === idx;

                return (
                  <div
                    key={service.id}
                    role="button"
                    tabIndex={0}
                    aria-selected={isActive}
                    aria-label={`Select ${service.title}`}
                    onClick={() => setActiveServiceIdx(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveServiceIdx(idx);
                      }
                    }}
                    className={cn(
                      'py-3.5 sm:py-4.5 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B69A72] relative group select-none',
                      isActive ? 'opacity-100 bg-ivory/70' : 'opacity-60 hover:opacity-90'
                    )}
                  >
                    {/* Active #B69A72 Rule Indicator */}
                    <div
                      className={cn(
                        'absolute left-0 top-0 bottom-0 w-[3px] bg-[#B69A72] transition-all duration-300',
                        isActive ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-50'
                      )}
                    />

                    <div className="pl-4 sm:pl-5 pr-3">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="font-mono text-xs text-[#B69A72] font-medium tracking-widest">
                          {service.number} —
                        </span>
                        <span
                          className={cn(
                            'font-mono text-[9px] uppercase tracking-widest transition-opacity duration-300',
                            isActive
                              ? 'text-[#B69A72] opacity-100'
                              : 'text-ink/40 opacity-0 group-hover:opacity-80'
                          )}
                        >
                          ACTIVE SCOPE
                        </span>
                      </div>

                      <h3
                        className={cn(
                          'font-serif text-lg sm:text-xl uppercase tracking-tight transition-colors duration-300',
                          isActive ? 'text-ink font-normal' : 'text-ink/80 group-hover:text-ink'
                        )}
                      >
                        {service.title}
                      </h3>

                      <p className="body-xs text-muted-charcoal font-light leading-relaxed mt-0.5 line-clamp-2 text-xs">
                        {service.shortDescription}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* RIGHT: CINEMATIC SHOWCASE STAGE (7 cols) */}
            <div className="lg:col-span-7">
              <div className="relative w-full h-full min-h-[340px] sm:min-h-[400px] lg:min-h-[440px] rounded-[4px] overflow-hidden border border-border-subtle/80 bg-ink shadow-xs">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.985 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <AppImage
                      src={activeService.image}
                      alt={activeService.title}
                      fill
                      className="object-cover"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/45 to-ink/15 pointer-events-none" />

                    {/* CINEMATIC OVERLAY CONTENT */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 p-5 sm:p-7 flex flex-col justify-between text-ivory pointer-events-none"
                    >
                      {/* Top Bar */}
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#B69A72]">
                          DISCIPLINE {activeService.number} / 04
                        </span>
                        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-ivory/60">
                          ELAN ARCHITECTURE
                        </span>
                      </div>

                      {/* Bottom Content */}
                      <div className="pointer-events-auto">
                        <h4 className="font-serif text-xl sm:text-2xl lg:text-3xl font-light uppercase tracking-tight text-ivory mb-1.5">
                          {activeService.title}
                        </h4>
                        <p className="body-sm text-ivory/80 font-light max-w-xl leading-relaxed mb-3.5 hidden sm:block text-xs sm:text-sm">
                          {activeService.shortDescription}
                        </p>

                        {/* Capabilities Highlight Chips */}
                        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4">
                          {activeService.capabilities.slice(0, 4).map((cap, idx) => (
                            <span
                              key={idx}
                              className="px-2.5 py-0.5 bg-ivory/10 backdrop-blur-sm rounded-[2px] border border-ivory/15 text-[10px] font-mono uppercase tracking-wider text-ivory/90"
                            >
                              {cap}
                            </span>
                          ))}
                          {activeService.capabilities.length > 4 && (
                            <span className="px-2 py-0.5 text-[10px] font-mono text-[#B69A72]">
                              +{activeService.capabilities.length - 4} MORE
                            </span>
                          )}
                        </div>

                        <a
                          href={`#${activeService.slug}`}
                          className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] font-medium text-[#B69A72] hover:text-ivory transition-colors group/link"
                        >
                          <span>VIEW FULL CAPABILITY CHAPTER</span>
                          <Icon
                            name="ArrowDown"
                            size={13}
                            className="transition-transform duration-300 group-hover/link:translate-y-1"
                          />
                        </a>
                      </div>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. FOUR DETAILED SERVICE CHAPTERS — EDITORIAL CONTINUITY */}
      {SERVICES_DATA.map((service, index) => {
        const isEven = index % 2 === 0;

        return (
          <section
            key={service.id}
            id={service.slug}
            className={cn(
              'w-full py-10 sm:py-14 lg:py-16 border-t border-border-subtle/60 scroll-mt-20',
              isEven ? 'bg-ivory' : 'bg-[#FAF9F5]'
            )}
          >
            <Container>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
                {/* IMAGE COLUMN: On Mobile ALWAYS top (order-1), on desktop alternating (lg:order-1 / lg:order-2) */}
                <div
                  className={cn(
                    'lg:col-span-5 order-1',
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  )}
                >
                  <FadeUp>
                    <div className="relative w-full h-[280px] sm:h-[340px] lg:h-[390px] rounded-[4px] overflow-hidden border border-border-subtle/80 bg-ink shadow-xs group">
                      <AppImage
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 bg-ink/80 backdrop-blur-md px-3 py-1 rounded-[2px] border border-ivory/15">
                        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#B69A72]">
                          DISCIPLINE {service.number}
                        </span>
                      </div>
                    </div>
                  </FadeUp>
                </div>

                {/* TEXT & CAPABILITIES COLUMN: On Mobile ALWAYS below image (order-2), on desktop alternating */}
                <div
                  className={cn(
                    'lg:col-span-7 order-2',
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  )}
                >
                  <FadeUp delay={0.1}>
                    <div className="flex items-center gap-3 mb-1.5">
                      <span className="font-mono text-xs text-[#B69A72] font-medium tracking-widest">
                        CHAPTER {service.number}
                      </span>
                      <span className="w-6 sm:w-8 h-[1px] bg-[#B69A72]/40" />
                      <span className="font-mono text-[10px] text-muted-charcoal/70 tracking-widest uppercase">
                        SCOPE SPECIFICATION
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-ink mb-2">
                      {service.title}
                    </h2>

                    <p className="font-serif text-sm sm:text-base lg:text-lg font-light italic text-muted-charcoal leading-relaxed mb-2.5">
                      &ldquo;{service.shortDescription}&rdquo;
                    </p>

                    <p className="body-base text-muted-charcoal font-light leading-relaxed mb-4 text-xs sm:text-sm">
                      {service.description}
                    </p>

                    {/* REFINED EDITORIAL CAPABILITIES LIST */}
                    <div className="pt-3 border-t border-border-subtle/60 mb-5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#B69A72] block mb-2.5 font-medium">
                        CAPABILITIES & SCOPE
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
                        {service.capabilities.map((cap, capIdx) => (
                          <div
                            key={capIdx}
                            className="flex items-center gap-2 text-xs text-ink/85 py-0.5"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#B69A72] shrink-0" />
                            <span className="font-sans font-light tracking-wide">{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] font-medium text-ink hover:text-[#B69A72] transition-colors relative py-1 group/cta"
                    >
                      <span className="relative">
                        INQUIRE FOR {service.title}
                        <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#B69A72] transition-all duration-300 ease-out group-hover/cta:w-full" />
                      </span>
                      <Icon
                        name="ArrowRight"
                        size={13}
                        className="transition-transform duration-300 group-hover/cta:translate-x-1 text-[#B69A72]"
                      />
                    </Link>
                  </FadeUp>
                </div>
              </div>
            </Container>
          </section>
        );
      })}

      {/* 5. HOW WE WORK (COMPACT PROCESS METHODOLOGY) */}
      <section className="w-full py-10 sm:py-14 lg:py-16 border-t border-border-subtle/60 bg-[#F7F6F2]">
        <Container>
          <FadeUp>
            <div className="max-w-3xl mb-6 sm:mb-8">
              <Eyebrow className="tracking-[0.25em] mb-1.5 text-[#B69A72]">HOW WE WORK</Eyebrow>
              <Heading
                level={2}
                display="h2"
                className="text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-ink mb-2"
              >
                THE PRODUCTION ARCHITECTURE.
              </Heading>
              <p className="body-base text-muted-charcoal font-light leading-relaxed text-sm sm:text-base">
                A calibrated four-step execution framework ensuring effortless precision.
              </p>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="p-4 sm:p-5.5 bg-ivory rounded-[3px] border border-border-subtle/60 flex flex-col justify-between min-h-[175px] hover:border-[#B69A72]/60 transition-colors duration-300 shadow-2xs"
              >
                <div>
                  <span className="font-mono text-xs text-[#B69A72] font-medium tracking-widest block mb-1.5">
                    {item.step} —
                  </span>
                  <h3 className="font-serif text-lg uppercase tracking-tight text-ink mb-1">
                    {item.title}
                  </h3>
                  <p className="body-xs text-muted-charcoal font-light leading-relaxed text-xs">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-border-subtle/50">
                  <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#B69A72]">
                    STAGE {item.step}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. SPECIALIZED CAPABILITIES — POLISHED EDITORIAL TYPOGRAPHIC INDEX */}
      <section className="w-full py-10 sm:py-12 lg:py-14 border-t border-border-subtle/60 bg-ivory">
        <Container>
          <FadeUp>
            <div className="max-w-3xl mb-6 sm:mb-8">
              <Eyebrow className="tracking-[0.25em] mb-1.5 text-[#B69A72]">FULL SCOPE</Eyebrow>
              <Heading
                level={2}
                display="h2"
                className="text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-ink mb-2"
              >
                SPECIALIZED CAPABILITIES.
              </Heading>
              <p className="body-base text-muted-charcoal font-light leading-relaxed text-sm sm:text-base">
                Comprehensive in-house disciplines and elite global technical alliances.
              </p>
            </div>
          </FadeUp>

          {/* TWO-COLUMN EDITORIAL TYPOGRAPHIC INDEX */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t border-b border-border-subtle/70 divide-y divide-border-subtle/70 md:divide-y-0">
            {/* Column 1 (01 - 05) */}
            <div className="divide-y divide-border-subtle/70">
              {editorialCapabilities.slice(0, 5).map((cap) => (
                <div
                  key={cap.id}
                  className="py-3.5 sm:py-4 group cursor-default transition-all duration-300 hover:pl-1.5"
                >
                  <div className="flex items-baseline justify-between mb-0.5">
                    <span className="font-mono text-xs text-[#B69A72] tracking-widest font-medium">
                      {cap.id} /
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-charcoal/70">
                      {cap.category}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl uppercase tracking-tight text-ink group-hover:text-[#B69A72] transition-colors duration-300">
                    {cap.name}
                  </h3>

                  <p className="body-xs text-muted-charcoal font-light leading-relaxed mt-0.5 text-xs">
                    {cap.desc}
                  </p>

                  <div className="w-0 h-[1px] bg-[#B69A72]/60 group-hover:w-full transition-all duration-400 mt-1.5" />
                </div>
              ))}
            </div>

            {/* Column 2 (06 - 10) */}
            <div className="divide-y divide-border-subtle/70">
              {editorialCapabilities.slice(5, 10).map((cap) => (
                <div
                  key={cap.id}
                  className="py-3.5 sm:py-4 group cursor-default transition-all duration-300 hover:pl-1.5"
                >
                  <div className="flex items-baseline justify-between mb-0.5">
                    <span className="font-mono text-xs text-[#B69A72] tracking-widest font-medium">
                      {cap.id} /
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-charcoal/70">
                      {cap.category}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl uppercase tracking-tight text-ink group-hover:text-[#B69A72] transition-colors duration-300">
                    {cap.name}
                  </h3>

                  <p className="body-xs text-muted-charcoal font-light leading-relaxed mt-0.5 text-xs">
                    {cap.desc}
                  </p>

                  <div className="w-0 h-[1px] bg-[#B69A72]/60 group-hover:w-full transition-all duration-400 mt-1.5" />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 7. DESTINATION & SCALE — EDITORIAL SCALE ARCHITECTURE */}
      <section className="w-full py-10 sm:py-14 lg:py-16 border-t border-border-subtle/60 bg-[#FAF9F5]">
        <Container>
          <FadeUp>
            <div className="max-w-3xl mb-6 sm:mb-8">
              <Eyebrow className="tracking-[0.25em] mb-1.5 text-[#B69A72]">
                DESTINATION & SCALE
              </Eyebrow>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-ink mb-2">
                FROM INTIMATE GATHERINGS <br />
                TO LARGE-SCALE PRODUCTIONS.
              </h2>
              <p className="body-base text-muted-charcoal font-light leading-relaxed max-w-2xl text-sm sm:text-base">
                ELAN orchestrates varied scales, formats, locations, and technical complexities with
                calibrated authority and calm elegance.
              </p>
            </div>
          </FadeUp>

          {/* 4 Editorial Scale Categories Matrix */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {scaleCategories.map((scale, idx) => {
              const isSelected = activeScaleIdx === idx;

              return (
                <div
                  key={scale.id}
                  role="button"
                  tabIndex={0}
                  aria-selected={isSelected}
                  aria-label={`Select scale ${scale.title}`}
                  onClick={() => setActiveScaleIdx(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveScaleIdx(idx);
                    }
                  }}
                  className={cn(
                    'p-4 sm:p-5.5 rounded-[3px] border transition-all duration-300 flex flex-col justify-between cursor-pointer relative select-none focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B69A72]',
                    isSelected
                      ? 'bg-ivory border-[#B69A72] shadow-xs'
                      : 'bg-ivory/50 border-border-subtle/60 hover:border-[#B69A72]/40 hover:bg-ivory'
                  )}
                >
                  {/* Top Header */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-mono text-xs text-[#B69A72] tracking-widest font-medium">
                        {scale.number} / SCALE
                      </span>
                      <span
                        className={cn(
                          'w-2 h-2 rounded-full transition-colors duration-300',
                          isSelected ? 'bg-[#B69A72]' : 'bg-border-subtle'
                        )}
                      />
                    </div>

                    <h3 className="font-serif text-lg sm:text-xl uppercase tracking-tight text-ink mb-0.5">
                      {scale.title}
                    </h3>

                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#B69A72] block mb-2.5 font-medium">
                      {scale.scope}
                    </span>

                    <p className="body-xs text-muted-charcoal font-light leading-relaxed mb-3.5 text-xs">
                      {scale.details}
                    </p>
                  </div>

                  {/* Complexities Tag List */}
                  <div className="pt-2.5 border-t border-border-subtle/50 space-y-1">
                    {scale.complexities.map((comp, cIdx) => (
                      <div key={cIdx} className="flex items-center gap-1.5 text-[11px] text-ink/75 font-mono">
                        <span className="text-[#B69A72] text-xs">›</span>
                        <span>{comp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 8. PRECISION WITHOUT THE PERFORMANCE */}
      <section className="w-full py-12 sm:py-16 lg:py-18 bg-ink text-ivory border-t border-ivory/10 relative overflow-hidden">
        {/* Subtle Watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
          <span className="font-serif text-[18vw] font-light uppercase tracking-tighter text-ivory/[0.02] leading-none">
            PRECISION
          </span>
        </div>

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
            {/* LEFT: DOMINANT TYPOGRAPHY (7 cols) */}
            <div className="lg:col-span-7">
              <FadeUp>
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#B69A72] block mb-2 font-medium">
                  THE ELAN STANDARD
                </span>
                <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-light uppercase tracking-tight leading-[1.08] text-ivory mb-4">
                  PRECISION WITHOUT <br />
                  THE PERFORMANCE.
                </h2>
                <p className="body-base text-ivory/80 font-light leading-relaxed max-w-xl text-xs sm:text-base">
                  The complexity stays behind the scenes. The experience remains effortless. We
                  engineer every detail so our clients never have to think about the machinery
                  making their evening possible.
                </p>
              </FadeUp>
            </div>

            {/* RIGHT: SUPPORTING VISUAL (5 cols) */}
            <div className="lg:col-span-5">
              <FadeUp delay={0.15}>
                <div className="relative w-full h-[260px] sm:h-[320px] rounded-[4px] overflow-hidden border border-ivory/15 shadow-xs">
                  <AppImage
                    src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1200&auto=format&fit=crop"
                    alt="ELAN precision craftsmanship"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-ink/20 pointer-events-none" />
                </div>
              </FadeUp>
            </div>
          </div>
        </Container>
      </section>

      {/* 9. FINAL CTA */}
      <section
        className="w-full text-ink py-14 sm:py-18 lg:py-22 border-t border-border-subtle/50 relative overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 95% 75% at 50% 35%, #C2A780 0%, #B69A72 65%, #A88B63 100%)',
        }}
      >
        <div className="absolute inset-0 bg-ink/[0.025] mix-blend-multiply pointer-events-none" />

        <Container className="relative z-10 text-center max-w-3xl mx-auto">
          <FadeUp>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-[3rem] font-normal uppercase tracking-tight leading-[1.1] text-ink mb-3">
              WHATEVER THE OCCASION, <br />
              WE&apos;LL BUILD IT WITH INTENTION.
            </h2>

            <p className="body-base text-ink/90 max-w-xl mx-auto mb-6 font-light leading-relaxed text-sm sm:text-base">
              Let&apos;s discuss the date, atmosphere, and ambition of your upcoming project.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-5">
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
                href="/events"
                className="group inline-flex items-center gap-1.5 font-sans text-xs font-medium tracking-[0.22em] uppercase text-ink transition-colors duration-300 focus:outline-none relative py-1"
              >
                <span className="relative">
                  VIEW EVENTS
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

            <div className="mt-8 sm:mt-10">
              <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-ink/45 select-none">
                ELAN EVENTS — EST. 2012
              </span>
            </div>
          </FadeUp>
        </Container>
      </section>
    </main>
  );
}
