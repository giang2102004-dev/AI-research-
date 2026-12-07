import type { Metadata } from 'next';
import Link from 'next/link';
import { AppShowcase } from '@/components/AppShowcase';
import { RegistryPhone } from '@/components/AppPhones';
import { FACILITIES } from '@/lib/registry';

export const metadata: Metadata = {
  title: 'Disclosure registry',
  description: 'What nine major Jakarta-area and Batam data centres publicly disclose about energy, water and emissions.',
};

export default function RegistryPage() {
  const n = FACILITIES.length;
  const wue = FACILITIES.filter((f) => f.wue[0] === 'y').length;
  const s2 = FACILITIES.filter((f) => f.s2[0] === 'y').length;
  return (
    <>
      <div className="wrap page-hero">
        <p className="eyebrow">Facility disclosure gap tracker</p>
        <h1>None of nine major data centres publishes its site-level water use</h1>
        <p className="lede">
          What nine major Indonesian data centres publicly disclose about energy, water and emissions (report Section
          3.6). The site does not score real facilities, because the data a score needs are not public.
        </p>
        <div className="kpi-row">
          <div><span className="disp-l">{n}</span><span className="muted-s">Facilities reviewed</span></div>
          <div><span className="disp-l">{wue} / {n}</span><span className="muted-s">Publish site-level operating WUE</span></div>
          <div><span className="disp-l">{s2} / {n}</span><span className="muted-s">Publish site-level Scope 2</span></div>
          <div><span className="disp-l">1 / {n}</span><span className="muted-s">Operating PUE found (via media)</span></div>
        </div>
      </div>
      <div className="wrap" style={{ paddingBottom: 48 }}>
        <AppShowcase
          phone={<RegistryPhone />}
          title="What you can do in the registry"
          points={[
            'Review nine major Jakarta-area and Batam data centres in one table.',
            'See which of five items each site publishes: PUE, WUE, site Scope 2, the basis of its renewable claim and its water source.',
            'Open the source behind every entry.',
            'Spot the disclosure gaps a regulator would need to close.',
          ]}
        />
        <p className="small" style={{ marginTop: 18 }}>
          &ldquo;Undisclosed&rdquo; means no public figure was found in the team&rsquo;s search, not that the operator
          lacks the data. Compiled December 2026; operators can send corrections to the team.
        </p>
      </div>
      <section className="section">
        <div className="wrap">
          <h2>What the tracker shows</h2>
          <div className="grid-2" style={{ marginTop: 28 }}>
            <div className="panel">
              <h3>Design targets replace operating results</h3>
              <p className="small" style={{ marginTop: 8 }}>
                Three facilities publish a design PUE (1.25–1.41). Only JK1&rsquo;s operating PUE surfaced, at about
                3.02 while the site was filling.
              </p>
            </div>
            <div className="panel">
              <h3>Water is the darkest metric</h3>
              <p className="small" style={{ marginTop: 8 }}>No facility publishes site WUE, even in water-stressed Batam.</p>
            </div>
            <div className="panel">
              <h3>Indonesian sites hide inside group totals</h3>
              <p className="small" style={{ marginTop: 8 }}>
                PDG and DCI report Scope 2 only for the whole company or portfolio, so a site&rsquo;s footprint cannot
                be separated.
              </p>
            </div>
            <div className="panel">
              <h3>A regional template exists</h3>
              <p className="small" style={{ marginTop: 8 }}>
                The ASEAN Guide for Sustainable Data Centre Development (December 2025) calls for an ASEAN-level
                registry of PUE, WUE and renewable share. GreenCompute&rsquo;s disclosure gate builds on it.{' '}
                <Link href="/scorer/">See the scorer</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
