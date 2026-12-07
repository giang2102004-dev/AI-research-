'use client';

import { useMemo, useState } from 'react';
import {
  compute,
  DEFAULT_LF,
  EF_PRESETS,
  fmt,
  GRID_EMISSIONS_2025_MT,
  LF_RANGE,
  METRICS,
  PIPELINES,
  SCENARIOS,
  type Metric,
  type Scenario,
} from '@/lib/model';

type Params = Pick<Scenario, 'pue' | 'wue' | 'ef'>;

function Slider({
  id,
  label,
  value,
  min,
  max,
  step,
  onChange,
  hint,
  digits = 2,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  hint?: string;
  digits?: number;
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
          value={Number(value.toFixed(digits))}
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

export function ScenarioModel() {
  const [mw, setMw] = useState(2000);
  const [lf, setLf] = useState(DEFAULT_LF);
  const [metric, setMetric] = useState<Metric>('co2');
  const [aiShare, setAiShare] = useState(1);
  const [params, setParams] = useState<Record<string, Params>>(
    Object.fromEntries(SCENARIOS.map((s) => [s.id, { pue: s.pue, wue: s.wue, ef: s.ef }])),
  );
  const [editing, setEditing] = useState<string>('A');

  const effectiveMw = mw * aiShare;
  const rows = useMemo(
    () =>
      SCENARIOS.map((s) => {
        const p = params[s.id];
        return {
          s,
          p,
          r: compute(effectiveMw, lf, p),
          lo: compute(effectiveMw, LF_RANGE[0], p),
          hi: compute(effectiveMw, LF_RANGE[1], p),
        };
      }),
    [params, effectiveMw, lf],
  );
  const max = Math.max(...rows.map((x) => x.hi[metric])) || 1;
  const m = METRICS[metric];
  const setP = (key: keyof Params, v: number) => setParams((prev) => ({ ...prev, [editing]: { ...prev[editing], [key]: v } }));
  const reset = () => {
    setParams(Object.fromEntries(SCENARIOS.map((s) => [s.id, { pue: s.pue, wue: s.wue, ef: s.ef }])));
    setLf(DEFAULT_LF);
    setAiShare(1);
  };
  const ed = params[editing];

  return (
    <div className="tool">
      <div className="panel form-grid" aria-label="Model inputs">
        <div className="field">
          <span className="label" id="pipe-label">
            Pipeline size (IT load)
          </span>
          <div className="seg" role="group" aria-labelledby="pipe-label" style={{ marginBottom: 8 }}>
            {PIPELINES.map((p) => (
              <button
                key={p.mw}
                type="button"
                aria-pressed={p.mw === mw}
                onClick={() => setMw(p.mw)}
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className="hint">{PIPELINES.find((p) => p.mw === mw)?.basis ?? 'Custom size'}</p>
          <Slider id="mw" label="Or set any size, MW" value={mw} min={100} max={6000} step={10} digits={0} onChange={setMw} />
        </div>
        <Slider
          id="lf"
          label={`Load factor: ${Math.round(lf * 100)}%`}
          value={lf}
          min={0.3}
          max={1}
          step={0.01}
          onChange={setLf}
          hint="No Indonesian source exists. Bars show the 50–90% range as whiskers."
        />
        <Slider
          id="ai"
          label={`Share of the pipeline counted: ${Math.round(aiShare * 100)}%`}
          value={aiShare}
          min={0.1}
          max={1}
          step={0.05}
          onChange={setAiShare}
          hint="Data centres also serve cloud, streaming and banking. Lower this to test an AI-only share."
        />
        <div className="field">
          <label htmlFor="edit-s">Edit scenario</label>
          <select id="edit-s" value={editing} onChange={(e) => setEditing(e.target.value)}>
            {SCENARIOS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.id}. {s.name}
              </option>
            ))}
          </select>
        </div>
        <Slider id="pue" label="PUE (total ÷ IT energy)" value={ed.pue} min={1.05} max={2} step={0.01} onChange={(v) => setP('pue', v)} hint="Uptime 2025 average: 1.54 global, 1.52 APAC. Singapore target ≤1.3." />
        <Slider id="wue" label="WUE, L per kWh of IT energy" value={ed.wue} min={0} max={3} step={0.05} onChange={(v) => setP('wue', v)} hint="Evaporative ≈1.8–2.5; advanced closed-loop ≈0.2–0.4." />
        <div className="field">
          <Slider id="ef" label="Grid emission factor, tCO₂/MWh" value={ed.ef} min={0} max={1.1} step={0.005} digits={3} onChange={(v) => setP('ef', v)} />
          <div className="seg compact" style={{ marginTop: 8 }}>
            {EF_PRESETS.map((p) => (
              <button
                key={p.value}
                type="button"
                title={p.status}
                aria-pressed={Math.abs(p.value - ed.ef) < 1e-6}
                onClick={() => setP('ef', p.value)}
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className="hint">{EF_PRESETS.find((p) => Math.abs(p.value - ed.ef) < 1e-6)?.status ?? 'Custom value'}</p>
        </div>
        <button type="button" className="btn ghost" onClick={reset}>
          Reset to report values
        </button>
      </div>

      <div className="stack">
        <div className="panel">
          <div className="field" style={{ marginBottom: 18 }}>
            <span className="label" id="metric-label">
              Show
            </span>
            <div className="seg" role="group" aria-labelledby="metric-label">
              {(Object.keys(METRICS) as Metric[]).map((k) => (
                <button
                  key={k}
                  type="button"
                    aria-pressed={k === metric}
                  onClick={() => setMetric(k)}
                >
                  {METRICS[k].label}
                </button>
              ))}
            </div>
          </div>
          <p className="figure-label" id="fig2">
            Figure 2. {m.label}, {m.unit}, for <span translate="no">{Math.round(effectiveMw).toLocaleString('en-US')}</span> MW at <span translate="no">{Math.round(lf * 100)}</span>% load. Whiskers: 50–90% load.
          </p>
          <div className="bars" aria-describedby="fig2">
            {rows.map(({ s, r, lo, hi }) => (
              <div className="bar-row" key={s.id}>
                <div className="bar-name">
                  {s.id}. {s.name}
                </div>
                <div className="bar-track">
                  <div className={`bar-fill ${s.id}`} style={{ width: `${(r[metric] / max) * 100}%` }} />
                  <div
                    className="bar-whisker"
                    style={{ left: `${(lo[metric] / max) * 100}%`, width: `${((hi[metric] - lo[metric]) / max) * 100}%` }}
                    aria-hidden="true"
                  />
                </div>
                <div className="bar-val">
                  <span translate="no">{fmt(r[metric], m.digits)}</span>
                  <span className="small" style={{ display: 'block', fontWeight: 400 }}>
                    <span translate="no">{fmt(lo[metric], m.digits)}</span>–<span translate="no">{fmt(hi[metric], m.digits)}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <caption>Results table (same numbers as Figure 2, all three metrics)</caption>
            <thead>
              <tr>
                <th scope="col">Scenario</th>
                <th scope="col" className="r">PUE</th>
                <th scope="col" className="r">WUE</th>
                <th scope="col" className="r">EF</th>
                <th scope="col" className="r">TWh</th>
                <th scope="col" className="r">Mt CO₂</th>
                <th scope="col" className="r">bn L</th>
                <th scope="col" className="r">≈ share of 2025 grid CO₂</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ s, p, r }) => (
                <tr key={s.id}>
                  <th scope="row">
                    {s.id}. {s.short}
                  </th>
                  <td className="r"><span translate="no">{p.pue.toFixed(2)}</span></td>
                  <td className="r"><span translate="no">{p.wue.toFixed(2)}</span></td>
                  <td className="r"><span translate="no">{p.ef.toFixed(3)}</span></td>
                  <td className="r"><span translate="no">{fmt(r.eTotal)}</span></td>
                  <td className="r"><span translate="no">{fmt(r.co2)}</span></td>
                  <td className="r"><span translate="no">{fmt(r.water)}</span></td>
                  <td className="r"><span translate="no">{fmt((r.co2 / GRID_EMISSIONS_2025_MT) * 100, 1)}</span>%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="small">
          The share column divides by ≈{GRID_EMISSIONS_2025_MT} Mt of 2025 on-grid power emissions, derived from Ember.
          It is labelled “equivalent to” because the pipeline would run in 2030–2035, when the grid total will differ.
        </p>
      </div>
    </div>
  );
}
