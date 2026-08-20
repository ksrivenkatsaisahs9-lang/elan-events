'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { ElanEmblem } from '@/components/ui/ElanEmblem';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: number;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: 'Compass' },
  { label: 'Content', href: '/admin/content', icon: 'FileText' },
  { label: 'Events', href: '/admin/events', icon: 'Calendar' },
  { label: 'Gallery', href: '/admin/gallery', icon: 'Image' },
  { label: 'Reviews', href: '/admin/reviews', icon: 'Star' },
  { label: 'Inquiries', href: '/admin/inquiries', icon: 'Mail' },
  { label: 'Media Library', href: '/admin/media', icon: 'Folder' },
  { label: 'Users', href: '/admin/users', icon: 'Users' },
  { label: 'Settings', href: '/admin/settings', icon: 'Settings' },
];

export const AdminSidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string>('admin@elanevents.com');
  const [adminName, setAdminName] = useState<string>('Principal Director');

  useEffect(() => {
    async function loadUser() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user?.email) {
        setAdminEmail(user.email);
        const { data: profile } = await supabase
          .from('profiles')
          .select('name')
          .eq('id', user.id)
          .single();
        if (profile?.name) {
          setAdminName(profile.name);
        }
      }
    }
    loadUser();
  }, [supabase]);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await supabase.auth.signOut();
    } catch {
      // Continue redirect on error
    } finally {
      router.push('/admin/login');
      router.refresh();
    }
  };

  return (
    <aside className="w-64 bg-[#090C0F] text-[#F3EFE6] border-r border-white/[0.08] flex flex-col justify-between flex-shrink-0 min-h-screen">
      {/* 1. BRAND HEADER */}
      <div className="p-6 border-b border-white/[0.08]">
        <Link
          href="/admin/dashboard"
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <ElanEmblem size={20} className="text-[#B69A72] transition-transform duration-300 group-hover:scale-105" />
          <div>
            <div className="font-serif text-lg font-light tracking-tight text-[#F3EFE6]">
              ELAN EVENTS
            </div>
            <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#B69A72] font-semibold">
              ADMINISTRATION
            </div>
          </div>
        </Link>
      </div>

      {/* 2. NAVIGATION MENU */}
      <nav className="p-4 flex-1 space-y-1 overflow-y-auto" aria-label="Admin Sidebar Navigation">
        <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-[#F3EFE6]/35 px-3 py-2 block font-medium">
          MANAGEMENT
        </span>

        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/admin/dashboard' && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'group flex items-center justify-between px-3.5 py-2.5 rounded-[2px] text-xs uppercase tracking-[0.18em] font-medium transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-[#B69A72]/50',
                isActive
                  ? 'bg-[#151C24] text-[#F3EFE6] border-l-2 border-[#B69A72] pl-[12px]'
                  : 'text-[#F3EFE6]/60 hover:text-[#F3EFE6] hover:bg-white/[0.03]'
              )}
            >
              <div className="flex items-center gap-3">
                <Icon
                  name={item.icon}
                  size={15}
                  className={cn(
                    'transition-colors duration-200',
                    isActive ? 'text-[#B69A72]' : 'text-[#F3EFE6]/40 group-hover:text-[#F3EFE6]/80'
                  )}
                />
                <span>{item.label}</span>
              </div>

              {typeof item.badge === 'number' && item.badge > 0 && (
                <span className="bg-[#B69A72]/20 text-[#B69A72] font-mono text-[9px] px-1.5 py-0.5 rounded-sm">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* 3. FOOTER PROFILE & REAL SUPABASE LOGOUT */}
      <div className="p-4 border-t border-white/[0.08] bg-[#07090C] space-y-3">
        <div className="px-2 py-1">
          <div className="font-sans text-xs font-medium text-[#F3EFE6] truncate">
            {adminName}
          </div>
          <div className="font-mono text-[10px] text-[#F3EFE6]/40 truncate">
            {adminEmail}
          </div>
        </div>

        <button
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-[2px] bg-white/[0.03] hover:bg-red-950/30 text-[#F3EFE6]/70 hover:text-red-300 border border-white/[0.06] hover:border-red-500/30 font-mono text-[10px] uppercase tracking-[0.22em] transition-colors focus:outline-none cursor-pointer"
        >
          <Icon name="LogOut" size={13} />
          <span>{isLoggingOut ? 'SIGNING OUT...' : 'LOG OUT'}</span>
        </button>
      </div>
    </aside>
  );
};
