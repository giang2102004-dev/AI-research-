'use client';

import Link from 'next/link';
import { useState } from 'react';
import { compute, DEFAULT_LF, fmt, PIPELINES, SCENARIOS, type ScenarioId } from '@/lib/model';
import { score, TEST_CASES, WEIGHTS } from '@/lib/scorer';
import { COLUMNS, FACILITIES, type Level } from '@/lib/registry';
import { BrandMark } from './SiteHeader';

const HERO_MW = 1631;
const SC_COLOR: Record<ScenarioId, string> = { A: '#3c3f44', B: '#0f6b52', C: '#1f9d55' };

/** What the landscape looks like under each scenario. */
const SKY: Record<ScenarioId, { top: string; bot: string; smoke: number; haze: number; solar: number; glow: number; spin: boolean; led: string; reservoir: number; caption: string }> = {
  A: { top: '#b7b2a6', bot: '#e3ddd0', smoke: 1, haze: 0.28, solar: 0, glow: 0.15, spin: false, led: '#d92d3a', reservoir: 0.25, caption: 'Business as usual: PUE 1.5, evaporative cooling, today’s coal-heavy grid' },
  B: { top: '#9fd0dc', bot: '#e8f4ef', smoke: 0.35, haze: 0.08, solar: 0.7, glow: 0.3, spin: true, led: '#e3a21a', reservoir: 0.25, caption: '1.5°C benchmark grid: same buildings, a grid at 0.16 t/MWh' },
  C: { top: '#8fcdee', bot: '#e3f5ee', smoke: 0, haze: 0, solar: 1, glow: 0.45, spin: true, led: '#1f9d55', reservoir: 1, caption: 'GreenCompute Gold: PUE 1.2, closed-loop cooling, geothermal supply' },
};

function Landscape({ id }: { id: ScenarioId }) {
  const sky = SKY[id];
  return (
    <svg viewBox="0 0 780 470" preserveAspectRatio="xMidYMax slice" width="100%" height="100%" aria-hidden="true">
      <defs>
        <linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: sky.top, transition: 'stop-color 1.2s' }} />
          <stop offset="1" style={{ stopColor: sky.bot, transition: 'stop-color 1.2s' }} />
        </linearGradient>
      </defs>
      <rect width="780" height="470" fill="url(#hsky)" />
      <g className="sun-up">
        <circle cx="560" cy="110" r="78" fill="#f5c542" className="fade" style={{ opacity: sky.glow }} />
        <circle cx="560" cy="110" r="46" fill="#f5c542" />
      </g>
      <g fill="#ffffff" opacity="0.9">
        <ellipse cx="160" cy="92" rx="60" ry="22" />
        <ellipse cx="200" cy="78" rx="40" ry="24" />
        <ellipse cx="420" cy="170" rx="46" ry="15" />
      </g>
      <path d="M0 262 C150 214 320 236 470 258 S680 222 780 236 V470 H0Z" fill="#a9d7b1" />
      <g transform="translate(80 172)">
        <rect x="0" y="20" width="16" height="80" fill="#5b5f66" />
        <rect x="26" y="34" width="16" height="66" fill="#4b4f55" />
        <rect x="-14" y="78" width="70" height="24" fill="#6b7078" />
        <g className="fade" style={{ opacity: sky.smoke }}>
          <circle className="smoke" cx="8" cy="10" r="14" fill="#8b8a86" />
          <circle className="smoke" cx="34" cy="24" r="12" fill="#9a9894" style={{ animationDelay: '1.6s' }} />
          <circle className="smoke" cx="10" cy="4" r="10" fill="#a3a19c" style={{ animationDelay: '3.1s' }} />
          <circle className="smoke" cx="34" cy="18" r="16" fill="#8b8a86" style={{ animationDelay: '4.2s' }} />
        </g>
      </g>
      <path d="M0 318 C190 276 390 286 560 308 S720 296 780 302 V470 H0Z" fill="#7cc58c" />
      <g transform="translate(232 232)">
        <rect width="300" height="98" rx="10" fill="#f3f7f5" />
        <rect width="300" height="18" rx="9" fill="#0f3d2e" />
        <rect x="18" y="34" width="264" height="9" rx="4.5" fill="#d3e4de" />
        <rect x="18" y="54" width="264" height="9" rx="4.5" fill="#d3e4de" />
        <rect x="18" y="74" width="264" height="9" rx="4.5" fill="#d3e4de" />
        <circle cx="30" cy="38.5" r="4" fill={sky.led} />
        <circle cx="44" cy="38.5" r="4" fill={sky.led} />
        <circle cx="30" cy="58.5" r="4" fill={sky.led} />
        <circle cx="30" cy="78.5" r="4" fill="#1f9d55" />
        <rect x="222" y="-24" width="22" height="24" fill="#9fb3ae" />
        <rect x="254" y="-24" width="22" height="24" fill="#9fb3ae" />
      </g>
      <g className="fade" style={{ opacity: sky.solar }}>
        <g transform="translate(560 330) skewX(-18)">
          <rect width="56" height="26" fill="#1f4f8a" />
          <rect x="64" width="56" height="26" fill="#1f4f8a" />
          <rect x="128" width="56" height="26" fill="#1f4f8a" />
          <path d="M0 13h184M18 0v26M38 0v26M82 0v26M102 0v26M146 0v26M166 0v26" stroke="#7fb3e6" strokeWidth="1.2" />
        </g>
        <g transform="translate(690 150)">
          <rect x="-2" y="0" width="4" height="150" fill="#ffffff" />
          <g className="blade" style={{ animationPlayState: sky.spin ? 'running' : 'paused' }}>
            <path d="M0 0 L-4 -56 L4 -56Z M0 0 L46 32 L42 38Z M0 0 L-46 32 L-42 38Z" fill="#ffffff" />
            <circle r="5" fill="#e6efeb" />
          </g>
        </g>
      </g>
      <rect width="780" height="470" fill="#b9ad97" className="fade" style={{ opacity: sky.haze }} />
      <path d="M0 404 C230 376 480 388 780 394 V470 H0Z" fill="#4fae6a" />
      <g fill="#2e8b57">
        <path d="M48 404 l17 -50 l17 50z" />
        <path d="M92 410 l14 -42 l14 42z" fill="#26744a" />
        <path d="M700 398 l17 -50 l17 50z" />
      </g>
      <path d="M0 444 C300 426 520 432 780 438 V470 H0Z" fill="#3c9a58" />
    </svg>
  );
}

function WaterScene({ id }: { id: ScenarioId }) {
  const sky = SKY[id];
  return (
    <svg viewBox="0 0 360 470" preserveAspectRatio="xMidYMax slice" width="100%" height="100%" aria-hidden="true">
      <rect width="360" height="470" fill="url(#hsky)" />
      <path d="M0 236 C90 210 200 226 360 214 V470 H0Z" fill="#8fcf9c" />
      <g transform="translate(70 196)">
        <path d="M0 90 V22 L40 0 L80 22 V90Z" fill="#ffffff" />
        <path d="M40 0 L80 22 V90 H40Z" fill="#e4ecea" />
        <rect x="16" y="34" width="48" height="50" rx="4" fill="#cfe2ec" />
        <rect x="16" y="34" width="48" height="50" rx="4" fill="#2a8bc9" className="fade" style={{ transformBox: 'fill-box', transformOrigin: '50% 100%', transform: `scaleY(${sky.reservoir})` }} />
      </g>
      <path d="M0 300 Q90 284 180 300 T360 300 V470 H0Z" fill="#3a95c8" />
      <path d="M30 334 h56 M150 352 h74 M262 338 h62 M58 392 h86 M214 414 h96" stroke="#a9dcf3" strokeWidth="5" strokeLinecap="round" />
      <g transform="translate(250 150)">
        <circle r="30" fill="#ffffff" opacity="0.9" />
        <path d="M0 -16 c9 12 13 18 13 23 a13 13 0 0 1 -26 0 c0 -5 4 -11 13 -23z" fill="#2a8bc9" />
      </g>
      <rect width="360" height="470" fill="#b9ad97" className="fade" style={{ opacity: sky.haze }} />
    </svg>
  );
}

function Bar({ w, color, h = 10 }: { w: number; color: string; h?: number }) {
  return (
    <div className="mini-track" style={{ height: h }}>
      <div className="mini-fill" style={{ width: `${Math.max(0, Math.min(100, w))}%`, background: color, height: h }} />
    </div>
  );
}

const dotStyle = (k: Level) =>
  k === 'y' ? { background: '#1f9d55' } : k === 'p' ? { background: '#e0a032' } : { background: '#ffffff', boxShadow: 'inset 0 0 0 2px #c9d3ce' };

const SCORER_PRESETS = [
  { short: 'Coal grid', i: 0 },
  { short: 'Batam', i: 1 },
  { short: 'RECs only', i: 4 },
];

export function Landing() {
  const [scn, setScn] = useState<ScenarioId>('A');
  const [cap, setCap] = useState(0);
  const [fac, setFac] = useState(1);

  const hero = SCENARIOS.map((s) => ({ s, r: compute(HERO_MW, DEFAULT_LF, s) }));
  const cur = hero.find((x) => x.s.id === scn)!;
  const base = hero[0];
  const pct = ((cur.r.co2 - base.r.co2) / base.r.co2) * 100;

  const capMw = PIPELINES[cap].mw;
  const sim = SCENARIOS.map((s) => ({ s, r: compute(capMw, DEFAULT_LF, s) }));
  const simMax = Math.max(...sim.map((x) => x.r.co2));

  const preset = TEST_CASES[SCORER_PRESETS[fac].i].facility;
  const sc = score(preset);
  const ring = sc.grade === 'Gold' ? '#d4a514' : sc.grade === 'Silver' ? '#7d8b97' : sc.grade === 'Bronze' ? '#b87333' : '#d92d3a';
  const tierColor = sc.grade === 'Gold' ? '#8a6a00' : sc.grade === 'Silver' ? '#55636f' : sc.grade === 'Bronze' ? '#8a4f1e' : '#c02633';
  const lvl = (v: number) => (v >= 70 ? '#1f9d55' : v >= 35 ? '#d99a1e' : '#d92d3a');

  return (
    <div className="landing">
      <section id="top" className="lp-hero">
        <svg aria-hidden="true" viewBox="0 0 1180 420" className="lp-contours">
          <g fill="none" stroke="#cfe3d7" strokeWidth="1.2">
            <path d="M-20 300 C160 200 300 330 470 250 S760 120 900 210 S1120 300 1210 220" />
            <path d="M-20 340 C160 240 300 370 470 290 S760 160 900 250 S1120 340 1210 260" />
            <path d="M-20 380 C160 280 300 410 470 330 S760 200 900 290 S1120 380 1210 300" />
            <path d="M-20 260 C160 160 300 290 470 210 S760 80 900 170 S1120 260 1210 180" />
            <path d="M-20 220 C160 120 300 250 470 170 S760 40 900 130 S1120 220 1210 140" />
          </g>
        </svg>
        <h1 className="lp-title rise" style={{ animationDelay: '0.05s' }}>
          See what Indonesia&rsquo;s AI boom costs the climate
        </h1>
        <p className="lp-lede rise" style={{ animationDelay: '0.2s' }}>
          Simulate the data-centre pipeline, score a facility, and see what operators disclose. Free, open and built
          on Indonesia&rsquo;s own grid data.
        </p>
        <div className="lp-ctas rise" style={{ animationDelay: '0.32s' }}>
          <Link href="/simulator/" className="btn lp-btn-lg">
            Run the simulator
          </Link>
          <Link href="/scorer/">Run a data centre? Score your facility</Link>
        </div>

        <p className="lp-hint rise" style={{ animationDelay: '1.2s' }}>
          Tap A, B or C on the phone and watch the landscape change
        </p>
        <div className="trio">
          <div className="scene rise" style={{ animationDelay: '0.45s' }}>
            <Landscape id={scn} />
            <div className="scene-tags">
              <span className="tag-pill">Java · JAMALI grid</span>
              <span className="tag-dark" aria-live="polite">
                {SKY[scn].caption}
              </span>
            </div>
          </div>
          <div className="scene side rise" style={{ animationDelay: '0.55s' }}>
            <WaterScene id={scn} />
            <div className="scene-card">
              <p className="muted-s">Cooling water, {HERO_MW.toLocaleString('en-US')} MW pipeline</p>
              <p className="disp-m"><span translate="no">{fmt(cur.r.water, 1)}</span> billion L</p>
              <p className="muted-s">a year at 70% load</p>
            </div>
          </div>

          <div className="phone hero-phone">
            <div className="screen">
              <div className="ph-top">
                <span className="ph-brand">
                  <BrandMark size={18} />
                  GreenCompute
                </span>
                <span className="muted-s">{HERO_MW.toLocaleString('en-US')} MW</span>
              </div>
              <div className="ph-tabs" role="group" aria-label="Scenario">
                {SCENARIOS.map((s) => {
                  const on = s.id === scn;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      className="ph-tab"
                      aria-pressed={on}
                      onClick={() => setScn(s.id)}
                      style={{ background: on ? '#dcefe6' : 'transparent' }}
                    >
                      <span
                        className="ph-dot"
                        style={{ background: SC_COLOR[s.id], boxShadow: on ? `0 0 0 3px #fff, 0 0 0 5px ${SC_COLOR[s.id]}` : 'none' }}
                      >
                        {s.id}
                      </span>
                      <span className="ph-tab-name">{s.short}</span>
                    </button>
                  );
                })}
              </div>
              <div className="ph-stats">
                <div><p className="muted-xs">Electricity</p><p className="b15"><span translate="no">{fmt(cur.r.eTotal, 1)}</span> TWh</p></div>
                <div><p className="muted-xs">PUE</p><p className="b15"><span translate="no">{cur.s.pue.toFixed(2)}</span></p></div>
                <div><p className="muted-xs">WUE</p><p className="b15">{cur.s.wue} L</p></div>
              </div>
              <div className="ph-body">
                <p className="b14">Scope 2 emissions, 2030 pipeline</p>
                <div className="ph-card">
                  <div className="ph-big">
                    <span className="disp-l"><span translate="no">{fmt(cur.r.co2, 1)}</span></span>
                    <span className="b14">Mt CO₂ a year</span>
                  </div>
                  <p className="b12" style={{ color: scn === 'A' ? '#4f5f58' : '#14804a' }}>
                    {scn === 'A' ? 'Baseline: 70% load on today’s grid' : `${fmt(pct, 0)}% against business as usual`}
                  </p>
                  <Link href="/simulator/" className="ph-cta">
                    Open full simulator
                  </Link>
                </div>
                <p className="b14" style={{ marginTop: 14 }}>Grid factor</p>
                <div className="ph-card ph-row">
                  <div>
                    <p className="muted-xs">gCO₂/kWh · national · Batam</p>
                    <p className="disp-s">≈760 · ≤975</p>
                  </div>
                  <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
                    <circle cx="22" cy="22" r="20" fill="#fde9a8" />
                    <path d="M22 4a18 18 0 1 1-15.6 27z" fill="#3c3f44" />
                    <circle cx="22" cy="22" r="7" fill="#fde9a8" />
                  </svg>
                </div>
              </div>
              <div className="ph-nav" aria-hidden="true">
                <span style={{ color: 'var(--leaf)' }}>Pipeline</span>
                <span>Scorer</span>
                <span>Registry</span>
                <span>Method</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="lp-intro">
        <p className="lp-intro-text">
          GreenCompute helps regulators, operators and researchers measure the electricity, emissions and cooling water
          of Indonesia&rsquo;s data-centre build-out, and turn the results into policy for Net Zero 2060.
        </p>
        <p className="muted-s" style={{ marginTop: 36 }}>Built on published data from</p>
        <div className="lp-logos">
          <span>ESDM</span>
          <span>PLN</span>
          <span>Ember</span>
          <span>LBNL</span>
          <span>IMDA</span>
          <span>Uptime</span>
        </div>
      </section>

      <div className="lp-rule" />

      <section id="tools" className="lp-tools">
        <h2 className="lp-h2">Cut the footprint before it&rsquo;s built</h2>

        <div className="feature">
          <div className="feature-text">
            <h3>Simulate the pipeline</h3>
            <p>
              Pick a pipeline size and compare business as usual, a 1.5°C-aligned grid and a GreenCompute Gold build.
              Electricity, CO₂ and cooling water update as you go.
            </p>
            <Link href="/simulator/" className="btn">Run the simulator</Link>
          </div>
          <div className="feature-visual">
            <div className="halo" style={{ background: 'radial-gradient(circle, #d6ecdf 0, transparent 70%)' }} />
            <div className="phone phone-sm">
              <div className="screen pad">
                <div className="ph-top-s"><span>Pipeline simulator</span><span className="muted-s">70% load</span></div>
                <div className="chip-row" role="group" aria-label="Pipeline size">
                  {PIPELINES.map((p, i) => (
                    <button key={p.mw} type="button" className="mini-chip" aria-pressed={i === cap} onClick={() => setCap(i)}>
                      {p.label}
                      <span>{i === 0 ? '2030 IT' : i === 1 ? 'PLN MVA' : '2035 IT'}</span>
                    </button>
                  ))}
                </div>
                <div className="ph-card" style={{ marginTop: 18 }}>
                  <p className="muted-xs">Business as usual, location-based Scope 2</p>
                  <p className="disp-l" style={{ fontSize: 32 }}>
                    <span translate="no">{fmt(sim[0].r.co2, 1)}</span> <span className="b14">Mt CO₂</span>
                  </p>
                </div>
                <div className="bar-list">
                  {sim.map(({ s, r }) => (
                    <div key={s.id}>
                      <div className="bar-head"><span>{s.id} · {s.short}</span><span><span translate="no">{fmt(r.co2, 1)}</span> Mt</span></div>
                      <Bar w={(r.co2 / simMax) * 100} color={SC_COLOR[s.id]} />
                    </div>
                  ))}
                </div>
                <div className="two-up">
                  <div><p className="muted-xs">Electricity</p><p className="b15"><span translate="no">{fmt(sim[0].r.eTotal, 1)}</span> TWh</p></div>
                  <div><p className="muted-xs">Cooling water</p><p className="b15"><span translate="no">{fmt(sim[0].r.water, 1)}</span> bn L</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="feature reverse" id="scorer">
          <div className="feature-text">
            <h3>Score a data centre in seconds</h3>
            <p>
              Enter PUE, WUE, grid carbon, clean-power procurement and disclosure. Gates come first, so certificates
              and missing data cannot buy a Gold rating.
            </p>
            <Link href="/scorer/" className="btn">Score a facility</Link>
          </div>
          <div className="feature-visual">
            <div className="halo" style={{ background: 'radial-gradient(circle, #fbeec4 0, transparent 70%)' }} />
            <div className="phone phone-sm">
              <div className="screen pad">
                <div className="ph-top-s"><span>Facility scorer</span><span className="muted-s">Test sites</span></div>
                <div className="chip-row" role="group" aria-label="Test facility">
                  {SCORER_PRESETS.map((p, i) => (
                    <button key={p.short} type="button" className="mini-chip" aria-pressed={i === fac} onClick={() => setFac(i)}>
                      {p.short}
                    </button>
                  ))}
                </div>
                <div className="ring" style={{ background: `conic-gradient(${ring} 0 ${sc.total ?? 0}%, #e7eee9 0 100%)` }}>
                  <div className="ring-in">
                    <div>
                      <p className="disp-xl">{sc.total === null ? '–' : Math.round(sc.total)}</p>
                      <p className="muted-xs">of 100</p>
                    </div>
                  </div>
                </div>
                <p className="ring-tier" style={{ color: tierColor }}>{sc.grade}</p>
                <p className="muted-xs" style={{ textAlign: 'center' }}>{preset.name}</p>
                {sc.pillars && (
                  <div className="bar-list tight">
                    {(['carbon', 'water', 'pue', 'governance'] as const).map((k) => (
                      <div key={k}>
                        <div className="bar-head small-h">
                          <span>{k === 'pue' ? 'PUE' : k[0].toUpperCase() + k.slice(1)} ×{WEIGHTS[k]}</span>
                          <span><span translate="no">{fmt(sc.pillars![k], 0)}</span> / 100</span>
                        </div>
                        <Bar w={sc.pillars![k]} color={lvl(sc.pillars![k])} h={7} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="feature" id="registry">
          <div className="feature-text">
            <h3>See who discloses what</h3>
            <p>
              Nine major Jakarta-area and Batam data centres, five metrics, every source cited. Find the gaps before
              you regulate them.
            </p>
            <div className="lp-ctas left">
              <Link href="/registry/" className="btn">Open the registry</Link>
              <Link href="/methodology/">Read the methodology</Link>
            </div>
          </div>
          <div className="feature-visual">
            <div className="halo" style={{ background: 'radial-gradient(circle, #d7e9f4 0, transparent 70%)' }} />
            <div className="phone phone-sm">
              <div className="screen pad">
                <div className="ph-top-s"><span>Disclosure registry</span><span className="muted-s">9 sites</span></div>
                <div className="reg-grid reg-head">
                  <span style={{ textAlign: 'left' }}>Facility</span>
                  {COLUMNS.map((c) => <span key={c.key}>{c.short}</span>)}
                </div>
                {FACILITIES.map((f) => (
                  <div key={f.name} className="reg-grid reg-row">
                    <span className="reg-name">{f.name}</span>
                    {COLUMNS.map((c) => (
                      <span key={c.key} className="reg-dot" style={dotStyle(f[c.key][0])} />
                    ))}
                  </div>
                ))}
                <div className="reg-legend">
                  <span style={{ color: '#14804a' }}>● Published</span>
                  <span style={{ color: '#a66400' }}>● Partial</span>
                  <span>○ None</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="lp-band-wrap">
        <div className="lp-quote">
          <div className="lp-quote-art">
            <svg viewBox="0 0 580 440" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true">
              <defs>
                <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#bcdcec" />
                  <stop offset="1" stopColor="#e6f2ee" />
                </linearGradient>
              </defs>
              <rect width="580" height="440" fill="url(#dusk)" />
              <circle cx="460" cy="96" r="40" fill="#f5c542" />
              <path d="M0 230 C120 206 300 220 580 208 V440 H0Z" fill="#7cc58c" />
              <path d="M0 290 Q145 272 290 290 T580 290 V440 H0Z" fill="#3a95c8" />
              <path d="M40 330 h70 M210 350 h90 M400 334 h80 M110 396 h110" stroke="#a9dcf3" strokeWidth="5" strokeLinecap="round" />
              <g transform="translate(110 150)">
                <rect width="230" height="92" rx="10" fill="#f3f7f5" />
                <rect width="230" height="16" rx="8" fill="#0f3d2e" />
                <rect x="16" y="32" width="198" height="8" rx="4" fill="#d3e4de" />
                <rect x="16" y="52" width="198" height="8" rx="4" fill="#d3e4de" />
                <rect x="16" y="72" width="198" height="8" rx="4" fill="#d3e4de" />
              </g>
              <g transform="translate(384 156)">
                <circle cx="38" cy="38" r="38" fill="#ffffff" />
                <text x="38" y="52" textAnchor="middle" fontSize="38" fontWeight="600" fill="#0f3d2e" fontFamily="var(--font-display)">?</text>
              </g>
              <path d="M226 242 q-6 22 0 46" stroke="#2a8bc9" strokeWidth="5" fill="none" strokeDasharray="5 8" />
            </svg>
          </div>
          <div className="lp-quote-text">
            <p className="lp-quote-big">
              None of nine major Indonesian data centres publishes how much water it uses, not even in water-stressed
              Batam.
            </p>
            <div>
              <p className="b16">Facility disclosure review</p>
              <p className="muted-s">GreenCompute report, Section 3.6</p>
            </div>
          </div>
        </div>
      </section>

      <section id="numbers" className="lp-numbers">
        <h2 className="lp-h2">GreenCompute in numbers</h2>
        <p className="lp-sub">The pipeline, the grid it plugs into, and how little of it is reported today.</p>
        <div className="num-grid">
          <div>
            <svg width="104" height="96" viewBox="0 0 104 96" aria-hidden="true"><circle cx="52" cy="50" r="42" fill="#dcefe6" /><rect x="22" y="40" width="60" height="36" rx="6" fill="#ffffff" stroke="#0f3d2e" strokeWidth="3" /><path d="M30 52h44M30 62h44" stroke="#9cc7b4" strokeWidth="3" /><circle cx="34" cy="52" r="2.5" fill="#1f9d55" /><path d="M58 8 44 34h10l-4 18 18-28H58z" fill="#f5c542" stroke="#0f3d2e" strokeWidth="3" strokeLinejoin="round" /></svg>
            <p className="disp-num">1,631 MW</p>
            <p className="num-cap">of data-centre IT load projected for 2030, rising to 4,280 MW by 2035.</p>
          </div>
          <div>
            <svg width="104" height="96" viewBox="0 0 104 96" aria-hidden="true"><circle cx="52" cy="50" r="42" fill="#ebe6dc" /><rect x="28" y="30" width="12" height="44" fill="#3c3f44" /><rect x="48" y="40" width="12" height="34" fill="#4b4f55" /><rect x="20" y="66" width="64" height="12" rx="2" fill="#6b7078" /><circle cx="34" cy="20" r="9" fill="#a3a19c" /><circle cx="46" cy="14" r="7" fill="#b9b6b0" /><circle cx="56" cy="28" r="7" fill="#b9b6b0" /></svg>
            <p className="disp-num"><span translate="no">{fmt(hero[0].r.co2, 1)}</span> Mt</p>
            <p className="num-cap">of CO₂ a year from that pipeline under business as usual.</p>
          </div>
          <div>
            <svg width="104" height="96" viewBox="0 0 104 96" aria-hidden="true"><circle cx="52" cy="50" r="42" fill="#fdf0c8" /><path d="M52 18a32 32 0 1 1-27.7 48z" fill="#3c3f44" /><path d="M52 18a32 32 0 0 0-27.7 48L52 50z" fill="#4fae6a" /><circle cx="52" cy="50" r="12" fill="#fdf0c8" /></svg>
            <p className="disp-num">82%</p>
            <p className="num-cap">of Indonesia&rsquo;s electricity came from fossil fuels in 2024.</p>
          </div>
          <div>
            <svg width="104" height="96" viewBox="0 0 104 96" aria-hidden="true"><circle cx="52" cy="50" r="42" fill="#dcecf6" /><path d="M52 16c14 18 21 28 21 38a21 21 0 0 1-42 0c0-10 7-20 21-38z" fill="#2a8bc9" /><path d="M42 58a10 10 0 0 0 10 10" stroke="#ffffff" strokeWidth="4" fill="none" strokeLinecap="round" /><path d="M24 24l56 56" stroke="#0f3d2e" strokeWidth="4" strokeLinecap="round" /></svg>
            <p className="disp-num">0 of 9</p>
            <p className="num-cap">major facilities publish their site-level water use.</p>
          </div>
        </div>

        <div className="formula-cards">
          <div><p className="muted-s">Electricity, TWh a year</p><p className="b17">IT MW × 8,760 × load factor × PUE ÷ 1,000,000</p></div>
          <div><p className="muted-s">CO₂, Mt a year (location-based)</p><p className="b17">Total TWh × grid factor, tCO₂/MWh</p></div>
          <div><p className="muted-s">Cooling water, billion L a year</p><p className="b17">IT MW × 8,760 × load factor × WUE ÷ 1,000,000</p></div>
        </div>
        <p className="lp-fine">
          Location-based Scope 2 and direct cooling water only, so totals are a lower bound. Sources: Tenggara Strategics
          2026, Ember, Climate Analytics, ESDM, LBNL, Uptime Institute. <Link href="/methodology/">All sources</Link>
        </p>

        <div className="policy-card">
          <p className="eyebrow">GreenCompute for policymakers</p>
          <h3 style={{ fontSize: 26, marginTop: 8 }}>Built on Indonesia&rsquo;s own grid data</h3>
          <p className="b16 soft">Four ways to bring evidence into Net Zero 2060 decisions.</p>
          <div className="policy-links">
            {[
              { href: '/simulator/', bg: '#dcefe6', stroke: '#0f6b52', t: 'Pipeline simulator', s: 'Electricity, CO₂ and water for any pipeline size', icon: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /> },
              { href: '/scorer/', bg: '#fdf0c8', stroke: '#8a6200', t: 'Facility scorer', s: 'Gates, knockouts and four weighted pillars', icon: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></> },
              { href: '/registry/', bg: '#dcecf6', stroke: '#1d6c9e', t: 'Disclosure registry', s: 'What nine Jakarta-area and Batam facilities publish', icon: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18M9 4v16" /></> },
              { href: '/report/', bg: '#ebe6dc', stroke: '#3c3f44', t: 'The full study', s: 'Research question, DPSIR, permitting gaps, recommendations', icon: <><path d="M5 4h10l4 4v12H5z" /><path d="M9 12h6M9 16h6" /></> },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="policy-link">
                <span className="policy-ic" style={{ background: l.bg }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={l.stroke} strokeWidth="2" aria-hidden="true">{l.icon}</svg>
                </span>
                <span style={{ flex: 1 }}>
                  <span className="b17 block">{l.t}</span>
                  <span className="muted-s block">{l.s}</span>
                </span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0f6b52" strokeWidth="2.4" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
              </Link>
            ))}
          </div>
          <div className="policy-cta">
            <Link href="/simulator/" className="btn pill forest lp-btn-lg">Run the simulator</Link>
            <Link href="/methodology/">See the formulas and sources</Link>
          </div>
        </div>
      </section>

      <section className="lp-band-wrap" style={{ paddingTop: 0 }}>
        <div className="lp-closing">
          <svg viewBox="0 0 1100 470" preserveAspectRatio="xMaxYMax slice" width="100%" height="100%" aria-hidden="true" className="lp-closing-art">
            <defs>
              <pattern id="stripes" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
                <rect width="20" height="40" fill="#8fcf9c" />
              </pattern>
            </defs>
            <g fill="#ffffff"><ellipse cx="470" cy="340" rx="110" ry="36" /><ellipse cx="740" cy="326" rx="130" ry="42" /><ellipse cx="1030" cy="330" rx="100" ry="36" /></g>
            <path d="M0 360 C220 318 430 336 640 352 S930 316 1100 330 V470 H0Z" fill="#a7dcb2" />
            <path d="M0 360 C220 318 430 336 640 352 L640 470 H0Z" fill="url(#stripes)" opacity="0.35" />
            <g transform="translate(560 170)"><rect x="-3" y="0" width="6" height="200" fill="#ffffff" /><g className="blade"><path d="M0 0 L-5 -70 L5 -70Z M0 0 L58 40 L53 47Z M0 0 L-58 40 L-53 47Z" fill="#ffffff" /><circle r="7" fill="#e8f0ee" /></g></g>
            <g transform="translate(470 236)"><rect x="-2" y="0" width="4" height="140" fill="#ffffff" /><g className="blade" style={{ animationDuration: '5.5s' }}><path d="M0 0 L-4 -48 L4 -48Z M0 0 L40 28 L36 33Z M0 0 L-40 28 L-36 33Z" fill="#ffffff" /><circle r="5" fill="#e8f0ee" /></g></g>
            <path d="M0 400 C300 372 660 392 1100 380 V470 H0Z" fill="#86d394" />
            <path d="M0 434 L1100 414 V470 H0Z" fill="#6cc27c" />
          </svg>
          <div className="lp-closing-text">
            <h2 style={{ color: 'var(--forest)', maxWidth: '17ch' }}>Take GreenCompute to your next policy meeting</h2>
            <p className="b16" style={{ color: '#2e4f45', marginTop: 14, maxWidth: '34ch' }}>
              Works in any browser. No download or account needed.
            </p>
            <Link href="/scorer/" className="btn" style={{ marginTop: 24, background: '#10221b' }}>
              Try the scorer
            </Link>
          </div>
          <div className="lp-closing-phone">
            <div className="phone phone-cut">
              <div className="screen pad cut">
                <div className="ph-top-s"><span>Facility scorer</span><span className="muted-s">Batam test</span></div>
                {(() => {
                  const r = score(TEST_CASES[1].facility);
                  return (
                    <>
                      <div className="ring sm" style={{ background: `conic-gradient(#7d8b97 0 ${r.total}%, #e7eee9 0 100%)` }}>
                        <div className="ring-in"><div><p className="disp-xl" style={{ fontSize: 38 }}><span translate="no">{Math.round(r.total ?? 0)}</span></p><p className="muted-xs">of 100</p></div></div>
                      </div>
                      <p className="ring-tier" style={{ color: '#55636f' }}>{r.grade}</p>
                      <div className="ph-card b12" style={{ marginTop: 12, lineHeight: 1.45 }}>
                        <b>Next step:</b> closed-loop cooling at WUE 0.4 would lift this site to Gold.
                      </div>
                    </>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
