'use client';

import React from 'react';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { LinkArrow } from '@/components/ui/LinkArrow';
import { FadeUp } from '@/components/animations/FadeUp';
import { NumberCounter } from '@/components/animations/NumberCounter';

export const NumbersSection: React.FC = () => {
  const stats = [
    { value: 500, suffix: '+', label: 'EVENTS PRODUCED' },
    { value: 10, suffix: '+', label: 'YEARS OF CRAFT' },
    { value: 150, suffix: '+', label: 'CLIENTS SERVED' },
    { value: 25, suffix: '+', label: 'CITIES COVERED' },
  ];

  return (
    <section id="numbers-section" className="w-full bg-ivory text-ink py-20 sm:py-28 lg:py-36 border-t border-border-subtle/50">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT CONTENT COLUMN */}
          <FadeUp>
            <div className="max-w-xl">
              <Eyebrow>Numbers</Eyebrow>
              <Heading level={2} display="h1" className="uppercase tracking-tight mb-6">
                A RECORD WRITTEN IN <br className="hidden sm:block" />
                UNFORGETTABLE NIGHTS
              </Heading>

              <p className="body-base text-muted-charcoal font-light leading-relaxed mb-8 sm:mb-10">
                The work speaks in ballrooms and rooftops, in laughter and applause. These numbers are not vanity. They are proof of trust earned one event at a time.
              </p>

              {/* CTA LINK */}
              <LinkArrow href="/contact">Plan Yours</LinkArrow>
            </div>
          </FadeUp>

          {/* RIGHT 2x2 STATISTICS GRID */}
          <FadeUp delay={0.2}>
            <div className="grid grid-cols-2 gap-8 sm:gap-12 lg:gap-14 pt-4 lg:pt-0">
              {stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-ink tracking-tight mb-1">
                    <NumberCounter end={stat.value} suffix={stat.suffix} duration={2} />
                  </span>
                  <span className="font-sans text-xs uppercase tracking-widest font-medium text-muted-charcoal">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </Container>
    </section>
  );
};
