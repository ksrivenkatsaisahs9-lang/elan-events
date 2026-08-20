'use client';

import React from 'react';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { LinkArrow } from '@/components/ui/LinkArrow';
import { Icon } from '@/components/ui/Icon';
import { FadeUp } from '@/components/animations/FadeUp';
import { StaggerChildren, StaggerItem } from '@/components/animations/StaggerChildren';

export const WhyUsSection: React.FC = () => {
  const pillars = [
    {
      num: '01',
      title: 'CREATIVE THINKING',
      icon: 'Sparkles',
      description: 'We find the angle no one else sees, turning familiar ideas into experiences that feel entirely your own.',
    },
    {
      num: '02',
      title: 'ATTENTION TO DETAIL',
      icon: 'AlertTriangle',
      description: 'A crooked fork or a late cue is a failure. We obsess over the details so you never have to.',
    },
    {
      num: '03',
      title: 'EXPERIENCED TEAM',
      icon: 'Briefcase',
      description: 'A decade of work means we have seen the chaos and learned exactly how to tame it.',
    },
    {
      num: '04',
      title: 'SEAMLESS EXECUTION',
      icon: 'Layers',
      description: 'The machinery runs silent. You see the magic, not the work behind it.',
    },
  ];

  return (
    <section id="why-us-section" className="w-full bg-ivory text-ink py-20 sm:py-28 lg:py-36 border-t border-border-subtle/50">
      <Container>
        {/* HEADER SPLIT */}
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-end mb-16 sm:mb-20">
            <div>
              <Eyebrow>Why us</Eyebrow>
              <Heading level={2} display="h1" className="uppercase tracking-tight">
                THE DIFFERENCE IS IN <br className="hidden sm:block" />
                THE DETAILS
              </Heading>
            </div>
            <div>
              <p className="body-base text-muted-charcoal font-light leading-relaxed max-w-lg lg:ml-auto">
                Anyone can book a venue. Few can command a room. We bring a discipline to celebration that others lack.
              </p>
            </div>
          </div>
        </FadeUp>

        {/* 4-COLUMN EDITORIAL PILLARS GRID */}
        <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-14 sm:mb-16">
          {pillars.map((pillar) => (
            <StaggerItem key={pillar.num} className="h-full">
              <div className="group h-full flex flex-col justify-between py-2 lg:pr-8 xl:pr-10 lg:border-r lg:border-border-subtle/40 lg:last:border-r-0">
                <div>
                  {/* METADATA ICON & NUMBER */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-sans text-xs uppercase tracking-widest text-ink/40 font-medium">
                      {pillar.num}
                    </span>
                    <div className="text-ink group-hover:text-accent-cyan transition-colors duration-300">
                      <Icon name={pillar.icon} size={22} />
                    </div>
                  </div>

                  {/* TITLE & DESCRIPTION */}
                  <h3 className="font-serif text-xl sm:text-2xl font-normal uppercase tracking-tight text-ink mb-3 group-hover:text-accent-cyan transition-colors duration-300">
                    {pillar.title}
                  </h3>
                  <p className="body-sm text-muted-charcoal font-light leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>

        {/* BOTTOM CTA LINK */}
        <FadeUp delay={0.3}>
          <div className="flex justify-start">
            <LinkArrow href="/about" className="text-sm font-medium tracking-widest uppercase">
              ABOUT US
            </LinkArrow>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
};
