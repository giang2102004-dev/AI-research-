'use client';

import { useState } from 'react';
import { fmt } from '@/lib/model';

const COMPANIES = [
  { name: 'Google, 2019', loc: 5_173_000, mkt: 788_200 },
  { name: 'Google, 2025', loc: 15_148_700, mkt: 2_815_000 },
  { name: 'Microsoft, FY24', loc: 9_955_368, mkt: 259_090 },
  { name: 'Microsoft, FY25', loc: 12_030_556, mkt: 2_707_428 },
];
const MAX = 15_148_700;

export function HyperscalerBars() {
  return (
    <figure className="panel" style={{ margin: 0 }}>
      <p className="figure-label" id="fig-hyper">
        Figure 3. Scope 2 by method, in million tonnes CO₂e. Each pair is one company and year.
      </p>
      <div className="bars" aria-describedby="fig-hyper">
        {COMPANIES.map((c) => (
          <div key={c.name} style={{ display: 'grid', gap: 6 }}>
            <div className="bar-name">
              {c.name} <span className="small">(<span translate="no">{fmt(c.loc / c.mkt, 1)}</span>× gap)</span>
            </div>
            <div className="bar-row" style={{ gridTemplateColumns: '120px minmax(0,1fr) 72px' }}>
              <span className="small">Location-based</span>
              <div className="bar-track">
                <div className="bar-fill coal" style={{ width: `${(c.loc / MAX) * 100}%` }} />
              </div>
              <span className="bar-val"><span translate="no">{fmt(c.loc / 1e6, 2)}</span></span>
            </div>
            <div className="bar-row" style={{ gridTemplateColumns: '120px minmax(0,1fr) 72px' }}>
              <span className="small">Market-based</span>
              <div className="bar-track">
                <div className="bar-fill C" style={{ width: `${(c.mkt / MAX) * 100}%` }} />
              </div>
              <span className="bar-val"><span translate="no">{fmt(c.mkt / 1e6, 2)}</span></span>
            </div>
          </div>
        ))}
      </div>
      <figcaption className="small" style={{ marginTop: 16 }}>
        Sources: Google Environmental Report 2026; Microsoft Environmental Data Fact Sheet 2026. Microsoft stopped
        counting unbundled spot certificates in February 2025, and its market-based figure rose about tenfold the same
        year. Linking the two is our interpretation; Microsoft does not state it.
      </figcaption>
    </figure>
  );
}

/** The corrected worked example (revision plan §4.1): 100,000 MWh/yr ≈ 10.3 MW IT at PUE 1.3 and 85% load. */
export function DualReportingExample() {
  const total = 100_000;
  const ef = 0.76;
  const [rec, setRec] = useState(60_000);
  const loc = total * ef;
  const mkt = (total - rec) * ef;
  const claimed = Math.round((rec / total) * 100);

  return (
    <div className="panel">
      <h3>Worked example: one JAMALI facility, two reports</h3>
      <p className="small">
        100,000 MWh a year, about a 10.3 MW IT facility at PUE 1.3 and 85% load. Grid factor 0.76 t/MWh is a placeholder
        until the official ESDM JAMALI factor is found.
      </p>
      <div className="field" style={{ marginTop: 16 }}>
        <label htmlFor="rec">Unbundled PLN certificates bought: {rec.toLocaleString('en-US')} MWh</label>
        <input
          id="rec"
          type="range"
          min={0}
          max={100_000}
          step={5_000}
          value={rec}
          onChange={(e) => setRec(Number(e.target.value))}
        />
      </div>
      <div className="table-wrap" style={{ marginTop: 12 }}>
        <table>
          <tbody>
            <tr>
              <th scope="row">Location-based Scope 2</th>
              <td className="r"><span translate="no">{Math.round(loc).toLocaleString('en-US')}</span> t</td>
            </tr>
            <tr>
              <th scope="row">Market-based Scope 2 (2015 rules)</th>
              <td className="r"><span translate="no">{Math.round(mkt).toLocaleString('en-US')}</span> t</td>
            </tr>
            <tr>
              <th scope="row">Claimed renewable share</th>
              <td className="r">{claimed}%</td>
            </tr>
            <tr>
              <th scope="row">Change in physical grid emissions</th>
              <td className="r">about none</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="small" style={{ marginTop: 12, marginBottom: 0 }}>
        The certificates come from existing plants, so they are not additional. At 100,000 MWh the report shows zero
        while the facility still runs on the same coal-heavy grid.
      </p>
    </div>
  );
}
