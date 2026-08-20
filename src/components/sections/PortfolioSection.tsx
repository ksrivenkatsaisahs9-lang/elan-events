'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Icon } from '@/components/ui/Icon';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface Project {
  id: string;
  num: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  slug: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const PROJECTS: Project[] = [
  {
    id: 'p1',
    num: '01',
    title: 'THE GILDED VOW',
    description:
      'A wedding of quiet luxury held under the stars in Lake Como. Every detail conceived as a singular memory.',
    tags: ['WEDDINGS', 'DESTINATION', 'ITALY'],
    image:
      'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1600&auto=format&fit=crop',
    slug: 'the-gilded-vow',
  },
  {
    id: 'p2',
    num: '02',
    title: 'SUMMIT LAUNCH',
    description:
      'A product reveal for a tech giant produced with cinematic precision in Singapore.',
    tags: ['CORPORATE', 'CONFERENCE', 'SINGAPORE'],
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1600&auto=format&fit=crop',
    slug: 'summit-launch',
  },
  {
    id: 'p3',
    num: '03',
    title: 'MIDNIGHT SONATA',
    description:
      'A private concert for two hundred guests within a hidden courtyard in Kyoto.',
    tags: ['PRIVATE', 'PERFORMANCE', 'JAPAN'],
    image:
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1600&auto=format&fit=crop',
    slug: 'midnight-sonata',
  },
];

// ─── Constants ────────────────────────────────────────────────────────────────

const TOTAL = PROJECTS.length;
const AUTO_INTERVAL = 6000;
const TRANSITION_DURATION = 0.88;
const EASE = 'power3.inOut';
const SIDE_SCALE = 0.82;
const SIDE_OPACITY = 0.68;

// Slot definitions — x offsets from stage center
const SLOTS = {
  center:      { x: '0vw',   scale: 1,          opacity: 1,            zIndex: 30 },
  left:        { x: '-44vw', scale: SIDE_SCALE,  opacity: SIDE_OPACITY, zIndex: 10 },
  right:       { x: '44vw',  scale: SIDE_SCALE,  opacity: SIDE_OPACITY, zIndex: 10 },
  hiddenLeft:  { x: '-88vw', scale: 0.75,        opacity: 0,            zIndex: 5  },
  hiddenRight: { x: '88vw',  scale: 0.75,        opacity: 0,            zIndex: 5  },
} as const;

type SlotName = keyof typeof SLOTS;

const mod = (n: number) => ((n % TOTAL) + TOTAL) % TOTAL;

const getSlotName = (cardIdx: number, activeIdx: number): SlotName => {
  if (cardIdx === activeIdx) return 'center';
  if (cardIdx === mod(activeIdx - 1)) return 'left';
  return 'right';
};

// ─── Section ──────────────────────────────────────────────────────────────────

export const PortfolioSection: React.FC = () => {
  const sectionRef   = useRef<HTMLElement>(null);
  const headerRef    = useRef<HTMLDivElement>(null);
  const stageRef     = useRef<HTMLDivElement>(null);
  const ctrlsRef     = useRef<HTMLDivElement>(null);
  const contentRef   = useRef<HTMLDivElement>(null);
  const cardWrappers = useRef<(HTMLDivElement | null)[]>([null, null, null]);
  const imageEls     = useRef<(HTMLDivElement | null)[]>([null, null, null]);
  const timerRef     = useRef<ReturnType<typeof setTimeout> | null>(null);
  const kenBurnsRef  = useRef<gsap.core.Tween | null>(null);
  const isTransiting = useRef(false);
  const isHovering   = useRef(false);
  const dragStartX   = useRef(0);
  const activeRef    = useRef(0);

  const [active, setActive]         = useState(0);
  const [isReducedMotion, setRM]    = useState(false);
  const [contentKey, setContentKey] = useState(0);

  // Reduced motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setRM(mq.matches);
    const h = (e: MediaQueryListEvent) => setRM(e.matches);
    mq.addEventListener('change', h);
    return () => mq.removeEventListener('change', h);
  }, []);

  // Initial card positions
  useEffect(() => {
    if (isReducedMotion) return;
    cardWrappers.current.forEach((el, idx) => {
      if (!el) return;
      const slot = SLOTS[getSlotName(idx, 0)];
      gsap.set(el, {
        x: slot.x,
        scale: slot.scale,
        opacity: slot.opacity,
        zIndex: slot.zIndex,
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isReducedMotion]);

  // Section entrance (GSAP ScrollTrigger)
  useEffect(() => {
    if (!sectionRef.current) return;
    const targets = [headerRef.current, stageRef.current, ctrlsRef.current].filter(
      Boolean
    ) as HTMLElement[];
    if (isReducedMotion) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }
    gsap.set(targets, { opacity: 0, y: 26 });
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 82%',
        once: true,
        onEnter: () => {
          gsap.to(targets, {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power2.out',
            stagger: 0.12,
          });
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [isReducedMotion]);

  // Ken Burns on active image
  const startKenBurns = useCallback(
    (idx: number) => {
      if (isReducedMotion) return;
      if (kenBurnsRef.current) kenBurnsRef.current.kill();
      const el = imageEls.current[idx];
      if (!el) return;
      gsap.set(el, { scale: 1 });
      kenBurnsRef.current = gsap.to(el, { scale: 1.018, duration: 7, ease: 'none' });
    },
    [isReducedMotion]
  );

  useEffect(() => {
    startKenBurns(0);
    return () => {
      kenBurnsRef.current?.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Core GSAP transition — all cards move as ONE coordinated system
  const transitionTo = useCallback(
    (nextIdx: number) => {
      if (isTransiting.current) return;
      const prevIdx = activeRef.current;
      if (nextIdx === prevIdx) return;

      isTransiting.current = true;
      activeRef.current = nextIdx;

      // Determine visual direction
      const forward = (nextIdx - prevIdx + TOTAL) % TOTAL <= TOTAL / 2;
      const dir = forward ? 1 : -1;

      const tl = gsap.timeline({
        onComplete: () => {
          isTransiting.current = false;
        },
      });

      // 1. Fade out current content block
      if (contentRef.current && !isReducedMotion) {
        tl.to(
          contentRef.current,
          { opacity: 0, y: dir > 0 ? -10 : 10, duration: 0.28, ease: 'power2.in' },
          0
        );
      }

      // 2. Move ALL three cards simultaneously (the key to one-system feel)
      cardWrappers.current.forEach((el, idx) => {
        if (!el) return;
        const prevSlot = getSlotName(idx, prevIdx);
        const nextSlot = getSlotName(idx, nextIdx);
        if (prevSlot === nextSlot) return;

        // Wrap-around: teleport card that needs to "jump" to the opposite hidden position
        if (prevSlot === 'left' && nextSlot === 'right') {
          gsap.set(el, SLOTS.hiddenRight);
        } else if (prevSlot === 'right' && nextSlot === 'left') {
          gsap.set(el, SLOTS.hiddenLeft);
        }

        const target = SLOTS[nextSlot];
        tl.to(
          el,
          {
            x: target.x,
            scale: target.scale,
            opacity: target.opacity,
            zIndex: target.zIndex,
            duration: isReducedMotion ? 0.25 : TRANSITION_DURATION,
            ease: isReducedMotion ? 'none' : EASE,
          },
          0 // all at t=0 — fires together as one movement
        );
      });

      // 3. Ken Burns restart on incoming card
      if (!isReducedMotion) {
        const inImg = imageEls.current[nextIdx];
        if (kenBurnsRef.current) kenBurnsRef.current.kill();
        if (inImg) gsap.set(inImg, { scale: 1 });
        tl.call(() => { startKenBurns(nextIdx); }, [], TRANSITION_DURATION * 0.6);
      }

      // 4. Update React state (re-renders content)
      tl.call(
        () => {
          setActive(nextIdx);
          setContentKey((k) => k + 1);
        },
        [],
        0
      );

      // 5. Fade in new content
      if (!isReducedMotion && contentRef.current) {
        tl.fromTo(
          contentRef.current,
          { opacity: 0, y: dir > 0 ? 12 : -12 },
          { opacity: 1, y: 0, duration: 0.38, ease: 'power2.out' },
          TRANSITION_DURATION * 0.55
        );
      }
    },
    [isReducedMotion, startKenBurns]
  );

  // Auto-advance
  const startTimer = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      if (!isHovering.current && !isTransiting.current) {
        transitionTo(mod(activeRef.current + 1));
      }
    }, AUTO_INTERVAL);
  }, [transitionTo]);

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Restart timer each time active changes
  useEffect(() => {
    if (active === 0) return; // skip mount
    startTimer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const navigate = useCallback(
    (dir: 1 | -1) => {
      transitionTo(mod(activeRef.current + dir));
      startTimer();
    },
    [transitionTo, startTimer]
  );

  const goTo = useCallback(
    (idx: number) => {
      transitionTo(idx);
      startTimer();
    },
    [transitionTo, startTimer]
  );

  // Keyboard
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') navigate(-1);
      if (e.key === 'ArrowRight') navigate(1);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [navigate]);

  // Drag / Swipe
  const onMouseDown  = (e: React.MouseEvent) => { dragStartX.current = e.clientX; };
  const onMouseUp    = (e: React.MouseEvent) => {
    const d = e.clientX - dragStartX.current;
    if (Math.abs(d) > 48) navigate(d < 0 ? 1 : -1);
  };
  const onTouchStart = (e: React.TouchEvent) => { dragStartX.current = e.touches[0].clientX; };
  const onTouchEnd   = (e: React.TouchEvent) => {
    const d = e.changedTouches[0].clientX - dragStartX.current;
    if (Math.abs(d) > 38) navigate(d < 0 ? 1 : -1);
  };

  const activeProject = PROJECTS[active];

  // ─── Render ─────────────────────────────────────────────────────────────────

  return (
    <section
      ref={sectionRef}
      id="portfolio-section"
      className="w-full bg-ivory text-ink pt-12 pb-6 sm:pt-16 sm:pb-8 lg:pt-20 lg:pb-9 border-t border-border-subtle/50 overflow-hidden"
    >
      {/* SECTION HEADER */}
      <Container>
        <div ref={headerRef} className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <Eyebrow>Portfolio</Eyebrow>
          <h2 className="heading-1 uppercase tracking-tight text-ink font-serif font-normal mt-2 mb-4">
            FEATURED EVENTS
          </h2>
          <p className="body-base text-muted-charcoal font-light leading-relaxed">
            Selected celebrations, productions and experiences created with intention.
          </p>
        </div>
      </Container>

      {/* ── DESKTOP THREE-CARD STAGE ─────────────────────────────────────── */}
      <div
        ref={stageRef}
        className="hidden lg:block relative w-full"
        onMouseEnter={() => { isHovering.current = true; }}
        onMouseLeave={() => { isHovering.current = false; }}
        onMouseDown={onMouseDown}
        onMouseUp={onMouseUp}
        role="region"
        aria-label="Featured events carousel"
        aria-live="polite"
      >
        {/* Card stage — fixed height, all 3 cards absolutely positioned */}
        <div className="relative w-full h-[490px] cursor-grab active:cursor-grabbing select-none">
          {PROJECTS.map((project, idx) => (
            <div
              key={project.id}
              ref={(el) => { cardWrappers.current[idx] = el; }}
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[min(54vw,730px)]"
              aria-hidden={idx !== active}
              style={{ willChange: 'transform, opacity' }}
            >
              <div className="relative w-full overflow-hidden rounded-[3px] border border-border-subtle/35">
                <div
                  ref={(el) => { imageEls.current[idx] = el; }}
                  className="relative w-full aspect-[16/10]"
                  style={{ willChange: 'transform' }}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="56vw"
                    priority={idx === 0}
                    className="object-cover contrast-[1.02] saturate-[0.90] brightness-[0.97]"
                  />
                  {/* Cinematic vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-ink/5 to-transparent pointer-events-none" />
                  {/* Event number */}
                  <span className="absolute top-4 left-5 font-mono text-[10px] uppercase tracking-[0.35em] text-ivory/55">
                    {project.num}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Active event content — directly below stage, animated separately */}
        <div className="flex justify-center">
          <div
            ref={contentRef}
            key={contentKey}
            className="w-[min(54vw,730px)] px-1"
          >
            <ActiveContent project={activeProject} />
          </div>
        </div>
      </div>

      {/* ── MOBILE SINGLE CARD ───────────────────────────────────────────── */}
      <div
        className="lg:hidden overflow-hidden"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        role="region"
        aria-label="Featured events carousel"
      >
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {PROJECTS.map((project) => (
            <div key={project.id} className="w-full flex-shrink-0 px-4 sm:px-6">
              <Link
                href="/events"
                className="relative block w-full overflow-hidden rounded-[3px] border border-border-subtle/35 mb-5"
              >
                <div className="relative w-full aspect-[16/10]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="100vw"
                    className="object-cover contrast-[1.02] saturate-[0.90] brightness-[0.97]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent pointer-events-none" />
                </div>
              </Link>
              <ActiveContent project={project} />
            </div>
          ))}
        </div>
      </div>

      {/* ── CONTROLS ─────────────────────────────────────────────────────── */}
      <div ref={ctrlsRef} className="flex flex-col items-center gap-5 mt-6 sm:mt-8">
        {/* Index dots */}
        <div className="flex items-center gap-3" role="tablist" aria-label="Event index">
          {PROJECTS.map((p, idx) => (
            <button
              key={p.id}
              role="tab"
              aria-selected={idx === active}
              aria-label={`View ${p.title}`}
              onClick={() => goTo(idx)}
              className="group p-1.5 focus:outline-none"
            >
              <span
                className={`block rounded-full transition-all duration-500 ease-out ${
                  idx === active
                    ? 'w-6 h-[3px] bg-[#B69A72]'
                    : 'w-[3px] h-[3px] bg-ink/25 group-hover:bg-ink/50'
                }`}
              />
            </button>
          ))}
        </div>

        {/* PREV / counter / NEXT */}
        <div className="flex items-center gap-8">
          <button
            onClick={() => navigate(-1)}
            aria-label="Previous event"
            className="group flex items-center gap-2.5 text-ink/50 hover:text-ink transition-colors duration-300 focus:outline-none"
          >
            <span className="relative w-7 h-[1px] bg-ink/25 overflow-hidden">
              <span className="absolute inset-0 bg-[#B69A72] origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
            </span>
            <span className="font-sans text-[11px] uppercase tracking-[0.28em] font-medium">PREV</span>
          </button>

          <span className="font-mono text-[11px] tracking-[0.18em]">
            <span className="text-[#B69A72]/90">{String(active + 1).padStart(2, '0')}</span>
            <span className="text-ink/20 mx-1.5">/</span>
            <span className="text-ink/30">{String(TOTAL).padStart(2, '0')}</span>
          </span>

          <button
            onClick={() => navigate(1)}
            aria-label="Next event"
            className="group flex items-center gap-2.5 text-ink/50 hover:text-ink transition-colors duration-300 focus:outline-none"
          >
            <span className="font-sans text-[11px] uppercase tracking-[0.28em] font-medium">NEXT</span>
            <span className="relative w-7 h-[1px] bg-ink/25 overflow-hidden">
              <span className="absolute inset-0 bg-[#B69A72] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
            </span>
          </button>
        </div>

        {/* VIEW ALL EVENTS — editorial text CTA */}
        <Link href="/events" className="group flex items-center gap-2 mt-1 focus:outline-none">
          <span className="font-sans text-[11px] uppercase tracking-[0.3em] font-medium text-ink/50 group-hover:text-ink transition-colors duration-300 relative">
            VIEW ALL EVENTS
            <span className="absolute bottom-[-2px] left-0 w-0 h-[1px] bg-[#B69A72] transition-all duration-300 ease-out group-hover:w-full" />
          </span>
          <Icon
            name="ArrowRight"
            size={13}
            strokeWidth={1.5}
            className="text-[#B69A72] transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
};

// ─── Active Content Block ─────────────────────────────────────────────────────

const ActiveContent: React.FC<{ project: Project }> = ({ project }) => (
  <div className="pt-5 lg:pt-6">
    {/* Bronze rule */}
    <div className="w-7 h-[1px] bg-[#B69A72] mb-3.5" />

    {/* Tags */}
    <div className="flex flex-wrap items-center gap-2 mb-2.5">
      {project.tags.map((tag, i) => (
        <React.Fragment key={tag}>
          <span className="font-sans text-[10px] uppercase tracking-[0.32em] text-ink/40 font-medium">
            {tag}
          </span>
          {i < project.tags.length - 1 && (
            <span className="text-ink/20 text-[10px] select-none">·</span>
          )}
        </React.Fragment>
      ))}
    </div>

    {/* Title */}
    <h3 className="heading-2 font-serif font-normal uppercase tracking-tight text-ink mb-2.5">
      {project.title}
    </h3>

    {/* Description */}
    <p className="body-sm text-muted-charcoal font-light leading-relaxed mb-5 max-w-[500px]">
      {project.description}
    </p>

    {/* VIEW PROJECT */}
    <Link
      href="/events"
      className="group inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.26em] font-medium text-ink hover:text-[#B69A72] transition-colors duration-300 focus:outline-none"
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
);
