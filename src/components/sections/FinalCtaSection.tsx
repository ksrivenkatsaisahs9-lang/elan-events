'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const FinalCtaSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const ctaGroupRef = useRef<HTMLDivElement>(null);
  const signatureRef = useRef<HTMLDivElement>(null);

  const [isReducedMotion, setRM] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setRM(mq.matches);
    const handler = (e: MediaQueryListEvent) => setRM(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Entrance reveal timeline
  useEffect(() => {
    if (!sectionRef.current) return;
    const elements = [
      headlineRef.current,
      copyRef.current,
      ctaGroupRef.current,
      signatureRef.current,
    ].filter(Boolean) as HTMLElement[];

    if (isReducedMotion) {
      gsap.set(elements, { opacity: 1, y: 0 });
      return;
    }

    gsap.set(elements, { opacity: 0, y: 20 });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      tl.to(headlineRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
      })
        .to(
          copyRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
          },
          '-=0.45'
        )
        .to(
          ctaGroupRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
          },
          '-=0.4'
        )
        .to(
          signatureRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power2.out',
          },
          '-=0.35'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [isReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="final-cta-section"
      className="relative w-full text-ink py-20 sm:py-28 lg:py-32 overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 95% 75% at 50% 35%, #C2A780 0%, #B69A72 65%, #A88B63 100%)',
      }}
    >
      {/* SUBTLE ARCHITECTURAL OVERLAY TEXTURE */}
      <div className="absolute inset-0 bg-ink/[0.025] mix-blend-multiply pointer-events-none" />

      {/* FAINT WATERMARK */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
        <span className="font-serif text-[22vw] font-normal uppercase tracking-tighter text-ink/[0.022] leading-none">
          ELAN
        </span>
      </div>

      <Container className="relative z-10 text-center max-w-4xl mx-auto">
        {/* EDITORIAL ALL-CAPS SERIF HEADING */}
        <h2
          ref={headlineRef}
          className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[3.75rem] font-normal uppercase tracking-tight leading-[1.12] text-ink mb-4 sm:mb-5 select-none"
        >
          YOUR VISION. OUR EXPERTISE. <br className="hidden sm:block" />
          ONE UNFORGETTABLE EVENT.
        </h2>

        {/* SUPPORTING COPY WITH ENHANCED CONTRAST */}
        <p
          ref={copyRef}
          className="body-base text-ink/95 max-w-xl mx-auto mb-8 sm:mb-9 font-light leading-relaxed text-base sm:text-lg"
        >
          Stop imagining the perfect event. Start building it with a team that knows how.
        </p>

        {/* CTA ACTIONS WITH CLEAR HIERARCHY */}
        <div
          ref={ctaGroupRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8"
        >
          {/* PRIMARY CTA */}
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2.5 bg-ink text-ivory px-7 py-3.5 rounded-[2px] font-sans text-xs font-medium tracking-[0.2em] uppercase hover:bg-ink/90 transition-all duration-300 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            <span>START PLANNING</span>
            <Icon
              name="ArrowRight"
              size={14}
              strokeWidth={1.75}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          {/* SECONDARY CTA (Refined Editorial Text Link) */}
          <Link
            href="/contact"
            className="group inline-flex items-center gap-1.5 font-sans text-xs font-medium tracking-[0.22em] uppercase text-ink transition-colors duration-300 focus:outline-none relative py-1"
          >
            <span className="relative">
              TALK TO US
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

        {/* SUBTLE BRAND SIGNATURE */}
        <div ref={signatureRef} className="mt-12 sm:mt-16 text-center">
          <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-ink/45 select-none">
            ELAN EVENTS — EST. 2012
          </span>
        </div>
      </Container>
    </section>
  );
};
