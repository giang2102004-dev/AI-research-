import Link from 'next/link';
import { SITE } from '@/lib/site';
import { BrandMark } from './SiteHeader';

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
            {SITE.contactEmail && (
              <li>
                <a href={`mailto:${SITE.contactEmail}`}>Contact the team</a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <p className="fine">
        Capacity: Tenggara Strategics 2026; PLN via S&amp;P Global. Grid: Ember, Climate Analytics, ESDM. Efficiency:
        Uptime Institute, LBNL, CNDCP. Last updated {SITE.updated}.
      </p>
    </footer>
  );
}
