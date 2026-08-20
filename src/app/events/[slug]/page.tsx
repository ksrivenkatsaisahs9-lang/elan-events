import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { AppImage } from '@/components/ui/AppImage';
import { Icon } from '@/components/ui/Icon';
import { FadeUp } from '@/components/animations/FadeUp';
import { EVENTS_DATA, EventItem } from '@/data/eventsData';
import { cn } from '@/lib/utils';

interface EventDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return EVENTS_DATA.map((event) => ({
    slug: event.slug,
  }));
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { slug } = await params;
  const eventIndex = EVENTS_DATA.findIndex((e) => e.slug === slug);

  if (eventIndex === -1) {
    notFound();
  }

  const event: EventItem = EVENTS_DATA[eventIndex];
  const prevEvent: EventItem =
    eventIndex > 0 ? EVENTS_DATA[eventIndex - 1] : EVENTS_DATA[EVENTS_DATA.length - 1];
  const nextEvent: EventItem =
    eventIndex < EVENTS_DATA.length - 1 ? EVENTS_DATA[eventIndex + 1] : EVENTS_DATA[0];

  const moment1 = event.editorialMoments?.[0];
  const moment2 = event.editorialMoments?.[1];

  return (
    <main className="w-full bg-ivory text-ink pt-14 sm:pt-18 lg:pt-20 overflow-x-hidden">
      {/* 1. TOP ARCHIVAL BREADCRUMB */}
      <section className="w-full pb-3.5 sm:pb-5 border-b border-border-subtle/60">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#B69A72] hover:text-ink transition-colors group focus:outline-none"
            >
              <Icon
                name="ArrowLeft"
                size={13}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              <span>BACK TO ARCHIVE</span>
            </Link>

            <div className="flex items-center gap-4 text-[10px] font-mono uppercase tracking-widest text-muted-charcoal/70">
              <span>ARCHIVE RECORD // {event.number} OF 0{EVENTS_DATA.length}</span>
              <span className="text-border-subtle">•</span>
              <span className="text-[#B69A72]">{event.type.toUpperCase()} DISCIPLINE</span>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. HERO — CONTROLLED CINEMATIC PROPORTIONS & STRONG TYPOGRAPHIC PRESENCE */}
      <section className="w-full pt-6 sm:pt-8 lg:pt-10 pb-8 sm:pb-10 lg:pb-12">
        <Container>
          <FadeUp>
            {/* EVENT SPECIFICATION HEADER */}
            <div className="max-w-4xl mb-4 sm:mb-5">
              <div className="flex items-center gap-3 mb-1.5">
                <span className="font-mono text-xs text-[#B69A72] font-medium tracking-widest">
                  EVENT ARCHIVE / {event.number}
                </span>
                <span className="w-8 h-[1px] bg-[#B69A72]/40" />
                <span className="font-mono text-[10px] text-muted-charcoal/70 tracking-widest uppercase">
                  {event.location} / {event.country}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-light uppercase tracking-tight leading-[1.08] text-ink mb-3">
                {event.title}
              </h1>

              <div className="flex flex-wrap items-center gap-3 sm:gap-5 pt-2 border-t border-border-subtle/60 text-xs font-mono uppercase tracking-[0.18em] text-[#B69A72]">
                <span>{event.location.toUpperCase()} — {event.country.toUpperCase()}</span>
                <span className="text-border-subtle">•</span>
                <span>{event.type.toUpperCase()} PRODUCTION</span>
                <span className="text-border-subtle">•</span>
                <span>YEAR {event.year}</span>
                {event.guestCount && (
                  <>
                    <span className="text-border-subtle">•</span>
                    <span className="text-muted-charcoal">{event.guestCount}</span>
                  </>
                )}
              </div>
            </div>

            {/* CONTROLLED CINEMATIC HERO IMAGE (50–55vh max on desktop, not full screen) */}
            <div className="relative w-full rounded-[4px] overflow-hidden border border-border-subtle/80 bg-ink shadow-xs flex flex-col group mb-4 sm:mb-5">
              <div className="relative w-full h-[250px] sm:h-[340px] lg:h-[420px] overflow-hidden">
                <AppImage
                  src={event.heroImage}
                  alt={`${event.title} — Keynote Production Staging`}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-102"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Archival Metadata Caption Bar */}
              <div className="bg-ink px-4 py-2 sm:px-5 sm:py-2.5 border-t border-ivory/10 flex items-center justify-between text-ivory">
                <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-ivory/90 font-medium">
                  {event.title.toUpperCase()} // KEYNOTE ARCHIVE
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#B69A72]">
                  {event.location.toUpperCase()} — {event.year}
                </span>
              </div>
            </div>

            {/* POSITIONING STATEMENT */}
            <div className="max-w-3xl pt-0.5">
              <p className="font-serif text-base sm:text-lg lg:text-xl font-light italic text-muted-charcoal leading-relaxed">
                &ldquo;{event.positioningStatement}&rdquo;
              </p>
            </div>
          </FadeUp>
        </Container>
      </section>

      {/* 3. PRODUCTION STORY (LEFT) & PRODUCTION SCOPE (RIGHT) — ARCHITECTURAL 2-COLUMN BALANCE */}
      <section className="w-full py-8 sm:py-11 lg:py-13 border-t border-border-subtle/60 bg-[#FAF9F5]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* LEFT: 2-COLUMN EDITORIAL PRODUCTION STORY (7 cols) */}
            <div className="lg:col-span-7">
              <FadeUp>
                <div className="flex items-center gap-3 mb-1.5">
                  <span className="font-mono text-xs text-[#B69A72] font-medium tracking-widest">
                    THE PRODUCTION
                  </span>
                  <span className="w-8 h-[1px] bg-[#B69A72]/40" />
                  <span className="font-mono text-[10px] text-muted-charcoal/70 tracking-widest uppercase">
                    CURATORIAL BRIEF
                  </span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2rem] uppercase tracking-tight text-ink mb-4 leading-tight">
                  {event.overviewHeading}
                </h2>

                <div className="space-y-3 text-muted-charcoal font-light leading-relaxed text-xs sm:text-sm lg:text-base max-w-2xl">
                  {event.overviewParagraphs.map((para, pIdx) => (
                    <p key={pIdx}>
                      {para}
                    </p>
                  ))}
                </div>
              </FadeUp>
            </div>

            {/* RIGHT: EDITORIAL PRODUCTION SCOPE — ARCHITECTURAL INDEX (5 cols) */}
            <div className="lg:col-span-5">
              <FadeUp delay={0.1}>
                <div className="border-t-2 border-[#B69A72] pt-3.5 bg-ivory p-5 sm:p-5.5 rounded-[2px] border border-border-subtle/70 shadow-2xs">
                  <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B69A72] block mb-3 font-medium">
                    PRODUCTION ARCHITECTURE
                  </span>

                  {/* METADATA GRID */}
                  <div className="grid grid-cols-2 gap-2.5 pb-3.5 mb-3.5 border-b border-border-subtle/60 text-xs">
                    <div>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-muted-charcoal/70 block mb-0.5">
                        EVENT TYPE
                      </span>
                      <span className="font-sans font-medium text-ink">
                        {event.type} Production
                      </span>
                    </div>

                    <div>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-muted-charcoal/70 block mb-0.5">
                        LOCATION
                      </span>
                      <span className="font-sans font-medium text-ink">
                        {event.location}, {event.country}
                      </span>
                    </div>

                    <div>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-muted-charcoal/70 block mb-0.5">
                        PRODUCTION YEAR
                      </span>
                      <span className="font-sans font-medium text-ink">{event.year}</span>
                    </div>

                    {event.guestCount && (
                      <div>
                        <span className="font-mono text-[9px] uppercase tracking-widest text-muted-charcoal/70 block mb-0.5">
                          SCALE
                        </span>
                        <span className="font-sans font-medium text-ink">
                          {event.guestCount}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* ELAN SCOPE REGISTER */}
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted-charcoal/70 block mb-2 font-medium">
                      ELAN DELIVERABLES & SCOPE
                    </span>

                    <div className="space-y-1.5 mb-4 divide-y divide-border-subtle/50">
                      {event.productionScope.map((scopeItem, sIdx) => (
                        <div
                          key={sIdx}
                          className="pt-1.5 text-xs text-ink/90 font-sans font-light flex items-center justify-between"
                        >
                          <span>{scopeItem}</span>
                          <span className="text-[#B69A72] font-mono text-[10px]">✓</span>
                        </div>
                      ))}
                    </div>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.18em] font-medium text-ink hover:text-[#B69A72] transition-colors relative py-1 group/scope-cta"
                    >
                      <span className="relative">
                        INQUIRE FOR THIS FORMAT
                        <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#B69A72] transition-all duration-300 ease-out group-hover/scope-cta:w-full" />
                      </span>
                      <Icon
                        name="ArrowRight"
                        size={13}
                        className="transition-transform duration-300 group-hover/scope-cta:translate-x-1 text-[#B69A72]"
                      />
                    </Link>
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. VISUAL STORY — VARIED SCALE & EDITORIAL MOMENTS */}
      <section className="w-full py-10 sm:py-13 lg:py-15 border-t border-border-subtle/60 bg-ivory">
        <Container>
          {/* SECTION HEADER */}
          <FadeUp>
            <div className="max-w-3xl mb-7 sm:mb-10 pb-4 border-b border-border-subtle/70">
              <Eyebrow className="tracking-[0.25em] mb-1 text-[#B69A72]">
                VISUAL STORY
              </Eyebrow>
              <Heading
                level={2}
                display="h2"
                className="text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-ink mb-1.5"
              >
                SCENOGRAPHY & ATMOSPHERE.
              </Heading>
              <p className="body-sm text-muted-charcoal font-light text-xs sm:text-sm">
                A calibrated sequence documenting arrival, spatial engineering, intimate dining, and nocturnal lighting.
              </p>
            </div>
          </FadeUp>

          {/* EDITORIAL RHYTHM: TEXT → IMAGE → ASYMMETRIC PAIR → TEXT → IMAGE */}
          <div className="space-y-9 sm:space-y-12 lg:space-y-14">
            {/* MOMENT 01: EDITORIAL STATEMENT + MEDIUM IMAGE A */}
            {event.gallery[0] && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
                {/* Text Narrative Column (4 cols) */}
                <div className="lg:col-span-4 order-2 lg:order-1">
                  <FadeUp>
                    <span className="font-mono text-xs text-[#B69A72] font-medium tracking-widest block mb-1">
                      {moment1?.label || 'THE ARRIVAL'} —
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl uppercase tracking-tight text-ink mb-2 leading-snug">
                      {moment1?.heading || 'A considered transition into the space.'}
                    </h3>
                    <p className="body-xs text-muted-charcoal font-light leading-relaxed text-xs sm:text-sm mb-2.5">
                      {moment1?.text || event.gallery[0].caption}
                    </p>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-muted-charcoal/60">
                      FIG. 01 // {event.gallery[0].tag || 'ARCHITECTURE'}
                    </span>
                  </FadeUp>
                </div>

                {/* Medium Image A (8 cols, ~380px height max) */}
                <div className="lg:col-span-8 order-1 lg:order-2">
                  <FadeUp delay={0.1}>
                    <div className="relative w-full h-[230px] sm:h-[300px] lg:h-[370px] rounded-[4px] overflow-hidden border border-border-subtle/80 bg-ink shadow-xs group">
                      <AppImage
                        src={event.gallery[0].url}
                        alt={event.gallery[0].alt}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 bg-ink/80 backdrop-blur-md px-3 py-1 rounded-[2px] border border-ivory/15">
                        <span className="font-mono text-[9px] uppercase tracking-widest text-[#B69A72]">
                          {event.gallery[0].tag || 'ARRIVAL'}
                        </span>
                      </div>
                    </div>
                  </FadeUp>
                </div>
              </div>
            )}

            {/* ASYMMETRIC PAIR (IMAGES B & C) — COMPACT EDITORIAL SCALE */}
            {event.gallery.length >= 3 && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7 lg:gap-8 items-start">
                {/* 7-Col Image B */}
                <div className="md:col-span-7">
                  <FadeUp delay={0.1}>
                    <div className="relative w-full h-[210px] sm:h-[270px] lg:h-[320px] rounded-[4px] overflow-hidden border border-border-subtle/80 bg-ink shadow-xs group mb-2">
                      <AppImage
                        src={event.gallery[1].url}
                        alt={event.gallery[1].alt}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-2.5 left-2.5 bg-ink/80 backdrop-blur-md px-2.5 py-0.5 rounded-[2px] border border-ivory/15">
                        <span className="font-mono text-[9px] uppercase tracking-widest text-[#B69A72]">
                          {event.gallery[1].tag || 'STAGING'}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-charcoal">
                      <p className="font-serif italic text-xs">
                        &ldquo;{event.gallery[1].caption}&rdquo;
                      </p>
                      <span className="font-mono text-[9px] text-[#B69A72] shrink-0 ml-3">
                        FIG. 02
                      </span>
                    </div>
                  </FadeUp>
                </div>

                {/* 5-Col Image C */}
                <div className="md:col-span-5">
                  <FadeUp delay={0.2}>
                    <div className="relative w-full h-[210px] sm:h-[270px] lg:h-[320px] rounded-[4px] overflow-hidden border border-border-subtle/80 bg-ink shadow-xs group mb-2">
                      <AppImage
                        src={event.gallery[2].url}
                        alt={event.gallery[2].alt}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-2.5 left-2.5 bg-ink/80 backdrop-blur-md px-2.5 py-0.5 rounded-[2px] border border-ivory/15">
                        <span className="font-mono text-[9px] uppercase tracking-widest text-[#B69A72]">
                          {event.gallery[2].tag || 'ATMOSPHERE'}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-charcoal">
                      <p className="font-serif italic text-xs">
                        &ldquo;{event.gallery[2].caption}&rdquo;
                      </p>
                      <span className="font-mono text-[9px] text-[#B69A72] shrink-0 ml-3">
                        FIG. 03
                      </span>
                    </div>
                  </FadeUp>
                </div>
              </div>
            )}

            {/* MOMENT 02: EDITORIAL STATEMENT + MEDIUM IMAGE D */}
            {event.gallery[3] && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
                {/* Medium Image D (8 cols, ~360px max) */}
                <div className="lg:col-span-8 order-1">
                  <FadeUp delay={0.1}>
                    <div className="relative w-full h-[230px] sm:h-[300px] lg:h-[360px] rounded-[4px] overflow-hidden border border-border-subtle/80 bg-ink shadow-xs group">
                      <AppImage
                        src={event.gallery[3].url}
                        alt={event.gallery[3].alt}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 bg-ink/80 backdrop-blur-md px-3 py-1 rounded-[2px] border border-ivory/15">
                        <span className="font-mono text-[9px] uppercase tracking-widest text-[#B69A72]">
                          {event.gallery[3].tag || 'EVENING'}
                        </span>
                      </div>
                    </div>
                  </FadeUp>
                </div>

                {/* Text Narrative Column (4 cols) */}
                <div className="lg:col-span-4 order-2">
                  <FadeUp delay={0.15}>
                    <span className="font-mono text-xs text-[#B69A72] font-medium tracking-widest block mb-1">
                      {moment2?.label || 'AFTER DARK'} —
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl uppercase tracking-tight text-ink mb-2 leading-snug">
                      {moment2?.heading || 'A seamless shift into nocturnal celebration.'}
                    </h3>
                    <p className="body-xs text-muted-charcoal font-light leading-relaxed text-xs sm:text-sm mb-2.5">
                      {moment2?.text || event.gallery[3].caption}
                    </p>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-muted-charcoal/60">
                      FIG. 04 // {event.gallery[3].tag || 'NOCTURNE'}
                    </span>
                  </FadeUp>
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* 5. PRODUCTION HIGHLIGHTS — COMPACT TYPOGRAPHIC INDEX */}
      <section className="w-full py-8 sm:py-11 lg:py-13 border-t border-border-subtle/60 bg-[#FAF9F5]">
        <Container>
          <FadeUp>
            <div className="max-w-3xl mb-5 sm:mb-7">
              <Eyebrow className="tracking-[0.25em] mb-1 text-[#B69A72]">
                PRODUCTION HIGHLIGHTS
              </Eyebrow>
              <Heading
                level={2}
                display="h2"
                className="text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-ink"
              >
                ARCHITECTURAL & TECHNICAL EXECUTION.
              </Heading>
            </div>
          </FadeUp>

          {/* 2-COLUMN TYPOGRAPHIC INDEX */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-5 divide-y md:divide-y-0 divide-border-subtle/60">
            {event.highlights.map((highlight, hIdx) => (
              <FadeUp key={highlight.number} delay={hIdx * 0.06}>
                <div className="pt-3 sm:pt-0 border-t border-border-subtle/70">
                  <div className="flex items-center gap-2.5 mb-0.5">
                    <span className="font-mono text-xs text-[#B69A72] font-semibold tracking-widest">
                      {highlight.number} //
                    </span>
                    <h3 className="font-serif text-base sm:text-lg uppercase tracking-tight text-ink font-light">
                      {highlight.title}
                    </h3>
                  </div>

                  <p className="body-xs text-muted-charcoal font-light leading-relaxed text-xs pl-6">
                    {highlight.desc}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. THE OUTCOME — 2-COLUMN CONTROLLED EDITORIAL CLOSURE */}
      <section className="w-full py-9 sm:py-12 lg:py-14 border-t border-border-subtle/60 bg-ivory">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
            {/* Left label (4 cols) */}
            <div className="lg:col-span-4">
              <FadeUp>
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#B69A72] block mb-1 font-medium">
                  THE OUTCOME
                </span>
                <h3 className="font-serif text-xl sm:text-2xl uppercase tracking-tight text-ink">
                  NARRATIVE & DISCIPLINE.
                </h3>
              </FadeUp>
            </div>

            {/* Right statement (8 cols) */}
            <div className="lg:col-span-8">
              <FadeUp delay={0.1}>
                <p className="font-serif text-xl sm:text-2xl lg:text-[1.65rem] font-light text-ink leading-relaxed mb-2.5">
                  &ldquo;{event.outcome.statement}&rdquo;
                </p>
                <p className="body-sm text-muted-charcoal font-light leading-relaxed text-xs sm:text-sm max-w-2xl">
                  {event.outcome.description}
                </p>
              </FadeUp>
            </div>
          </div>
        </Container>
      </section>

      {/* 7. SEQUENTIAL ARCHIVE NAVIGATION */}
      <section className="w-full py-6 sm:py-7.5 border-t border-b border-border-subtle/70 bg-[#FAF9F5]">
        <Container>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* PREVIOUS EVENT LINK */}
            <Link
              href={`/events/${prevEvent.slug}`}
              className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-muted-charcoal hover:text-[#B69A72] transition-colors group"
            >
              <Icon
                name="ArrowLeft"
                size={14}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              <div className="text-left">
                <span className="text-[10px] text-muted-charcoal/60 block">PREVIOUS PRODUCTION</span>
                <span className="font-sans font-medium text-ink group-hover:text-[#B69A72]">
                  {prevEvent.title}
                </span>
              </div>
            </Link>

            {/* RETURN TO ARCHIVE */}
            <Link
              href="/events"
              className="font-mono text-xs uppercase tracking-[0.22em] text-[#B69A72] hover:text-ink transition-colors font-medium border-b border-[#B69A72]/40 pb-0.5 hover:border-ink"
            >
              VIEW FULL ARCHIVE
            </Link>

            {/* NEXT EVENT LINK */}
            <Link
              href={`/events/${nextEvent.slug}`}
              className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-muted-charcoal hover:text-[#B69A72] transition-colors group text-right"
            >
              <div className="text-right">
                <span className="text-[10px] text-muted-charcoal/60 block">NEXT PRODUCTION</span>
                <span className="font-sans font-medium text-ink group-hover:text-[#B69A72]">
                  {nextEvent.title}
                </span>
              </div>
              <Icon
                name="ArrowRight"
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Container>
      </section>

      {/* 8. COMMISSION CTA */}
      <section
        className="w-full text-ink py-12 sm:py-15 lg:py-18 relative overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 95% 75% at 50% 35%, #C2A780 0%, #B69A72 65%, #A88B63 100%)',
        }}
      >
        <div className="absolute inset-0 bg-ink/[0.025] mix-blend-multiply pointer-events-none" />

        <Container className="relative z-10 text-center max-w-3xl mx-auto">
          <FadeUp>
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-ink/75 block mb-1.5 font-medium">
              PRODUCTION COMMISSION
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3rem] font-normal uppercase tracking-tight leading-[1.08] text-ink mb-2.5">
              LOOKING TO PRODUCE AN <br />
              EXTRAORDINARY GATHERING?
            </h2>

            <p className="body-base text-ink/90 max-w-xl mx-auto mb-5 font-light leading-relaxed text-xs sm:text-sm lg:text-base">
              Let&apos;s discuss the date, atmosphere, and ambition of your upcoming production.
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
                  EXPLORE ALL PRODUCTIONS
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
