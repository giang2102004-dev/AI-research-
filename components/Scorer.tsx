'use client';

import { useMemo, useState } from 'react';
import { fmt } from '@/lib/model';
import {
  CARBON_KNOCKOUT_G,
  QUALITY,
  score,
  TEST_CASES,
  WEIGHTS,
  type Disclosure,
  type Facility,
  type Grade,
  type Procurement,
} from '@/lib/scorer';

const DEFAULT: Facility = {
  name: 'Your facility',
  disclosure: 'public-verified',
  pue: 1.4,
  wue: 1.8,
  highWaterStress: true,
  closedLoopOrRecycled: false,
  gridEf: 760,
  cleanShare: 0.5,
  procurement: 'pln-geas',
  cleanEf: 122,
  amdalPbgValid: true,
  publicReporting: true,
  grievanceChannel: false,
};

const PRESETS: { label: string; f: Facility }[] = [
  { label: 'Typical JAMALI build', f: DEFAULT },
  ...TEST_CASES.map((t) => ({ label: t.facility.name, f: t.facility })),
];

export function GradeStamp({ grade, total }: { grade: Grade; total: number | null }) {
  return (
    <div className={`stamp ${grade.replace(' ', '-')}`} role="status" aria-live="polite">
      <b>{grade}</b>
      <span translate="no">{total === null ? 'No score' : `${fmt(total, 1)} / 100`}</span>
    </div>
  );
}

function GateIcon({ passed }: { passed: boolean }) {
  return passed ? (
    <svg className="gate-icon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="none" stroke="var(--clean)" strokeWidth="2" />
      <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="var(--clean)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg className="gate-icon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="none" stroke="var(--alert)" strokeWidth="2" />
      <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="var(--alert)" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function Num({
  id,
  label,
  value,
  min,
  max,
  step,
  onChange,
  hint,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  hint?: string;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="range-row">
        <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
        <input
          type="number"
          aria-label={`${label}, exact value`}
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (!Number.isNaN(v)) onChange(Math.min(max, Math.max(min, v)));
          }}
        />
      </div>
      {hint && <p className="hint">{hint}</p>}
    </div>
  );
}

export function Scorer() {
  const [f, setF] = useState<Facility>(DEFAULT);
  const set = <K extends keyof Facility>(k: K, v: Facility[K]) => setF((p) => ({ ...p, [k]: v }));
  const r = useMemo(() => score(f), [f]);

  return (
    <div className="tool">
      <form className="panel form-grid" aria-label="Facility inputs" onSubmit={(e) => e.preventDefault()}>
        <div className="field">
          <label htmlFor="preset">Start from an example</label>
          <select
            id="preset"
            onChange={(e) => {
              const p = PRESETS[Number(e.target.value)];
              if (p) setF(p.f);
            }}
            defaultValue="0"
          >
            {PRESETS.map((p, i) => (
              <option key={p.label} value={i}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="disc">Disclosure</label>
          <select id="disc" value={f.disclosure} onChange={(e) => set('disclosure', e.target.value as Disclosure)}>
            <option value="public-verified">Public, third-party verified</option>
            <option value="government">Reported to government only</option>
            <option value="none">Nothing disclosed</option>
          </select>
        </div>
        <Num id="s-pue" label="PUE" value={f.pue} min={1.05} max={2.2} step={0.01} onChange={(v) => set('pue', v)} hint="Full points at 1.25, none at 1.70." />
        <Num id="s-wue" label="WUE, L/kWh" value={f.wue} min={0} max={3} step={0.05} onChange={(v) => set('wue', v)} hint="Full points at 0.4, none at 2.2." />
        <label className="check">
          <input type="checkbox" checked={f.highWaterStress} onChange={(e) => set('highWaterStress', e.target.checked)} />
          <span>Site is in a high water-stress area (e.g. Batam)</span>
        </label>
        <label className="check">
          <input type="checkbox" checked={f.closedLoopOrRecycled} onChange={(e) => set('closedLoopOrRecycled', e.target.checked)} />
          <span>Closed-loop cooling or recycled/desalinated water</span>
        </label>
        <Num id="s-grid" label="Grid factor, gCO₂/kWh (location-based)" value={f.gridEf} min={0} max={1100} step={5} onChange={(v) => set('gridEf', v)} hint="760 is a JAMALI placeholder; Batam’s dated upper bound is 975." />
        <div className="field">
          <label htmlFor="proc">Clean-power procurement</label>
          <select id="proc" value={f.procurement} onChange={(e) => set('procurement', e.target.value as Procurement)}>
            {(Object.keys(QUALITY) as Procurement[]).map((k) => (
              <option key={k} value={k}>
                {QUALITY[k].label}
              </option>
            ))}
          </select>
        </div>
        {f.procurement !== 'none' && (
          <>
            <Num id="s-share" label={`Share of energy claimed as clean: ${Math.round(f.cleanShare * 100)}%`} value={f.cleanShare} min={0} max={1} step={0.05} onChange={(v) => set('cleanShare', v)} />
            <Num id="s-cef" label="Clean source intensity, gCO₂/kWh" value={f.cleanEf} min={0} max={300} step={1} onChange={(v) => set('cleanEf', v)} hint="Indonesian geothermal ≈122 g/kWh (ESMAP); it is not zero." />
          </>
        )}
        <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="label">Governance</legend>
          <label className="check">
            <input type="checkbox" checked={f.amdalPbgValid} onChange={(e) => set('amdalPbgValid', e.target.checked)} />
            <span>Valid AMDAL and building approval (PBG)</span>
          </label>
          <label className="check">
            <input type="checkbox" checked={f.publicReporting} onChange={(e) => set('publicReporting', e.target.checked)} />
            <span>Annual public sustainability report</span>
          </label>
          <label className="check">
            <input type="checkbox" checked={f.grievanceChannel} onChange={(e) => set('grievanceChannel', e.target.checked)} />
            <span>Community grievance channel</span>
          </label>
        </fieldset>
      </form>

      <div className="stack">
        <div className="panel" style={{ display: 'grid', gap: 24 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center' }}>
            <GradeStamp grade={r.grade} total={r.total} />
            <div className="small" style={{ flex: '1 1 220px' }}>
              <div>
                Effective intensity: <strong><span translate="no">{Math.round(r.effectiveEf)}</span> g/kWh</strong>
              </div>
              <div>Market-based report would show: <span translate="no">{Math.round(r.marketEf)}</span> g/kWh</div>
              <div>Carbon line: {CARBON_KNOCKOUT_G} g/kWh</div>
            </div>
          </div>
          <div>
            <h3>Gates</h3>
            <ul className="gate-list">
              {r.gates.map((g) => (
                <li key={g.id}>
                  <GateIcon passed={g.passed} />
                  <div>
                    <strong>{g.label}</strong>
                    <span className="sr-only">{g.passed ? ' passed.' : ' failed.'}</span>
                    <div className="small">{g.effect}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          {r.pillars && (
            <div>
              <h3>Pillars</h3>
              <div className="bars">
                {(
                  [
                    ['carbon', 'Carbon', 'coal'],
                    ['water', 'Water', 'B'],
                    ['pue', 'PUE', 'A'],
                    ['governance', 'Governance', 'C'],
                  ] as const
                ).map(([k, label, cls]) => (
                  <div className="bar-row" key={k}>
                    <div className="bar-name">
                      {label} <span className="small">×{WEIGHTS[k]}</span>
                    </div>
                    <div className="bar-track">
                      <div className={`bar-fill ${cls}`} style={{ width: `${r.pillars![k]}%` }} />
                    </div>
                    <div className="bar-val"><span translate="no">{fmt(r.pillars![k], 0)}</span></div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {r.notes.length > 0 && (
            <div className="callout">
              {r.notes.map((n) => (
                <p key={n}>{n}</p>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function TestCases() {
  return (
    <div className="table-wrap">
      <table>
        <caption>Table 5. The v2 loopholes, scored again with v3 rules (computed live in your browser)</caption>
        <thead>
          <tr>
            <th scope="col">Test facility</th>
            <th scope="col">v2 result</th>
            <th scope="col">v3 must be</th>
            <th scope="col">v3 result</th>
            <th scope="col">Check</th>
          </tr>
        </thead>
        <tbody>
          {TEST_CASES.map((t) => {
            const r = score(t.facility);
            const ok = t.check(r);
            return (
              <tr key={t.facility.name}>
                <th scope="row">{t.facility.name}</th>
                <td>{t.v2}</td>
                <td>{t.expect}</td>
                <td>
                  {r.grade}
                  {r.total !== null && ` (${fmt(r.total, 1)})`}
                </td>
                <td>
                  <span className={`tag ${ok ? 'ok' : 'bad'}`}>{ok ? 'Pass' : 'Fail'}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
