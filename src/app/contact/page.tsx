'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Icon } from '@/components/ui/Icon';
import { FadeUp } from '@/components/animations/FadeUp';
import {
  ContactField,
  ContactSelect,
  ContactTextarea,
  ContactSuccess,
  ContactError,
  ContactDetailsPanel,
} from '@/components/contact';
import {
  CONTACT_CONFIG,
  EVENT_TYPE_OPTIONS,
  BUDGET_RANGE_OPTIONS,
} from '@/data/contactConfig';
import { submitInquiry, InquiryPayload } from '@/lib/inquiryService';

import { FaqSection } from '@/components/sections/FaqSection';

interface ExtendedInquiryForm extends InquiryPayload {
  termsAccepted: boolean;
}

export default function ContactPage() {
  const [formData, setFormData] = useState<ExtendedInquiryForm>({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    location: '',
    guestCount: '',
    budgetRange: '',
    message: '',
    referralSource: '',
    termsAccepted: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const validateField = (name: string, value: string | boolean): string => {
    switch (name) {
      case 'name':
        return typeof value === 'string' && !value.trim() ? 'Please enter your full name.' : '';
      case 'email':
        if (typeof value === 'string') {
          if (!value.trim()) return 'Please enter your email address.';
          const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
          if (!emailRegex.test(value.trim())) return 'Please enter a valid email address.';
        }
        return '';
      case 'eventType':
        return typeof value === 'string' && !value ? 'Please select an event type.' : '';
      case 'message':
        return typeof value === 'string' && !value.trim()
          ? 'Please provide details about your event vision.'
          : '';
      case 'termsAccepted':
        return !value ? 'You must accept the terms of engagement and privacy policy.' : '';
      default:
        return '';
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData((prev) => ({ ...prev, [name]: val }));

    if (errors[name]) {
      const errorMsg = validateField(name, val);
      setErrors((prev) => ({ ...prev, [name]: errorMsg }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      eventType: validateField('eventType', formData.eventType),
      message: validateField('message', formData.message),
      termsAccepted: validateField('termsAccepted', formData.termsAccepted),
    };

    const filteredErrors = Object.entries(newErrors).reduce((acc, [key, val]) => {
      if (val) acc[key] = val;
      return acc;
    }, {} as Record<string, string>);

    if (Object.keys(filteredErrors).length > 0) {
      setErrors(filteredErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const payload: InquiryPayload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone || undefined,
        eventType: formData.eventType,
        eventDate: formData.eventDate || undefined,
        location: formData.location || undefined,
        guestCount: formData.guestCount || undefined,
        budgetRange: formData.budgetRange || undefined,
        message: formData.message,
        referralSource: formData.referralSource || undefined,
      };

      const response = await submitInquiry(payload);

      if (response.success) {
        setSubmitStatus('success');
      } else {
        setSubmitStatus('error');
        setErrorMessage(response.message || 'Unable to submit your inquiry at this moment.');
      }
    } catch (err: unknown) {
      setSubmitStatus('error');
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to submit your inquiry at this moment.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      eventType: '',
      eventDate: '',
      location: '',
      guestCount: '',
      budgetRange: '',
      message: '',
      referralSource: '',
      termsAccepted: false,
    });
    setErrors({});
    setSubmitStatus('idle');
    setErrorMessage('');
  };

  return (
    <main className="w-full bg-ivory text-ink pt-18 sm:pt-22 lg:pt-26 pb-12 overflow-x-hidden">
      {/* 1. DEDICATED HERO SECTION (PRESERVED & ELEVATED) */}
      <section className="w-full pb-10 sm:pb-14 border-b border-border-subtle/60">
        <Container>
          <FadeUp>
            <div className="max-w-4xl">
              <Eyebrow className="tracking-[0.25em] mb-2 text-[#B69A72]">
                START A CONVERSATION
              </Eyebrow>

              <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-[4rem] font-light uppercase tracking-tight leading-[1.06] text-ink mb-4 sm:mb-5">
                Let&apos;s create something <br />
                remarkable.
              </h1>

              <p className="body-lg text-muted-charcoal max-w-2xl font-light leading-relaxed text-sm sm:text-base lg:text-lg mb-5">
                Tell us what you&apos;re imagining. We&apos;ll take it from there.
              </p>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-3 border-t border-border-subtle/60 text-xs font-mono uppercase tracking-[0.2em] text-[#B69A72]">
                <span>COMMISSION & INQUIRIES</span>
                <span className="text-border-subtle">•</span>
                <span>GLOBAL PRODUCTION DIRECTORY</span>
              </div>
            </div>
          </FadeUp>
        </Container>
      </section>

      {/* 2. MAIN 2-COLUMN UNIFIED CONTACT EXPERIENCE */}
      <section className="w-full py-12 sm:py-16 lg:py-20 border-b border-border-subtle/60 bg-ivory">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 xl:gap-16 items-start">
            {/* LEFT: DIRECT CONTACT & CAPABILITY DIRECTORY (5 cols on lg) */}
            <div className="lg:col-span-5 space-y-6">
              <FadeUp>
                <ContactDetailsPanel showStudioAddress={true} />
              </FadeUp>
            </div>

            {/* RIGHT: FULL INQUIRY EXPERIENCE (7 cols on lg) */}
            <div className="lg:col-span-7">
              <FadeUp delay={0.1}>
                <div className="bg-ivory border border-border-subtle/70 p-6 sm:p-8 lg:p-10 rounded-[3px] shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
                  <div className="pb-4 mb-6 border-b border-border-subtle/60 flex items-center justify-between">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B69A72] font-medium block">
                        COMMISSION SPECIFICATION
                      </span>
                      <p className="font-sans text-xs text-muted-charcoal/80 font-light mt-0.5">
                        Complete inquiry specification for bespoke event commissions.
                      </p>
                    </div>
                    <span className="text-[10px] font-mono text-muted-charcoal/70 uppercase shrink-0">
                      * REQUIRED
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    {submitStatus === 'success' ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ContactSuccess
                          name={formData.name}
                          onReset={handleReset}
                          showBackToHome={true}
                        />
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleSubmit}
                        noValidate
                        className="space-y-5"
                      >
                        {submitStatus === 'error' && (
                          <ContactError
                            message={errorMessage || 'Unable to submit your inquiry at this moment.'}
                            onRetry={() => setSubmitStatus('idle')}
                          />
                        )}

                        {/* 1. FULL NAME & 2. EMAIL ADDRESS */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <ContactField
                            id="name"
                            name="name"
                            label="Full Name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g. Alex Morgan"
                            error={errors.name}
                          />

                          <ContactField
                            id="email"
                            name="email"
                            type="email"
                            label="Email Address"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="e.g. alex@example.com"
                            error={errors.email}
                          />
                        </div>

                        {/* 3. PHONE NUMBER & 4. EVENT TYPE */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <ContactField
                            id="phone"
                            name="phone"
                            type="tel"
                            label="Phone Number"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+44 / +1 / International"
                          />

                          <ContactSelect
                            id="eventType"
                            name="eventType"
                            label="Event Type"
                            required
                            options={EVENT_TYPE_OPTIONS}
                            placeholder="Select event type..."
                            value={formData.eventType}
                            onChange={handleChange}
                            error={errors.eventType}
                          />
                        </div>

                        {/* 5. EVENT DATE & 6. LOCATION */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <ContactField
                            id="eventDate"
                            name="eventDate"
                            label="Event Date / Season"
                            value={formData.eventDate}
                            onChange={handleChange}
                            placeholder="e.g. Autumn 2026 / Oct 14"
                          />

                          <ContactField
                            id="location"
                            name="location"
                            label="Destination / Venue"
                            value={formData.location}
                            onChange={handleChange}
                            placeholder="e.g. Lake Como, Paris, Tokyo"
                          />
                        </div>

                        {/* 7. GUEST COUNT & 8. BUDGET RANGE */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <ContactField
                            id="guestCount"
                            name="guestCount"
                            label="Guest Count"
                            value={formData.guestCount}
                            onChange={handleChange}
                            placeholder="e.g. 150 guests / Intimate gathering"
                          />

                          <ContactSelect
                            id="budgetRange"
                            name="budgetRange"
                            label="Budget Range"
                            options={BUDGET_RANGE_OPTIONS}
                            placeholder="Select budget range..."
                            value={formData.budgetRange}
                            onChange={handleChange}
                          />
                        </div>

                        {/* 9. EVENT DETAILS / VISION */}
                        <ContactTextarea
                          id="message"
                          name="message"
                          label="Event Details / Vision"
                          required
                          rows={4}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Describe your ambition, atmosphere, spatial requirements, and expectations..."
                          error={errors.message}
                        />

                        {/* 10. HOW DID YOU HEAR ABOUT ELAN */}
                        <ContactField
                          id="referralSource"
                          name="referralSource"
                          label="How did you hear about ELAN?"
                          value={formData.referralSource}
                          onChange={handleChange}
                          placeholder="Private referral / Press / Event attendance / Architectural journal"
                        />

                        {/* TERMS CHECKBOX */}
                        <div className="pt-1">
                          <label
                            htmlFor="termsAccepted"
                            className="flex items-start gap-3 cursor-pointer group/terms"
                          >
                            <input
                              type="checkbox"
                              id="termsAccepted"
                              name="termsAccepted"
                              required
                              aria-required="true"
                              aria-invalid={Boolean(errors.termsAccepted)}
                              aria-describedby={errors.termsAccepted ? 'terms-error' : undefined}
                              checked={formData.termsAccepted}
                              onChange={handleChange}
                              className="w-4 h-4 mt-0.5 accent-[#B69A72] cursor-pointer rounded-xs focus:ring-2 focus:ring-[#B69A72]"
                            />
                            <span className="text-xs text-muted-charcoal leading-relaxed select-none">
                              I accept the terms of engagement and privacy policy.{' '}
                              <span className="text-[#B69A72]" aria-hidden="true">*</span>
                            </span>
                          </label>
                          {errors.termsAccepted && (
                            <p
                              id="terms-error"
                              className="text-xs text-red-600 mt-1.5 font-sans"
                              role="alert"
                            >
                              {errors.termsAccepted}
                            </p>
                          )}
                        </div>

                        {/* PRIMARY CTA: SEND INQUIRY */}
                        <div className="pt-3">
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="group inline-flex items-center gap-2.5 bg-[#B69A72] text-ink hover:bg-[#A28660] px-8 py-3.5 rounded-[2px] font-sans text-xs font-medium tracking-[0.2em] uppercase transition-all duration-300 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A72] disabled:opacity-50 cursor-pointer"
                          >
                            <span>{isSubmitting ? 'SENDING INQUIRY...' : 'SEND INQUIRY'}</span>
                            <Icon
                              name="ArrowRight"
                              size={14}
                              strokeWidth={1.75}
                              className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                          </button>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </FadeUp>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. EDITORIAL SUPPORTING SECTION WITH CONTEXTUAL FAQ */}
      <section className="w-full py-14 sm:py-20 lg:py-24 border-b border-border-subtle/60 bg-[#FAF9F5]">
        <Container className="max-w-3xl mx-auto text-center">
          <FadeUp>
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-[#B69A72] block mb-2 font-medium">
              PRODUCTION PROTOCOL
            </span>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-ink mb-3 leading-tight">
              The first step is simple.
            </h2>

            <p className="body-base text-muted-charcoal font-light leading-relaxed text-xs sm:text-sm lg:text-base mb-6">
              Share the essentials. We&apos;ll take the conversation from there.
            </p>

            {/* CONTEXTUAL FAQ LINK */}
            <div className="pt-2">
              <Link
                href="#faq"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#B69A72] hover:text-ink transition-colors border-b border-[#B69A72]/40 pb-0.5 hover:border-ink group"
              >
                <span>QUESTIONS BEFORE YOU BEGIN? VIEW FAQ</span>
                <Icon
                  name="ArrowRight"
                  size={12}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </FadeUp>
        </Container>
      </section>

      {/* 4. FAQ ACCORDION SECTION (INTEGRATED INSIDE CONTACT) */}
      <FaqSection />

      {/* 5. CLOSING STATEMENT */}
      <section className="w-full py-10 sm:py-14 text-center bg-ivory">
        <Container>
          <FadeUp>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#B69A72] block mb-1 font-medium">
              {CONTACT_CONFIG.brandName}
            </span>
            <p className="font-serif text-xl sm:text-2xl font-light text-ink uppercase tracking-tight">
              MADE WITH INTENTION.
            </p>
          </FadeUp>
        </Container>
      </section>
    </main>
  );
}
