import type { Metadata } from 'next';
import { TestCases } from '@/components/Scorer';
import { AppShowcase } from '@/components/AppShowcase';
import { ScorerPhone } from '@/components/AppPhones';
import { Cite } from '@/components/Cite';
import { CARBON_KNOCKOUT_G, QUALITY, WEIGHTS, type Procurement } from '@/lib/scorer';

export const metadata: Metadata = {
  title: 'GreenCompute scorer',
  description:
    'Rate a data centre with GreenCompute v3: disclosure and plausibility gates, carbon and water knockouts, then weighted carbon, water, PUE and governance scores.',
};

export default function GreenComputePage() {
  return (
    <>
      <div className="wrap page-hero">
        <p className="eyebrow">GreenCompute scorer</p>
        <h1>Score a facility the way a regulator would</h1>
        <p className="lede">
          A proposed rating for Indonesian data centres. Gates come first, so a site cannot buy its way to Gold with
          certificates or hide behind missing data. In the app you can enter your own numbers or start from an example.
        </p>
      </div>
      <div className="wrap" style={{ paddingBottom: 64 }}>
        <AppShowcase
          phone={<ScorerPhone />}
          title="What you can do in the scorer"
          points={[
            'Enter a facility’s PUE, WUE, grid carbon, clean-power procurement and disclosure.',
            'See its grade, Gold to Not rated, with the reason for any gate or knockout.',
            'Check the four weighted pillars: carbon, water, PUE and governance.',
            'Start from test sites such as a coal-grid site, Batam or a certificates-only claim.',
          ]}
        />
      </div>

      <section className="section">
        <div className="wrap grid-2">
          <div className="stack">
            <h2>How the score works</h2>
            <ol className="stack" style={{ paddingLeft: '1.2em' }}>
              <li>
                <strong>Disclosure gate.</strong> No energy, water and dual Scope 2 data means “Not rated”.
                Government-only reporting caps the grade at Bronze.
              </li>
              <li>
                <strong>Plausibility gate.</strong> A near-zero carbon claim with no clean supply is rejected.
              </li>
              <li>
                <strong>Carbon knockout.</strong> Effective intensity above {CARBON_KNOCKOUT_G} g/kWh caps the grade at
                Bronze.
              </li>
              <li>
                <strong>Water knockout.</strong> In high water stress, WUE above 1.0 L/kWh without closed-loop or
                recycled water blocks Gold.
              </li>
              <li>
                <strong>Weighted points.</strong> Carbon {WEIGHTS.carbon * 100}, water {WEIGHTS.water * 100}, PUE{' '}
                {WEIGHTS.pue * 100}, governance {WEIGHTS.governance * 100}. Gold ≥ 80, Silver ≥ 60, Bronze ≥ 40.
              </li>
            </ol>
          </div>
          <div className="stack">
            <h2>Why certificates are discounted</h2>
            <p>
              Only the quality-weighted part of a clean-power claim displaces grid power. Unbundled certificates from
              existing plants rarely cause new clean generation, so they count for a quarter.
              <Cite ids={['bjorn', 'ghgp-s2', 'un-cfe']} />
            </p>
            <div className="table-wrap">
              <table>
                <caption>Quality factors</caption>
                <tbody>
                  {(Object.keys(QUALITY) as Procurement[])
                    .filter((k) => k !== 'none')
                    .map((k) => (
                      <tr key={k}>
                        <th scope="row">{QUALITY[k].label.replace(/ \(×.*\)$/, '')}</th>
                        <td className="r">×{QUALITY[k].factor}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
            <p className="small">
              Geothermal is counted at about 122 g/kWh, not zero.
              <Cite ids={['geo-esmap', 'geo-ulubelu']} /> Weights, cut-offs and factors are proposed design choices.
              They still need expert validation (AHP or Delphi) and sensitivity testing.
              <Cite ids={['jrc', 'saisana']} />
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="tests">
        <div className="wrap stack">
          <h2>Stress test: the v2 loopholes</h2>
          <p className="lede" style={{ maxWidth: '62ch' }}>
            Our first version could give Gold to a site that disclosed nothing, or Silver to a coal-only site. Each case
            below is scored by the same rules the app uses.
          </p>
          <TestCases />
        </div>
      </section>
    </>
  );
}
