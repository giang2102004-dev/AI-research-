'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from './ThemeToggle';

const LINKS = [
  { href: '/', label: 'The study' },
  { href: '/model/', label: 'Scenario model' },
  { href: '/greencompute/', label: 'GreenCompute score' },
  { href: '/sources/', label: 'Sources' },
];

export function BrandMark() {
  // A grid tower whose lower half fills with water: power and water in one mark.
  return (
    <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="5" fill="currentColor" />
      <rect x="9" y="7" width="14" height="18" rx="1.5" fill="none" stroke="var(--paper)" strokeWidth="2" />
      <path d="M9 18h14v5.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 9 23.5Z" fill="var(--paper)" />
      <path d="M12 11h8M12 14h8" stroke="var(--paper)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname() || '/';
  const norm = (p: string) => (p.endsWith('/') ? p : `${p}/`);
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand" aria-label="GreenCompute, home">
          <BrandMark />
          GreenCompute
        </Link>
        <nav className="nav" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={norm(pathname) === l.href ? 'page' : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
