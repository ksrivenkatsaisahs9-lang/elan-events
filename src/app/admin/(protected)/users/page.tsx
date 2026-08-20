'use client';

import React, { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Icon } from '@/components/ui/Icon';

interface ProfileRecord {
  id: string;
  name: string;
  email: string;
  role: string;
  created_at: string;
  updated_at: string;
}

export default function AdminUsersPage() {
  const supabase = createClient();
  const [profiles, setProfiles] = useState<ProfileRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadProfiles() {
      setIsLoading(true);
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .order('created_at', { ascending: true });

        if (!error && data && data.length > 0) {
          setProfiles(data);
        } else {
          // Default fallback
          setProfiles([
            {
              id: 'usr-admin-01',
              name: 'ÉLAN Executive Director',
              email: 'admin@elanevents.com',
              role: 'superadmin',
              created_at: '2026-01-01T00:00:00.000Z',
              updated_at: new Date().toISOString(),
            },
          ]);
        }
      } catch {
        // Fallback
      } finally {
        setIsLoading(false);
      }
    }

    loadProfiles();
  }, [supabase]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#B69A72] block mb-1 font-semibold">
            ACCESS CONTROL & ROLES
          </span>
          <h2 className="font-serif text-2xl font-light text-[#F3EFE6]">
            Administrative Users
          </h2>
          <p className="font-sans text-xs text-[#F3EFE6]/60 font-light">
            Authorized administrators with access to the ELAN management console.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[2px] bg-[#B69A72] text-[#080B0E] font-sans text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#C5AA82] transition-colors cursor-pointer"
        >
          <Icon name="Plus" size={14} />
          <span>INVITE USER</span>
        </button>
      </div>

      <div className="bg-[#0D1217] border border-white/[0.08] rounded-[3px] overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center font-mono text-xs text-[#B69A72]">
            FETCHING AUTHORIZED PROFILES...
          </div>
        ) : (
          <table className="w-full text-left text-xs text-[#F3EFE6]">
            <thead className="bg-white/[0.02] border-b border-white/[0.08] font-mono text-[10px] uppercase tracking-[0.2em] text-[#F3EFE6]/50">
              <tr>
                <th className="p-4 pl-6">USER PROFILE</th>
                <th className="p-4">EMAIL</th>
                <th className="p-4">SYSTEM ROLE</th>
                <th className="p-4">STATUS</th>
                <th className="p-4 pr-6 text-right">REGISTERED</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {profiles.map((profile) => (
                <tr key={profile.id} className="hover:bg-white/[0.01] transition-colors">
                  <td className="p-4 pl-6">
                    <div className="font-serif text-sm text-[#F3EFE6] font-medium">
                      {profile.name}
                    </div>
                    <div className="font-mono text-[10px] text-[#F3EFE6]/40">
                      {profile.id}
                    </div>
                  </td>
                  <td className="p-4 font-mono text-[11px] text-[#B69A72]">
                    {profile.email}
                  </td>
                  <td className="p-4 font-mono text-[10px] uppercase tracking-wider text-[#F3EFE6]/80">
                    {profile.role}
                  </td>
                  <td className="p-4">
                    <span className="px-2.5 py-0.5 rounded-[2px] bg-emerald-950/40 text-emerald-300 border border-emerald-500/20 font-mono text-[9px] uppercase tracking-widest">
                      ACTIVE
                    </span>
                  </td>
                  <td className="p-4 pr-6 text-right font-mono text-[10px] text-[#F3EFE6]/50">
                    {new Date(profile.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
