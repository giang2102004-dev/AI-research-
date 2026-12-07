import type { Metadata, Viewport } from 'next';
import { Figtree, Unbounded } from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SITE } from '@/lib/site';

const unbounded = Unbounded({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-unbounded',
  display: 'swap',
});

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-figtree',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `GreenCompute: ${SITE.title}`,
    template: `%s | GreenCompute`,
  },
  description:
    'See what Indonesia’s AI data-centre boom costs the climate: simulate the pipeline’s electricity, CO₂ and cooling water, score a facility with GreenCompute, and see what operators disclose.',
  openGraph: {
    title: SITE.fullTitle,
    description:
      'Illustrative scenarios, dual Scope 2 accounting, DPSIR equity analysis, permitting gaps and the GreenCompute v3 certification framework.',
    type: 'website',
  },
  icons: { icon: '/favicon.png', apple: '/favicon.png' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0f3d2e',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${unbounded.variable} ${figtree.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
