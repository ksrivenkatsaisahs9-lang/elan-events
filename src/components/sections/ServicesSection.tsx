'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Icon } from '@/components/ui/Icon';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const ServicesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const serviceCardsRef = useRef<(HTMLAnchorElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  const services = [
    {
      num: '01',
      title: 'WEDDING PLANNING',
      slug: 'weddings',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
      description: 'A ceremony of restraint and beauty, designed around the people and moments that matter.',
    },
    {
      num: '02',
      title: 'CORPORATE EVENTS',
      slug: 'corporate',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop',
      description: 'Sharp, precise and effective experiences designed to bring people together and leave a lasting impression.',
    },
    {
      num: '03',
      title: 'PRIVATE PARTIES',
      slug: 'private',
      image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1200&auto=format&fit=crop',
      description: 'Intimate affairs with a distinct character, carefully shaped around your vision and your guests.',
    },
    {
      num: '04',
      title: 'CONCERTS & ARTIST MANAGEMENT',
      slug: 'concerts',
      image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop',
      description: 'Sound, light and talent handled with authority, from first cue to final applause.',
    },
  ];

  // GSAP Entrance Animation
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setIsReducedMotion(prefersReducedMotion);

    if (!sectionRef.current) return;

    if (prefersReducedMotion) {
      if (eyebrowRef.current) gsap.set(eyebrowRef.current, { opacity: 1, y: 0 });
      if (headingRef.current) gsap.set(headingRef.current, { opacity: 1, y: 0 });
      if (paragraphRef.current) gsap.set(paragraphRef.current, { opacity: 1, y: 0 });
      serviceCardsRef.current.forEach((el) => {
        if (el) gsap.set(el, { opacity: 1, y: 0 });
      });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
      )
      .fromTo(
        headingRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
        '-=0.4'
      )
      .fromTo(
        paragraphRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
        '-=0.5'
      )
      .fromTo(
        serviceCardsRef.current.filter(Boolean),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.75, stagger: 0.12, ease: 'power2.out' },
        '-=0.4'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // MOBILE SCROLL-DRIVEN ACTIVATION (NO TAP REQUIRED)
  useEffect(() => {
    const checkViewport = () => {
      setIsMobileViewport(window.innerWidth < 1024);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);

    if (window.innerWidth >= 1024) {
      return () => window.removeEventListener('resize', checkViewport);
    }

    const cards = serviceCardsRef.current.filter(Boolean) as HTMLAnchorElement[];
    if (cards.length === 0) return () => window.removeEventListener('resize', checkViewport);

    const triggers: ScrollTrigger[] = [];

    cards.forEach((card, idx) => {
      const st = ScrollTrigger.create({
        trigger: card,
        start: 'top 65%',
        end: 'bottom 35%',
        onEnter: () => setActiveIndex(idx),
        onEnterBack: () => setActiveIndex(idx),
      });
      triggers.push(st);
    });

    return () => {
      window.removeEventListener('resize', checkViewport);
      triggers.forEach((st) => st.kill());
    };
  }, []);

  const handleMouseEnter = (idx: number) => {
    if (!isMobileViewport) {
      setActiveIndex(idx);
    }
  };

  const handleMouseLeave = () => {
    if (!isMobileViewport) {
      setActiveIndex(null);
    }
  };

  const handleFocus = (idx: number) => {
    setActiveIndex(idx);
  };

  const handleBlur = () => {
    if (!isMobileViewport) {
      setActiveIndex(null);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="services-section"
      className="w-full bg-ivory text-ink pt-12 sm:pt-14 lg:pt-16 pb-20 sm:pb-28 lg:pb-36 border-t border-border-subtle/50 relative overflow-visible"
    >
      <Container>
        {/* HEADER SPLIT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-end mb-12 sm:mb-16">
          <div>
            <div ref={eyebrowRef}>
              <Eyebrow className="text-accent-cyan tracking-[0.25em] mb-2.5">Services</Eyebrow>
            </div>
            <h2
              ref={headingRef}
              className="heading-2 uppercase tracking-tight text-ink font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.06]"
            >
              EVERY OCCASION <br className="hidden sm:block" />
              HANDLED <br className="hidden sm:block" />
              WITH QUIET MASTERY
            </h2>
          </div>
          <div>
            <p
              ref={paragraphRef}
              className="body-base text-muted-charcoal font-light leading-relaxed max-w-lg lg:ml-auto"
            >
              From intimate celebrations to large-scale productions, we bring the same precision, creativity and calm control to every occasion.
            </p>
          </div>
        </div>

        {/* 4-COLUMN EDITORIAL SERVICES GRID (EXPANDING INDIVIDUAL SERVICE COLUMNS) */}
        <div
          onMouseLeave={handleMouseLeave}
          className="group/services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 xl:gap-8 items-start relative"
        >
          {services.map((item, idx) => {
            const isActive = activeIndex === idx;

            return (
              <Link
                key={item.num}
                ref={(el) => {
                  serviceCardsRef.current[idx] = el;
                }}
                href={`/services#${item.slug}`}
                onMouseEnter={() => handleMouseEnter(idx)}
                onFocus={() => handleFocus(idx)}
                onBlur={handleBlur}
                className={`group relative h-full flex flex-col justify-between pt-4 pb-6 md:pb-0 lg:py-3 lg:px-4 xl:px-5 border-b border-border-subtle/40 md:border-b-0 lg:first:pl-0 transition-opacity duration-300 ${
                  activeIndex !== null && !isActive ? 'opacity-55' : 'opacity-100'
                } cursor-pointer focus:outline-none`}
              >
                <div>
                  {/* TOP EXPANDING HAIRLINE & NUMBERING */}
                  <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-border-subtle/30 relative">
                    <span
                      className={`font-mono text-xs uppercase tracking-[0.25em] ${
                        isActive ? 'text-[#B69A72]' : 'text-[#B69A72]/80'
                      } font-semibold transition-colors duration-300`}
                    >
                      {item.num}
                    </span>
                    <span
                      className={`font-sans text-[10px] uppercase tracking-[0.3em] font-medium transition-colors duration-300 ${
                        isActive ? 'text-ink/60' : 'text-ink/30 group-hover:text-ink/60'
                      }`}
                    >
                      SERVICE
                    </span>
                    {/* Subtle expanding bronze hairline on active/hover */}
                    <span
                      className={`absolute bottom-[-1px] left-0 h-[1.5px] bg-[#B69A72] transition-all duration-500 ease-out ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </div>

                  {/* SMOOTH EXPANDING PHOTOGRAPHIC PREVIEW (REDUCED 160PX HEIGHT, PURE EDITORIAL PHOTOGRAPHY) */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{
                          opacity: 0,
                          height: 0,
                          marginBottom: 0,
                        }}
                        animate={{
                          opacity: 1,
                          height: 145,
                          marginBottom: 12,
                          transition: {
                            duration: isReducedMotion ? 0.2 : 0.6,
                            ease: [0.16, 1, 0.3, 1],
                          },
                        }}
                        exit={{
                          opacity: 0,
                          height: 0,
                          marginBottom: 0,
                          transition: {
                            duration: isReducedMotion ? 0.2 : 0.45,
                            ease: [0.16, 1, 0.3, 1],
                          },
                        }}
                        className="overflow-hidden relative w-full rounded-[4px] bg-ink/5 border border-border-subtle/50"
                      >
                        <motion.div
                          initial={{
                            opacity: 0,
                            y: isReducedMotion ? 0 : -15,
                            scale: isReducedMotion ? 1 : 1.02,
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            transition: {
                              duration: isReducedMotion ? 0.2 : 0.6,
                              ease: [0.16, 1, 0.3, 1],
                            },
                          }}
                          exit={{
                            opacity: 0,
                            y: isReducedMotion ? 0 : -10,
                            scale: isReducedMotion ? 1 : 1.01,
                            transition: { duration: 0.35 },
                          }}
                          className="relative w-full h-[145px]"
                        >
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                            className="object-cover contrast-[1.03] saturate-[0.9] brightness-[0.98]"
                          />
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* SERVICE TITLE (SMOOTHLY DISPLACED DOWNWARD ON EXPANSION) */}
                  <h3
                    className={`font-serif text-xl sm:text-2xl font-normal uppercase tracking-tight text-ink mb-3 transition-colors duration-300 ${
                      isActive ? 'text-[#B69A72]' : 'group-hover:text-[#B69A72]'
                    }`}
                  >
                    {item.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="body-sm text-muted-charcoal font-light leading-relaxed mb-6 transition-colors duration-300 group-hover:text-ink/85">
                    {item.description}
                  </p>
                </div>

                {/* DISCOVER CTA */}
                <div className="pt-2">
                  <span
                    className={`inline-flex items-center font-sans text-xs uppercase tracking-[0.22em] font-medium transition-colors duration-300 ${
                      isActive ? 'text-[#B69A72]' : 'text-ink group-hover:text-[#B69A72]'
                    }`}
                  >
                    <span className="relative">
                      DISCOVER
                      <span
                        className={`absolute bottom-[-2px] left-0 h-[1px] bg-[#B69A72] transition-all duration-300 ease-out ${
                          isActive ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}
                      />
                    </span>
                    <Icon
                      name="ArrowUpRight"
                      size={14}
                      strokeWidth={1.75}
                      className={`ml-1.5 text-[#B69A72] transition-transform duration-300 ease-out ${
                        isActive
                          ? 'translate-x-1.5 -translate-y-0.5'
                          : 'group-hover:translate-x-1.5 group-hover:-translate-y-0.5'
                      }`}
                    />
                  </span>
                </div>

                {/* SHORTENED EDITORIAL VERTICAL SEPARATOR */}
                {idx < services.length - 1 && (
                  <div className="hidden lg:block absolute right-0 top-3.5 bottom-11 w-[1px] bg-border-subtle/35 pointer-events-none" />
                )}
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

