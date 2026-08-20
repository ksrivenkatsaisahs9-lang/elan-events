'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { BRAND_CONFIG } from '@/lib/brand';
import { cn } from '@/lib/utils';
import { ElanEmblem } from '@/components/ui/ElanEmblem';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  // Synchronize sticky transition with page location (tied to Archive section on home)
  useEffect(() => {
    if (!isHomePage) {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 40);
      };
      handleScroll();
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }

    const st = ScrollTrigger.create({
      trigger: '#cinematic-slideshow',
      start: 'top 120px',
      onEnter: () => setIsScrolled(true),
      onLeaveBack: () => setIsScrolled(false),
    });

    return () => {
      st.kill();
    };
  }, [isHomePage, pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu on ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  // Close menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Determine visual styling based on page and scroll position
  const isTransparentState = isHomePage && !isScrolled && !isMobileMenuOpen;

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-40 w-full transition-all duration-500 ease-out',
          isTransparentState
            ? 'bg-transparent text-ivory py-6'
            : 'bg-ivory/95 backdrop-blur-md text-ink py-4 border-b border-border-subtle/60 shadow-xs'
        )}
      >
        <Container className="flex items-center justify-between">
          {/* BRAND LOGO / WORDMARK WITH PROPRIETARY ELAN EMBLEM */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 focus:outline-none focus:ring-2 focus:ring-accent-cyan/50 rounded-sm"
            aria-label="ELAN Events — Home"
          >
            <ElanEmblem
              size={18}
              className="text-[#B69A72] transition-transform duration-300 group-hover:scale-105"
            />
            <span
              className={cn(
                'font-serif text-xl sm:text-2xl font-light tracking-tight transition-colors duration-300',
                isTransparentState ? 'text-ivory group-hover:text-accent-cyan' : 'text-ink group-hover:text-accent-cyan'
              )}
            >
              {BRAND_CONFIG.name.split(' ')[0]}{' '}
              <span className="font-sans font-medium text-xs tracking-widest uppercase text-accent-cyan align-super ml-1">
                {BRAND_CONFIG.name.split(' ')[1] || 'EVENTS'}
              </span>
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav
            className="hidden lg:flex items-center gap-8"
            aria-label="Desktop Navigation"
          >
            {BRAND_CONFIG.navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'relative py-1 text-xs uppercase tracking-widest font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-cyan/50 rounded-xs',
                    isActive
                      ? isTransparentState
                        ? 'text-accent-cyan'
                        : 'text-ink font-semibold'
                      : isTransparentState
                      ? 'text-ivory/80 hover:text-ivory'
                      : 'text-muted-charcoal hover:text-ink'
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-cyan"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* HEADER ACTIONS (RIGHT) */}
          <div className="flex items-center gap-4">
            {/* Book CTA */}
            <Link href="/contact" className="hidden sm:inline-block">
              <Button variant="primary" size="sm" icon="ArrowRight">
                Book
              </Button>
            </Link>

            {/* Menu Toggle Button (Mobile & Tablet) */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                'inline-flex items-center justify-center p-2.5 rounded-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-cyan/50 cursor-pointer',
                isTransparentState
                  ? 'text-ivory hover:text-accent-cyan bg-ink/30 backdrop-blur-xs'
                  : 'text-ink hover:text-accent-cyan bg-ink/5'
              )}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            >
              <span className="text-xs uppercase tracking-widest font-medium mr-2 hidden xs:inline">
                Menu
              </span>
              <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={20} />
            </button>
          </div>
        </Container>
      </header>

      {/* FULLSCREEN MOBILE / EXPANDABLE MENU OVERLAY */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-dark-slate text-ivory p-6 sm:p-10 lg:p-16 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation Overlay"
          >
            {/* OVERLAY HEADER */}
            <div className="flex items-center justify-between border-b border-ivory/10 pb-6">
              <Link
                href="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="group flex items-center gap-2.5 font-serif text-2xl font-light tracking-tight text-ivory hover:text-accent-cyan transition-colors focus:outline-none focus:ring-2 focus:ring-accent-cyan/50 rounded-sm"
                aria-label="ELAN Events — Home"
              >
                <ElanEmblem
                  size={18}
                  className="text-[#B69A72] transition-transform duration-300 group-hover:scale-105"
                />
                <span>
                  {BRAND_CONFIG.name.split(' ')[0]}{' '}
                  <span className="font-sans text-xs uppercase tracking-widest text-accent-cyan align-super">
                    {BRAND_CONFIG.name.split(' ')[1]}
                  </span>
                </span>
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-sm text-ivory/70 hover:text-ivory hover:bg-ivory/10 transition-colors focus:outline-none focus:ring-2 focus:ring-accent-cyan"
                aria-label="Close menu"
              >
                <Icon name="X" size={24} />
              </button>
            </div>

            {/* NAVIGATION LINKS */}
            <div className="my-auto py-10 max-w-xl">
              <span className="eyebrow block mb-6 text-accent-cyan">Navigation Menu</span>
              <ul className="space-y-4 sm:space-y-6">
                {BRAND_CONFIG.navLinks.map((link, idx) => {
                  const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.06 + 0.1, duration: 0.4 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={cn(
                          'group inline-flex items-center font-serif text-3xl sm:text-4xl lg:text-5xl font-light transition-all duration-300',
                          isActive ? 'text-accent-cyan' : 'text-ivory hover:text-accent-cyan'
                        )}
                      >
                        <span className="text-xs font-sans text-ivory/40 mr-4 group-hover:text-accent-cyan">
                          0{idx + 1}
                        </span>
                        <span>{link.label}</span>
                        <Icon
                          name="ArrowUpRight"
                          size={24}
                          className="ml-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-accent-cyan"
                        />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              {/* BOOK AN EVENT ACTION */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="mt-10 pt-8 border-t border-ivory/10 flex flex-wrap gap-4 items-center"
              >
                <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="primary" size="lg" icon="ArrowRight">
                    Book an Event
                  </Button>
                </Link>
              </motion.div>
            </div>

            {/* OVERLAY FOOTER INFO */}
            <div className="pt-6 border-t border-ivory/10 flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs text-ivory/60 gap-4">
              <div>
                <p className="font-medium text-ivory/80">{BRAND_CONFIG.contact.email}</p>
                <p>{BRAND_CONFIG.contact.location}</p>
              </div>
              <div className="flex gap-4">
                {BRAND_CONFIG.socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent-cyan transition-colors"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
