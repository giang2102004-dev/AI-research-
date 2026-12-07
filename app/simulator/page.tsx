import type { Metadata } from 'next';
import { AppShowcase } from '@/components/AppShowcase';
import { SimPhone } from '@/components/AppPhones';
import { Cite } from '@/components/Cite';
import { SCENARIOS } from '@/lib/model';

export const metadata: Metadata = {
  title: 'Pipeline simulator',
  description:
    'Estimate electricity, Scope 2 CO₂ and cooling water for Indonesia’s AI-driven data-centre pipeline under three supply-and-cooling scenarios.',
};

export default function ModelPage() {
  return (
    <>
      <div className="wrap page-hero">
        <p className="eyebrow">Pipeline simulator</p>
        <h1>What the AI-driven data-centre pipeline adds to the grid</h1>
        <p className="lede">
          The simulator in the GreenCompute app compares three futures for the same pipeline. Change the size, the load
          or any assumption, and every figure updates. The defaults are the values in our report.
        </p>
      </div>
      <div className="wrap" style={{ paddingBottom: 64 }}>
        <AppShowcase
          phone={<SimPhone />}
          title="What you can do in the simulator"
          points={[
            'Pick a pipeline size: 1,631 MW (2030), about 2,000 MW, or 4,280 MW (2035).',
            'Compare business as usual, a 1.5°C-aligned grid and a GreenCompute Gold build side by side.',
            'See electricity, Scope 2 CO₂ and cooling water for each scenario, with a 50–90% load range.',
            'Adjust PUE, WUE, grid factor and load to test your own assumptions.',
          ]}
        />
      </div>
      <section className="section">
        <div className="wrap">
          <div className="grid-2">
            <div className="stack">
              <h2>How it is calculated</h2>
              <div className="formula" aria-label="Model formulas">
                <div>E_IT (MWh) = IT MW × 8,760 h × load factor</div>
                <div>E_total (MWh) = E_IT × PUE</div>
                <div>Water (L) = E_IT (kWh) × WUE (L/kWh)</div>
                <div>CO₂, location-based (t) = E_total (MWh) × grid EF (t/MWh)</div>
              </div>
              <p className="small">
                WUE is always applied to IT energy and carbon to total energy, as The Green Grid and ISO/IEC 30134 define
                them. Mixing the two, applying PUE twice or using a grid-side MVA figure as IT load are the common errors
                this model avoids.
              </p>
            </div>
            <div className="stack">
              <h2>What the defaults mean</h2>
              <ul className="stack" style={{ paddingLeft: '1.1em' }}>
                {SCENARIOS.map((s) => (
                  <li key={s.id}>
                    <strong>
                      {s.id}. {s.name}:
                    </strong>{' '}
                    PUE {s.pue}, WUE {s.wue} L/kWh. {s.efLabel}.
                  </li>
                ))}
              </ul>
              <p className="small">
                PUE 1.5 follows the Uptime 2025 regional average; WUE 1.8 is the lower end of evaporative cooling; 0.4
                L/kWh is the Climate Neutral Data Centre Pact ceiling for stressed areas.
                <Cite ids={['uptime', 'lbnl', 'cndcp']} /> Xiao et al. report savings of “up to” 12% energy and 32% water
                from all US efficiency measures combined; liquid cooling alone saves about 2%.
                <Cite ids="xiao" /> Mytton’s 25.55 million litres per MW is one traditional-cooling example, about 2.9
                L/kWh, so we do not use it as a default.
                <Cite ids="mytton" />
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
