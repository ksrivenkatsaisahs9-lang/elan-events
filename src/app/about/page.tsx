'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { AppImage } from '@/components/ui/AppImage';
import { Icon } from '@/components/ui/Icon';
import { FadeUp } from '@/components/animations/FadeUp';
import { NumberCounter } from '@/components/animations/NumberCounter';
import { cn } from '@/lib/utils';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroEyebrowRef = useRef<HTMLDivElement>(null);
  const heroHeadlineRef = useRef<HTMLHeadingElement>(null);
  const heroCopyRef = useRef<HTMLParagraphElement>(null);
  const heroVisualRef = useRef<HTMLDivElement>(null);

  // Active state for philosophy principles (default to 0 for editorial hierarchy)
  const [activePrinciple, setActivePrinciple] = useState<number>(0);
  const [activeDest, setActiveDest] = useState<number>(0);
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
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.5 }
      )
        .fromTo(
          heroHeadlineRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.35'
        )
        .fromTo(
          heroCopyRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.45'
        )
        .fromTo(
          heroVisualRef.current,
          { opacity: 0, scale: 0.98, y: 18 },
          { opacity: 1, scale: 1, y: 0, duration: 0.8 },
          '-=0.5'
        );
    }, heroRef);

    return () => ctx.revert();
  }, [isReducedMotion]);

  const principles = [
    {
      num: '01',
      title: 'INTENTIONAL',
      subtitle: 'Purpose in Every Element',
      desc: 'Every decision has a reason, from the initial acoustic calibration to the final tabletop lighting note. Nothing is left to coincidence or convention.',
    },
    {
      num: '02',
      title: 'SEAMLESS',
      subtitle: 'Invisible Execution',
      desc: 'The technical complexity, logistical rigor, and contingency protocols stay strictly behind the scenes so the experience feels effortless for you and your guests.',
    },
    {
      num: '03',
      title: 'DISTINCTIVE',
      subtitle: 'Sovereign Identity',
      desc: 'No two celebrations should ever feel interchangeable. The client narrative, architecture of the venue, and cultural atmosphere dictate every creative choice.',
    },
  ];

  const approaches = [
    {
      step: '01',
      title: 'LISTEN',
      desc: 'We begin by understanding the people, purpose and feeling behind the event.',
    },
    {
      step: '02',
      title: 'SHAPE',
      desc: 'We turn the idea into a clear creative direction, from atmosphere to visual language.',
    },
    {
      step: '03',
      title: 'PLAN',
      desc: 'We build the production strategy, logistics and details behind the scenes.',
    },
    {
      step: '04',
      title: 'PRODUCE',
      desc: 'We bring every element together and execute the experience with precision.',
    },
  ];

  const destinations = [
    {
      city: 'LONDON',
      descriptor: 'Private celebrations · Corporate productions · Editorial events',
      details: 'Flagship production studio managing historic Mayfair galas, private country estates, and Mediterranean logistics.',
    },
    {
      city: 'ZURICH',
      descriptor: 'Private gatherings · Executive experiences · Alpine estates',
      details: 'Precision execution, high-security protocol, and secluded alpine chalet transformations across Central Europe.',
    },
    {
      city: 'TOKYO',
      descriptor: 'Destination productions · Cultural hospitality · Spatial design',
      details: 'Contemporary spatial lighting, Kyoto heritage sanctuaries, and immersive artist performances.',
    },
    {
      city: 'MUMBAI',
      descriptor: 'Private celebrations · Large-scale productions · Heritage palaces',
      details: 'Multi-day palace productions, coastal island infrastructure, and high-impact keynote staging.',
    },
  ];

  return (
    <main className="w-full bg-ivory text-ink pt-24 sm:pt-28 lg:pt-32 overflow-hidden">
      {/* 1. HERO — ASYMMETRIC FIRST VIEWPORT ANCHOR */}
      <section ref={heroRef} className="w-full pb-14 sm:pb-18 lg:pb-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* TEXT COLUMN (7 cols) */}
            <div className="lg:col-span-7">
              <div ref={heroEyebrowRef}>
                <Eyebrow className="tracking-[0.25em] mb-2">ABOUT ELAN</Eyebrow>
              </div>

              <h1
                ref={heroHeadlineRef}
                className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-[4rem] font-light uppercase tracking-tight leading-[1.08] text-ink mb-5"
              >
                THE ART OF THE <br />
                EXTRAORDINARY <br />
                EVENT.
              </h1>

              <p
                ref={heroCopyRef}
                className="body-lg text-muted-charcoal max-w-xl font-light leading-relaxed text-base sm:text-lg mb-6"
              >
                ELAN creates celebrations, experiences and productions where every detail has
                purpose — and every moment feels effortless.
              </p>

              <div className="flex items-center gap-6 pt-2 border-t border-border-subtle/50 text-xs font-mono uppercase tracking-[0.2em] text-[#B69A72]">
                <span>EST. 2012</span>
                <span className="text-border-subtle">•</span>
                <span>GLOBAL DESTINATIONS</span>
              </div>
            </div>

            {/* HERO CINEMATIC ANCHOR (5 cols) */}
            <div className="lg:col-span-5">
              <div
                ref={heroVisualRef}
                className="relative w-full h-[320px] sm:h-[400px] lg:h-[480px] rounded-[8px] overflow-hidden shadow-xs border border-border-subtle/60 group"
              >
                <AppImage
                  src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1800&auto=format&fit=crop"
                  alt="Architectural luxury event setting by ELAN"
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-ink/10 pointer-events-none" />
                <div className="absolute bottom-4 right-4 bg-ink/70 backdrop-blur-md px-3 py-1.5 rounded-[2px] border border-ivory/10">
                  <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-ivory/90">
                    SPATIAL ARCHITECTURE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. OUR STORY — CONCISE COPY & ASYMMETRIC COMPOSITION */}
      <section className="w-full py-14 sm:py-18 lg:py-20 border-t border-border-subtle/50 bg-[#FAF9F5]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* ASYMMETRIC IMAGE (5 cols) */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <FadeUp>
                <div className="relative w-full h-[340px] sm:h-[420px] rounded-[8px] overflow-hidden shadow-xs border border-border-subtle/60">
                  <AppImage
                    src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop"
                    alt="ELAN event curation and styling"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-ink/10 pointer-events-none" />
                </div>
              </FadeUp>
            </div>

            {/* TEXT NARRATIVE (7 cols) */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <FadeUp delay={0.15}>
                <Eyebrow className="tracking-[0.25em] mb-2">OUR STORY</Eyebrow>
                <Heading
                  level={2}
                  display="h2"
                  className="text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-ink mb-5"
                >
                  ELAN IS WHERE <br />
                  IDEAS BECOME <br />
                  EXPERIENCES.
                </Heading>

                <p className="body-base text-muted-charcoal font-light leading-relaxed mb-5">
                  Founded with architectural discipline and a devotion to sensory storytelling,
                  ELAN was established on a single premise: an extraordinary night is never an
                  accident of fortune, but the deliberate alignment of vision, space, and execution.
                </p>

                <p className="body-base text-ink font-light leading-relaxed mb-6">
                  We unite <span className="font-medium text-ink">creative direction</span>,{' '}
                  <span className="font-medium text-ink">event design</span>,{' '}
                  <span className="font-medium text-ink">production</span>,{' '}
                  <span className="font-medium text-ink">hospitality</span>, and{' '}
                  <span className="font-medium text-ink">global execution</span> into one seamless
                  practice.
                </p>

                <div className="grid grid-cols-2 gap-6 pt-5 border-t border-border-subtle/50">
                  <div>
                    <span className="font-serif text-2xl text-ink font-light block">2012</span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#B69A72]">
                      STUDIO FOUNDED
                    </span>
                  </div>
                  <div>
                    <span className="font-serif text-2xl text-ink font-light block">WORLDWIDE</span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#B69A72]">
                      PRODUCTION REACH
                    </span>
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. WHAT WE BELIEVE — EDITORIAL MANIFESTO HIERARCHY */}
      <section className="w-full py-14 sm:py-18 lg:py-22 border-t border-border-subtle/50 bg-ivory">
        <Container>
          <FadeUp>
            <div className="max-w-3xl mb-10 sm:mb-14">
              <Eyebrow className="tracking-[0.25em] mb-2">WHAT WE BELIEVE</Eyebrow>
              <Heading
                level={2}
                display="h2"
                className="text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-ink mb-3"
              >
                THE DETAILS <br />
                DEFINE THE EXPERIENCE.
              </Heading>
              <p className="body-base text-muted-charcoal font-light leading-relaxed">
                Three foundational convictions that govern every concept we build.
              </p>
            </div>
          </FadeUp>

          {/* EDITORIAL MANIFESTO LIST */}
          <div className="divide-y divide-border-subtle/60 border-t border-b border-border-subtle/60">
            {principles.map((item, idx) => {
              const isActive = activePrinciple === idx;

              return (
                <div
                  key={item.num}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActivePrinciple(idx)}
                  onFocus={() => setActivePrinciple(idx)}
                  onMouseEnter={() => setActivePrinciple(idx)}
                  className={cn(
                    'py-6 sm:py-8 transition-all duration-350 cursor-pointer focus:outline-none relative group',
                    isActive ? 'opacity-100' : 'opacity-50 hover:opacity-85'
                  )}
                >
                  {/* Left Active Accent Indicator */}
                  <div
                    className={cn(
                      'absolute left-0 top-0 bottom-0 w-[3px] bg-[#B69A72] transition-all duration-350',
                      isActive ? 'opacity-100' : 'opacity-0'
                    )}
                  />

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline pl-4 sm:pl-6">
                    <div className="lg:col-span-1">
                      <span className="font-mono text-sm text-[#B69A72] font-medium tracking-widest">
                        {item.num}
                      </span>
                    </div>

                    <div className="lg:col-span-4">
                      <h3 className="font-serif text-2xl sm:text-3xl uppercase tracking-tight text-ink group-hover:text-[#B69A72] transition-colors duration-300">
                        {item.title}
                      </h3>
                      <span className="font-sans text-[11px] uppercase tracking-wider text-muted-charcoal font-light block mt-0.5">
                        {item.subtitle}
                      </span>
                    </div>

                    <div className="lg:col-span-7">
                      <p className="body-base text-muted-charcoal font-light leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 4. ELAN AT A GLANCE — INTEGRATED EDITORIAL STATS */}
      <section className="w-full py-12 sm:py-16 lg:py-18 border-t border-border-subtle/50 bg-[#F7F6F2]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#B69A72] block mb-2">
                AT A GLANCE
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl uppercase tracking-tight text-ink leading-tight">
                A DECADE OF DELIBERATE SCALE.
              </h3>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
              <div className="border-l border-border-subtle/60 pl-4 sm:pl-6">
                <span className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-ink block mb-1">
                  <NumberCounter end={500} suffix="+" duration={2} />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B69A72] font-medium">
                  EVENTS CREATED
                </span>
              </div>

              <div className="border-l border-border-subtle/60 pl-4 sm:pl-6">
                <span className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-ink block mb-1">
                  <NumberCounter end={10} suffix="+" duration={2} />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B69A72] font-medium">
                  YEARS EXPERIENCE
                </span>
              </div>

              <div className="border-l border-border-subtle/60 pl-4 sm:pl-6">
                <span className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-ink block mb-1">
                  <NumberCounter end={150} suffix="+" duration={2} />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B69A72] font-medium">
                  DESTINATIONS
                </span>
              </div>

              <div className="border-l border-border-subtle/60 pl-4 sm:pl-6">
                <span className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-ink block mb-1">
                  <NumberCounter end={25} suffix="+" duration={2} />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B69A72] font-medium">
                  GLOBAL AWARDS
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. OUR APPROACH — CALM PROGRESSION */}
      <section className="w-full py-14 sm:py-18 lg:py-20 border-t border-border-subtle/50 bg-ivory">
        <Container>
          <FadeUp>
            <div className="max-w-3xl mb-10 sm:mb-14">
              <Eyebrow className="tracking-[0.25em] mb-2">OUR APPROACH</Eyebrow>
              <Heading
                level={2}
                display="h2"
                className="text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-ink mb-3"
              >
                HOW WE TURN A VISION <br />
                INTO AN EXPERIENCE.
              </Heading>
              <p className="body-base text-muted-charcoal font-light leading-relaxed">
                A calm, deliberate four-stage progression executed with absolute discipline.
              </p>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {approaches.map((item) => (
              <div
                key={item.step}
                className="p-6 sm:p-7 bg-[#FAF9F5] rounded-[3px] border border-border-subtle/50 flex flex-col justify-between min-h-[200px] hover:border-[#B69A72]/40 transition-colors duration-300"
              >
                <div>
                  <span className="font-mono text-xs text-[#B69A72] font-medium tracking-widest block mb-2.5">
                    {item.step} —
                  </span>
                  <h3 className="font-serif text-xl uppercase tracking-tight text-ink mb-2">
                    {item.title}
                  </h3>
                  <p className="body-xs text-muted-charcoal font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-border-subtle/40">
                  <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#B69A72]">
                    STAGE {item.step}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. THE ELAN STANDARD — SIGNATURE SECTION */}
      <section className="w-full py-16 sm:py-22 lg:py-26 bg-ink text-ivory border-t border-ivory/10 relative overflow-hidden">
        {/* Subtle Background Watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
          <span className="font-serif text-[22vw] font-light uppercase tracking-tighter text-ivory/[0.02] leading-none">
            ELAN
          </span>
        </div>

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* TYPOGRAPHIC STATEMENT (7 cols) */}
            <div className="lg:col-span-7">
              <FadeUp>
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#B69A72] block mb-3">
                  THE ELAN STANDARD
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light uppercase tracking-tight leading-[1.08] text-ivory mb-6">
                  EVERY EVENT <br />
                  DESERVES <br />
                  INTENTION.
                </h2>
                <div className="space-y-4 body-base text-ivory/80 font-light leading-relaxed max-w-xl">
                  <p>
                    We hold every production to the highest standards of architectural precision,
                    absolute client discretion, and flawless temporal pacing.
                  </p>
                  <p>
                    From acoustic frequency tuning and custom lighting palettes to dedicated VIP
                    handlers and multi-layer redundancy, we manage the invisible layers so you
                    experience pure ease.
                  </p>
                </div>
              </FadeUp>
            </div>

            {/* SUPPORTING VISUAL (5 cols) */}
            <div className="lg:col-span-5">
              <FadeUp delay={0.2}>
                <div className="relative w-full h-[320px] sm:h-[400px] rounded-[6px] overflow-hidden border border-ivory/15 shadow-xs">
                  <AppImage
                    src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1200&auto=format&fit=crop"
                    alt="ELAN tablescape craftsmanship and lighting detail"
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

      {/* 7. DESTINATION CAPABILITIES — REFINED MEANING & INTERACTION */}
      <section className="w-full py-14 sm:py-18 lg:py-20 border-t border-border-subtle/50 bg-ivory">
        <Container>
          <FadeUp>
            <div className="max-w-3xl mb-10 sm:mb-12">
              <Eyebrow className="tracking-[0.25em] mb-2">DESTINATION CAPABILITIES</Eyebrow>
              <Heading
                level={2}
                display="h2"
                className="text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-ink mb-3"
              >
                FROM PRIVATE DESTINATIONS <br />
                TO GLOBAL PRODUCTIONS.
              </Heading>
              <p className="body-base text-muted-charcoal font-light leading-relaxed">
                Global hospitality infrastructure and trusted vendor alliances enabling flawless
                execution worldwide.
              </p>
            </div>
          </FadeUp>

          {/* DESTINATION LIST */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {destinations.map((dest, idx) => {
              const isHovered = activeDest === idx;

              return (
                <div
                  key={dest.city}
                  role="article"
                  tabIndex={0}
                  onMouseEnter={() => setActiveDest(idx)}
                  onFocus={() => setActiveDest(idx)}
                  className="p-6 sm:p-8 bg-[#FAF9F5] border border-border-subtle/60 rounded-[3px] transition-all duration-300 group focus:outline-none"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-serif text-2xl sm:text-3xl font-light uppercase tracking-tight text-ink group-hover:text-[#B69A72] transition-colors duration-300">
                      {dest.city}
                    </h3>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#B69A72]">
                      CAPABILITY
                    </span>
                  </div>

                  <span className="font-sans text-xs uppercase tracking-wider font-medium text-ink/75 block mb-2">
                    {dest.descriptor}
                  </span>

                  <p className="body-xs text-muted-charcoal font-light leading-relaxed">
                    {dest.details}
                  </p>

                  <div className="mt-4 pt-3 border-t border-border-subtle/40 flex items-center gap-1.5 text-xs font-medium text-[#B69A72]">
                    <span>INQUIRE FOR DESTINATION</span>
                    <Icon
                      name="ArrowRight"
                      size={12}
                      className={cn(
                        'transition-transform duration-300',
                        isHovered ? 'translate-x-1' : ''
                      )}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 8. VISUAL STORY SEQUENCE — DOCUMENTARY IDENTITY */}
      <section className="w-full py-14 sm:py-18 border-t border-border-subtle/50 bg-[#F6F5F0]">
        <Container>
          <FadeUp>
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
              <Eyebrow className="tracking-[0.25em]">CRAFT & ATMOSPHERE</Eyebrow>
              <h2 className="font-serif text-2xl sm:text-3xl uppercase tracking-tight text-ink mt-1">
                A VISUAL STORY
              </h2>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative h-[300px] sm:h-[360px] rounded-[4px] overflow-hidden border border-border-subtle/50 group">
              <AppImage
                src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1000&auto=format&fit=crop"
                alt="Spatial Scenography"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-ink/15" />
              <div className="absolute bottom-4 left-4 right-4 text-ivory">
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] block text-[#B69A72] mb-0.5">
                  01 — SPATIAL SCENOGRAPHY
                </span>
                <span className="font-serif text-base font-light block">
                  Historic Palazzo Atmosphere
                </span>
              </div>
            </div>

            <div className="relative h-[300px] sm:h-[360px] rounded-[4px] overflow-hidden border border-border-subtle/50 group">
              <AppImage
                src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1000&auto=format&fit=crop"
                alt="Precision Hospitality & Craftsmanship"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-ink/15" />
              <div className="absolute bottom-4 left-4 right-4 text-ivory">
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] block text-[#B69A72] mb-0.5">
                  02 — ARTISANAL DETAIL
                </span>
                <span className="font-serif text-base font-light block">
                  Curated Tabletop Scenics
                </span>
              </div>
            </div>

            <div className="relative h-[300px] sm:h-[360px] rounded-[4px] overflow-hidden border border-border-subtle/50 group">
              <AppImage
                src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1000&auto=format&fit=crop"
                alt="Live Atmosphere & Evening Luminosity"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-ink/15" />
              <div className="absolute bottom-4 left-4 right-4 text-ivory">
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] block text-[#B69A72] mb-0.5">
                  03 — LIVE RESONANCE
                </span>
                <span className="font-serif text-base font-light block">
                  Evening Light & Performance
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 9. REFINED ABOUT CLOSING STATEMENT & CTA */}
      <section
        className="w-full text-ink py-18 sm:py-24 lg:py-28 border-t border-border-subtle/50 relative overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 95% 75% at 50% 35%, #C2A780 0%, #B69A72 65%, #A88B63 100%)',
        }}
      >
        <div className="absolute inset-0 bg-ink/[0.025] mix-blend-multiply pointer-events-none" />

        <Container className="relative z-10 text-center max-w-3xl mx-auto">
          <FadeUp>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.5rem] font-normal uppercase tracking-tight leading-[1.1] text-ink mb-4">
              LET&apos;S CREATE <br />
              SOMETHING DISTINCTIVE.
            </h2>

            <p className="body-base text-ink/90 max-w-xl mx-auto mb-8 font-light leading-relaxed text-base sm:text-lg">
              Tell us what you&apos;re imagining. We&apos;ll help shape it into an experience worth
              remembering.
            </p>

            <div className="flex justify-center">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 bg-ink text-ivory px-8 py-4 rounded-[2px] font-sans text-xs font-medium tracking-[0.2em] uppercase hover:bg-ink/90 transition-all duration-300 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                <span>START A CONVERSATION</span>
                <Icon
                  name="ArrowRight"
                  size={14}
                  strokeWidth={1.75}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="mt-12 sm:mt-14">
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
