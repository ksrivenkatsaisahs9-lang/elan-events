'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import { FadeUp } from '@/components/animations/FadeUp';
import { cn } from '@/lib/utils';

interface TypedAnswerProps {
  text: string;
  isOpen: boolean;
}

const TypedAnswer: React.FC<TypedAnswerProps> = ({ text, isOpen }) => {
  const shouldReduceMotion = useReducedMotion();
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setDisplayedText('');
      return;
    }

    if (shouldReduceMotion) {
      setDisplayedText(text);
      return;
    }

    let currentIndex = 0;
    setDisplayedText('');

    const interval = setInterval(() => {
      currentIndex += 1;
      setDisplayedText(text.slice(0, currentIndex));
      if (currentIndex >= text.length) {
        clearInterval(interval);
      }
    }, 14);

    return () => {
      clearInterval(interval);
    };
  }, [isOpen, text, shouldReduceMotion]);

  return (
    <p className="body-base text-muted-charcoal font-light leading-relaxed pt-2 pb-4 max-w-3xl">
      {shouldReduceMotion ? text : displayedText}
    </p>
  );
};

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [faqItems, setFaqItems] = useState([
    {
      q: 'How far ahead should we book?',
      a: 'For weddings and large productions, 6 to 12 months is recommended. For private parties, 3 months is often sufficient. We also accommodate rapid-response projects subject to calendar availability.',
    },
    {
      q: 'What budgets do you work with?',
      a: 'We work with budgets that respect the scale and ambition of the event. We provide transparent, itemized proposals with zero hidden markups or compromised standards.',
    },
    {
      q: 'Can you manage destination events?',
      a: 'Yes. We have produced high-profile events across twenty-five cities globally, managing international travel, municipal permits, and elite local vendor networks.',
    },
    {
      q: 'Do you provide decoration and entertainment?',
      a: 'Both are core to our practice. We concept and build the spatial architecture, lighting, florals, and directly manage world-class artist booking and stage direction.',
    },
    {
      q: 'What if we only have a vague idea?',
      a: 'That is where our creative direction begins. We ask the right questions to extract your vision, shaping a complete sensory concept from your initial feeling.',
    },
  ]);

  useEffect(() => {
    async function loadFaqs() {
      try {
        const { createClient } = await import('@/lib/supabase/client');
        const supabase = createClient();
        const { data, error } = await supabase
          .from('faqs')
          .select('question, answer')
          .eq('published', true)
          .order('order_num', { ascending: true });

        if (!error && data && data.length > 0) {
          setFaqItems(data.map((f) => ({ q: f.question, a: f.answer })));
        }
      } catch {
        // Fallback
      }
    }
    loadFaqs();
  }, []);

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="w-full bg-ivory text-ink pt-8 sm:pt-10 lg:pt-12 pb-10 sm:pb-12 lg:pb-14 border-t border-border-subtle/50"
    >
      <Container className="max-w-4xl mx-auto">
        {/* CENTERED HEADER */}
        <FadeUp>
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <Eyebrow>FAQS</Eyebrow>
            <Heading level={2} display="h2" className="uppercase tracking-tight mb-2.5">
              THE QUESTIONS THAT MATTER
            </Heading>
            <p className="body-base text-muted-charcoal font-light leading-relaxed">
              Straight answers before you commit to a night worth remembering.
            </p>
          </div>
        </FadeUp>

        {/* ACCORDION LIST */}
        <FadeUp delay={0.2}>
          <div className="space-y-3 mb-10 sm:mb-12">
            {faqItems.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="border-b border-border-subtle/60 pb-3.5 transition-colors"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${idx}`}
                    className="w-full flex items-center justify-between py-3 text-left group focus:outline-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink/25 rounded-xs cursor-pointer"
                  >
                    <span className="font-serif text-lg sm:text-xl font-normal tracking-tight text-ink group-hover:text-[#B69A72] transition-colors pr-4">
                      {faq.q}
                    </span>
                    <span
                      className={cn(
                        'text-xl sm:text-2xl font-light select-none transition-colors duration-200 shrink-0 w-6 h-6 flex items-center justify-center leading-none',
                        isOpen ? 'text-[#B69A72] font-normal' : 'text-ink/50 group-hover:text-[#B69A72]'
                      )}
                      aria-hidden="true"
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${idx}`}
                        role="region"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <TypedAnswer text={faq.a} isOpen={isOpen} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </FadeUp>

        {/* MINI CTA ABOVE FOOTER */}
        <FadeUp delay={0.3}>
          <div className="text-center pt-6 border-t border-border-subtle/50">
            <p className="body-sm text-muted-charcoal font-light mb-3 leading-relaxed">
              Write to us. A real person will answer within a day.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-1.5 font-sans text-xs font-medium tracking-[0.25em] uppercase text-ink hover:text-[#B69A72] transition-colors duration-300 relative py-1 focus:outline-none"
            >
              <span className="relative">
                CONTACT
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#B69A72] transition-all duration-300 ease-out group-hover:w-full" />
              </span>
              <Icon
                name="ArrowUpRight"
                size={13}
                strokeWidth={1.75}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5 text-[#B69A72]"
              />
            </Link>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
};
