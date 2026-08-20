import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { ElanEmblem } from '@/components/ui/ElanEmblem';
import { BRAND_CONFIG } from '@/lib/brand';

export const Footer: React.FC = () => {
  return (
    <footer
      className="w-full text-ivory pt-14 sm:pt-16 lg:pt-18 pb-10 sm:pb-12 border-t border-ivory/10 overflow-hidden relative"
      style={{
        background:
          'radial-gradient(ellipse 95% 75% at 50% 15%, #1E282F 0%, #151E24 60%, #10161A 100%)',
      }}
    >
      <Container>
        {/* MAIN FOOTER GRID (4 BALANCED EDITORIAL ZONES) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-10 sm:mb-12">
          {/* BRAND COLUMN (5 Cols on lg) */}
          <div className="lg:col-span-5 pr-0 lg:pr-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 mb-4 group focus:outline-none"
            >
              <ElanEmblem
                size={22}
                className="text-[#B69A72] transition-transform duration-300 group-hover:scale-105"
              />
              <h3 className="font-serif text-2xl sm:text-3xl font-light tracking-tight text-ivory group-hover:text-[#B69A72] transition-colors duration-300">
                {BRAND_CONFIG.name.split(' ')[0]}{' '}
                <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-[#B69A72] font-medium align-middle ml-1">
                  {BRAND_CONFIG.name.split(' ')[1]}
                </span>
              </h3>
            </Link>

            <p className="body-sm text-ivory/70 font-light max-w-sm mb-6 leading-relaxed">
              {BRAND_CONFIG.description}
            </p>

            {/* SOCIAL LINKS (MINIMAL ACCESSIBLE ICONS) */}
            <div className="flex items-center gap-3">
              {BRAND_CONFIG.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow ELAN on ${social.name}`}
                  className="w-9 h-9 rounded-full bg-ivory/5 text-ivory/75 hover:text-[#B69A72] hover:bg-ivory/10 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B69A72]"
                >
                  <Icon name={social.icon} size={15} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* NAVIGATION COLUMN (2 Cols on lg) */}
          <div className="lg:col-span-2">
            <h4 className="font-sans text-[11px] uppercase tracking-[0.22em] font-medium text-[#B69A72] mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs uppercase tracking-[0.14em] font-light text-ivory/75">
              {[
                { label: 'Home', href: '/' },
                { label: 'About', href: '/about' },
                { label: 'Services', href: '/services' },
                { label: 'Events', href: '/events' },
                { label: 'Gallery', href: '/gallery' },
                { label: 'Reviews', href: '/reviews' },
                { label: 'Contact', href: '/contact' },
                { label: 'FAQ', href: '/contact#faq' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-block py-0.5 hover:text-[#B69A72] hover:translate-x-1 transition-all duration-300 focus:outline-none"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES COLUMN (2 Cols on lg) */}
          <div className="lg:col-span-2">
            <h4 className="font-sans text-[11px] uppercase tracking-[0.22em] font-medium text-[#B69A72] mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs uppercase tracking-[0.14em] font-light text-ivory/75">
              {[
                { label: 'Wedding Planning', href: '/services' },
                { label: 'Corporate Events', href: '/services' },
                { label: 'Private Parties', href: '/services' },
                { label: 'Concerts & Artist Management', href: '/services' },
              ].map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="inline-block py-0.5 hover:text-[#B69A72] hover:translate-x-1 transition-all duration-300 focus:outline-none"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* DIRECT CONTACT COLUMN (3 Cols on lg) */}
          <div className="lg:col-span-3">
            <h4 className="font-sans text-[11px] uppercase tracking-[0.22em] font-medium text-[#B69A72] mb-4">
              Direct Contact
            </h4>
            <ul className="space-y-3.5 text-xs text-ivory/80">
              <li>
                <span className="block text-ivory/45 uppercase tracking-[0.18em] text-[10px] mb-0.5">
                  Email
                </span>
                <a
                  href={`mailto:${BRAND_CONFIG.contact.email}`}
                  className="font-light text-ivory/90 hover:text-[#B69A72] underline-offset-4 hover:underline transition-colors duration-300 focus:outline-none"
                >
                  {BRAND_CONFIG.contact.email}
                </a>
              </li>
              <li>
                <span className="block text-ivory/45 uppercase tracking-[0.18em] text-[10px] mb-0.5">
                  Phone
                </span>
                <a
                  href={`tel:${BRAND_CONFIG.contact.phone.replace(/\s+/g, '')}`}
                  className="font-light text-ivory/90 hover:text-[#B69A72] underline-offset-4 hover:underline transition-colors duration-300 focus:outline-none"
                >
                  {BRAND_CONFIG.contact.phone}
                </a>
              </li>
              <li>
                <span className="block text-ivory/45 uppercase tracking-[0.18em] text-[10px] mb-0.5">
                  Hubs
                </span>
                <span className="font-light text-ivory/85">
                  London · Zurich · Tokyo
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* REFINED HORIZONTAL DIVIDER */}
        <div className="border-t border-ivory/10 my-6 sm:my-8" />

        {/* FOOTER BOTTOM LEGAL & EDITORIAL MICRO-LINE */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-ivory/60 font-sans">
          <p>© {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved.</p>

          {/* EDITORIAL MICRO-LINE */}
          <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#B69A72]/85 font-medium select-none text-center">
            ELAN EVENTS — BESPOKE CELEBRATIONS & PRODUCTIONS
          </span>

          {/* LEGAL LINKS */}
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-[#B69A72] transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link href="/about" className="hover:text-[#B69A72] transition-colors duration-300">
              Terms
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};
