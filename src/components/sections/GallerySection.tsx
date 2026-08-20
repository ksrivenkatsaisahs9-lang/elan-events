'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Icon } from '@/components/ui/Icon';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// ─── Gallery Data ─────────────────────────────────────────────────────────────
// Each item is an indivisible, single source of truth for its image, metadata, and copy.

export interface GalleryItem {
  id: string;
  num: string;
  title: string;
  category: string;
  description: string;
  src: string;
  slug: string;
}

const ITEMS: readonly GalleryItem[] = [
  {
    id: 'g1',
    num: '01',
    title: 'THE GILDED VOW',
    category: 'WEDDINGS',
    description: 'An architectural union staged beneath monolithic floral arches on the Amalfi cliffs.',
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1400&auto=format&fit=crop',
    slug: 'the-gilded-vow',
  },
  {
    id: 'g2',
    num: '02',
    title: 'SUMMIT LAUNCH',
    category: 'CORPORATE',
    description: 'A global tech keynote engineered with immersive curved spatial LED architecture.',
    src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1400&auto=format&fit=crop',
    slug: 'summit-launch',
  },
  {
    id: 'g3',
    num: '03',
    title: 'MIDNIGHT SONATA',
    category: 'CONCERTS',
    description: 'An orchestral philharmonic gala illuminated by thousands of synchronized luminaries.',
    src: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=1400&auto=format&fit=crop',
    slug: 'midnight-sonata',
  },
  {
    id: 'g4',
    num: '04',
    title: 'AFTER DARK',
    category: 'LIVE EXPERIENCES',
    description: 'A private nocturnal sanctuary transformed through sensory light design and spatial acoustics.',
    src: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1400&auto=format&fit=crop',
    slug: 'after-dark',
  },
  {
    id: 'g5',
    num: '05',
    title: 'THE GATHERING',
    category: 'PRIVATE ESTATES',
    description: 'A bespoke candlelit banquet set across centuries-old Tuscan estate courtyards.',
    src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1400&auto=format&fit=crop',
    slug: 'the-gathering',
  },
] as const;

// ─── Component ─────────────────────────────────────────────────────────────────

export const GallerySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  // Slide references for co-located image + content pairs
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);

  const activeIdxRef = useRef<number>(0);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [isReducedMotion, setRM] = useState(false);

  // Motion preference detection
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setRM(mq.matches);
    const handler = (e: MediaQueryListEvent) => setRM(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Initialize initial visibility states
  useEffect(() => {
    slideRefs.current.forEach((slide, idx) => {
      if (!slide) return;
      if (idx === 0) {
        gsap.set(slide, { opacity: 1, zIndex: 2, pointerEvents: 'auto' });
      } else {
        gsap.set(slide, { opacity: 0, zIndex: 1, pointerEvents: 'none' });
      }
    });
  }, []);

  // Section entrance reveal
  useEffect(() => {
    if (!sectionRef.current) return;
    const targets = [headerRef.current, galleryRef.current, ctaRef.current].filter(Boolean) as HTMLElement[];
    if (isReducedMotion) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }
    gsap.set(targets, { opacity: 0, y: 24 });
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 82%',
        once: true,
        onEnter: () => {
          gsap.to(targets, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            stagger: 0.12,
          });
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [isReducedMotion]);

  // Robust transition handler eliminating race conditions
  const transitionTo = useCallback(
    (targetIdx: number) => {
      const prevIdx = activeIdxRef.current;
      if (targetIdx === prevIdx) return;

      activeIdxRef.current = targetIdx;
      setActiveIdx(targetIdx);

      const incomingSlide = slideRefs.current[targetIdx];
      const incomingImage = imageRefs.current[targetIdx];
      const incomingText = textRefs.current[targetIdx];
      const outgoingSlide = slideRefs.current[prevIdx];

      if (!incomingSlide) return;

      // Kill any in-flight animations on all slides to prevent stale race conditions
      slideRefs.current.forEach((s) => s && gsap.killTweensOf(s));
      imageRefs.current.forEach((img) => img && gsap.killTweensOf(img));
      textRefs.current.forEach((txt) => txt && gsap.killTweensOf(txt));

      if (isReducedMotion) {
        slideRefs.current.forEach((s, i) => {
          if (!s) return;
          gsap.set(s, {
            opacity: i === targetIdx ? 1 : 0,
            zIndex: i === targetIdx ? 2 : 1,
            pointerEvents: i === targetIdx ? 'auto' : 'none',
          });
        });
        return;
      }

      // Layer management: incoming slide takes top z-index
      gsap.set(incomingSlide, { zIndex: 3, pointerEvents: 'auto' });
      if (outgoingSlide) {
        gsap.set(outgoingSlide, { zIndex: 2, pointerEvents: 'none' });
      }

      // Reset inactive background slides
      slideRefs.current.forEach((s, i) => {
        if (s && i !== targetIdx && i !== prevIdx) {
          gsap.set(s, { opacity: 0, zIndex: 1, pointerEvents: 'none' });
        }
      });

      // 1. Crossfade & pan incoming slide
      gsap.fromTo(
        incomingSlide,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.55,
          ease: 'power2.out',
          onComplete: () => {
            gsap.set(incomingSlide, { zIndex: 2 });
            if (outgoingSlide) {
              gsap.set(outgoingSlide, { opacity: 0, zIndex: 1 });
            }
          },
        }
      );

      // 2. Subtle image scale settle & drift
      if (incomingImage) {
        gsap.fromTo(
          incomingImage,
          { scale: 1.03, x: 14 },
          { scale: 1, x: 0, duration: 0.65, ease: 'power2.out' }
        );
      }

      // 3. Slide text reveal
      if (incomingText) {
        gsap.fromTo(
          incomingText,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.45, delay: 0.12, ease: 'power2.out' }
        );
      }

      // 4. Fade out outgoing slide
      if (outgoingSlide) {
        gsap.to(outgoingSlide, {
          opacity: 0,
          duration: 0.45,
          ease: 'power2.inOut',
        });
      }
    },
    [isReducedMotion]
  );

  const handlePanelEnter = (idx: number) => transitionTo(idx);
  const handleGalleryLeave = () => transitionTo(0);

  return (
    <section
      ref={sectionRef}
      id="gallery-section"
      className="w-full bg-ivory text-ink py-20 sm:py-24 lg:py-28 border-t border-border-subtle/50"
    >
      <Container>
        {/* HEADER */}
        <div ref={headerRef} className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <Eyebrow>Gallery</Eyebrow>
          <h2 className="heading-1 uppercase tracking-tight text-ink font-serif font-normal mt-2 mb-4">
            THE GALLERY
          </h2>
          <p className="body-base text-muted-charcoal font-light leading-relaxed">
            Proof of work. Moments caught in the wild.
          </p>
        </div>

        {/* ── DESKTOP: Hover-driven archive layout ───────────────────────── */}
        <div
          ref={galleryRef}
          className="hidden lg:flex gap-4 xl:gap-5 items-stretch mb-12"
          onMouseLeave={handleGalleryLeave}
        >
          {/* NARROW PANELS (01 - 05) */}
          <div className="flex flex-col gap-2 w-[80px] xl:w-[90px] flex-shrink-0 h-[560px]">
            {ITEMS.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${item.num} — ${item.title} (${item.category})`}
                  aria-pressed={isActive}
                  onMouseEnter={() => handlePanelEnter(idx)}
                  onFocus={() => handlePanelEnter(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      transitionTo(idx);
                    }
                  }}
                  className={`
                    relative flex-1 overflow-hidden rounded-[3px] cursor-pointer
                    transition-opacity duration-400 ease-out focus:outline-none
                    focus-visible:ring-1 focus-visible:ring-[#B69A72]
                    ${isActive ? 'opacity-100' : 'opacity-45 hover:opacity-75'}
                  `}
                >
                  {/* Thumbnail */}
                  <img
                    src={item.src}
                    alt=""
                    aria-hidden
                    className={`
                      absolute inset-0 w-full h-full object-cover
                      transition-all duration-500 ease-out
                      ${isActive ? 'brightness-[0.88] scale-100' : 'brightness-[0.65] scale-[1.04]'}
                    `}
                  />

                  {/* Bronze Active Indicator Border */}
                  <div
                    className={`
                      absolute left-0 top-0 bottom-0 w-[3px] bg-[#B69A72]
                      transition-opacity duration-300
                      ${isActive ? 'opacity-100' : 'opacity-0'}
                    `}
                  />

                  {/* Panel Number */}
                  <span
                    className={`
                      absolute top-2.5 left-0 right-0 text-center
                      font-mono text-[9px] uppercase tracking-[0.22em] font-medium
                      transition-colors duration-300 select-none
                      ${isActive ? 'text-[#B69A72]' : 'text-ivory/60'}
                    `}
                  >
                    {item.num}
                  </span>
                </div>
              );
            })}
          </div>

          {/* LARGE FEATURED STAGE — 5 Co-located Slides (Image + Content) */}
          <div className="flex-1 relative overflow-hidden rounded-[3px] h-[560px] bg-charcoal/15">
            {ITEMS.map((item, idx) => (
              <div
                key={item.id}
                ref={(el) => {
                  slideRefs.current[idx] = el;
                }}
                className="absolute inset-0 select-none"
                style={{ willChange: 'opacity, transform' }}
              >
                {/* Background Image */}
                <img
                  ref={(el) => {
                    imageRefs.current[idx] = el;
                  }}
                  src={item.src}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover contrast-[1.02] saturate-[0.90] brightness-[0.97]"
                />

                {/* Subtle Cinematic Gradient Protection */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent pointer-events-none z-10" />

                {/* Co-located Content Overlay (Always 100% matched to this item) */}
                <div
                  ref={(el) => {
                    textRefs.current[idx] = el;
                  }}
                  className="absolute bottom-0 left-0 right-0 p-8 xl:p-10 z-20"
                >
                  {/* Bronze accent line */}
                  <div className="w-8 h-[1px] bg-[#B69A72] mb-3.5" />

                  {/* Category */}
                  <span className="font-sans text-[10px] uppercase tracking-[0.35em] text-ivory/60 font-medium block mb-2">
                    {item.category}
                  </span>

                  {/* Title */}
                  <h3 className="heading-2 font-serif font-normal uppercase tracking-tight text-ivory mb-2.5">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="body-sm text-ivory/70 max-w-md font-light leading-relaxed mb-5 hidden sm:block">
                    {item.description}
                  </p>

                  {/* CTA link */}
                  <Link
                    href="/events"
                    className="group inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.26em] font-medium text-ivory hover:text-[#B69A72] transition-colors duration-300 focus:outline-none"
                  >
                    <span className="relative">
                      VIEW PROJECT
                      <span className="absolute bottom-[-2px] left-0 w-0 h-[1px] bg-[#B69A72] transition-all duration-300 ease-out group-hover:w-full" />
                    </span>
                    <Icon
                      name="ArrowUpRight"
                      size={14}
                      strokeWidth={1.5}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── MOBILE: Clean editorial stacked cards ────────────────────────── */}
        <div className="lg:hidden flex flex-col gap-3 mb-12">
          {ITEMS.map((item) => (
            <Link
              key={item.id}
              href="/events"
              className="group relative block w-full overflow-hidden rounded-[3px] border border-border-subtle/35"
            >
              <div className="relative aspect-[4/3]">
                <img
                  src={item.src}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover contrast-[1.02] saturate-[0.90] brightness-[0.97] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="w-5 h-[1px] bg-[#B69A72] mb-2.5" />
                  <span className="font-sans text-[9px] uppercase tracking-[0.32em] text-ivory/55 font-medium block mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-xl font-normal uppercase tracking-tight text-ivory mb-1.5">
                    {item.title}
                  </h3>
                  <p className="body-sm text-ivory/70 text-xs line-clamp-2 font-light">
                    {item.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* VIEW FULL GALLERY CTA */}
        <div ref={ctaRef} className="flex justify-center">
          <Link
            href="/gallery"
            className="group flex items-center gap-2 focus:outline-none"
          >
            <span className="font-sans text-[11px] uppercase tracking-[0.3em] font-medium text-ink/50 group-hover:text-ink transition-colors duration-300 relative">
              VIEW FULL GALLERY
              <span className="absolute bottom-[-2px] left-0 w-0 h-[1px] bg-[#B69A72] transition-all duration-300 ease-out group-hover:w-full" />
            </span>
            <Icon
              name="ArrowUpRight"
              size={13}
              strokeWidth={1.5}
              className="text-[#B69A72] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
};
