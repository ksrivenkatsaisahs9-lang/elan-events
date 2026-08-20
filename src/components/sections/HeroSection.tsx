'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { ElanEmblem } from '@/components/ui/ElanEmblem';
import { BRAND_CONFIG } from '@/lib/brand';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const HeroSection: React.FC = () => {
  const pinTriggerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const innerImageRef = useRef<HTMLDivElement>(null);
  const darkCanvasRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const supportingRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const footerRowRef = useRef<HTMLDivElement>(null);
  const transitionMarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pinTriggerRef.current || !viewportRef.current) return;

    const mm = gsap.matchMedia();

    // 1. Reduced motion fallback: Clean, accessible static layout
    mm.add('(prefers-reduced-motion: reduce)', () => {
      if (headingRef.current) gsap.to(headingRef.current, { opacity: 1, y: 0, duration: 0.4 });
      if (supportingRef.current) gsap.to(supportingRef.current, { opacity: 1, y: 0, duration: 0.4 });
      if (ctaRef.current) gsap.to(ctaRef.current, { opacity: 1, y: 0, duration: 0.4 });
      if (innerImageRef.current) gsap.to(innerImageRef.current, { opacity: 1, duration: 0.4 });
    });

    // 2. Cinematic Scroll-Driven Pinned Master Timeline
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // --- A. INITIAL LUXURIOUS ENTRANCE TIMELINE ---
      const entranceTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      entranceTl
        .fromTo(
          innerImageRef.current,
          { scale: 1.04, opacity: 0 },
          { scale: 1.00, opacity: 1, duration: 1.5, ease: 'power2.out' }
        )
        .fromTo(
          headingRef.current?.children || [],
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.12 },
          '-=1.2'
        )
        .fromTo(
          supportingRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.6'
        )
        .fromTo(
          ctaRef.current,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          '-=0.5'
        )
        .fromTo(
          footerRowRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.4'
        );

      // --- B. SCROLL-DRIVEN PINNED MASTER TIMELINE (Refined Distance & Timing) ---
      const isDesktop = window.innerWidth >= 1024;
      const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
      const scrollDistance = isDesktop ? '+=110%' : isTablet ? '+=90%' : '+=75%';

      let blurTimeout: NodeJS.Timeout;

      const masterScrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: pinTriggerRef.current,
          start: 'top top',
          end: scrollDistance,
          pin: viewportRef.current,
          pinSpacing: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            // MOTION SOFTENING: Temporary subtle camera motion blur while scrolling
            const velocity = Math.abs(self.getVelocity());
            if (velocity > 60 && innerImageRef.current) {
              const blurAmount = Math.min(1.0, (velocity / 1400) * 1.0);
              gsap.to(innerImageRef.current, {
                filter: `blur(${blurAmount.toFixed(2)}px)`,
                duration: 0.1,
                overwrite: 'auto',
              });

              clearTimeout(blurTimeout);
              blurTimeout = setTimeout(() => {
                if (innerImageRef.current) {
                  gsap.to(innerImageRef.current, {
                    filter: 'blur(0px)',
                    duration: 0.4,
                    ease: 'power2.out',
                    overwrite: 'auto',
                  });
                }
              }, 50);
            }
          },
        },
      });

      // LAYER 1: Background Subtle Camera Parallax & Restrained Scale (1.00 -> 1.05)
      if (innerImageRef.current) {
        masterScrollTl.to(
          innerImageRef.current,
          {
            scale: 1.05,
            yPercent: -4,
            xPercent: -1.2,
            duration: 0.75,
            ease: 'none',
          },
          0
        );
      }

      // Background container subtle recession
      if (backgroundRef.current) {
        masterScrollTl.to(
          backgroundRef.current,
          {
            scale: isDesktop ? 0.96 : 0.97,
            yPercent: isDesktop ? -5 : -3,
            borderRadius: '10px',
            duration: 0.72,
            ease: 'power1.inOut',
          },
          0.06
        );
      }

      // LAYER 2: Overlay darkening
      if (darkCanvasRef.current) {
        masterScrollTl.to(
          darkCanvasRef.current,
          {
            opacity: 0.95,
            duration: 0.65,
            ease: 'power1.inOut',
          },
          0.1
        );
      }

      // LAYER 3: Foreground Text Independent Exit Animations
      if (headingRef.current) {
        masterScrollTl.to(
          headingRef.current,
          {
            y: -60,
            opacity: 0,
            duration: 0.35,
            ease: 'power1.out',
          },
          0
        );
      }

      if (supportingRef.current) {
        masterScrollTl.to(
          supportingRef.current,
          {
            y: -35,
            opacity: 0,
            duration: 0.28,
            ease: 'power1.out',
          },
          0.04
        );
      }

      if (ctaRef.current) {
        masterScrollTl.to(
          ctaRef.current,
          {
            y: -25,
            opacity: 0,
            duration: 0.25,
            ease: 'power1.out',
          },
          0.06
        );
      }

      if (footerRowRef.current) {
        masterScrollTl.to(
          footerRowRef.current,
          {
            y: -18,
            opacity: 0,
            duration: 0.22,
            ease: 'power1.out',
          },
          0
        );
      }

      // TRANSITION MARK: Proprietary ELAN architectural monogram
      if (transitionMarkRef.current) {
        masterScrollTl
          .fromTo(
            transitionMarkRef.current,
            { opacity: 0, scale: 0.85, y: 10 },
            {
              opacity: 0.9,
              scale: 1.0,
              y: 0,
              duration: 0.22,
              ease: 'power2.out',
            },
            0.26
          )
          .to(
            transitionMarkRef.current,
            {
              opacity: 0,
              scale: 1.08,
              y: -8,
              duration: 0.18,
              ease: 'power2.in',
            },
            0.48
          );
      }

      // Smooth Handover to Archive
      if (backgroundRef.current) {
        masterScrollTl.to(
          backgroundRef.current,
          {
            opacity: 0.95,
            duration: 0.2,
            ease: 'power1.out',
          },
          0.72
        );
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  const scrollToNext = () => {
    const nextSection = document.getElementById('cinematic-slideshow');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: window.innerHeight * 1.2, behavior: 'smooth' });
    }
  };

  return (
    <div
      ref={pinTriggerRef}
      id="hero-pin-trigger"
      className="relative w-full bg-[#05080A] text-ivory -mt-20"
    >
      {/* PINNED VIEWPORT STAGE (Always locked to 100vh during the transition) */}
      <section
        ref={viewportRef}
        id="hero-section"
        className="relative w-full h-screen flex flex-col justify-between pt-28 sm:pt-36 lg:pt-40 pb-6 sm:pb-8 overflow-hidden bg-[#05080A] select-none [isolation:isolate]"
      >
        {/* ========================================================================= */}
        {/* LAYER 2: HERO-OVERLAY (Dark canvas revealed as background recedes)       */}
        {/* ========================================================================= */}
        <div
          ref={darkCanvasRef}
          className="hero-overlay absolute inset-0 bg-[#040608] pointer-events-none opacity-0 transition-opacity duration-300 z-0"
        />

        {/* ========================================================================= */}
        {/* LAYER 1: HERO-BACKGROUND (Contains ONLY the visual background image)     */}
        {/* ========================================================================= */}
        <div
          ref={backgroundRef}
          className="hero-background absolute inset-0 w-full h-full z-0 overflow-hidden transform-gpu will-change-transform transition-[border-radius,box-shadow] duration-500 shadow-2xl"
          style={{ transformOrigin: 'center center' }}
        >
          {/* Background image container with subtle camera parallax and motion softening */}
          <div
            ref={innerImageRef}
            className="relative w-full h-full transform-gpu will-change-transform origin-center"
            style={{ transformOrigin: 'center center' }}
          >
            <Image
              src="/images/hero-palace-evening.jpg"
              alt="ELAN EVENTS luxury palace evening celebration"
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-cover object-center contrast-[1.06] saturate-[1.05] brightness-[1.02]"
              style={{ imageRendering: 'auto' }}
            />
          </div>

          {/* Subtle 35mm cinematic film grain texture */}
          <div
            className="absolute inset-0 pointer-events-none z-10 opacity-[0.04] mix-blend-overlay"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }}
          />

          {/* Subtle perimeter cinematic vignette */}
          <div className="absolute inset-0 bg-radial from-transparent via-transparent to-black/40 pointer-events-none z-10" />

          {/* Top gradient for transparent header navigation readability without darkening sky */}
          <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-black/55 via-black/15 to-transparent z-10 pointer-events-none" />

          {/* Subtle dark cinematic gradient overlay, slightly stronger on LEFT side for text contrast */}
          <div className="absolute inset-y-0 left-0 w-full lg:w-[48%] xl:w-[44%] bg-gradient-to-r from-black/80 via-black/35 to-transparent z-10 pointer-events-none" />

          {/* Subtle bottom gradient wash for fluid transition into the dark canvas */}
          <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#040608]/80 via-transparent to-transparent z-10 pointer-events-none" />

          {/* Subtle luxury editorial frame border (becomes visible as image recedes) */}
          <div className="absolute inset-0 border border-white/10 pointer-events-none z-20" />
        </div>

        {/* ========================================================================= */}
        {/* PROPRIETARY ELAN ARCHITECTURAL MONOGRAM TRANSITION MARK                  */}
        {/* ========================================================================= */}
        <div
          ref={transitionMarkRef}
          className="hero-transition-mark absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none opacity-0 select-none flex flex-col items-center justify-center gap-3"
          aria-hidden="true"
        >
          <div className="relative p-2 flex items-center justify-center border border-[#B69A72]/20 bg-[#05080A]/40 backdrop-blur-xs">
            <ElanEmblem size={26} className="text-[#B69A72] drop-shadow-[0_0_12px_rgba(182,154,114,0.35)]" />
          </div>
          <span className="font-sans text-[9px] uppercase tracking-[0.35em] text-[#B69A72]/85 font-medium">
            ELAN
          </span>
        </div>

        {/* ========================================================================= */}
        {/* LAYER 3: HERO-CONTENT (STRICT FOREGROUND LAYER, SEPARATE FROM BACKGROUND) */}
        {/* ========================================================================= */}
        <div
          ref={contentRef}
          className="hero-content relative z-20 w-full my-auto pointer-events-auto mt-6 sm:mt-10 lg:mt-12"
        >
          <Container className="py-2 sm:py-4">
            {/* OCCUPIES APPROXIMATELY LEFT 40-45% OF THE HERO */}
            <div className="w-full max-w-lg lg:max-w-xl flex flex-col items-start text-left">
              {/* REFINED 3-LINE EDITORIAL SERIF HEADLINE */}
              <h1
                ref={headingRef}
                className="hero-title font-serif text-[2.25rem] sm:text-4xl md:text-[3.15rem] lg:text-[3.35rem] xl:text-[3.75rem] font-light uppercase tracking-tight leading-[1.03] text-ivory drop-shadow-md"
              >
                <span className="block whitespace-nowrap">WE CREATE</span>
                <span className="block whitespace-nowrap">MOMENTS WORTH</span>
                <span className="block whitespace-nowrap text-ivory/95">REMEMBERING.</span>
              </h1>

              {/* SUBTLE SUPPORTING TEXT UNDERNEATH HEADLINE */}
              <div ref={supportingRef} className="hero-description mt-5 sm:mt-6">
                <p className="font-sans text-xs sm:text-[13px] md:text-sm font-light text-ivory/80 leading-relaxed max-w-md">
                  Bespoke celebrations, thoughtfully designed and beautifully remembered.
                </p>
              </div>

              {/* REFINED EDITORIAL CTA WITH MUTED BRONZE ACCENT (#B69A72) */}
              <div ref={ctaRef} className="hero-cta mt-6 sm:mt-8">
                <Link
                  href="/events"
                  className="group inline-flex items-center gap-3 font-sans text-xs uppercase tracking-[0.28em] font-medium text-ivory hover:text-[#B69A72] transition-colors duration-300 pb-1 relative cursor-pointer"
                >
                  <span>DISCOVER ELAN</span>
                  <span className="transform transition-transform duration-300 group-hover:translate-x-1.5 text-[#B69A72]">
                    →
                  </span>
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-ivory/25 group-hover:bg-[#B69A72] transition-colors duration-300" />
                </Link>
              </div>
            </div>
          </Container>
        </div>

        {/* ========================================================================= */}
        {/* RESTRAINED EDITORIAL FOOTER ROW                                           */}
        {/* ========================================================================= */}
        <Container className="relative z-20 pt-2 pb-2">
          <div
            ref={footerRowRef}
            className="flex items-center justify-between border-t border-white/10 pt-3 text-xs text-ivory/50"
          >
            {/* BOTTOM-LEFT: ESTABLISHED BADGE */}
            <span className="uppercase tracking-[0.25em] font-sans font-medium text-[10px] text-ivory/50">
              {BRAND_CONFIG.name} — EST. 2012
            </span>

            {/* BOTTOM-RIGHT: SCROLL TO EXPLORE */}
            <button
              onClick={scrollToNext}
              className="group flex items-center gap-2 text-ivory/65 hover:text-[#B69A72] transition-colors duration-300 focus:outline-none cursor-pointer"
              aria-label="Scroll to explore archive showcase"
            >
              <span className="uppercase tracking-[0.25em] font-sans text-[9px] sm:text-[10px] font-medium">
                SCROLL TO EXPLORE
              </span>
              <div className="animate-bounce">
                <Icon name="ArrowDown" size={12} className="text-[#B69A72]" />
              </div>
            </button>
          </div>
        </Container>
      </section>
    </div>
  );
};
