import type { ReactNode } from 'react';
import { SITE } from '@/lib/site';

// A feature page's preview of the app: a phone screen, what the tool does, and a link to the app.
export function AppShowcase({ phone, title, points }: { phone: ReactNode; title: string; points: string[] }) {
  return (
    <div className="showcase">
      <div className="feature-visual">
        <div className="halo" style={{ background: 'radial-gradient(circle, #d6ecdf 0, transparent 70%)' }} />
        {phone}
      </div>
      <div className="showcase-text">
        <h2>{title}</h2>
        <ul className="showcase-list">
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <div className="lp-ctas left">
          <a href={SITE.appUrl} className="btn" target="_blank" rel="noopener noreferrer">
            Open the GreenCompute app
          </a>
        </div>
        <p className="small">This preview is a sample screen. The full tool is in the app.</p>
      </div>
    </div>
  );
}
