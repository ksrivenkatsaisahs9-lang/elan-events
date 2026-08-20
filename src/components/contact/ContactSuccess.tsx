'use client';

import React from 'react';
import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';

export interface ContactSuccessProps {
  name?: string;
  onReset: () => void;
  showBackToHome?: boolean;
}

export const ContactSuccess: React.FC<ContactSuccessProps> = ({
  name,
  onReset,
  showBackToHome = false,
}) => {
  return (
    <div
      className="bg-ink/5 border border-[#B69A72]/40 p-8 sm:p-10 rounded-[3px] text-ink"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-3 mb-3 text-[#B69A72]">
        <Icon name="CheckCircle2" size={22} strokeWidth={1.75} />
        <h3 className="font-serif text-2xl uppercase tracking-tight text-ink font-normal">
          Inquiry Received
        </h3>
      </div>
      <p className="body-base text-ink font-light leading-relaxed mb-2">
        Thank you. Your inquiry has been received.
      </p>
      <p className="body-sm text-muted-charcoal font-light leading-relaxed mb-6">
        Our executive creative team will review the details{name ? ` for ` : ''}
        {name && <span className="font-medium text-ink">{name}</span>} and respond within 24 hours.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 border border-ink/30 px-5 py-2.5 rounded-[2px] font-sans text-xs uppercase tracking-[0.2em] font-medium text-ink hover:bg-ink hover:text-ivory transition-all duration-300 focus:outline-none cursor-pointer"
        >
          SEND ANOTHER INQUIRY
        </button>

        {showBackToHome && (
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-ink hover:text-[#B69A72] transition-colors"
          >
            <span>BACK TO HOME</span>
            <Icon name="ArrowRight" size={12} />
          </Link>
        )}
      </div>
    </div>
  );
};
