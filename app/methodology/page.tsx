import type { Metadata } from 'next';
import { SOURCES, type Source } from '@/lib/sources';
import { EF_PRESETS } from '@/lib/model';

export const metadata: Metadata = {
  title: 'Methodology and sources',
  description: 'Every source behind the figures on this site, the status of each model parameter, and what changed from v2.',
};

const GROUPS: Source['group'][] = [
  'Grid and carbon',
  'Indonesia: capacity, water and cases',
  'Law and power market',
  'Metrics and benchmarks',
  'Scoring methods',
];

const PARAMS: { name: string; value: string; status: string; tag: 'ok' | 'warn' | 'info' }[] = [
  { name: 'IT load pipeline', value: '1,631 MW (2030), 4,280 MW (2035)', status: 'Sourced (Tenggara Strategics)', tag: 'ok' },
  { name: 'PLN-connected capacity', value: '≈1,990 MVA', status: 'Grid-side figure, shown as a comparison point only', tag: 'info' },
  { name: 'Load factor', value: '0.7 (range 0.5–0.9)', status: 'Assumption; no Indonesian source', tag: 'warn' },
  { name: 'PUE', value: '1.5 / 1.2', status: 'Uptime 2025 regional average; best-practice target', tag: 'ok' },
  { name: 'WUE', value: '1.8 / 0.4 L/kWh', status: 'LBNL evaporative range; CNDCP stressed-area ceiling', tag: 'ok' },
  ...EF_PRESETS.map((p) => ({
    name: 'Grid emission factor',
    value: `${p.value} t/MWh`,
    status: p.status,
    tag: (p.status.toLowerCase().includes('placeholder') || p.status.toLowerCase().includes('dated') ? 'warn' : 'ok') as 'ok' | 'warn',
  })),
];

const CORRECTIONS = [
  ['Grid factors of 753 and 422 g/kWh', 'Removed. They could not be traced to any source.'],
  ['“2,000 MW” used as IT load', 'It is ≈1,990 MVA of grid connections. The model now uses 1,631 and 4,280 MW of IT load and keeps 2,000 as a comparison point.'],
  ['Mytton’s 25.55 million L per MW as a benchmark', 'It is one traditional-cooling example (≈2.9 L/kWh), not an industry average.'],
  ['Xiao et al. savings credited to liquid cooling', 'The “up to” 12% energy and 32% water savings are for all efficiency measures combined.'],
  ['Geothermal treated as zero-carbon', 'Counted at ≈122 g/kWh (ESMAP); Ulubelu measured ≈126 g/kWh.'],
  ['“Close to zero” emissions wording', 'Replaced with the modelled values and their uncertainty.'],
  ['GreenCompute v2 scoring', 'Rebuilt with gates and knockouts after four loopholes were found. See the stress test.'],
];

export default function MethodologyPage() {
  return (
    <>
      <div className="wrap page-hero">
        <p className="eyebrow">Methodology and validity</p>
        <h1>How every GreenCompute number is built</h1>
        <p className="lede">
          Three formulas, a gated score and published sources. Every number on this site traces to one of the sources
          below, and citation numbers in the text link here.
        </p>
        <div className="kpi-row">
          <div><span className="disp-l">1,631 MW</span><span className="muted-s">2030 IT load (Tenggara Strategics)</span></div>
          <div><span className="disp-l">≈0.76</span><span className="muted-s">tCO₂/MWh national grid, placeholder</span></div>
          <div><span className="disp-l">≤0.975</span><span className="muted-s">tCO₂/MWh Batam, dated upper bound</span></div>
          <div><span className="disp-l">1.5</span><span className="muted-s">Business-as-usual PUE (Uptime 2025)</span></div>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 0, borderTop: 0 }}>
        <div className="wrap stack">
          <h2>Calculation formulas</h2>
          <div className="formula-cards" style={{ marginTop: 20 }}>
            <div><p className="muted-s">Electricity, TWh a year</p><p className="b17">IT MW × 8,760 × load factor × PUE ÷ 1,000,000</p></div>
            <div><p className="muted-s">Location-based CO₂, Mt a year</p><p className="b17">Total TWh × grid factor (tCO₂/MWh)</p></div>
            <div><p className="muted-s">Direct cooling water, billion L a year</p><p className="b17">IT MW × 8,760 × load factor × WUE ÷ 1,000,000</p></div>
          </div>
          <p className="small">
            WUE applies to IT energy and carbon to total energy, as The Green Grid and ISO/IEC 30134 define them.
            Scenarios are illustrative, not forecasts. Totals cover operational Scope 2 and on-site cooling water only
            (no Scope 1 diesel, no Scope 3, no water used to generate the power), so they are a lower bound.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap stack">
          <h2>Parameter status</h2>
          <div className="table-wrap">
            <table>
              <caption>Model inputs and how firm each one is</caption>
              <thead>
                <tr>
                  <th scope="col">Parameter</th>
                  <th scope="col">Value</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {PARAMS.map((p) => (
                  <tr key={p.name + p.value}>
                    <th scope="row">{p.name}</th>
                    <td>{p.value}</td>
                    <td>
                      <span className={`tag ${p.tag}`}>{p.tag === 'ok' ? 'Sourced' : p.tag === 'warn' ? 'Check' : 'Context'}</span>{' '}
                      {p.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap stack">
          <h2>What we corrected from v2</h2>
          <div className="table-wrap">
            <table>
              <caption>Corrections made after the evidence review</caption>
              <thead>
                <tr>
                  <th scope="col">v2 claim</th>
                  <th scope="col">v3 treatment</th>
                </tr>
              </thead>
              <tbody>
                {CORRECTIONS.map(([a, b]) => (
                  <tr key={a}>
                    <th scope="row">{a}</th>
                    <td>{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap stack">
          <h2>References</h2>
          {GROUPS.map((g) => {
            const items = SOURCES.map((s, i) => ({ s, n: i + 1 })).filter((x) => x.s.group === g);
            if (!items.length) return null;
            return (
              <div key={g} className="stack">
                <h3>{g}</h3>
                <ol className="ref-list">
                  {items.map(({ s, n }) => (
                    <li key={s.id} id={s.id} value={n}>
                      <b>[{n}]</b>{' '}
                      <span>
                        {s.cite}.{' '}
                        <a href={s.url} target="_blank" rel="noopener noreferrer">
                          {s.title}
                        </a>
                        {s.note && <span className="small"> ({s.note})</span>}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
