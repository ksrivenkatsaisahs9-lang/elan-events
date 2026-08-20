'use client';

import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { FadeUp } from '@/components/animations/FadeUp';
import { Icon } from '@/components/ui/Icon';
import { REVIEWS_DATA } from '@/data/reviewsData';

export const TestimonialsSection: React.FC = () => {
  // Curated 5 published reviews for homepage preview
  const curatedReviews = REVIEWS_DATA.filter((r) => r.published).slice(0, 5);
  // Seamless loop by duplicating reviews array
  const duplicatedReviews = [...curatedReviews, ...curatedReviews];

  return (
    <section
      id="reviews-section"
      className="w-full bg-ivory text-ink pt-14 sm:pt-18 lg:pt-20 pb-16 sm:pb-22 lg:pb-24 border-t border-border-subtle/50 overflow-hidden"
    >
      <Container>
        {/* CENTERED HEADER */}
        <FadeUp>
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <Eyebrow className="tracking-[0.25em]">Kind Words</Eyebrow>
            <Heading
              level={2}
              display="h2"
              className="text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-ink mt-1.5 mb-2.5"
            >
              REVIEWS
            </Heading>
            <p className="body-sm sm:body-base text-muted-charcoal font-light leading-relaxed">
              Words from those who trusted ELAN with their moments.
            </p>
          </div>
        </FadeUp>
      </Container>

      {/* CONTINUOUS EDITORIAL REVIEW MARQUEE */}
      <div className="relative w-full overflow-hidden mb-8 sm:mb-12">
        {/* Soft edge gradient masks */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-24 lg:w-32 bg-gradient-to-r from-ivory to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-24 lg:w-32 bg-gradient-to-l from-ivory to-transparent z-10" />

        {/* Marquee Track (Smooth, slow, seamless horizontal loop) */}
        <div className="animate-review-marquee flex items-stretch py-2 hover:[animation-play-state:paused]">
          {duplicatedReviews.map((item, index) => (
            <Link
              key={`${item.id}-${index}`}
              href="/reviews"
              role="article"
              aria-label={`Read review by ${item.clientName}`}
              className="group relative flex-shrink-0 w-[320px] sm:w-[400px] lg:w-[450px] flex flex-col justify-between pl-8 sm:pl-10 lg:pl-12 pr-8 sm:pr-10 lg:pr-12 border-r border-border-subtle/40 transition-opacity duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B69A72] select-none cursor-pointer block text-left"
            >
              <div>
                {/* 5 STARS (Muted Bronze #B69A72) */}
                <div className="flex items-center gap-1 mb-4 text-[#B69A72]">
                  {[...Array(5)].map((_, starIdx) => (
                    <svg
                      key={starIdx}
                      width="11"
                      height="11"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="opacity-75 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                {/* EDITORIAL QUOTE */}
                <blockquote className="font-serif text-lg sm:text-xl leading-[1.65] font-light tracking-tight text-ink/85 group-hover:text-ink transition-colors duration-300 mb-8">
                  “{item.quote}”
                </blockquote>
              </div>

              {/* CLIENT METADATA */}
              <div className="border-t border-border-subtle/30 pt-4 flex items-center justify-between">
                <div>
                  <h4 className="font-sans text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase text-ink group-hover:text-[#B69A72] transition-colors duration-300">
                    {item.clientName}
                  </h4>
                  <p className="font-sans text-[10px] sm:text-[11px] text-muted-charcoal/70 font-light tracking-[0.06em] mt-1">
                    {item.eventType} · {item.location}
                  </p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#B69A72] opacity-0 group-hover:opacity-100 transition-opacity duration-300 shrink-0 ml-2">
                  READ →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* EDITORIAL CTA BELOW MARQUEE */}
      <Container>
        <FadeUp>
          <div className="text-center pt-2 sm:pt-4">
            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#B69A72] hover:text-ink transition-colors font-medium border-b border-[#B69A72]/40 pb-1 hover:border-ink group"
            >
              <span>VIEW ALL REVIEWS</span>
              <Icon
                name="ArrowRight"
                size={13}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
};
