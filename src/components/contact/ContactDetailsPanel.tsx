'use client';

import React from 'react';
import { Icon } from '@/components/ui/Icon';
import { CONTACT_CONFIG } from '@/data/contactConfig';
import { cn } from '@/lib/utils';

export interface ContactDetailsPanelProps {
  className?: string;
  showStudioAddress?: boolean;
}

export const ContactDetailsPanel: React.FC<ContactDetailsPanelProps> = ({
  className,
  showStudioAddress = false,
}) => {
  return (
    <div
      className={cn(
        'p-8 sm:p-10 lg:p-11 bg-ink text-ivory rounded-[3px] shadow-xs border border-ivory/10 flex flex-col justify-between',
        className
      )}
    >
      <div>
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#B69A72] font-medium block mb-2.5">
          Direct Contact
        </span>
        <h3 className="font-serif text-3xl font-light uppercase tracking-tight text-ivory mb-4">
          {CONTACT_CONFIG.brandName}
        </h3>
        <p className="body-sm text-ivory/80 font-light leading-relaxed mb-7">
          {CONTACT_CONFIG.globalProduction.statement}
        </p>

        <div className="space-y-5 border-t border-ivory/15 pt-5 text-sm">
          {/* EMAIL */}
          <div className="flex items-start gap-4">
            <Icon
              name="Mail"
              size={18}
              strokeWidth={1.5}
              className="text-[#B69A72] shrink-0 mt-0.5"
            />
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-ivory/45 mb-0.5">
                Email
              </span>
              <a
                href={`mailto:${CONTACT_CONFIG.email}`}
                className="text-ivory/90 hover:text-[#B69A72] underline-offset-4 hover:underline transition-colors duration-300"
              >
                {CONTACT_CONFIG.email}
              </a>
            </div>
          </div>

          {/* DIRECT PHONE */}
          <div className="flex items-start gap-4">
            <Icon
              name="Phone"
              size={18}
              strokeWidth={1.5}
              className="text-[#B69A72] shrink-0 mt-0.5"
            />
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-ivory/45 mb-0.5">
                Direct Phone
              </span>
              <a
                href={`tel:${CONTACT_CONFIG.phone.replace(/[^+\d]/g, '')}`}
                className="text-ivory/90 hover:text-[#B69A72] underline-offset-4 hover:underline transition-colors duration-300"
              >
                {CONTACT_CONFIG.phone}
              </a>
            </div>
          </div>

          {/* MAYFAIR STUDIO (OPTIONAL / EXPANDED) */}
          {showStudioAddress && (
            <div className="flex items-start gap-4">
              <Icon
                name="MapPin"
                size={18}
                strokeWidth={1.5}
                className="text-[#B69A72] shrink-0 mt-0.5"
              />
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-ivory/45 mb-0.5">
                  {CONTACT_CONFIG.studio.name}
                </span>
                <address className="not-italic text-ivory/85 text-xs font-light leading-relaxed">
                  {CONTACT_CONFIG.studio.address}
                </address>
              </div>
            </div>
          )}

          {/* GLOBAL PRODUCTION DESTINATIONS */}
          <div className="flex items-start gap-4 group/hub">
            <Icon
              name="Globe"
              size={18}
              strokeWidth={1.5}
              className="text-[#B69A72] shrink-0 mt-0.5"
            />
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-ivory/45 mb-0.5">
                {CONTACT_CONFIG.globalProduction.capabilityTitle}
              </span>
              <span className="text-ivory/90 font-medium group-hover/hub:text-[#B69A72] transition-colors duration-300">
                {CONTACT_CONFIG.globalProduction.destinations}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* LOWER EDITORIAL CONTINUATION */}
      <div className="border-t border-ivory/15 pt-6 mt-8">
        <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-[#B69A72] font-medium block mb-2">
          {CONTACT_CONFIG.brandName} — {CONTACT_CONFIG.established}
        </span>

        <div className="mt-4 pt-4 border-t border-ivory/10">
          <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#B69A72] font-medium block mb-1">
            AVAILABLE WORLDWIDE
          </span>
          <p className="font-sans text-[11px] text-ivory/70 font-light leading-relaxed">
            {CONTACT_CONFIG.globalProduction.disciplines}
          </p>
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-ivory/45 block mt-2.5">
            {CONTACT_CONFIG.responseTime}
          </span>
        </div>
      </div>
    </div>
  );
};
