'use client';

import React, { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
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
import { EVENT_TYPE_OPTIONS } from '@/data/contactConfig';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    eventType: '',
    eventDate: '',
    location: '',
    guestCount: '',
    message: '',
    termsAccepted: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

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
    setSubmitError(null);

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

    try {
      // Clean frontend submission state handler
      await new Promise((resolve) => setTimeout(resolve, 500));
      setIsSubmitted(true);
    } catch {
      setSubmitError(
        'Unable to submit your inquiry at this moment. Please try again or reach us directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      email: '',
      eventType: '',
      eventDate: '',
      location: '',
      guestCount: '',
      message: '',
      termsAccepted: false,
    });
    setErrors({});
    setSubmitError(null);
  };

  return (
    <section
      id="contact-section"
      className="w-full bg-ivory text-ink pt-14 sm:pt-18 lg:pt-20 pb-8 sm:pb-12 lg:pb-14 border-t border-border-subtle/50"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 xl:gap-16 items-start">
          {/* LEFT: INQUIRY FORM (7 cols on lg) */}
          <div className="lg:col-span-7 max-w-2xl">
            <FadeUp>
              <Eyebrow>Contact</Eyebrow>
              <Heading
                level={2}
                display="h2"
                className="text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-ink mt-1.5 mb-3"
              >
                TALK TO US
              </Heading>
              <p className="body-base text-muted-charcoal font-light leading-relaxed mb-8 sm:mb-10">
                Tell us what you are dreaming. We will handle the rest.
              </p>

              {isSubmitted ? (
                <ContactSuccess name={formData.name} onReset={handleReset} />
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {submitError && (
                    <ContactError message={submitError} onRetry={() => setSubmitError(null)} />
                  )}

                  {/* FULL NAME */}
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

                  {/* EMAIL ADDRESS */}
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

                  {/* EVENT TYPE */}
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

                  {/* STRUCTURED EVENT DETAILS (DATE & LOCATION GRID) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* EVENT DATE */}
                    <ContactField
                      id="eventDate"
                      name="eventDate"
                      label="Event Date"
                      value={formData.eventDate}
                      onChange={handleChange}
                      placeholder="e.g. Autumn 2026 / Oct 14"
                    />

                    {/* LOCATION / CITY */}
                    <ContactField
                      id="location"
                      name="location"
                      label="Location / City"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="e.g. Lake Como, Paris, Mumbai"
                    />
                  </div>

                  {/* GUEST COUNT */}
                  <ContactField
                    id="guestCount"
                    name="guestCount"
                    label="Guest Count"
                    value={formData.guestCount}
                    onChange={handleChange}
                    placeholder="e.g. 150 guests / Intimate gathering"
                  />

                  {/* EVENT DETAILS / VISION */}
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
                      <p id="terms-error" className="text-xs text-red-600 mt-1.5 font-sans" role="alert">
                        {errors.termsAccepted}
                      </p>
                    )}
                  </div>

                  {/* PRIMARY CTA: SEND INQUIRY */}
                  <div className="pt-2">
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
                </form>
              )}
            </FadeUp>
          </div>

          {/* RIGHT: DIRECT CONTACT & GLOBAL PRODUCTION PANEL (5 cols on lg) */}
          <div className="lg:col-span-5">
            <FadeUp delay={0.2}>
              <ContactDetailsPanel />
            </FadeUp>
          </div>
        </div>
      </Container>
    </section>
  );
};
