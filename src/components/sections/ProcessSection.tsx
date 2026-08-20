'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { cn } from '@/lib/utils';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// ─── Process Steps (Single Source of Truth) ───────────────────────────────────

export interface ProcessStep {
  id: string;
  num: string;
  title: string;
  description: string;
  image: string;
}

const STEPS: readonly ProcessStep[] = [
  {
    id: 'step-01',
    num: '01',
    title: 'WE LISTEN FIRST',
    description: 'We learn your taste, your budget, and your ambition. No assumptions. Just the truth of what you want.',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1400&auto=format&fit=crop',
  },
  {
    id: 'step-02',
    num: '02',
    title: 'WE SHAPE THE VISION',
    description: 'We turn ideas into a considered visual direction, balancing atmosphere, architecture, detail and emotion.',
    image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=1400&auto=format&fit=crop',
  },
  {
    id: 'step-03',
    num: '03',
    title: 'WE PLAN EVERY DETAIL',
    description: 'Every supplier, timeline, cue and contingency is considered before the doors open.',
    image: 'https://images.unsplash.com/photo-1508997449629-303059a039c0?q=80&w=1400&auto=format&fit=crop',
  },
  {
    id: 'step-04',
    num: '04',
    title: 'WE PRODUCE',
    description: 'On the day, our team takes control quietly and precisely, allowing you to experience the moment rather than manage it.',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1400&auto=format&fit=crop',
  },
] as const;

// ─── Continuous Progress Mapper ───────────────────────────────────────────────

const getStepFromProgress = (progress: number): number => {
  const p = Math.max(0, Math.min(1, progress));
  if (p < 0.25) return 0;
  if (p < 0.50) return 1;
  if (p < 0.75) return 2;
  return 3;
};

// ─── Component ─────────────────────────────────────────────────────────────────

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  // Stage references
  const imageStageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const textContentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const perimeterRectRef = useRef<SVGRectElement | null>(null);

  // Scroll guidance cue refs
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const cueArrowRef = useRef<HTMLDivElement>(null);

  const activeIdxRef = useRef<number>(0);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isReducedMotion, setRM] = useState(false);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  // Motion preference detection
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setRM(mq.matches);
    const handler = (e: MediaQueryListEvent) => setRM(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // ── Deterministic Step State Setter ──────────────────────────────────────────
  const applyStep = useCallback(
    (targetIdx: number, immediate: boolean = false) => {
      activeIdxRef.current = targetIdx;
      setActiveStep(targetIdx);

      // Kill any active tweens on all stages
      imageStageRefs.current.forEach((s) => s && gsap.killTweensOf(s));
      imageRefs.current.forEach((img) => img && gsap.killTweensOf(img));
      textContentRefs.current.forEach((txt) => txt && gsap.killTweensOf(txt));
      if (perimeterRectRef.current) gsap.killTweensOf(perimeterRectRef.current);

      // Apply state to every item deterministically
      STEPS.forEach((_, i) => {
        const isCurrent = i === targetIdx;
        const txt = textContentRefs.current[i];
        const stage = imageStageRefs.current[i];
        const img = imageRefs.current[i];

        if (isCurrent) {
          // ── Active Text Block ──
          if (txt) {
            gsap.set(txt, { display: 'flex', pointerEvents: 'auto' });
            if (immediate || isReducedMotion) {
              gsap.set(txt, { opacity: 1, y: 0 });
            } else {
              gsap.fromTo(
                txt,
                { opacity: 0, y: 8 },
                { opacity: 1, y: 0, duration: 0.38, delay: 0.05, ease: 'power2.out', overwrite: 'auto' }
              );
            }
          }

          // ── Active Image Stage ──
          if (stage) {
            gsap.set(stage, { display: 'block', zIndex: 2, pointerEvents: 'auto' });
            if (immediate || isReducedMotion) {
              gsap.set(stage, { opacity: 1 });
            } else {
              gsap.fromTo(
                stage,
                { opacity: 0 },
                { opacity: 1, duration: 0.42, ease: 'power2.out', overwrite: 'auto' }
              );
            }
          }

          if (img) {
            if (immediate || isReducedMotion) {
              gsap.set(img, { scale: 1, y: 0 });
            } else {
              gsap.fromTo(
                img,
                { scale: 1.02, y: 6 },
                { scale: 1, y: 0, duration: 0.55, ease: 'power2.out', overwrite: 'auto' }
              );
            }
          }
        } else {
          // ── Inactive Elements (Strictly Hidden to Prevent Overlap) ──
          if (txt) {
            gsap.set(txt, { display: 'none', opacity: 0, y: 8, pointerEvents: 'none' });
          }
          if (stage) {
            gsap.set(stage, { display: 'none', opacity: 0, zIndex: 1, pointerEvents: 'none' });
          }
        }
      });

      // ── Architectural Perimeter Border ──
      if (perimeterRectRef.current) {
        if (immediate || isReducedMotion) {
          gsap.set(perimeterRectRef.current, { strokeDashoffset: '0', opacity: 0.35 });
        } else {
          gsap.fromTo(
            perimeterRectRef.current,
            { strokeDasharray: '1', strokeDashoffset: '1', opacity: 1 },
            {
              strokeDashoffset: '0',
              opacity: 1,
              duration: 0.6,
              ease: 'power2.out',
              overwrite: 'auto',
              onComplete: () => {
                if (perimeterRectRef.current) {
                  gsap.to(perimeterRectRef.current, {
                    opacity: 0.35,
                    duration: 0.3,
                    ease: 'power2.out',
                    overwrite: 'auto',
                  });
                }
              },
            }
          );
        }
      }
    },
    [isReducedMotion]
  );

  // Initial setup on mount
  useEffect(() => {
    applyStep(0, true);

    if (cueArrowRef.current && !isReducedMotion) {
      const arrowTween = gsap.to(cueArrowRef.current, {
        y: 6,
        duration: 1.8,
        ease: 'power1.inOut',
        repeat: -1,
        yoyo: true,
      });
      return () => {
        arrowTween.kill();
      };
    }
  }, [applyStep, isReducedMotion]);

  // ── Master ScrollTrigger Lifecycle ───────────────────────────────────────────
  useEffect(() => {
    if (!sectionRef.current || !pinWrapperRef.current) return;

    const isDesktop = window.innerWidth >= 1024;
    if (!isDesktop || isReducedMotion) return;

    const ctx = gsap.context(() => {
      // Exactly ONE primary ScrollTrigger controlling the pinned scene
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        pin: pinWrapperRef.current,
        start: 'top top',
        end: '+=160%',
        scrub: 0.15,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;

          // Scroll cue visibility based solely on progress
          if (scrollCueRef.current) {
            if (progress > 0.05) {
              gsap.to(scrollCueRef.current, { opacity: 0, duration: 0.25, overwrite: 'auto' });
            } else {
              gsap.to(scrollCueRef.current, { opacity: 1, duration: 0.25, overwrite: 'auto' });
            }
          }

          // Compute deterministic active step from master progress
          const targetStep = getStepFromProgress(progress);
          if (targetStep !== activeIdxRef.current) {
            applyStep(targetStep, false);
          }
        },
        onRefresh: (self) => {
          // Re-synchronize exact step on layout / window resize
          const targetStep = getStepFromProgress(self.progress);
          applyStep(targetStep, true);
        },
      });

      scrollTriggerRef.current = st;
    }, sectionRef);

    return () => {
      ctx.revert();
      scrollTriggerRef.current = null;
    };
  }, [applyStep, isReducedMotion]);

  // Handle clicking step in selector (Smooth Scroll to exact progress)
  const handleStepClick = (idx: number) => {
    if (scrollTriggerRef.current) {
      const st = scrollTriggerRef.current;
      // Map index to progress centers: 0 -> 0.10, 1 -> 0.38, 2 -> 0.63, 3 -> 0.88
      const progressOffsets = [0.08, 0.38, 0.63, 0.88];
      const targetScroll = st.start + progressOffsets[idx] * (st.end - st.start);
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    } else {
      applyStep(idx, false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="process-section"
      className="relative w-full bg-ivory text-ink border-t border-border-subtle/50"
    >
      {/* DESKTOP PIN WRAPPER (Fluid, continuous scroll-pinned stage) */}
      <div
        ref={pinWrapperRef}
        className="hidden lg:flex min-h-screen max-h-[960px] w-full flex-col justify-center py-8 xl:py-10 relative"
      >
        <Container>
          {/* COMPACT EDITORIAL HEADER */}
          <div ref={headerRef} className="max-w-2xl mb-6 xl:mb-8">
            <Eyebrow>Process</Eyebrow>
            <Heading
              level={2}
              display="h2"
              className="text-2xl sm:text-3xl xl:text-[2.25rem] leading-tight uppercase tracking-tight mt-1 mb-2"
            >
              HOW WE BUILD A NIGHT TO REMEMBER.
            </Heading>
            <p className="body-sm text-muted-charcoal font-light leading-relaxed">
              A clear path from first idea to final applause.
            </p>
          </div>

          {/* MAIN THREE-COLUMN CINEMATIC COMPOSITION */}
          <div className="grid grid-cols-12 gap-8 xl:gap-12 items-center mb-6">
            {/* LEFT / ACTIVE STEP NARRATIVE CONTENT (4 cols) */}
            <div className="col-span-4 relative min-h-[200px] flex flex-col justify-center">
              {STEPS.map((step, idx) => (
                <div
                  key={step.num}
                  ref={(el) => {
                    textContentRefs.current[idx] = el;
                  }}
                  className="absolute inset-0 flex flex-col justify-center select-none"
                  style={{ willChange: 'opacity, transform' }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-xs tracking-[0.25em] text-[#B69A72] font-medium">
                      STEP {step.num}
                    </span>
                    <span className="w-6 h-[1px] bg-[#B69A72]/50" />
                    <span className="font-sans text-[10px] uppercase tracking-[0.28em] text-muted-charcoal">
                      CHAPTER {step.num} OF 04
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-normal uppercase tracking-tight text-ink mb-2.5 leading-snug">
                    {step.title}
                  </h3>

                  <p className="body-sm text-muted-charcoal font-light leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            {/* CENTER / NEAR-SQUARE IMAGE COMPOSITION WITH ANIMATED PERIMETER (5 cols) */}
            <div className="col-span-5 flex items-center justify-center">
              <div className="relative w-full max-w-[390px] xl:max-w-[430px] aspect-square max-h-[46vh] p-[2px]">
                {/* SVG Animated Architectural Perimeter Border */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none z-20 overflow-visible"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  <rect
                    ref={perimeterRectRef}
                    x="0.6"
                    y="0.6"
                    width="98.8"
                    height="98.8"
                    rx="3.5"
                    ry="3.5"
                    fill="none"
                    stroke="#B69A72"
                    strokeWidth="1.2"
                    pathLength="1"
                    strokeDasharray="1"
                    strokeDashoffset="0"
                    className="transition-opacity duration-300"
                  />
                </svg>

                {/* Image Container with 12px Rounded Corners */}
                <div className="relative w-full h-full overflow-hidden rounded-[12px] bg-charcoal/10 border border-border-subtle/40">
                  {STEPS.map((step, idx) => (
                    <div
                      key={step.num}
                      ref={(el) => {
                        imageStageRefs.current[idx] = el;
                      }}
                      className="absolute inset-0 select-none"
                      style={{ willChange: 'opacity, transform' }}
                    >
                      <img
                        ref={(el) => {
                          imageRefs.current[idx] = el;
                        }}
                        src={step.image}
                        alt={`Step ${step.num} — ${step.title}`}
                        className="absolute inset-0 w-full h-full object-cover contrast-[1.02] saturate-[0.92] brightness-[0.98]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/20 via-transparent to-transparent pointer-events-none" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT / RESTRAINED EDITORIAL STEP NAVIGATION (3 cols) */}
            <div className="col-span-3 flex flex-col justify-center pl-2 xl:pl-4">
              <div
                className="border-l border-border-subtle/50 pl-6 xl:pl-8 space-y-6"
                role="tablist"
                aria-label="Process Steps"
              >
                {STEPS.map((step, idx) => {
                  const isActive = activeStep === idx;
                  return (
                    <button
                      key={step.num}
                      onClick={() => handleStepClick(idx)}
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Step ${step.num}: ${step.title}`}
                      className="w-full text-left group cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B69A72] transition-colors duration-300"
                    >
                      <div className="flex items-baseline justify-between mb-1.5">
                        <div className="flex items-baseline gap-3">
                          <span
                            className={cn(
                              'font-mono text-xs tracking-[0.22em] font-medium transition-colors duration-300',
                              isActive ? 'text-[#B69A72]' : 'text-ink/35 group-hover:text-ink/65'
                            )}
                          >
                            {step.num}
                          </span>
                          <span
                            className={cn(
                              'font-serif text-sm xl:text-base uppercase tracking-wider font-normal transition-colors duration-300',
                              isActive ? 'text-ink font-medium' : 'text-ink/40 group-hover:text-ink/75'
                            )}
                          >
                            {step.title}
                          </span>
                        </div>

                        <span
                          className={cn(
                            'font-mono text-[9px] uppercase tracking-[0.25em] transition-opacity duration-300 font-medium',
                            isActive ? 'text-[#B69A72] opacity-100' : 'opacity-0'
                          )}
                        >
                          ACTIVE
                        </span>
                      </div>

                      {/* Restrained thin bronze accent rule */}
                      <div className="w-full h-[1px] bg-border-subtle/40 relative overflow-hidden">
                        <div
                          className={cn(
                            'absolute left-0 top-0 bottom-0 bg-[#B69A72] transition-all duration-500 ease-out',
                            isActive ? 'w-full' : 'w-0'
                          )}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Container>

        {/* ── EDITORIAL BOTTOM-CENTER SCROLL GUIDANCE CUE ─────────────────── */}
        <div
          ref={scrollCueRef}
          className="absolute bottom-3 xl:bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-none z-30 transition-opacity duration-400"
        >
          <span className="font-sans text-[9px] uppercase tracking-[0.32em] text-muted-charcoal/75 font-medium select-none">
            SCROLL TO EXPLORE
          </span>
          <div ref={cueArrowRef} className="flex flex-col items-center">
            <div className="w-[1px] h-3.5 bg-[#B69A72]" />
            <svg
              width="7"
              height="4"
              viewBox="0 0 7 4"
              fill="none"
              className="text-[#B69A72] -mt-[1px]"
            >
              <path
                d="M0.5 0.5L3.5 3.5L6.5 0.5"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* ── MOBILE / TABLET: Editorial Stacked Flow (< 1024px) ─────────────── */}
      <div className="lg:hidden py-14 sm:py-18">
        <Container>
          {/* MOBILE HEADER */}
          <div className="max-w-xl mb-10">
            <Eyebrow>Process</Eyebrow>
            <Heading level={2} display="h1" className="uppercase tracking-tight mt-2 mb-3">
              HOW WE BUILD A NIGHT TO REMEMBER.
            </Heading>
            <p className="body-base text-muted-charcoal font-light leading-relaxed">
              A clear path from first idea to final applause.
            </p>
          </div>

          {/* VERTICAL CHAPTERS */}
          <div className="flex flex-col gap-12">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="flex flex-col gap-4 border-b border-border-subtle/50 pb-10 last:border-b-0 last:pb-0"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs tracking-[0.22em] text-[#B69A72] font-medium">
                    STEP {step.num}
                  </span>
                  <span className="w-5 h-[1px] bg-[#B69A72]/50" />
                  <span className="font-sans text-[10px] uppercase tracking-[0.28em] text-muted-charcoal">
                    {step.title}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-normal uppercase tracking-tight text-ink">
                  {step.title}
                </h3>

                {/* Near-Square Image on Mobile */}
                <div className="relative aspect-square sm:aspect-[4/3] w-full max-w-[400px] overflow-hidden rounded-[12px] border border-[#B69A72]/30 shadow-xs">
                  <img
                    src={step.image}
                    alt={`Step ${step.num} — ${step.title}`}
                    className="absolute inset-0 w-full h-full object-cover contrast-[1.02] saturate-[0.92] brightness-[0.98]"
                  />
                </div>

                <p className="body-sm text-muted-charcoal font-light leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
};
