'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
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
import { GALLERY_DATA, GALLERY_CATEGORIES, GalleryCategory, GalleryItem } from '@/data/galleryData';
import { cn } from '@/lib/utils';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function GalleryPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const heroVisualWrapperRef = useRef<HTMLDivElement>(null);
  const heroVisualRef = useRef<HTMLDivElement>(null);

  // Pinned sequence refs
  const pinnedSectionRef = useRef<HTMLDivElement>(null);
  const pinnedSlidesRef = useRef<HTMLDivElement>(null);

  // Floating field refs
  const floatingSectionRef = useRef<HTMLDivElement>(null);

  // Visual collapse refs
  const collapseSectionRef = useRef<HTMLDivElement>(null);

  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('ALL');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const triggerRefMap = useRef<Map<number, HTMLButtonElement>>(new Map());

  // Reduced motion detection
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const [galleryList, setGalleryList] = useState<GalleryItem[]>(GALLERY_DATA);

  useEffect(() => {
    async function loadPublishedGallery() {
      try {
        const { createClient } = await import('@/lib/supabase/client');
        const supabase = createClient();
        const { data, error } = await supabase
          .from('gallery_images')
          .select('*')
          .eq('published', true)
          .order('order_num', { ascending: true });

        if (!error && data && data.length > 0) {
          setGalleryList(
            data.map((g) => ({
              id: g.id,
              number: g.number || '01',
              title: g.title,
              slug: g.slug,
              image: g.image,
              category: g.category as any,
              eventSlug: g.event_slug,
              eventTitle: g.event_title,
              caption: g.caption || '',
              alt: g.alt || g.title,
              aspectRatio: (g.aspect_ratio || 'landscape') as any,
              featured: g.featured,
              order: g.order_num,
              published: g.published,
            }))
          );
        }
      } catch {
        // Fallback
      }
    }
    loadPublishedGallery();
  }, []);

  // Filtered gallery for contact sheet
  const filteredGallery = useMemo(() => {
    if (activeCategory === 'ALL') {
      return galleryList;
    }
    return galleryList.filter((item) => item.category === activeCategory);
  }, [activeCategory, galleryList]);

  // Open Lightbox
  const handleOpenLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  }, []);

  // Close Lightbox
  const handleCloseLightbox = useCallback(() => {
    if (lightboxIndex !== null) {
      const triggerBtn = triggerRefMap.current.get(lightboxIndex);
      triggerBtn?.focus();
    }
    setLightboxIndex(null);
    document.body.style.overflow = '';
  }, [lightboxIndex]);

  // Navigate Lightbox
  const handlePrevLightbox = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) =>
      prev! > 0 ? prev! - 1 : filteredGallery.length - 1
    );
  }, [lightboxIndex, filteredGallery.length]);

  const handleNextLightbox = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) =>
      prev! < filteredGallery.length - 1 ? prev! + 1 : 0
    );
  }, [lightboxIndex, filteredGallery.length]);

  // Keyboard controls
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseLightbox();
      } else if (e.key === 'ArrowLeft') {
        handlePrevLightbox();
      } else if (e.key === 'ArrowRight') {
        handleNextLightbox();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, handleCloseLightbox, handlePrevLightbox, handleNextLightbox]);

  // 5 Distinct Convergence Frames
  const convergenceFrames = useMemo(
    () => [
      GALLERY_DATA[18], // Frame 01: Vintage Riva Vessel Transit
      GALLERY_DATA[19], // Frame 02: Kyoto Lantern Twilight
      GALLERY_DATA[20], // Frame 03: Champagne Reception Foyer
      GALLERY_DATA[21], // Frame 04: Live Arena Crowd Illumination
      GALLERY_DATA[23], // Frame 05: Solstice Alpine Lake Reflection
    ],
    []
  );

  // 4 Surrounding Peripheral Converging Frames
  const collapseSideItems = useMemo(
    () => [
      GALLERY_DATA[14],
      GALLERY_DATA[15],
      GALLERY_DATA[16],
      GALLERY_DATA[17],
    ],
    []
  );

  // GSAP EXPERIMENTAL SCROLL CHOREOGRAPHY WITH CLEAN LIFECYCLE
  useEffect(() => {
    if (isReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. HERO SCROLL TRANSFORMATION
      if (heroSectionRef.current && heroTextRef.current && heroVisualRef.current) {
        const heroTl = gsap.timeline({
          scrollTrigger: {
            trigger: heroSectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        heroTl
          .to(
            heroTextRef.current,
            { opacity: 0, y: -45, ease: 'power1.out' },
            0
          )
          .to(
            heroVisualRef.current,
            {
              scale: 1.18,
              xPercent: -8,
              yPercent: 12,
              ease: 'power1.out',
            },
            0
          );
      }

      // 2. PINNED CINEMATIC SEQUENCE (Desktop Only: min-width 1024px)
      const isDesktop = window.matchMedia('(min-width: 1024px)').matches;

      if (isDesktop && pinnedSectionRef.current && pinnedSlidesRef.current) {
        const slides = gsap.utils.toArray<HTMLElement>('.pinned-slide');

        const pinTl = gsap.timeline({
          scrollTrigger: {
            trigger: pinnedSectionRef.current,
            start: 'top top',
            end: '+=3400',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        if (slides[0]) {
          pinTl.to(slides[0], { scale: 0.9, opacity: 0.25, duration: 1 });
        }

        if (slides[1]) {
          pinTl.fromTo(
            slides[1],
            { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0 },
            { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.2 },
            '-=0.6'
          );
        }

        if (slides[2]) {
          pinTl.fromTo(
            slides[2],
            { y: 320, opacity: 0, scale: 0.92 },
            { y: 0, opacity: 1, scale: 1, duration: 1.2 },
            '-=0.4'
          );
        }

        if (slides[3]) {
          pinTl.fromTo(
            slides[3],
            { x: 350, y: 50, opacity: 0 },
            { x: 0, y: 0, opacity: 1, duration: 1.2 },
            '-=0.3'
          );
        }

        if (slides[4]) {
          pinTl.fromTo(
            slides[4],
            { x: -400, opacity: 0 },
            { x: 0, opacity: 1, duration: 1.2 },
            '-=0.3'
          );
        }

        if (slides[5]) {
          pinTl.fromTo(
            slides[5],
            { scale: 0.82, opacity: 0 },
            { scale: 1, opacity: 1, duration: 1.5 },
            '-=0.2'
          );
          pinTl.to(slides[5], { scale: 1, opacity: 1, duration: 1 });
        }
      }

      // 3. FLOATING IMAGE FIELD (PARALLAX SCRUB)
      if (floatingSectionRef.current) {
        const parallaxItems = gsap.utils.toArray<HTMLElement>('.floating-parallax-item');
        parallaxItems.forEach((item, idx) => {
          const speed = idx % 3 === 0 ? -40 : idx % 3 === 1 ? 45 : -20;
          gsap.to(item, {
            y: speed,
            ease: 'none',
            scrollTrigger: {
              trigger: floatingSectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });
        });
      }

      // 4. MOMENTS CONVERGING — 5-FRAME CINEMATIC SEQUENCE (SCROLL-SCRUBBED)
      if (collapseSectionRef.current) {
        const sideItems = gsap.utils.toArray<HTMLElement>('.collapse-item');
        const centerFrames = gsap.utils.toArray<HTMLElement>('.convergence-frame');
        const centerMeta = gsap.utils.toArray<HTMLElement>('.convergence-meta');

        const convTl = gsap.timeline({
          scrollTrigger: {
            trigger: collapseSectionRef.current,
            start: 'top top',
            end: '+=3800',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // 1. Initial Convergence: 4 side frames contract inward
        if (sideItems.length > 0) {
          convTl.fromTo(
            sideItems,
            { scale: 1.06, opacity: 0.85 },
            { scale: 0.86, opacity: 0.12, duration: 1, ease: 'power1.out' }
          );
        }

        // Frame 01 Hold
        convTl.to({}, { duration: 0.8 });

        // Frame 01 -> Frame 02 (Crossfade & subtle scale)
        if (centerFrames[0] && centerFrames[1]) {
          convTl
            .to(centerFrames[0], { opacity: 0, scale: 0.96, duration: 1 }, 'f1-to-f2')
            .to(centerMeta[0], { opacity: 0, y: -8, duration: 0.6 }, 'f1-to-f2')
            .fromTo(
              centerFrames[1],
              { opacity: 0, scale: 0.98 },
              { opacity: 1, scale: 1, duration: 1 },
              'f1-to-f2'
            )
            .fromTo(
              centerMeta[1],
              { opacity: 0, y: 8 },
              { opacity: 1, y: 0, duration: 0.8 },
              'f1-to-f2+=0.2'
            );
        }

        // Frame 02 Hold
        convTl.to({}, { duration: 0.8 });

        // Frame 02 -> Frame 03 (Gently recedes / scales forward)
        if (centerFrames[1] && centerFrames[2]) {
          convTl
            .to(centerFrames[1], { opacity: 0, scale: 0.94, duration: 1 }, 'f2-to-f3')
            .to(centerMeta[1], { opacity: 0, y: -8, duration: 0.6 }, 'f2-to-f3')
            .fromTo(
              centerFrames[2],
              { opacity: 0, scale: 0.95 },
              { opacity: 1, scale: 1, duration: 1 },
              'f2-to-f3'
            )
            .fromTo(
              centerMeta[2],
              { opacity: 0, y: 8 },
              { opacity: 1, y: 0, duration: 0.8 },
              'f2-to-f3+=0.2'
            );
        }

        // Frame 03 Hold
        convTl.to({}, { duration: 0.8 });

        // Frame 03 -> Frame 04 (Subtle horizontal mask transition)
        if (centerFrames[2] && centerFrames[3]) {
          convTl
            .to(centerFrames[2], { opacity: 0, x: -30, duration: 1 }, 'f3-to-f4')
            .to(centerMeta[2], { opacity: 0, y: -8, duration: 0.6 }, 'f3-to-f4')
            .fromTo(
              centerFrames[3],
              { opacity: 0, x: 30, scale: 0.98 },
              { opacity: 1, x: 0, scale: 1, duration: 1 },
              'f3-to-f4'
            )
            .fromTo(
              centerMeta[3],
              { opacity: 0, y: 8 },
              { opacity: 1, y: 0, duration: 0.8 },
              'f3-to-f4+=0.2'
            );
        }

        // Frame 04 Hold
        convTl.to({}, { duration: 0.8 });

        // Frame 04 -> Frame 05 (Final dominant conclusion)
        if (centerFrames[3] && centerFrames[4]) {
          convTl
            .to(centerFrames[3], { opacity: 0, scale: 0.94, duration: 1.1 }, 'f4-to-f5')
            .to(centerMeta[3], { opacity: 0, y: -8, duration: 0.6 }, 'f4-to-f5')
            .fromTo(
              centerFrames[4],
              { opacity: 0, scale: 0.94 },
              { opacity: 1, scale: 1.03, duration: 1.3 },
              'f4-to-f5'
            )
            .fromTo(
              centerMeta[4],
              { opacity: 0, y: 8 },
              { opacity: 1, y: 0, duration: 0.9 },
              'f4-to-f5+=0.2'
            );
        }

        // Frame 05 Final Hold (Stillness & breathing before CTA)
        convTl.to({}, { duration: 1.5 });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [isReducedMotion]);

  // Featured 6 pinned items
  const pinnedItems = useMemo(() => GALLERY_DATA.slice(0, 6), []);
  // Floating items
  const floatingItems = useMemo(() => GALLERY_DATA.slice(6, 14), []);

  return (
    <div ref={containerRef} className="w-full bg-ivory text-ink overflow-x-hidden">
      {/* 1. SECTION 01 — NEW POWERFUL EDITORIAL HERO */}
      <section
        ref={heroSectionRef}
        className="relative w-full min-h-[92vh] lg:min-h-screen flex items-center pt-20 sm:pt-24 lg:pt-28 pb-12 sm:pb-16 overflow-hidden"
      >
        <Container className="w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* LEFT: EDITORIAL TYPOGRAPHIC ENTRANCE (5 cols) */}
            <div ref={heroTextRef} className="lg:col-span-5 z-10">
              <Eyebrow className="tracking-[0.25em] mb-2 text-[#B69A72]">
                VISUAL ARCHIVE
              </Eyebrow>

              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-light uppercase tracking-tight leading-[1.04] text-ink mb-4 sm:mb-5">
                Moments, <br />
                Atmosphere, <br />
                Detail.
              </h1>

              <p className="body-lg text-muted-charcoal max-w-md font-light leading-relaxed text-sm sm:text-base mb-6">
                A curated visual record of spaces, textures, lighting, and ephemeral moments
                captured across our global event productions.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-border-subtle/60 text-xs font-mono uppercase tracking-[0.2em] text-[#B69A72]">
                <span>24 CURATED FRAMES</span>
                <span className="text-border-subtle">•</span>
                <span>GLOBAL TERRITORIES</span>
              </div>
            </div>

            {/* RIGHT: CINEMATIC VISUAL ANCHOR (7 cols — extends 60-70% across desktop) */}
            <div ref={heroVisualWrapperRef} className="lg:col-span-7">
              <div
                ref={heroVisualRef}
                className="relative w-full rounded-[4px] overflow-hidden border border-border-subtle/80 bg-ink shadow-sm flex flex-col group will-change-transform"
              >
                {/* Hero Anchor Visual */}
                <div className="relative w-full h-[320px] sm:h-[440px] lg:h-[500px] overflow-hidden">
                  <AppImage
                    src={pinnedItems[0].image}
                    alt={pinnedItems[0].alt}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent pointer-events-none" />

                  {/* Archival Badge */}
                  <div className="absolute top-4 left-4 sm:top-5 sm:left-5">
                    <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-ivory/90 bg-ink/75 backdrop-blur-md px-3 py-1 rounded-[2px] border border-ivory/15">
                      01 / 24 // SELECTED MOMENT
                    </span>
                  </div>
                </div>

                {/* Refined Archival Metadata Strip */}
                <div className="bg-ink px-4 py-3 sm:px-6 sm:py-3.5 border-t border-ivory/10 flex items-center justify-between text-ivory">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B69A72] block">
                      {pinnedItems[0].category} DISCIPLINE
                    </span>
                    <span className="font-serif text-sm sm:text-base uppercase tracking-tight text-ivory font-light">
                      {pinnedItems[0].title}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#B69A72]">
                    FIG. 01 // ARCHIVE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. SECTION 02 — PINNED CINEMATIC GALLERY SEQUENCE */}
      <section
        ref={pinnedSectionRef}
        className="relative w-full min-h-screen bg-ink text-ivory py-16 sm:py-20 lg:py-0 flex items-center overflow-hidden border-t border-b border-ivory/10"
      >
        <Container className="w-full">
          {/* Mobile Fallback: Non-pinned vertical sequence */}
          <div className="block lg:hidden space-y-8">
            <div className="text-center max-w-xl mx-auto mb-6">
              <span className="font-mono text-xs text-[#B69A72] uppercase tracking-[0.25em] block mb-1 font-medium">
                CINEMATIC SEQUENCE
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl uppercase tracking-tight text-ivory">
                SCENOGRAPHY & ATMOSPHERE
              </h2>
            </div>

            {pinnedItems.map((item, idx) => (
              <div
                key={item.id}
                className="relative rounded-[4px] overflow-hidden border border-ivory/15 bg-ink shadow-lg group"
              >
                <div className="relative w-full h-[250px] sm:h-[320px]">
                  <AppImage
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 bg-ink/80 backdrop-blur-md px-2.5 py-0.5 rounded-[2px] border border-ivory/15">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#B69A72]">
                      0{idx + 1} // {item.category}
                    </span>
                  </div>
                </div>
                <div className="p-3.5 bg-ink/90 border-t border-ivory/10 flex items-center justify-between">
                  <p className="font-serif text-xs italic text-ivory/90 line-clamp-1">
                    &ldquo;{item.caption}&rdquo;
                  </p>
                  {item.eventSlug && (
                    <Link
                      href={`/events/${item.eventSlug}`}
                      className="text-[10px] font-mono text-[#B69A72] uppercase tracking-widest shrink-0 ml-3 hover:text-ivory transition-colors"
                    >
                      EVENT →
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Pinned Interactive Stage (6 Choreographed Moments) */}
          <div
            ref={pinnedSlidesRef}
            className="hidden lg:flex relative w-full h-[82vh] items-center justify-center"
          >
            {/* Slide 1: Arrival (Slow controlled scale) */}
            <div className="pinned-slide absolute inset-0 flex items-center justify-center pointer-events-none z-10">
              <div className="relative w-[65%] h-[75%] rounded-[4px] overflow-hidden border border-ivory/20 shadow-2xl">
                <AppImage
                  src={pinnedItems[0].image}
                  alt={pinnedItems[0].alt}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-ivory">
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#B69A72] block mb-1">
                    01 // ARRIVAL
                  </span>
                  <p className="font-serif text-xl font-light max-w-lg">
                    {pinnedItems[0].caption}
                  </p>
                </div>
              </div>
            </div>

            {/* Slide 2: Atmosphere (Horizontal masked reveal from right) */}
            <div className="pinned-slide absolute inset-0 flex items-center justify-center pointer-events-none z-20">
              <div className="relative w-[70%] h-[80%] rounded-[4px] overflow-hidden border border-ivory/20 shadow-2xl">
                <AppImage
                  src={pinnedItems[1].image}
                  alt={pinnedItems[1].alt}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-ivory">
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#B69A72] block mb-1">
                    02 // ATMOSPHERE
                  </span>
                  <p className="font-serif text-xl font-light max-w-lg">
                    {pinnedItems[1].caption}
                  </p>
                </div>
              </div>
            </div>

            {/* Slide 3: Detail (Vertical rise from below) */}
            <div className="pinned-slide absolute inset-0 flex items-center justify-start pl-12 pointer-events-none z-30">
              <div className="relative w-[48%] h-[75%] rounded-[4px] overflow-hidden border border-ivory/20 shadow-2xl">
                <AppImage
                  src={pinnedItems[2].image}
                  alt={pinnedItems[2].alt}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-ivory">
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#B69A72] block mb-1">
                    03 // DETAIL
                  </span>
                  <p className="font-serif text-lg font-light max-w-md">
                    {pinnedItems[2].caption}
                  </p>
                </div>
              </div>
            </div>

            {/* Slide 4: Overlap (Layered overlap with Slide 3) */}
            <div className="pinned-slide absolute inset-0 flex items-center justify-end pr-12 pointer-events-none z-40">
              <div className="relative w-[50%] h-[75%] rounded-[4px] overflow-hidden border border-ivory/20 shadow-2xl">
                <AppImage
                  src={pinnedItems[3].image}
                  alt={pinnedItems[3].alt}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-ivory">
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#B69A72] block mb-1">
                    04 // OVERLAP
                  </span>
                  <p className="font-serif text-lg font-light max-w-md">
                    {pinnedItems[3].caption}
                  </p>
                </div>
              </div>
            </div>

            {/* Slide 5: Movement (Controlled horizontal movement) */}
            <div className="pinned-slide absolute inset-0 flex items-center justify-center pointer-events-none z-45">
              <div className="relative w-[60%] h-[75%] rounded-[4px] overflow-hidden border border-ivory/20 shadow-2xl">
                <AppImage
                  src={pinnedItems[4].image}
                  alt={pinnedItems[4].alt}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-ivory">
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#B69A72] block mb-1">
                    05 // MOVEMENT
                  </span>
                  <p className="font-serif text-xl font-light max-w-lg">
                    {pinnedItems[4].caption}
                  </p>
                </div>
              </div>
            </div>

            {/* Slide 6: Large Cinematic Expansion & Still Hold */}
            <div className="pinned-slide absolute inset-0 flex items-center justify-center pointer-events-none z-50">
              <div className="relative w-[85%] h-[90%] rounded-[4px] overflow-hidden border border-ivory/20 shadow-2xl">
                <AppImage
                  src={pinnedItems[5].image}
                  alt={pinnedItems[5].alt}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between text-ivory">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#B69A72] block mb-1">
                      06 // AFTER DARK
                    </span>
                    <p className="font-serif text-2xl font-light max-w-xl">
                      {pinnedItems[5].caption}
                    </p>
                  </div>
                  {pinnedItems[5].eventSlug && (
                    <Link
                      href={`/events/${pinnedItems[5].eventSlug}`}
                      className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 bg-ivory text-ink rounded-[2px] font-sans text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#B69A72] hover:text-ivory transition-colors"
                    >
                      <span>EXPLORE EVENT</span>
                      <Icon name="ArrowRight" size={12} />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. SECTION 03 — FLOATING IMAGE FIELD (ORGANIC PARALLAX MESH) */}
      <section
        ref={floatingSectionRef}
        className="w-full py-16 sm:py-24 lg:py-30 bg-ivory border-t border-border-subtle/60"
      >
        <Container>
          <FadeUp>
            <div className="max-w-3xl mb-12 sm:mb-16">
              <Eyebrow className="tracking-[0.25em] mb-1.5 text-[#B69A72]">
                ORGANIC PERSPECTIVES
              </Eyebrow>
              <Heading
                level={2}
                display="h2"
                className="text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-ink mb-2"
              >
                FLOATING ARCHIVE FIELD.
              </Heading>
              <p className="body-sm text-muted-charcoal font-light text-xs sm:text-sm">
                Moments suspended across scale and space, capturing raw detail alongside monumental staging.
              </p>
            </div>
          </FadeUp>

          {/* ASYMMETRIC FLOATING MESH */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-start">
            {floatingItems.map((item, idx) => {
              const colSpan =
                idx % 4 === 0
                  ? 'md:col-span-7'
                  : idx % 4 === 1
                  ? 'md:col-span-5 md:mt-16'
                  : idx % 4 === 2
                  ? 'md:col-span-4'
                  : 'md:col-span-8 md:-mt-8';

              const height =
                idx % 2 === 0
                  ? 'h-[250px] sm:h-[320px] lg:h-[380px]'
                  : 'h-[280px] sm:h-[360px] lg:h-[430px]';

              const globalIdx = 6 + idx;

              return (
                <div
                  key={item.id}
                  className={cn(
                    'floating-parallax-item flex flex-col group will-change-transform',
                    colSpan
                  )}
                >
                  <button
                    ref={(el) => {
                      if (el) triggerRefMap.current.set(globalIdx, el);
                      else triggerRefMap.current.delete(globalIdx);
                    }}
                    onClick={() => handleOpenLightbox(globalIdx)}
                    className="w-full text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B69A72] cursor-pointer"
                    aria-label={`View ${item.title}`}
                  >
                    <div
                      className={cn(
                        'relative w-full rounded-[4px] overflow-hidden border border-border-subtle/80 bg-ink shadow-xs mb-3 group',
                        height
                      )}
                    >
                      <AppImage
                        src={item.image}
                        alt={item.alt}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-104"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent pointer-events-none" />

                      {/* Top Tag Badge */}
                      <div className="absolute top-3 left-3">
                        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-ivory/90 bg-ink/75 backdrop-blur-md px-2.5 py-0.5 rounded-[2px] border border-ivory/15">
                          {item.number} // {item.category}
                        </span>
                      </div>

                      {/* Bottom Expand Icon */}
                      <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-ink/80 backdrop-blur-md p-1.5 rounded-[2px] text-ivory">
                        <Icon name="Maximize2" size={13} />
                      </div>
                    </div>

                    <div className="border-t border-border-subtle/60 pt-2 flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-serif text-base sm:text-lg uppercase tracking-tight text-ink group-hover:text-[#B69A72] transition-colors duration-300">
                          {item.title}
                        </h3>
                        <p className="font-sans text-xs text-muted-charcoal font-light line-clamp-1 mt-0.5">
                          {item.caption}
                        </p>
                      </div>

                      {item.eventSlug && (
                        <Link
                          href={`/events/${item.eventSlug}`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-widest text-[#B69A72] hover:text-ink transition-colors shrink-0 mt-0.5"
                        >
                          <span>EVENT</span>
                          <Icon name="ArrowRight" size={10} />
                        </Link>
                      )}
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 4. SECTION 04 — EDITORIAL INTERRUPTION (CALM IVORY RESET) */}
      <section className="w-full py-14 sm:py-18 lg:py-22 border-t border-border-subtle/60 bg-[#FAF9F5]">
        <Container className="max-w-4xl mx-auto text-center">
          <FadeUp>
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-[#B69A72] block mb-2 font-medium">
              CURATORIAL PHILOSOPHY
            </span>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-ink mb-3 leading-tight">
              THE DETAILS ARE NEVER INCIDENTAL.
            </h2>

            <p className="body-base text-muted-charcoal max-w-xl mx-auto font-light leading-relaxed text-xs sm:text-sm lg:text-base">
              From arrival to final light, every atmosphere is considered as part of the experience.
            </p>
          </FadeUp>
        </Container>
      </section>

      {/* 5. SECTION 05 — DENSE CONTACT SHEET ARCHIVE & SECONDARY FILTERS */}
      <section className="w-full py-12 sm:py-16 lg:py-20 border-t border-border-subtle/60 bg-ivory">
        <Container>
          {/* HEADER & FILTERS */}
          <FadeUp>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-5 border-b border-border-subtle/70 mb-8 sm:mb-12">
              <div>
                <Eyebrow className="tracking-[0.25em] mb-1 text-[#B69A72]">
                  WORKING ARCHIVE
                </Eyebrow>
                <Heading
                  level={2}
                  display="h2"
                  className="text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-ink"
                >
                  CONTACT SHEET.
                </Heading>
              </div>

              {/* SECONDARY CATEGORY FILTERS */}
              <div
                className="flex flex-wrap items-center gap-2 sm:gap-3 overflow-x-auto pb-1"
                role="tablist"
                aria-label="Gallery Categories"
              >
                {GALLERY_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat;
                  const count =
                    cat === 'ALL'
                      ? GALLERY_DATA.length
                      : GALLERY_DATA.filter((item) => item.category === cat).length;

                  return (
                    <button
                      key={cat}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(cat)}
                      className={cn(
                        'font-mono text-xs uppercase tracking-[0.16em] py-1 px-1.5 transition-all duration-300 focus:outline-none relative select-none cursor-pointer',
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
                          layoutId="activeGalleryContactFilter"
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

          {/* DENSE CONTACT SHEET TILES */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            <AnimatePresence mode="popLayout">
              {filteredGallery.map((item, idx) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col group"
                >
                  <button
                    ref={(el) => {
                      if (el) triggerRefMap.current.set(idx, el);
                      else triggerRefMap.current.delete(idx);
                    }}
                    onClick={() => handleOpenLightbox(idx)}
                    className="w-full text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B69A72] cursor-pointer"
                    aria-label={`View ${item.title}`}
                  >
                    <div className="relative w-full h-[180px] sm:h-[220px] rounded-[3px] overflow-hidden border border-border-subtle/80 bg-ink shadow-2xs mb-2">
                      <AppImage
                        src={item.image}
                        alt={item.alt}
                        fill
                        className="object-cover transition-transform duration-600 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent pointer-events-none" />

                      <div className="absolute top-2 left-2">
                        <span className="font-mono text-[8px] uppercase tracking-widest text-ivory/90 bg-ink/75 backdrop-blur-xs px-1.5 py-0.5 rounded-[2px] border border-ivory/15">
                          {item.number}
                        </span>
                      </div>

                      <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-ink/80 backdrop-blur-md p-1 rounded-[2px] text-ivory">
                        <Icon name="Maximize2" size={11} />
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] pt-1 border-t border-border-subtle/60">
                      <span className="font-serif text-ink uppercase tracking-tight line-clamp-1 group-hover:text-[#B69A72] transition-colors">
                        {item.title}
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#B69A72] shrink-0 ml-2">
                        {item.category}
                      </span>
                    </div>
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </Container>
      </section>

      {/* 6. SECTION 06 — MOMENTS CONVERGING (5-FRAME CINEMATIC SEQUENCE) */}
      <section
        ref={collapseSectionRef}
        className="relative w-full min-h-screen py-16 sm:py-20 lg:py-0 flex items-center justify-center border-t border-border-subtle/60 bg-[#FAF9F5] overflow-hidden"
      >
        <Container className="w-full">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#B69A72] block mb-1 font-medium">
              VISUAL REVERBERATION
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-ink">
              MOMENTS CONVERGING.
            </h2>
            <p className="body-sm text-muted-charcoal font-light text-xs sm:text-sm mt-1 max-w-md mx-auto">
              Five distinct atmospheric chapters converging into a unified visual memory.
            </p>
          </div>

          {/* CONVERGING CHOREOGRAPHY STAGE */}
          <div className="relative w-full max-w-5xl mx-auto h-[380px] sm:h-[460px] lg:h-[520px] flex items-center justify-center">
            {/* 4 Converging Peripheral Elements */}
            <div className="collapse-item absolute top-0 left-0 w-[28%] h-[38%] rounded-[3px] overflow-hidden border border-border-subtle shadow-xs pointer-events-none hidden sm:block">
              <AppImage src={collapseSideItems[0].image} alt="Archive frame" fill className="object-cover" />
            </div>

            <div className="collapse-item absolute top-0 right-0 w-[30%] h-[40%] rounded-[3px] overflow-hidden border border-border-subtle shadow-xs pointer-events-none hidden sm:block">
              <AppImage src={collapseSideItems[1].image} alt="Archive frame" fill className="object-cover" />
            </div>

            <div className="collapse-item absolute bottom-0 left-4 w-[30%] h-[40%] rounded-[3px] overflow-hidden border border-border-subtle shadow-xs pointer-events-none hidden sm:block">
              <AppImage src={collapseSideItems[2].image} alt="Archive frame" fill className="object-cover" />
            </div>

            <div className="collapse-item absolute bottom-0 right-4 w-[28%] h-[38%] rounded-[3px] overflow-hidden border border-border-subtle shadow-xs pointer-events-none hidden sm:block">
              <AppImage src={collapseSideItems[3].image} alt="Archive frame" fill className="object-cover" />
            </div>

            {/* 5-FRAME STACKED CENTRAL DOMINANT COMPOSITION */}
            <div className="relative w-[88%] sm:w-[68%] lg:w-[58%] h-[82%] rounded-[4px] overflow-hidden border border-ink/40 bg-ink shadow-2xl z-10">
              {convergenceFrames.map((frame, fIdx) => (
                <div
                  key={frame.id}
                  className={cn(
                    'convergence-frame absolute inset-0 will-change-transform',
                    fIdx === 0 ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-95 pointer-events-none'
                  )}
                >
                  <AppImage
                    src={frame.image}
                    alt={frame.alt}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent pointer-events-none" />

                  {/* Frame Archival Badge */}
                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                    <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-ivory/90 bg-ink/75 backdrop-blur-md px-2.5 py-0.5 rounded-[2px] border border-ivory/15">
                      0{fIdx + 1} / 05 // CONVERGENCE
                    </span>
                  </div>

                  {/* Frame Metadata Strip */}
                  <div className="convergence-meta absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-end justify-between text-ivory">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#B69A72] block mb-1">
                        {frame.number} // {frame.category} RESOLUTION
                      </span>
                      <p className="font-serif text-base sm:text-lg font-light text-ivory/95">
                        {frame.title}
                      </p>
                    </div>

                    {frame.eventSlug && (
                      <Link
                        href={`/events/${frame.eventSlug}`}
                        className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-widest text-[#B69A72] hover:text-ivory transition-colors shrink-0 ml-3"
                      >
                        <span>EVENT</span>
                        <Icon name="ArrowRight" size={11} />
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 7. SECTION 07 — CLOSING CTA */}
      <section
        className="w-full text-ink py-14 sm:py-18 lg:py-22 relative overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 95% 75% at 50% 35%, #C2A780 0%, #B69A72 65%, #A88B63 100%)',
        }}
      >
        <div className="absolute inset-0 bg-ink/[0.025] mix-blend-multiply pointer-events-none" />

        <Container className="relative z-10 text-center max-w-3xl mx-auto">
          <FadeUp>
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-ink/75 block mb-2 font-medium">
              YOUR NEXT MOMENT
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3rem] font-normal uppercase tracking-tight leading-[1.08] text-ink mb-2.5">
              LET&apos;S CREATE SOMETHING <br />
              WORTH REMEMBERING.
            </h2>

            <p className="body-base text-ink/90 max-w-xl mx-auto mb-6 font-light leading-relaxed text-xs sm:text-sm lg:text-base">
              Explore how our production architecture translates your vision into an unforgettable reality.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 bg-ink text-ivory px-7 py-3 rounded-[2px] font-sans text-xs font-medium tracking-[0.2em] uppercase hover:bg-ink/90 transition-all duration-300 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                <span>START A CONVERSATION</span>
                <Icon
                  name="ArrowRight"
                  size={14}
                  strokeWidth={1.75}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/services"
                className="group inline-flex items-center gap-1.5 font-sans text-xs font-medium tracking-[0.22em] uppercase text-ink transition-colors duration-300 focus:outline-none relative py-1"
              >
                <span className="relative">
                  EXPLORE SERVICES
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-ink transition-all duration-300 ease-out group-hover:w-full" />
                </span>
                <Icon
                  name="ArrowRight"
                  size={14}
                  strokeWidth={1.75}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </FadeUp>
        </Container>
      </section>

      {/* 8. MINIMALIST ACCESSIBLE LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxIndex !== null && filteredGallery[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 backdrop-blur-md p-4 sm:p-6 lg:p-10"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery Lightbox"
          >
            {/* Top Bar */}
            <div className="absolute top-4 left-4 right-4 sm:top-6 sm:left-6 sm:right-6 flex items-center justify-between text-ivory z-20">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B69A72]">
                FRAME {filteredGallery[lightboxIndex].number} OF 0{filteredGallery.length}
              </span>

              <button
                onClick={handleCloseLightbox}
                className="p-2 rounded-sm text-ivory/70 hover:text-ivory hover:bg-ivory/10 transition-colors focus:outline-none focus:ring-1 focus:ring-[#B69A72] cursor-pointer"
                aria-label="Close Lightbox (Esc)"
              >
                <Icon name="X" size={22} />
              </button>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={handlePrevLightbox}
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-3 text-ivory/70 hover:text-ivory hover:bg-ivory/10 rounded-sm transition-colors focus:outline-none focus:ring-1 focus:ring-[#B69A72] z-20 cursor-pointer"
              aria-label="Previous image"
            >
              <Icon name="ArrowLeft" size={24} />
            </button>

            <button
              onClick={handleNextLightbox}
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-3 text-ivory/70 hover:text-ivory hover:bg-ivory/10 rounded-sm transition-colors focus:outline-none focus:ring-1 focus:ring-[#B69A72] z-20 cursor-pointer"
              aria-label="Next image"
            >
              <Icon name="ArrowRight" size={24} />
            </button>

            {/* Image Container & Caption */}
            <div className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center justify-center">
              <motion.div
                key={filteredGallery[lightboxIndex].id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full h-[50vh] sm:h-[65vh] lg:h-[70vh] rounded-[3px] overflow-hidden border border-ivory/15 bg-ink shadow-2xl"
              >
                <AppImage
                  src={filteredGallery[lightboxIndex].image}
                  alt={filteredGallery[lightboxIndex].alt}
                  fill
                  className="object-contain"
                  priority
                />
              </motion.div>

              {/* Lightbox Bottom Metadata */}
              <div className="w-full mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-ivory text-xs px-1">
                <div>
                  <span className="font-serif text-sm uppercase tracking-tight text-ivory block font-light">
                    {filteredGallery[lightboxIndex].title}
                  </span>
                  <p className="font-sans text-ivory/70 font-light text-xs">
                    {filteredGallery[lightboxIndex].caption}
                  </p>
                </div>

                {filteredGallery[lightboxIndex].eventSlug && (
                  <Link
                    href={`/events/${filteredGallery[lightboxIndex].eventSlug}`}
                    onClick={handleCloseLightbox}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-[#B69A72] hover:text-ivory transition-colors shrink-0"
                  >
                    <span>VIEW EVENT RECORD</span>
                    <Icon name="ArrowRight" size={12} />
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
