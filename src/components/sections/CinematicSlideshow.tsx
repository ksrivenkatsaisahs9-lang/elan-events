'use client';

import React, { useState, useCallback, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface Slide {
  id: string;
  num: string;
  category: string;
  titleLines: string[];
  description: string;
  location: string;
  year: string;
  image: string;
  alt: string;
  link: string;
  imageFocus?: string;
}

const SIGNATURE_EVENTS: Slide[] = [
  {
    id: 'slide-1',
    num: '01',
    category: 'WEDDINGS',
    titleLines: ['THE ART OF', 'CELEBRATION'],
    description:
      'Bespoke ceremonies and architectural celebrations crafted with intimacy, elegance, and timeless distinction.',
    location: 'LAKE COMO, ITALY',
    year: 'MMXXV',
    image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=2000&auto=format&fit=crop',
    alt: 'Luxury wedding celebration in Lake Como',
    link: '/events',
    imageFocus: 'object-center',
  },
  {
    id: 'slide-2',
    num: '02',
    category: 'CORPORATE EVENTS',
    titleLines: ['BUILT FOR', 'THE MOMENT'],
    description:
      'Visionary keynote stages, immersive spatial architecture, and high-impact corporate summits delivered with immaculate precision.',
    location: 'ZURICH, SWITZERLAND',
    year: 'MMXXV',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2000&auto=format&fit=crop',
    alt: 'High-tech corporate summit keynote stage',
    link: '/events',
    imageFocus: 'object-center',
  },
  {
    id: 'slide-3',
    num: '03',
    category: 'PRIVATE CELEBRATIONS',
    titleLines: ['INTIMATE.', 'DISTINCT.', 'YOURS.'],
    description:
      'Ultra-exclusive private gatherings, Michelin-level culinary journeys, and bespoke milestone dinners designed for the discerning host.',
    location: 'MONACO, FRENCH RIVIERA',
    year: 'MMXXIV',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2000&auto=format&fit=crop',
    alt: 'Luxury private dinner banquet ambiance',
    link: '/events',
    imageFocus: 'object-center',
  },
  {
    id: 'slide-4',
    num: '04',
    category: 'LIVE PRODUCTIONS',
    titleLines: ['WHERE THE ROOM', 'COMES ALIVE'],
    description:
      'Cutting-edge acoustics, atmospheric lighting architectures, and sensory installations that captivate global audiences.',
    location: 'LONDON, UNITED KINGDOM',
    year: 'MMXXIV',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2000&auto=format&fit=crop',
    alt: 'Live concert production and lighting design',
    link: '/events',
    imageFocus: 'object-center',
  },
  {
    id: 'slide-5',
    num: '05',
    category: 'DESTINATION EXPERIENCES',
    titleLines: ['MEMORIES', 'WITHOUT BORDERS'],
    description:
      'Transforming historic European estates, coastal villas, and dramatic global landscapes into unforgettable cinematic stages.',
    location: 'KYOTO, JAPAN',
    year: 'MMXXIII',
    image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=2000&auto=format&fit=crop',
    alt: 'Destination château estate celebration',
    link: '/events',
    imageFocus: 'object-center',
  },
];

export const CinematicSlideshow: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouched, setIsTouched] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);

  const totalSlides = SIGNATURE_EVENTS.length;

  // Check reduced motion accessibility
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // ScrollTrigger emergence animation & viewport visibility tracking
  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Entrance animation
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.fromTo(
          sectionRef.current,
          { y: 90, opacity: 0.88 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 92%',
              end: 'top 50%',
              scrub: 0.6,
            },
          }
        );
      }

      // 2. Viewport visibility observer to pause slideshow when off-screen
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom-=50',
        end: 'bottom top+=50',
        onEnter: () => setIsInView(true),
        onLeave: () => setIsInView(false),
        onEnterBack: () => setIsInView(true),
        onLeaveBack: () => setIsInView(false),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Continuous automatic slideshow loop with 4.5-second duration
  const isPaused = isHovered || isTouched || !isInView;

  useEffect(() => {
    if (isPaused) return;

    const timer = setTimeout(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 4500);

    return () => clearTimeout(timer);
  }, [currentIndex, isPaused, totalSlides]);

  const goToSlide = useCallback(
    (index: number) => {
      if (index === currentIndex) return;
      setDirection(index > currentIndex ? 1 : -1);
      setCurrentIndex(index);
    },
    [currentIndex]
  );

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Keyboard navigation (pauses and resets cleanly)
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      }
    },
    [nextSlide, prevSlide]
  );

  // Touch swipe support (pauses while touching, resets timer on swipe)
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsTouched(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const touchEndX = e.changedTouches[0].clientX;
      const diff = touchStartX.current - touchEndX;

      if (Math.abs(diff) > 40) {
        if (diff > 0) {
          nextSlide();
        } else {
          prevSlide();
        }
      }
    }
    touchStartX.current = null;
    setIsTouched(false);
  };

  const activeSlide = SIGNATURE_EVENTS[currentIndex];

  // Editorial luxury crossfade & wipe transition (~1.15s)
  const imageVariants = {
    enter: (dir: number) => ({
      clipPath:
        dir > 0
          ? 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)'
          : 'polygon(0 0, 0 0, 0 100%, 0 100%)',
      scale: prefersReducedMotion ? 1.0 : 1.02,
      x: prefersReducedMotion ? 0 : dir > 0 ? 16 : -16,
      opacity: 0,
    }),
    center: {
      clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
      scale: 1.0,
      x: 0,
      opacity: 1,
      transition: {
        clipPath: { duration: prefersReducedMotion ? 0.3 : 1.15, ease: [0.16, 1, 0.3, 1] as const },
        scale: { duration: prefersReducedMotion ? 0.3 : 1.15, ease: [0.16, 1, 0.3, 1] as const },
        x: { duration: prefersReducedMotion ? 0.3 : 1.15, ease: [0.16, 1, 0.3, 1] as const },
        opacity: { duration: prefersReducedMotion ? 0.3 : 0.75, ease: [0.16, 1, 0.3, 1] as const },
      },
    },
    exit: (dir: number) => ({
      clipPath:
        dir > 0
          ? 'polygon(0 0, 0 0, 0 100%, 0 100%)'
          : 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)',
      scale: prefersReducedMotion ? 1.0 : 0.98,
      x: prefersReducedMotion ? 0 : dir > 0 ? -12 : 12,
      opacity: 0,
      transition: {
        clipPath: { duration: prefersReducedMotion ? 0.3 : 0.95, ease: [0.22, 1, 0.36, 1] as const },
        scale: { duration: prefersReducedMotion ? 0.3 : 0.95, ease: [0.22, 1, 0.36, 1] as const },
        x: { duration: prefersReducedMotion ? 0.3 : 0.95, ease: [0.22, 1, 0.36, 1] as const },
        opacity: { duration: prefersReducedMotion ? 0.3 : 0.55, ease: [0.22, 1, 0.36, 1] as const },
      },
    }),
  };

  return (
    <section
      ref={sectionRef}
      id="cinematic-slideshow"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label="Signature Event Showcase"
      role="region"
      className="relative w-full bg-ivory text-ink py-8 sm:py-10 lg:py-12 border-b border-border-subtle/50 focus:outline-none select-none"
    >
      {/* 1. ARCHITECTURAL OVERSIZED WATERMARK NUMERAL */}
      <div className="absolute top-4 left-4 sm:left-12 lg:left-20 pointer-events-none select-none z-0">
        <AnimatePresence mode="wait">
          <motion.span
            key={`watermark-${activeSlide.num}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, ease: [0.16, 1, 0.3, 1] as const }}
            className="block font-serif text-[8rem] sm:text-[12rem] md:text-[15rem] lg:text-[18rem] font-light text-ink/[0.018] leading-none tracking-tighter"
          >
            {activeSlide.num}
          </motion.span>
        </AnimatePresence>
      </div>

      <Container className="relative z-10">
        
        {/* 2. TOP EDITORIAL BAR: TIMELINE TRACK & CHAPTER BADGE */}
        <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 sm:pb-5 border-b border-border-subtle/40">
          
          {/* LEFT: EDITORIAL CHAPTER INDEX */}
          <div className="flex items-center gap-3">
            <span className="font-sans text-[11px] sm:text-xs uppercase tracking-[0.28em] font-semibold text-[#B69A72]">
              CURATED ARCHIVE
            </span>
            <span className="w-6 h-[1px] bg-border-subtle" />
            <div className="flex items-center font-mono text-xs text-ink/70 tracking-widest">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeSlide.num}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                  className="font-bold text-ink"
                >
                  {activeSlide.num}
                </motion.span>
              </AnimatePresence>
              <span className="text-ink/30 mx-1">/</span>
              <span className="text-ink/40">05</span>
            </div>
          </div>

          {/* RIGHT: ARCHITECTURAL EDITORIAL TIMELINE */}
          <div className="flex items-center gap-4 sm:gap-6" role="tablist" aria-label="Signature Event Index">
            <span className="hidden md:inline-block font-sans text-[10px] uppercase tracking-[0.25em] text-ink/40">
              TIMELINE
            </span>
            <div className="flex items-center gap-2 sm:gap-3">
              {SIGNATURE_EVENTS.map((slide, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={slide.id}
                    onClick={() => goToSlide(idx)}
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Jump to event ${slide.num}: ${slide.category}`}
                    className="group/item flex items-center gap-1 py-1 focus:outline-none cursor-pointer"
                  >
                    <span
                      className={`font-mono text-[11px] tracking-wider transition-colors duration-300 ${
                        isActive ? 'font-semibold text-ink' : 'text-ink/35 group-hover/item:text-ink/70'
                      }`}
                    >
                      {slide.num}
                    </span>
                    <span
                      className={`h-[1.5px] transition-all duration-500 ease-out ${
                        isActive
                          ? 'w-6 sm:w-10 bg-[#B69A72]'
                          : 'w-2 sm:w-3 bg-border-subtle group-hover/item:bg-ink/30'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3. MAIN EDITORIAL CANVAS (CLEAN 2-COLUMN EDITORIAL GRID: TEXT LEFT, IMAGE RIGHT - REFINED COMPACT HEIGHT) */}
        <div className="relative mt-5 sm:mt-7 lg:mt-8 min-h-[460px] sm:min-h-[500px] lg:min-h-[460px] lg:h-[58vh] lg:max-h-[560px] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-center">
          
          {/* COLUMN 1: LEFT EDITORIAL TYPOGRAPHY COLUMN (STRICTLY CONFINED TO LEFT COLUMN ON ALL SLIDES) */}
          <div className="lg:col-span-5 relative z-20 flex flex-col justify-center w-full">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeSlide.id}
                custom={direction}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{
                  opacity: 0,
                  y: direction > 0 ? -14 : 14,
                  transition: { duration: prefersReducedMotion ? 0.2 : 0.28, ease: [0.36, 0, 0.66, -0.56] as const },
                }}
                className="flex flex-col items-start w-full"
              >
                {/* 1. CATEGORY WITH BRONZE ACCENT DASH */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0.2 : 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] as const }}
                  className="flex items-center gap-3 mb-2 sm:mb-2.5"
                >
                  <span className="w-5 h-[1.5px] bg-[#B69A72]" />
                  <span className="font-sans text-xs uppercase tracking-[0.3em] font-semibold text-[#B69A72]">
                    {activeSlide.category}
                  </span>
                </motion.div>

                {/* 2. ART-DIRECTED MULTI-LINE SERIF HEADLINE (100% WITHIN LEFT COLUMN) */}
                <motion.h3
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0.2 : 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] as const }}
                  className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[2.5rem] xl:text-[2.95rem] font-normal uppercase tracking-tight leading-[1.04] text-ink drop-shadow-xs w-full"
                >
                  {activeSlide.titleLines.map((line, lIdx) => (
                    <span key={lIdx} className="block whitespace-nowrap">
                      {line}
                    </span>
                  ))}
                </motion.h3>

                {/* 3. SUPPORTING EDITORIAL DESCRIPTION (QUIET IVORY PANEL WITH RESTRAINED BORDER) */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0.2 : 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
                  className="mt-3.5 sm:mt-4 w-full max-w-[420px] bg-ivory/90 lg:bg-ivory/85 lg:backdrop-blur-sm p-3.5 sm:p-4 border-l lg:border-l-[1.5px] border-[#B69A72]/75 border-t border-r border-b border-border-subtle/25 shadow-[0_4px_24px_rgba(0,0,0,0.03)]"
                >
                  <p className="font-sans text-xs sm:text-sm md:text-[0.925rem] text-muted-charcoal font-light leading-relaxed">
                    {activeSlide.description}
                  </p>

                  {/* 4. DISCOVER CASE STUDY LINK WITH EXPANDING HAIRLINE */}
                  <div className="mt-3 sm:mt-3.5">
                    <Link
                      href={activeSlide.link}
                      className="group/link inline-flex items-center gap-2.5 font-sans text-xs uppercase tracking-[0.22em] font-medium text-ink hover:text-[#B69A72] transition-colors duration-300"
                    >
                      <span className="relative">
                        EXPLORE PRODUCTION
                        <span className="absolute bottom-[-2px] left-0 w-0 h-[1px] bg-[#B69A72] transition-all duration-300 group-hover/link:w-full" />
                      </span>
                      <Icon
                        name="ArrowRight"
                        size={13}
                        className="transform transition-transform duration-300 group-hover/link:translate-x-1.5 text-[#B69A72]"
                      />
                    </Link>
                  </div>
                </motion.div>

              </motion.div>
            </AnimatePresence>
          </div>

          {/* COLUMN 2: RIGHT IMAGE VISUAL FRAME WITH SUBTLE 4.5-SECOND CINEMATIC SCALE (ASYMMETRICAL DOWNWARD OFFSET ~40px) */}
          <div className="lg:col-span-7 relative w-full h-[330px] sm:h-[420px] lg:h-full overflow-hidden bg-ink select-none border border-ink/10 z-10 shadow-sm lg:translate-y-[40px]">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={activeSlide.id}
                custom={direction}
                variants={imageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
              >
                {/* Subtle slow Ken Burns scale (1.00 -> 1.025) over 4.5 seconds */}
                <motion.div
                  initial={{ scale: 1.0 }}
                  animate={{ scale: prefersReducedMotion ? 1.0 : 1.025 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 4.5, ease: 'linear' }}
                  className="relative w-full h-full transform-gpu will-change-transform"
                >
                  <Image
                    src={activeSlide.image}
                    alt={activeSlide.alt}
                    fill
                    priority
                    quality={92}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className={`object-cover ${activeSlide.imageFocus || 'object-center'} contrast-[1.03] saturate-[0.92] brightness-[0.98]`}
                  />
                  {/* Subtle tonal gradient on bottom edge for metadata contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent z-10 pointer-events-none" />
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* EMBEDDED ARCHITECTURAL METADATA STAMP ON IMAGE */}
            <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-5 sm:left-5 sm:right-5 z-20 flex items-center justify-between pointer-events-none">
              <div className="flex items-center gap-2 bg-ink/60 backdrop-blur-xs px-3 py-1.5 border-l-2 border-[#B69A72]">
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-ivory/90 font-light">
                  {activeSlide.location}
                </span>
              </div>

              <span className="font-serif italic text-xs text-ivory/50 tracking-widest hidden sm:inline-block">
                ELAN ARCHIVE {activeSlide.year}
              </span>
            </div>

            {/* SUBTLE VERTICAL STAMP RUNNING DOWN THE RIGHT EDGE */}
            <div className="absolute top-5 right-3.5 z-20 hidden xl:flex flex-col items-center gap-2.5 pointer-events-none">
              <span
                style={{ writingMode: 'vertical-rl' }}
                className="uppercase font-sans text-[9px] tracking-[0.3em] text-ivory/40"
              >
                PRODUCTIONS — EST. 2012
              </span>
              <span className="w-[1px] h-6 bg-ivory/20" />
            </div>
          </div>

        </div>

        {/* 4. INTEGRATED EDITORIAL CONTROLS & KEYBOARD GUIDANCE */}
        <div className="w-full mt-6 sm:mt-8 lg:mt-10 pt-3.5 sm:pt-4 border-t border-border-subtle/40 flex items-center justify-between">
          
          {/* LEFT: RESTRAINED KEYBOARD HINT */}
          <div className="flex items-center gap-2 text-ink/40 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest">
            <span className="border border-border-subtle px-1.5 py-0.5 rounded-none text-ink/60">←</span>
            <span className="border border-border-subtle px-1.5 py-0.5 rounded-none text-ink/60">→</span>
            <span className="hidden sm:inline-block ml-1">KEYBOARD NAVIGATION</span>
          </div>

          {/* RIGHT: ARCHITECTURAL PREV / NEXT CONTROLS WITH SUBTLE BRONZE EXPANSION */}
          <div className="flex items-center gap-6 sm:gap-8">
            <button
              onClick={prevSlide}
              className="group/nav flex items-center gap-2 text-ink/70 hover:text-ink transition-colors duration-300 cursor-pointer focus:outline-none"
              aria-label="Previous showcase event"
            >
              <Icon
                name="ArrowLeft"
                size={14}
                className="transform transition-transform duration-300 group-hover/nav:-translate-x-1 text-[#B69A72]"
              />
              <span className="font-sans text-xs uppercase tracking-[0.2em] font-medium relative">
                PREVIOUS
                <span className="absolute bottom-[-1px] left-0 w-0 h-[1px] bg-[#B69A72] transition-all duration-300 group-hover/nav:w-full" />
              </span>
            </button>

            <span className="w-[1px] h-3 bg-border-subtle" />

            <button
              onClick={nextSlide}
              className="group/nav flex items-center gap-2 text-ink/70 hover:text-ink transition-colors duration-300 cursor-pointer focus:outline-none"
              aria-label="Next showcase event"
            >
              <span className="font-sans text-xs uppercase tracking-[0.2em] font-medium relative">
                NEXT
                <span className="absolute bottom-[-1px] left-0 w-0 h-[1px] bg-[#B69A72] transition-all duration-300 group-hover/nav:w-full" />
              </span>
              <Icon
                name="ArrowRight"
                size={14}
                className="transform transition-transform duration-300 group-hover/nav:translate-x-1 text-[#B69A72]"
              />
            </button>
          </div>

        </div>

      </Container>
    </section>
  );
};
