import type { Metadata, Viewport } from 'next';
// Fonts are self-hosted from npm (Fontsource) instead of next/font/google:
// next/font/google downloads from Google at build time and crashed on Vercel
// ("Cannot read properties of null (reading '1')") for Unbounded.
import '@fontsource/unbounded/400.css';
import '@fontsource/unbounded/500.css';
import '@fontsource/unbounded/600.css';
import '@fontsource/figtree/400.css';
import '@fontsource/figtree/500.css';
import '@fontsource/figtree/600.css';
import '@fontsource/figtree/700.css';
import './globals.css';
import './greebo.css';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { Greebo } from '@/components/Greebo';
import { TopBar } from '@/components/TopBar';
import { SITE } from '@/lib/site';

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
    <html
      lang="en"
      suppressHydrationWarning
      style={{ '--font-unbounded': "'Unbounded'", '--font-figtree': "'Figtree'" } as React.CSSProperties}
    >
      <head>
        {/* Apply the saved light/dark choice before the page paints. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(localStorage.getItem('gc-theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}",
          }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <TopBar />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <Greebo />
      </body>
    </html>
  );
}
