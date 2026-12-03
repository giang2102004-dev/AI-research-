import type { Metadata, Viewport } from 'next';
import { Archivo, Newsreader } from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SITE } from '@/lib/site';

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  axes: ['opsz'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.title} | GreenCompute`,
    template: `%s | GreenCompute`,
  },
  description:
    'How much electricity, carbon and water could Indonesia’s AI-driven data-centre pipeline add, who carries the burden, and how a gated GreenCompute score can count it honestly.',
  openGraph: {
    title: SITE.fullTitle,
    description:
      'Illustrative scenarios, dual Scope 2 accounting, DPSIR equity analysis, permitting gaps and the GreenCompute v3 certification framework.',
    type: 'website',
  },
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f2f4f1' },
    { media: '(prefers-color-scheme: dark)', color: '#0f1714' },
  ],
};

// Applies a saved theme before first paint, so the page never flashes the wrong colours.
const themeScript = `try{var t=localStorage.getItem('gc-theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${newsreader.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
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
