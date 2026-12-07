'use client';

// Phone-sized previews of the GreenCompute app's three tools, shown on the landing page and the feature pages.
import { useState } from 'react';
import { compute, DEFAULT_LF, fmt, PIPELINES, SCENARIOS, type ScenarioId } from '@/lib/model';
import { score, TEST_CASES, WEIGHTS } from '@/lib/scorer';
import { COLUMNS, FACILITIES, type Level } from '@/lib/registry';

export const SC_COLOR: Record<ScenarioId, string> = { A: '#3c3f44', B: '#0f6b52', C: '#1f9d55' };

export function Bar({ w, color, h = 10 }: { w: number; color: string; h?: number }) {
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

export function SimPhone() {
  const [cap, setCap] = useState(0);
  const capMw = PIPELINES[cap].mw;
  const sim = SCENARIOS.map((s) => ({ s, r: compute(capMw, DEFAULT_LF, s) }));
  const simMax = Math.max(...sim.map((x) => x.r.co2));
  return (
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
  );
}

export function ScorerPhone() {
  const [fac, setFac] = useState(1);
  const preset = TEST_CASES[SCORER_PRESETS[fac].i].facility;
  const sc = score(preset);
  const ring = sc.grade === 'Gold' ? '#d4a514' : sc.grade === 'Silver' ? '#7d8b97' : sc.grade === 'Bronze' ? '#b87333' : '#d92d3a';
  const tierColor = sc.grade === 'Gold' ? '#8a6a00' : sc.grade === 'Silver' ? '#55636f' : sc.grade === 'Bronze' ? '#8a4f1e' : '#c02633';
  const lvl = (v: number) => (v >= 70 ? '#1f9d55' : v >= 35 ? '#d99a1e' : '#d92d3a');
  return (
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
  );
}

export function RegistryPhone() {
  return (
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
  );
}
