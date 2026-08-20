'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { ElanEmblem } from '@/components/ui/ElanEmblem';
import { Icon } from '@/components/ui/Icon';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/admin/dashboard';
  const supabase = createClient();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      // 1. Supabase Auth Sign-in
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError || !authData.user) {
        setError(authError?.message || 'Invalid email address or password.');
        setIsLoading(false);
        return;
      }

      // 2. Authorization Check — Verify / Auto-provision Admin Profile
      try {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', authData.user.id)
          .single();

        if (!profile) {
          // Provision admin profile if missing
          await supabase.from('profiles').upsert([
            {
              id: authData.user.id,
              name: authData.user.user_metadata?.name || authData.user.email?.split('@')[0] || 'Administrator',
              email: authData.user.email || email.trim(),
              role: 'admin',
            },
          ]);
        } else if (!['admin', 'superadmin', 'editor'].includes(profile.role)) {
          await supabase.auth.signOut();
          setError('Access restricted: This account does not possess administrative privileges.');
          setIsLoading(false);
          return;
        }
      } catch {
        // Non-blocking fallback if profiles table is still being created
      }

      // 3. Successful authentication & authorization -> Redirect to dashboard
      router.push(redirectUrl);
      router.refresh();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'A network or service error occurred.';
      setError(msg);
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#0F1419]/90 border border-white/[0.08] rounded-[3px] p-8 sm:p-10 backdrop-blur-md shadow-2xl">
      {/* Header */}
      <div className="text-center mb-8">
        <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-[#B69A72] block mb-2 font-medium">
          PORTAL ACCESS
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-light uppercase tracking-tight text-[#F3EFE6] mb-2">
          ADMINISTRATION
        </h1>
        <p className="font-sans text-xs text-[#F3EFE6]/60 font-light leading-relaxed">
          Sign in to manage the ELAN Events platform.
        </p>
      </div>

      {/* Error Message Alert */}
      {error && (
        <div
          role="alert"
          className="mb-6 p-3.5 bg-red-950/40 border border-red-500/30 rounded-[2px] text-red-200 text-xs flex items-start gap-2.5 font-light"
        >
          <Icon name="Info" size={16} className="text-red-400 shrink-0 mt-0.5" />
          <span className="break-words">{error}</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {/* EMAIL */}
        <div>
          <label
            htmlFor="admin-email"
            className="block font-mono text-[10px] uppercase tracking-[0.24em] text-[#F3EFE6]/70 mb-2 font-medium"
          >
            EMAIL ADDRESS
          </label>
          <input
            id="admin-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
            placeholder="admin@elanevents.com"
            className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-4 py-3 text-sm text-[#F3EFE6] placeholder:text-white/20 focus:outline-none focus:border-[#B69A72] focus:ring-1 focus:ring-[#B69A72] transition-colors"
          />
        </div>

        {/* PASSWORD */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="admin-password"
              className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#F3EFE6]/70 font-medium"
            >
              PASSWORD
            </label>
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="font-mono text-[9px] uppercase tracking-widest text-[#B69A72] hover:text-[#F3EFE6] transition-colors focus:outline-none cursor-pointer"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'HIDE' : 'SHOW'}
            </button>
          </div>

          <div className="relative">
            <input
              id="admin-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              placeholder="••••••••••••"
              className="w-full bg-[#080B0E] border border-white/[0.12] rounded-[2px] px-4 py-3 text-sm text-[#F3EFE6] placeholder:text-white/20 focus:outline-none focus:border-[#B69A72] focus:ring-1 focus:ring-[#B69A72] transition-colors pr-10"
            />
          </div>
        </div>

        {/* SIGN IN BUTTON */}
        <div className="pt-3">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full group inline-flex items-center justify-center gap-2 bg-[#B69A72] text-[#080B0E] font-sans text-xs font-semibold uppercase tracking-[0.22em] py-3.5 px-6 rounded-[2px] hover:bg-[#C5AA82] transition-all duration-300 shadow-md focus:outline-none focus:ring-2 focus:ring-[#B69A72] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            <span>{isLoading ? 'AUTHENTICATING...' : 'SIGN IN'}</span>
            {!isLoading && (
              <Icon
                name="ArrowRight"
                size={14}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen w-full bg-[#080B0E] text-[#F3EFE6] flex flex-col justify-between p-6 sm:p-10 select-none relative overflow-hidden">
      {/* Background Architectural Grid Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Top Brand Bar */}
      <header className="relative z-10 w-full flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <ElanEmblem size={20} className="text-[#B69A72]" />
          <span className="font-serif text-xl sm:text-2xl font-light tracking-tight text-[#F3EFE6]">
            ELAN <span className="font-sans font-medium text-xs tracking-widest uppercase text-[#B69A72] align-super ml-0.5">EVENTS</span>
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em] text-[#F3EFE6]/40">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B69A72] animate-pulse" />
          <span>MANAGEMENT CONSOLE</span>
        </div>
      </header>

      {/* Centered Login Card with Suspense */}
      <main className="relative z-10 w-full max-w-md mx-auto my-auto py-8">
        <Suspense fallback={<div className="p-8 text-center font-mono text-xs text-[#B69A72]">INITIALIZING CONSOLE...</div>}>
          <LoginForm />
        </Suspense>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full text-center text-xs text-[#F3EFE6]/40 font-light">
        <p className="font-mono text-[9px] uppercase tracking-[0.3em]">
          ELAN EVENTS EXECUTIVE SYSTEMS · ALL RIGHTS RESERVED
        </p>
      </footer>
    </div>
  );
}
