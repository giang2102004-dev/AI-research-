import Link from 'next/link';
import { SITE } from '@/lib/site';
import { BrandMark } from './SiteHeader';
import { CONTACT } from '@/lib/team';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <p className="brand" style={{ fontSize: '1.15rem' }}>
            <BrandMark size={30} />
            GreenCompute
          </p>
          <p className="small" style={{ marginTop: 14 }}>
            An independent academic proposal for Indonesia&rsquo;s Net Zero 2060 transition. Not an official
            certification. Scenario figures are illustrative estimates from secondary data.
          </p>
        </div>
        <div>
          <h4>Tools</h4>
          <ul>
            <li><Link href="/simulator/">Pipeline simulator</Link></li>
            <li><Link href="/scorer/">Facility scorer</Link></li>
            <li><Link href="/registry/">Disclosure registry</Link></li>
          </ul>
        </div>
        <div>
          <h4>Research</h4>
          <ul>
            <li><Link href="/report/">The full study</Link></li>
            <li><Link href="/methodology/">Formulas and sources</Link></li>
            <li><Link href="/scorer/#tests">v2 loophole stress test</Link></li>
          </ul>
        </div>
        <div>
          <h4>Course</h4>
          <ul>
            <li>{SITE.course}</li>
            <li>{SITE.university}</li>
            <li>{SITE.team.length > 0 ? SITE.team.join(', ') : 'GreenCompute Research Team'}</li>
            <li>
              Contact: {CONTACT.name}, <a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>
            </li>
            {SITE.contactEmail && (
              <li>
                <a href={`mailto:${SITE.contactEmail}`}>Contact the team</a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="wrap ref-wrap">
        <a className="ref-card" href="https://www.esdm.go.id/" target="_blank" rel="noopener noreferrer">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ref-qr" src="/esdm-qr.svg" alt="QR code linking to esdm.go.id" width={112} height={112} />
          <span className="ref-body">
            <span className="ref-kicker">Official Energy Data Reference</span>
            <span className="ref-title">
              esdm.go.id — Ministry of Energy &amp; Mineral Resources
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
              </svg>
            </span>
            <span className="ref-text">
              Scan to visit Indonesia&rsquo;s Ministry of Energy &amp; Mineral Resources (ESDM) for official grid and
              renewable energy policy updates.
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
          </span>
        </a>
      </div>
      <p className="fine">
        Capacity: Tenggara Strategics 2026; PLN via S&amp;P Global. Grid: Ember, Climate Analytics, ESDM. Efficiency:
        Uptime Institute, LBNL, CNDCP. Last updated {SITE.updated}.
      </p>
    </footer>
  );
}
