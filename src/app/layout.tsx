import type { Metadata } from 'next';
import { cormorantGaramond, inter } from '@/lib/fonts';
import { AppShell } from '@/components/layout/AppShell';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { BRAND_CONFIG } from '@/lib/brand';
import './globals.css';

export const metadata: Metadata = {
  title: `${BRAND_CONFIG.name} | ${BRAND_CONFIG.tagline}`,
  description: BRAND_CONFIG.description,
  keywords: ['luxury events', 'event management agency', 'corporate summit', 'gala production', 'bespoke weddings', 'ELAN EVENTS'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${inter.variable}`}
    >
      <body className="flex flex-col min-h-screen bg-ivory text-ink selection:bg-accent-cyan/30">
        <SmoothScrollProvider>
          <AppShell>{children}</AppShell>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
