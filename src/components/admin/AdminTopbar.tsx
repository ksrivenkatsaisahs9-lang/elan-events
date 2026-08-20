'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from '@/components/ui/Icon';

const PATH_TITLES: Record<string, string> = {
  '/admin/dashboard': 'Executive Overview',
  '/admin/content': 'Content Architecture',
  '/admin/events': 'Events & Productions',
  '/admin/gallery': 'Gallery Asset Management',
  '/admin/reviews': 'Client Perspectives',
  '/admin/inquiries': 'Client Inquiries Inbox',
  '/admin/media': 'Media & Asset Library',
  '/admin/users': 'Administrative Access',
  '/admin/settings': 'System & Brand Settings',
};

export const AdminTopbar: React.FC = () => {
  const pathname = usePathname();
  const pageTitle = PATH_TITLES[pathname] || 'Admin Console';

  return (
    <header className="h-16 bg-[#0B0F13] text-[#F3EFE6] border-b border-white/[0.08] px-6 sm:px-8 flex items-center justify-between flex-shrink-0">
      {/* Page Title & Breadcrumb */}
      <div className="flex items-center gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B69A72] font-semibold">
          CMS
        </span>
        <span className="text-white/20">/</span>
        <h1 className="font-serif text-lg font-light tracking-tight text-[#F3EFE6]">
          {pageTitle}
        </h1>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        {/* Status Indicator */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-[2px] bg-white/[0.03] border border-white/[0.06] font-mono text-[10px] uppercase tracking-[0.2em] text-[#F3EFE6]/60">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span>PRODUCTION READY</span>
        </div>

        {/* Public Website Link */}
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] bg-white/[0.04] hover:bg-[#B69A72] text-[#F3EFE6]/80 hover:text-[#080B0E] border border-white/[0.08] hover:border-[#B69A72] font-mono text-[10px] uppercase tracking-[0.22em] font-medium transition-all duration-200"
        >
          <span>VIEW SITE</span>
          <Icon name="ArrowUpRight" size={12} />
        </Link>
      </div>
    </header>
  );
};
