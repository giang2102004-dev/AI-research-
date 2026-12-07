'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE } from '@/lib/site';

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/simulator/', label: 'Simulator' },
  { href: '/scorer/', label: 'Scorer' },
  { href: '/registry/', label: 'Registry' },
  { href: '/report/', label: 'Report' },
  { href: '/methodology/', label: 'Methodology' },
];

export function BrandMark({ size = 34 }: { size?: number }) {
  // The team's GC logo: a circuit "G" and a leaf holding the Indonesian archipelago.
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="brand-mark" src="/logo-mark.png" alt="" width={Math.round(size * 1.58)} height={size} style={{ height: size }} />;
}

export function SiteHeader() {
  const pathname = usePathname() || '/';
  const norm = (p: string) => (p.endsWith('/') ? p : `${p}/`);
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand notranslate" translate="no" aria-label="GreenCompute, home">
          <BrandMark />
          GreenCompute
        </Link>
        <nav className="nav" aria-label="Main">
          {NAV.map((l) => (
            <Link key={l.href} href={l.href} aria-current={norm(pathname) === l.href ? 'page' : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <a href={SITE.appUrl} className="btn pill cta" target="_blank" rel="noopener noreferrer">
          Open the app
        </a>
      </div>
    </header>
  );
}
