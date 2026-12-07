import Link from 'next/link';
import { HeroDial } from '@/components/HeroDial';
import { Cite } from '@/components/Cite';
import { DualReportingExample, HyperscalerBars } from '@/components/Scope2Gap';
import { compute, DEFAULT_LF, fmt, GRID_EMISSIONS_2025_MT, PIPELINES, SCENARIOS } from '@/lib/model';
import { SITE } from '@/lib/site';

function SectionHead({ no, id, title, children }: { no: string; id: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="section-head">
      <div className="chapter-no" aria-hidden="true">
        {no}
      </div>
      <div className="stack">
        <h2 id={id}>{title}</h2>
        {children}
      </div>
    </div>
  );
}

const CAPACITY = [
  { figure: '≈456–468 MW', what: 'Operational today', basis: 'Facility capacity; basis not stated', src: ['tenggara'], status: 'Primary source still being traced' },
  { figure: '1,631 MW', what: 'Projected for 2030', basis: 'IT load (servers only)', src: ['tenggara'], status: 'Used in the model' },
  { figure: '≈1,990 MVA', what: 'PLN-connected data-centre customers (159), 99% in JAMALI', basis: 'Grid-side: includes cooling, losses and headroom', src: ['sp-pln'], status: 'The “≈2,000 MW pipeline” of the first draft' },
  { figure: '4,280 MW', what: 'Projected for 2035', basis: 'IT load (servers only)', src: ['tenggara'], status: 'Used in the model' },
  { figure: '25,297 MW', what: 'PLN projection of data-centre power by 2034', basis: 'Grid-side demand', src: ['sp-pln'], status: 'Context only' },
];

const DPSIR = [
  {
    key: 'Drivers',
    sub: 'Mostly from outside',
    points: [
      'Global data-centre electricity ≈485 TWh in 2025, heading for ≈950 TWh by 2030.',
      'Projected IT load in Indonesia grows from ≈456 MW to 1,631 MW (2030) and 4,280 MW (2035).',
      'Hyperscale and AI campuses: BDx 640 MW IT near Jatiluhur; at least 16 projects in Batam.',
    ],
    cites: ['iea-2026', 'tenggara', 'techrepublic-bdx'],
    q: 'How do the drivers deepen inequality?',
    a: 'Demand comes mostly from foreign cloud and AI users; the benefits go largely to investors and to digital users outside the host communities.',
  },
  {
    key: 'Pressures',
    sub: 'Electricity, water, emissions',
    points: [
      'Tens of TWh of new load on a grid that is still about 82% fossil.',
      'Cooling water: WALHI estimates up to 384 L/s for BDx (a civil-society estimate, not company data).',
      'Nongsa’s planned 285 MW of IT load would need ≈29 million L/day by 2032, about 8% of Batam’s supply.',
    ],
    cites: ['ember-id', 'walhi', 'katadata-batam'],
    q: 'Who uses the resources and who benefits?',
    a: 'Data centres in special economic zones have drawn on Duriangkang reservoir (BP Batam says only temporarily, during construction) while some residential areas rely on depleted supplies.',
  },
  {
    key: 'State',
    sub: 'Grid and water condition',
    points: [
      'Batam’s 2023 supply was entirely fossil: about 77% gas, 17% coal and 7% diesel by capacity.',
      'Batam peak load 841 MW in 2026, forecast 2,540 MW by 2035; data centres above half of peak by 2029.',
      'Batam depends on rain-fed reservoirs; Jatiluhur supplies raw water to Jakarta.',
    ],
    cites: ['esdm-batam', 'antara-batam', 'katadata-batam'],
    q: 'How is exposure to risk distributed?',
    a: 'Households on higher ground get water for a few hours a day in shortages; data centres on separate systems are buffered.',
  },
  {
    key: 'Impacts',
    sub: 'Negative and positive',
    points: [
      'September to November 2026: repeated protests at Nongsa Digital Park during water shortages.',
      'Large investment inflows; job figures are not available.',
      'Causation of the water cuts is contested: the utility and mayor cite El Niño drought, residents blame the data centres.',
    ],
    cites: ['jp-protest', 'star-batam'],
    q: 'Who adapts and who pays for residual damage?',
    a: 'Households buy bottled water; the public budget pays for new supply works.',
  },
  {
    key: 'Responses',
    sub: 'What has been done',
    points: [
      'BDx Jatiluhur halted about a week after ground-breaking because AMDAL and PBG were still being processed.',
      'BP Batam now requires data centres to build their own seawater desalination.',
      'Komdigi and industry are drafting a voluntary sustainable data-centre standard.',
    ],
    cites: ['bisnis-bdx', 'katadata-swro', 'komdigi'],
    q: 'How do responses redistribute rights and risks?',
    a: 'Permitting consultation is narrower than before 2020; public, comparable disclosure would partly restore communities’ information rights.',
  },
];

const GAPS = [
  {
    gap: 'No data-centre line in the AMDAL screening list',
    now: 'Permen LHK 4/2021 screens data centres by general thresholds; AMDAL was not designed with them in mind.',
    fix: 'Add a data-centre category with water-stress and cumulative-impact screening.',
    cites: ['permen4', 'tenggara'],
  },
  {
    gap: 'Local water stress is not measured',
    now: 'Approval does not price how scarce water is where the facility draws it.',
    fix: 'Require stress-adjusted WUE and closed-loop or recycled water in stressed basins.',
    cites: ['pp22', 'katadata-swro'],
  },
  {
    gap: 'Construction can run ahead of approval',
    now: 'BDx broke ground before AMDAL and PBG were issued and was halted a week later.',
    fix: 'Link grid connection and land works to a valid environmental approval.',
    cites: ['jp-bdx', 'bisnis-bdx'],
  },
  {
    gap: 'Carbon is reported on certificates, not the grid',
    now: 'No power wheeling; “green” power means PLN RECs that do not change the physical mix.',
    fix: 'Mandatory dual Scope 2 disclosure; discount unbundled certificates; reopen wheeling or direct PPAs.',
    cites: ['wheeling', 'pln-rec', 'ghgp-s2'],
  },
  {
    gap: 'Hourly carbon is invisible',
    now: 'Annual matching hides night-time and dry-season fossil supply.',
    fix: 'Report hourly carbon-free energy where meter data exist (24/7 CFE).',
    cites: ['un-cfe', 'google-2026'],
  },
];

export const metadata = {
  title: 'The study',
  description: SITE.fullTitle,
};

export default function ReportPage() {
  const scen2000 = SCENARIOS.map((s) => ({ s, r: compute(2000, DEFAULT_LF, s) }));
  const a = scen2000[0].r.co2;
  const c = scen2000[2].r.co2;

  return (
    <>
      <div className="wrap hero">
        <h1 className="hero-title">
          Net Zero
          <span className="q">or</span>
          AI Supremacy?
        </h1>
        <p className="hero-sub">
          Carbon, water and permitting gaps in Indonesia’s AI-driven data-centre expansion, and a way to count them
          honestly.
        </p>
        <HeroDial />
      </div>

      {/* 1 */}
      <section className="section" aria-labelledby="issue">
        <div className="wrap">
          <SectionHead no="01" id="issue" title="A digital boom on a coal-heavy grid">
            <p className="lede">
              Indonesia wants to be a regional AI hub and has pledged Net Zero by 2060. The data centres behind that
              ambition plug into a grid that still runs mostly on fossil fuel, in places where water is already short.
            </p>
          </SectionHead>
          <div className="split">
            <div />
            <div className="stack">
              <p>
                Data centres worldwide used about 485 TWh of electricity in 2025, and the IEA expects that to roughly
                double by 2030.
                <Cite ids="iea-2026" /> In Indonesia, fossil fuels supplied about 82% of electricity in 2024, while wind
                and solar together supplied 0.5%.
                <Cite ids="ember-id" /> The government’s own supply plan has fossil generation rising by about 40% to
                2034.
                <Cite ids="crea-ruptl" />
              </p>
              <p>
                Capacity figures for the pipeline are quoted everywhere, but they measure different things. Server load
                and grid connection cannot be compared directly: BDx’s campus holds 845 MVA of grid capacity for 640 MW
                of IT load.
                <Cite ids="techrepublic-bdx" /> So we model the pipeline as a range and say what each number measures.
              </p>
              <div className="table-wrap">
                <table>
                  <caption>Table 1. What each capacity figure measures</caption>
                  <thead>
                    <tr>
                      <th scope="col">Figure</th>
                      <th scope="col">What it is</th>
                      <th scope="col">Basis</th>
                      <th scope="col">How we use it</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CAPACITY.map((row) => (
                      <tr key={row.figure}>
                        <th scope="row" className="num" style={{ whiteSpace: 'nowrap' }}>
                          {row.figure}
                        </th>
                        <td>
                          {row.what}
                          <Cite ids={row.src} />
                        </td>
                        <td>{row.basis}</td>
                        <td>{row.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="grid-2" style={{ marginTop: 28 }}>
                <div className="callout water">
                  <h3 style={{ marginBottom: 8 }}>Batam: a thirsty city next to Singapore</h3>
                  <p>
                    Residents protested at Nongsa Digital Park from September to November 2026 during water shortages.
                    <Cite ids={['jp-protest', 'star-batam']} /> The utility and the mayor blame an El Niño drought;
                    residents blame the data centres. Causation is contested. BP Batam has since required new data
                    centres to build their own seawater desalination.
                    <Cite ids="katadata-swro" />
                  </p>
                </div>
                <div className="callout">
                  <h3 style={{ marginBottom: 8 }}>Jatiluhur: a 640 MW campus halted</h3>
                  <p>
                    BDx broke ground on a 640 MW AI campus near Jatiluhur Dam on 22 September 2026. About a week later
                    West Java’s governor halted it because the AMDAL and building approval were still being processed.
                    <Cite ids={['jp-bdx', 'bisnis-bdx']} /> He said it was not halted for breaking environmental rules:
                    construction had simply started before approval.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 */}
      <section className="section" aria-labelledby="framework">
        <div className="wrap">
          <SectionHead no="02" id="framework" title="The question and how we answer it" />
          <div className="split">
            <div />
            <div>
              <p className="rq">
                How can Indonesia’s AI-driven data-centre pipeline be assessed so that its electricity, carbon and water
                burdens are counted honestly and fairly, and what would that pipeline mean for Net Zero 2060?
              </p>
              <ol className="stack" style={{ paddingLeft: '1.2em', maxWidth: '70ch' }}>
                <li>What range of electricity, Scope 2 CO₂ and water could the 1,631–4,280 MW pipeline add?</li>
                <li>How large is the gap between location-based and market-based Scope 2, and how much comes from non-additional certificates?</li>
                <li>Who carries the water and carbon burdens, especially in Batam and Jatiluhur?</li>
                <li>Where does the current AMDAL and UKL-UPL permitting system fail to capture these burdens?</li>
                <li>Can a gated GreenCompute score reward genuinely low-impact facilities without being gamed?</li>
              </ol>
            </div>
          </div>
          <p className="figure-label" style={{ marginTop: 48 }}>
            Figure 1. Five pieces, each with one job: quantitative illustrative scenarios supported by qualitative policy
            analysis.
          </p>
          <div className="flow">
            <div className="flow-step">
              <h3>DPSIR and equity</h3>
              <p>Frames the problem from drivers to responses.</p>
              <p className="q">Who benefits, who carries the risk?</p>
            </div>
            <div className="flow-step">
              <h3>Permitting review</h3>
              <p>AMDAL, UKL-UPL and SPPL under PP 22/2021, licensed through OSS.</p>
              <p className="q">What does approval not measure?</p>
            </div>
            <div className="flow-step">
              <h3>Dual Scope 2</h3>
              <p>GHG Protocol location- and market-based carbon; 24/7 CFE as an advanced indicator.</p>
              <p className="q">How should carbon be counted?</p>
            </div>
            <div className="flow-step">
              <h3>Scenario model</h3>
              <p>Electricity, CO₂ and water for three supply-and-cooling futures, as ranges.</p>
              <p className="q">How big is the burden?</p>
            </div>
            <div className="flow-step">
              <h3>GreenCompute v3</h3>
              <p>Turns the four analyses into a gated score and certification.</p>
              <p className="q">How do we reward the good ones?</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3 */}
      <section className="section" aria-labelledby="burden">
        <div className="wrap">
          <SectionHead no="03" id="burden" title="The burden depends on supply and cooling more than size">
            <p className="lede">
              For the same ≈2,000 MW, Scope 2 emissions range from about {fmt(c, 1)} to {fmt(a, 1)} million tonnes of CO₂
              a year, depending on how the facilities are powered and cooled.
            </p>
          </SectionHead>
          <div className="split">
            <div />
            <div className="stack">
              <div className="table-wrap">
                <table>
                  <caption>Table 2. Illustrative scenarios at 70% load (per year)</caption>
                  <thead>
                    <tr>
                      <th scope="col">Pipeline</th>
                      <th scope="col">Scenario</th>
                      <th scope="col" className="r">
                        Electricity (TWh)
                      </th>
                      <th scope="col" className="r">
                        Scope 2 CO₂ (Mt)
                      </th>
                      <th scope="col" className="r">
                        Water (bn L)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {PIPELINES.flatMap((p) =>
                      SCENARIOS.map((s, i) => {
                        const r = compute(p.mw, DEFAULT_LF, s);
                        return (
                          <tr key={`${p.mw}${s.id}`}>
                            {i === 0 && (
                              <th scope="rowgroup" rowSpan={3} className="num" style={{ whiteSpace: 'nowrap' }}>
                                {p.label}
                              </th>
                            )}
                            <td>
                              {s.id}. {s.name}
                            </td>
                            <td className="r">{fmt(r.eTotal)}</td>
                            <td className="r">{fmt(r.co2)}</td>
                            <td className="r">{fmt(r.water)}</td>
                          </tr>
                        );
                      }),
                    )}
                  </tbody>
                </table>
              </div>
              <p className="small">
                Formulas: IT energy = IT MW × 8,760 h × load factor; total energy = IT energy × PUE; water = IT energy ×
                WUE; Scope 2 = total energy × grid factor. Scenario B uses a 1.5°C benchmark grid, which is a target, not
                a forecast. Scenario C uses measured geothermal emissions (126 g/kWh), not zero.
                <Cite ids={['ca-power', 'geo-ulubelu']} /> On today’s placeholder grid, scenario A at ≈2,000 MW would be
                equivalent to about {fmt((a / GRID_EMISSIONS_2025_MT) * 100, 0)}% of 2025 on-grid power emissions (≈
                {GRID_EMISSIONS_2025_MT} Mt, derived from Ember).
                <Cite ids="ember-captive" />
              </p>
              <div className="btn-row">
                <Link className="btn" href="/simulator/">
                  Open the scenario model
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 */}
      <section className="section" aria-labelledby="hidden-carbon">
        <div className="wrap">
          <SectionHead no="04" id="hidden-carbon" title="Hidden carbon: why certificates are not clean power">
            <p className="lede">
              Under the GHG Protocol, a company reports Scope 2 twice: by the grid it actually uses, and by the contracts
              and certificates it buys. The gap between the two can be large.
              <Cite ids="ghgp-s2" />
            </p>
          </SectionHead>
          <div className="split">
            <div />
            <div className="stack">
              <p>
                Indonesia has no power wheeling, so a data centre cannot buy directly from a new wind or geothermal plant
                over PLN’s wires. ESDM confirmed on 9 November 2026 that wheeling is not in the renewable-energy bill.
                <Cite ids="wheeling" /> In practice, “100% renewable” in Indonesia means PLN certificates: 6.43 TWh were
                sold in 2025.
                <Cite ids="pln-rec" /> They change the report, not the grid. Across 115 companies, a reported 31% emissions
                cut shrank to about 10% once ineffective certificates were removed.
                <Cite ids="bjorn" />
              </p>
              <div className="grid-2">
                <HyperscalerBars />
                <DualReportingExample />
              </div>
              <div className="callout clean">
                <p>
                  <strong>What GreenCompute does about it:</strong> location-based carbon is the headline figure, the
                  market-based figure is shown beside it, and certificates count only in proportion to their quality.
                  Google’s hourly carbon-free share was 65% worldwide but 13% in Asia-Pacific, which shows how hard clean
                  supply is on a tropical, fossil-heavy grid.
                  <Cite ids="google-2026" />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 */}
      <section className="section" aria-labelledby="burden-who">
        <div className="wrap">
          <SectionHead no="05" id="burden-who" title="Who carries the burden">
            <p className="lede">
              The DPSIR chain, from drivers to responses, with an equity question at each step after Gupta et al. (2020):
              who benefits, who is exposed, who pays.
            </p>
          </SectionHead>
          <div className="dpsir" role="table" aria-label="Table 3. DPSIR analysis with equity questions">
            {DPSIR.map((d) => (
              <div className="dpsir-row" role="row" key={d.key}>
                <div className="dpsir-key" role="rowheader">
                  {d.key}
                  <span>{d.sub}</span>
                </div>
                <div role="cell">
                  <ul>
                    {d.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <p className="small" style={{ margin: '8px 0 0' }}>
                    Evidence
                    <Cite ids={d.cites} />
                  </p>
                </div>
                <div className="equity" role="cell">
                  <em>{d.q}</em>
                  {d.a}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 */}
      <section className="section" aria-labelledby="permitting">
        <div className="wrap">
          <SectionHead no="06" id="permitting" title="What permitting and the power market do not measure">
            <p className="lede">
              Environmental approval now runs through three tiers (AMDAL, UKL-UPL, SPPL) leading to a single
              Persetujuan Lingkungan, inside risk-based OSS licensing; the building permit (PBG) is separate.
              <Cite ids={['pp22', 'pp28']} />
            </p>
          </SectionHead>
          <div className="split">
            <div />
            <div className="table-wrap">
              <table>
                <caption>Table 4. Gaps, how they show up today, and the fix we propose</caption>
                <thead>
                  <tr>
                    <th scope="col">Gap</th>
                    <th scope="col">How it shows up</th>
                    <th scope="col">Proposed fix</th>
                  </tr>
                </thead>
                <tbody>
                  {GAPS.map((g) => (
                    <tr key={g.gap}>
                      <th scope="row">{g.gap}</th>
                      <td>
                        {g.now}
                        <Cite ids={g.cites} />
                      </td>
                      <td>{g.fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 7 */}
      <section className="section" aria-labelledby="greencompute">
        <div className="wrap">
          <SectionHead no="07" id="greencompute" title="GreenCompute: gates first, points second">
            <p className="lede">
              Every scheme we studied, from Germany’s efficiency law to the Climate Neutral Data Centre Pact, sets hard
              minimums before any points. GreenCompute v3 does the same, so a site cannot hide a failure behind a strong
              score elsewhere.
              <Cite ids={['enefg', 'cndcp', 'jrc']} />
            </p>
          </SectionHead>
          <div className="split">
            <div />
            <div className="stack">
              <div className="grid-2">
                <div className="panel">
                  <h3>Tier 1: four gates</h3>
                  <ol style={{ paddingLeft: '1.2em', margin: 0 }} className="stack">
                    <li>
                      <strong>Disclosure.</strong> No energy, water and dual Scope 2 data means “Not rated”. Silver and
                      Gold need third-party verification.
                    </li>
                    <li>
                      <strong>Plausibility.</strong> Near-zero carbon with no clean supply is rejected.
                    </li>
                    <li>
                      <strong>Carbon.</strong> Effective intensity above 400 g/kWh caps the grade at Bronze.
                    </li>
                    <li>
                      <strong>Water.</strong> In a water-stressed area, WUE above 1.0 L/kWh without closed-loop or
                      recycled water cannot reach Gold.
                    </li>
                  </ol>
                </div>
                <div className="panel">
                  <h3>Tier 2: four weighted pillars</h3>
                  <div className="bars" style={{ marginTop: 12 }}>
                    {[
                      ['Carbon and clean-power quality', 45, 'A'],
                      ['Water stewardship', 25, 'B'],
                      ['Energy efficiency (PUE)', 20, 'C'],
                      ['Governance and monitoring', 10, 'coal'],
                    ].map(([n, w, cls]) => (
                      <div className="bar-row" key={n as string} style={{ gridTemplateColumns: 'minmax(0,1fr) 48px' }}>
                        <div>
                          <div className="bar-name" style={{ marginBottom: 4 }}>
                            {n}
                          </div>
                          <div className="bar-track" style={{ height: 12 }}>
                            <div className={`bar-fill ${cls}`} style={{ width: `${((w as number) / 45) * 100}%` }} />
                          </div>
                        </div>
                        <span className="bar-val">{w}%</span>
                      </div>
                    ))}
                  </div>
                  <p className="small" style={{ marginTop: 14, marginBottom: 0 }}>
                    Gold ≥80, Silver 60–79, Bronze 40–59, only after the gates pass. Weights are proposed and will be
                    checked with an expert AHP exercise and a sensitivity test.
                    <Cite ids={['deng', 'saisana']} />
                  </p>
                </div>
              </div>
              <div className="callout clean">
                <p>
                  The first version of the score had four loopholes: a coal-only site reached Silver, a water-hungry
                  Batam site and a site that disclosed nothing both reached Gold, and impossible inputs scored Gold. All
                  four now fail, and a site running on unbundled certificates falls below one with a new local PPA.
                </p>
              </div>
              <div className="btn-row">
                <Link className="btn" href="/scorer/">
                  Score a data centre
                </Link>
                <Link className="btn ghost" href="/scorer/#tests">
                  See the five tests
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8 */}
      <section className="section" aria-labelledby="recommendations">
        <div className="wrap">
          <SectionHead no="08" id="recommendations" title="Recommendations, each tied to a gap" />
          <div className="grid-3">
            <div className="panel">
              <h3>Government: ESDM, KLHK and BP Batam</h3>
              <ul className="stack" style={{ paddingLeft: '1.1em', marginBottom: 0 }}>
                <li>Add data centres to the AMDAL screening list, with water-stress and cumulative-impact tests.</li>
                <li>Link grid connection and land works to a valid environmental approval.</li>
                <li>In stressed basins such as Batam, require closed-loop, recycled or desalinated water and public water reporting.</li>
              </ul>
            </div>
            <div className="panel">
              <h3>PLN and energy policy</h3>
              <ul className="stack" style={{ paddingLeft: '1.1em', marginBottom: 0 }}>
                <li>Label certificates by plant age and additionality, so buyers can tell new supply from old.</li>
                <li>Reopen power wheeling or direct PPAs so data centres can contract new clean supply.</li>
                <li>Publish current grid emission factors for JAMALI and Batam every year.</li>
              </ul>
            </div>
            <div className="panel">
              <h3>Operators and investors</h3>
              <ul className="stack" style={{ paddingLeft: '1.1em', marginBottom: 0 }}>
                <li>Report location-based and market-based Scope 2 side by side, with PUE and WUE on a stated method.</li>
                <li>Prefer new local PPAs or dedicated geothermal and solar over unbundled certificates.</li>
                <li>Pilot GreenCompute with real facility data and open a community grievance channel.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 9 */}
      <section className="section" aria-labelledby="limits">
        <div className="wrap">
          <SectionHead no="09" id="limits" title="Limits of this study, and the takeaway" />
          <div className="split">
            <div />
            <div className="stack">
              <ul className="stack" style={{ paddingLeft: '1.1em', maxWidth: '72ch' }}>
                <li>The scenarios are illustrative estimates from secondary data, not measurements of real facilities.</li>
                <li>
                  The official ESDM grid factors for JAMALI and Batam are still missing; we use a dated upper bound and a
                  placeholder, and show them as ranges.
                </li>
                <li>
                  Public facility-level PUE and WUE data for Indonesian data centres are scarce, which is part of the
                  problem GreenCompute aims to solve.
                </li>
                <li>
                  “AI-driven” means the whole data-centre pipeline, which also serves cloud, streaming and banking; it is
                  not a direct measure of AI’s own footprint.
                </li>
                <li>
                  We model operational Scope 2 and water. Scope 1 (diesel backup) and Scope 3 (servers and chips) are
                  discussed, not modelled.
                </li>
              </ul>
              <div className="callout" style={{ marginTop: 32 }}>
                <p style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.25rem', lineHeight: 1.4 }}>
                  The same pipeline could add from about {fmt(c, 0)} to {fmt(a, 0)} million tonnes of Scope 2 CO₂ a year.
                  Counting carbon by the grid a facility actually uses, pricing in local water stress and closing the
                  permitting gaps would let Indonesia grow its digital economy without hiding the cost.
                </p>
              </div>
              <p className="small">{SITE.course}, {SITE.university}.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
