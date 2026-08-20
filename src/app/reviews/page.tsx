'use client';

import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { AppImage } from '@/components/ui/AppImage';
import { Icon } from '@/components/ui/Icon';
import { FadeUp } from '@/components/animations/FadeUp';
import { REVIEWS_DATA, ReviewItem } from '@/data/reviewsData';

// Reusable Homepage-Aligned Review Card Component
function ReviewCard({ item }: { item: ReviewItem }) {
  return (
    <div
      tabIndex={0}
      role="article"
      aria-label={`Review by ${item.clientName}`}
      className="group relative flex-shrink-0 w-[320px] sm:w-[400px] lg:w-[450px] flex flex-col justify-between pl-8 sm:pl-10 lg:pl-12 pr-8 sm:pr-10 lg:pr-12 border-r border-border-subtle/40 transition-opacity duration-300 focus:outline-none select-none"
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

        {item.eventSlug && (
          <Link
            href={`/events/${item.eventSlug}`}
            className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-[#B69A72] hover:text-ink transition-colors shrink-0 ml-2"
          >
            <span>EVENT</span>
            <Icon name="ArrowRight" size={10} />
          </Link>
        )}
      </div>
    </div>
  );
}

export default function ReviewsPage() {
  const [reviewsList, setReviewsList] = React.useState<ReviewItem[]>(REVIEWS_DATA);

  React.useEffect(() => {
    async function loadPublishedReviews() {
      try {
        const { createClient } = await import('@/lib/supabase/client');
        const supabase = createClient();
        const { data, error } = await supabase
          .from('reviews')
          .select('*')
          .eq('published', true)
          .order('order_num', { ascending: true });

        if (!error && data && data.length > 0) {
          setReviewsList(
            data.map((r) => ({
              id: r.id,
              number: r.number || '01',
              quote: r.quote,
              shortQuote: r.short_quote,
              clientName: r.client_name,
              clientRole: r.client_role,
              eventType: r.event_type,
              category: r.category as any,
              location: r.location,
              country: r.country,
              year: r.year,
              eventSlug: r.event_slug,
              eventTitle: r.event_title,
              image: r.image,
              featured: r.featured,
              order: r.order_num,
              published: r.published,
            }))
          );
        }
      } catch {
        // Fallback
      }
    }
    loadPublishedReviews();
  }, []);

  const publishedReviews = reviewsList.filter((r) => r.published);
  const midPoint = Math.ceil(publishedReviews.length / 2);
  const rowOneReviews = publishedReviews.slice(0, midPoint);
  const rowTwoReviews = publishedReviews.slice(midPoint);

  const duplicatedRowOne = [...rowOneReviews, ...rowOneReviews];
  const duplicatedRowTwo = [...rowTwoReviews, ...rowTwoReviews];

  const featuredReview = publishedReviews[0] || REVIEWS_DATA[0];

  return (
    <main className="w-full bg-ivory text-ink pt-18 sm:pt-22 lg:pt-26 pb-12 overflow-x-hidden">
      {/* 1. SECTION 01 — HERO */}
      <section className="w-full pb-10 sm:pb-14 border-b border-border-subtle/50">
        <Container>
          <FadeUp>
            <div className="text-center max-w-2xl mx-auto">
              <Eyebrow className="tracking-[0.25em]">Kind Words</Eyebrow>
              <Heading
                level={1}
                display="h1"
                className="text-3xl sm:text-5xl md:text-6xl font-light uppercase tracking-tight text-ink mt-2 mb-3"
              >
                REVIEWS
              </Heading>
              <p className="body-base sm:body-lg text-muted-charcoal font-light leading-relaxed">
                Words from those who trusted ELAN with their moments.
              </p>
            </div>
          </FadeUp>
        </Container>
      </section>

      {/* 2. SECTION 02 — EXPANDED DUAL-ROW REVIEW EXPERIENCE */}
      <section className="w-full py-12 sm:py-16 lg:py-20 border-b border-border-subtle/50 space-y-12 sm:space-y-16">
        {/* ROW 1 — CONTINUOUS FORWARD MARQUEE */}
        <div className="relative w-full overflow-hidden">
          {/* Soft edge gradient masks */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-24 lg:w-32 bg-gradient-to-r from-ivory to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-24 lg:w-32 bg-gradient-to-l from-ivory to-transparent z-10" />

          <div className="animate-review-marquee flex items-stretch py-2 hover:[animation-play-state:paused]">
            {duplicatedRowOne.map((item, index) => (
              <ReviewCard key={`r1-${item.id}-${index}`} item={item} />
            ))}
          </div>
        </div>

        {/* ROW 2 — CONTINUOUS REVERSE MARQUEE */}
        <div className="relative w-full overflow-hidden">
          {/* Soft edge gradient masks */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-24 lg:w-32 bg-gradient-to-r from-ivory to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-24 lg:w-32 bg-gradient-to-l from-ivory to-transparent z-10" />

          <div className="animate-review-marquee-reverse flex items-stretch py-2 hover:[animation-play-state:paused]">
            {duplicatedRowTwo.map((item, index) => (
              <ReviewCard key={`r2-${item.id}-${index}`} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. SECTION 03 — FEATURED PERSPECTIVE SHOWCASE */}
      {featuredReview && (
        <section className="w-full py-14 sm:py-20 lg:py-24 border-b border-border-subtle/50 bg-[#FAF9F5]">
          <Container>
            <FadeUp>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                {/* Left Quote Block (7 cols) */}
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-1 mb-4 text-[#B69A72]">
                    {[...Array(5)].map((_, starIdx) => (
                      <svg
                        key={starIdx}
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="opacity-90"
                      >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>

                  <blockquote className="font-serif text-2xl sm:text-3xl lg:text-[2.25rem] font-light text-ink leading-snug mb-6 sm:mb-8">
                    &ldquo;{featuredReview.quote}&rdquo;
                  </blockquote>

                  <div className="border-t border-border-subtle/60 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="font-sans text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-ink">
                        {featuredReview.clientName}
                      </h3>
                      <p className="font-sans text-xs text-muted-charcoal/80 font-light mt-0.5">
                        {featuredReview.clientRole} · {featuredReview.location}, {featuredReview.country}
                      </p>
                    </div>

                    {featuredReview.eventSlug && (
                      <Link
                        href={`/events/${featuredReview.eventSlug}`}
                        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[#B69A72] hover:text-ink transition-colors shrink-0 group"
                      >
                        <span>VIEW EVENT RECORD</span>
                        <Icon
                          name="ArrowRight"
                          size={12}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </Link>
                    )}
                  </div>
                </div>

                {/* Right Supporting Framed Visual (5 cols) */}
                {featuredReview.image && (
                  <div className="lg:col-span-5">
                    <div className="relative w-full h-[260px] sm:h-[320px] lg:h-[360px] rounded-[4px] overflow-hidden border border-border-subtle/80 bg-ink shadow-xs group">
                      <AppImage
                        src={featuredReview.image}
                        alt={featuredReview.eventTitle || 'Featured production'}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent pointer-events-none" />

                      <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 bg-ink/80 backdrop-blur-md px-3 py-1 rounded-[2px] border border-ivory/15 text-ivory">
                        <span className="font-mono text-[9px] uppercase tracking-widest text-[#B69A72] block">
                          {featuredReview.eventTitle}
                        </span>
                        <span className="font-sans text-[11px] font-light text-ivory/90">
                          {featuredReview.location}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </FadeUp>
          </Container>
        </section>
      )}

      {/* 4. SECTION 04 — FINAL CTA */}
      <section
        className="w-full text-ink py-14 sm:py-18 lg:py-22 relative overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 95% 75% at 50% 35%, #C2A780 0%, #B69A72 65%, #A88B63 100%)',
        }}
      >
        <div className="absolute inset-0 bg-ink/[0.025] mix-blend-multiply pointer-events-none" />

        <Container className="relative z-10 text-center max-w-3xl mx-auto">
          <FadeUp>
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-ink/75 block mb-2 font-medium">
              YOUR EXPERIENCE STARTS HERE
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3rem] font-normal uppercase tracking-tight leading-[1.08] text-ink mb-2.5">
              LET&apos;S MAKE IT <br />
              FEEL EFFORTLESS.
            </h2>

            <p className="body-base text-ink/90 max-w-xl mx-auto mb-6 font-light leading-relaxed text-xs sm:text-sm lg:text-base">
              Speak with our production principals to begin shaping the atmosphere and ambition of your upcoming date.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 bg-ink text-ivory px-7 py-3 rounded-[2px] font-sans text-xs font-medium tracking-[0.2em] uppercase hover:bg-ink/90 transition-all duration-300 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                <span>START A CONVERSATION</span>
                <Icon
                  name="ArrowRight"
                  size={14}
                  strokeWidth={1.75}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/events"
                className="group inline-flex items-center gap-1.5 font-sans text-xs font-medium tracking-[0.22em] uppercase text-ink transition-colors duration-300 focus:outline-none relative py-1"
              >
                <span className="relative">
                  EXPLORE PRODUCTIONS
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-ink transition-all duration-300 ease-out group-hover:w-full" />
                </span>
                <Icon
                  name="ArrowRight"
                  size={14}
                  strokeWidth={1.75}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </FadeUp>
        </Container>
      </section>
    </main>
  );
}
