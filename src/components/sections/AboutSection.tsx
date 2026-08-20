'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { LinkArrow } from '@/components/ui/LinkArrow';
import { AppImage } from '@/components/ui/AppImage';
import { FadeUp } from '@/components/animations/FadeUp';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { StaggerChildren, StaggerItem } from '@/components/animations/StaggerChildren';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const AboutSection: React.FC = () => {
  const stats = [
    { target: 500, suffix: '+', label: 'EVENTS CREATED', delay: 0, duration: 2.0 },
    { target: 10, suffix: '+', label: 'YEARS OF EXPERIENCE', delay: 0.12, duration: 1.8 },
    { target: 150, suffix: '+', label: 'DESTINATIONS', delay: 0.24, duration: 2.0 },
    { target: 25, suffix: '+', label: 'AWARDS & RECOGNITIONS', delay: 0.36, duration: 1.8 },
  ];

  const statsSectionRef = useRef<HTMLDivElement>(null);
  const numRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Why ELAN reveal refs
  const whyElanRef = useRef<HTMLDivElement>(null);
  const whyEyebrowRef = useRef<HTMLDivElement>(null);
  const whyHeadingRef = useRef<HTMLHeadingElement>(null);
  const principlesRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Stats count-up animation
    if (statsSectionRef.current) {
      if (prefersReducedMotion) {
        numRefs.current.forEach((el, idx) => {
          if (el) el.textContent = `${stats[idx].target}${stats[idx].suffix}`;
        });
      } else {
        ScrollTrigger.create({
          trigger: statsSectionRef.current,
          start: 'top 80%',
          once: true,
          onEnter: () => {
            stats.forEach((stat, idx) => {
              const el = numRefs.current[idx];
              if (!el) return;

              const proxy = { val: 0 };
              gsap.to(proxy, {
                val: stat.target,
                duration: stat.duration,
                delay: stat.delay,
                ease: 'power2.out',
                onUpdate: () => {
                  el.textContent = `${Math.round(proxy.val)}${stat.suffix}`;
                },
                onComplete: () => {
                  el.textContent = `${stat.target}${stat.suffix}`;
                },
              });
            });
          },
        });
      }
    }

    // 2. Why ELAN sequential scroll reveal
    if (whyElanRef.current) {
      if (prefersReducedMotion) {
        if (whyEyebrowRef.current) gsap.set(whyEyebrowRef.current, { opacity: 1, y: 0 });
        if (whyHeadingRef.current) gsap.set(whyHeadingRef.current, { opacity: 1, y: 0 });
        principlesRef.current.forEach((el) => {
          if (el) gsap.set(el, { opacity: 1, y: 0 });
        });
      } else {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: whyElanRef.current,
            start: 'top 84%',
            once: true,
          },
        });

        tl.fromTo(
          whyEyebrowRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
        )
        .fromTo(
          whyHeadingRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
          '-=0.4'
        )
        .fromTo(
          principlesRef.current.filter(Boolean),
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.14, ease: 'power2.out' },
          '-=0.45'
        );
      }
    }

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === statsSectionRef.current || st.trigger === whyElanRef.current) {
          st.kill();
        }
      });
    };
  }, [stats]);

  const principles = [
    {
      num: '01',
      title: 'INTENTIONAL',
      description: 'Every element is considered, from the first idea to the final moment.',
    },
    {
      num: '02',
      title: 'SEAMLESS',
      description: 'We manage the complexity behind the scenes so the experience feels effortless.',
    },
    {
      num: '03',
      title: 'DISTINCTIVE',
      description: 'No two events should feel the same. Your story shapes every decision.',
    },
  ];

  return (
    <section id="next-section" className="w-full bg-ivory text-ink pt-10 sm:pt-12 lg:pt-14 pb-6 sm:pb-7 lg:pb-8 border-t border-border-subtle/50">
      <Container className="space-y-8 sm:space-y-10 lg:space-y-12">
        {/* PART 1: BRAND STORY + EDITORIAL PHOTO SPLIT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-center">
          {/* LEFT STORY CONTENT (45% DESKTOP) */}
          <div className="lg:col-span-5">
            <FadeUp>
              <div className="max-w-xl">
                <Eyebrow className="text-accent-cyan tracking-[0.25em] mb-4">About Elan</Eyebrow>
                <Heading level={2} display="h1" className="uppercase tracking-tight text-ink mb-6 font-serif leading-[1.04]">
                  THE ART OF THE <br className="hidden sm:block" />
                  EXTRAORDINARY <br className="hidden sm:block" />
                  EVENT.
                </Heading>

                <p className="body-base text-muted-charcoal font-light leading-relaxed mb-8 max-w-lg">
                  ELAN crafts bespoke celebrations, immersive experiences, and architectural productions where every intentional detail has purpose — and every moment unfolds with effortless distinction.
                </p>

                <LinkArrow href="/about" className="text-xs sm:text-sm font-medium tracking-[0.2em] uppercase">
                  DISCOVER ELAN
                </LinkArrow>
              </div>
            </FadeUp>
          </div>

          {/* RIGHT EDITORIAL IMAGE (55% DESKTOP) */}
          <div className="lg:col-span-7">
            <ImageReveal delay={0.2} className="w-full">
              <div className="group relative w-full overflow-hidden rounded-[5px]">
                <AppImage
                  src="/images/about-elan-production.jpg"
                  alt="ELAN architectural event venue and bespoke dining production preparation"
                  aspectRatio="landscape"
                  className="rounded-[5px] transition-transform duration-700 ease-out group-hover:scale-105"
                  containerClassName="rounded-[5px]"
                />
              </div>
              <div className="mt-3.5 flex items-center justify-between text-muted-charcoal">
                <span className="font-sans text-[11px] font-medium uppercase tracking-widest text-ink/60">
                  CRAFTED WITH INTENTION
                </span>
                <span className="font-sans text-[11px] uppercase tracking-widest text-ink/30 font-mono">
                  01 / ABOUT
                </span>
              </div>
            </ImageReveal>
          </div>
        </div>

        {/* PART 2: PROOF THROUGH NUMBERS (INTEGRATED EDITORIAL ROW WITH SMOOTH COUNT-UP) */}
        <FadeUp delay={0.2}>
          <div ref={statsSectionRef} className="pt-6 sm:pt-8 border-t border-border-subtle/60">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="lg:border-r lg:border-border-subtle/40 lg:last:border-r-0 lg:pr-8"
                >
                  <span
                    ref={(el) => {
                      numRefs.current[idx] = el;
                    }}
                    className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-ink block mb-2 tracking-tight tabular-nums"
                  >
                    0{stat.suffix}
                  </span>
                  <span className="font-sans text-xs uppercase tracking-widest font-medium text-muted-charcoal">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>

        {/* PART 3: WHY ELAN / THREE PRINCIPLES (COMPACT EDITORIAL MANIFESTO WITH GSAP REVEAL & MICRO-HOVER) */}
        <div ref={whyElanRef} className="pt-6 sm:pt-7 border-t border-border-subtle/60">
          <div className="max-w-2xl mb-5 sm:mb-6">
            <div ref={whyEyebrowRef}>
              <Eyebrow className="text-accent-cyan tracking-[0.25em] mb-2.5">Why Elan</Eyebrow>
            </div>
            <h2
              ref={whyHeadingRef}
              className="heading-2 uppercase tracking-tight text-ink font-serif text-2xl sm:text-3xl lg:text-4xl font-normal"
            >
              DETAILS MATTER. <br className="hidden sm:block" />
              THE EXPERIENCE MATTERS MORE.
            </h2>
          </div>

          <div className="group/principles grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {principles.map((item, idx) => (
              <div
                key={item.num}
                ref={(el) => {
                  principlesRef.current[idx] = el;
                }}
                className="group/principle h-full flex flex-col justify-between md:border-r md:border-border-subtle/40 md:last:border-r-0 md:pr-6 lg:pr-8 xl:pr-10 transition-opacity duration-300 group-hover/principles:opacity-50 hover:!opacity-100 cursor-default"
              >
                <div>
                  <div className="mb-2 sm:mb-2.5">
                    <span className="font-sans text-xs uppercase tracking-widest text-accent-cyan font-semibold block transition-colors duration-300 group-hover/principle:text-accent-cyan-hover">
                      {item.num} — {item.title}
                    </span>
                    {/* Subtle expanding bronze hairline on hover */}
                    <span className="block h-[1px] w-0 bg-[#B69A72] transition-all duration-300 ease-out group-hover/principle:w-8 mt-1.5" />
                  </div>
                  <p className="body-sm text-muted-charcoal font-light leading-relaxed transition-colors duration-300 group-hover/principle:text-ink/85">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
