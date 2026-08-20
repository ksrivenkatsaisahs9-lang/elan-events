import React from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
import { CinematicSlideshow } from '@/components/sections/CinematicSlideshow';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { PortfolioSection } from '@/components/sections/PortfolioSection';
import { GallerySection } from '@/components/sections/GallerySection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { FaqSection } from '@/components/sections/FaqSection';

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <HeroSection />

      {/* 2. CINEMATIC EVENT SLIDESHOW */}
      <CinematicSlideshow />

      {/* 3. UNIFIED ABOUT ELAN SECTION (STORY, PROOF & PHILOSOPHY) */}
      <AboutSection />

      {/* 4. SERVICES SECTION */}
      <ServicesSection />

      {/* 5. FEATURED EVENTS / PORTFOLIO SECTION */}
      <PortfolioSection />

      {/* 6. THE GALLERY SECTION */}
      <GallerySection />

      {/* 7. PROCESS SECTION */}
      <ProcessSection />

      {/* 8. CLIENT TESTIMONIALS SECTION */}
      <TestimonialsSection />

      {/* 9. FINAL BANNER CTA SECTION */}
      <FinalCtaSection />

      {/* 10. CONTACT / TALK TO US SECTION */}
      <ContactSection />

      {/* 11. FAQS ACCORDION SECTION */}
      <FaqSection />
    </>
  );
}
