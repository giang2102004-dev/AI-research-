import Link from 'next/link';
import { SITE } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <h4>{SITE.fullTitle}</h4>
          <p className="small" style={{ marginTop: 8 }}>
            A student research project for {SITE.course}, {SITE.university}.
            {SITE.team.length > 0 && <> By {SITE.team.join(', ')}.</>} All scenario figures are illustrative
            estimates from secondary data, not measurements of real facilities. GreenCompute is a proposed
            framework, not an existing Indonesian certification.
          </p>
          <p className="small">Last updated {SITE.updated}.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            <li>
              <Link href="/">The study</Link>
            </li>
            <li>
              <Link href="/model/">Scenario model</Link>
            </li>
            <li>
              <Link href="/greencompute/">GreenCompute score</Link>
            </li>
            <li>
              <Link href="/sources/">Sources and parameters</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4>Read the method</h4>
          <ul>
            <li>
              <Link href="/#framework">Five-part framework</Link>
            </li>
            <li>
              <Link href="/#hidden-carbon">Location vs market Scope 2</Link>
            </li>
            <li>
              <Link href="/#permitting">Permitting gaps</Link>
            </li>
            <li>
              <Link href="/#limits">Limitations</Link>
            </li>
            {SITE.contactEmail && (
              <li>
                <a href={`mailto:${SITE.contactEmail}`}>Contact the team</a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </footer>
  );
}
