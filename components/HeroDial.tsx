'use client';

import Link from 'next/link';
import { useState } from 'react';
import { compute, DEFAULT_LF, fmt, PIPELINES, SCENARIOS, type ScenarioId } from '@/lib/model';
import { useTween } from './useTween';

export function HeroDial() {
  const [mw, setMw] = useState(2000);
  const [sid, setSid] = useState<ScenarioId>('A');
  const s = SCENARIOS.find((x) => x.id === sid)!;
  const r = compute(mw, DEFAULT_LF, s);
  const co2 = useTween(r.co2);
  const water = useTween(r.water);
  const power = useTween(r.eTotal);
  const pipeline = PIPELINES.find((p) => p.mw === mw)!;

  return (
    <section className="dial" data-s={sid} aria-labelledby="dial-title">
      <div>
        <p className="dial-q" id="dial-title">
          Scope 2 carbon a year from the pipeline, if it runs at 70% load
        </p>
        <div className="dial-figure" aria-live="polite" aria-atomic="true">
          <span translate="no">{fmt(co2, 1)}</span>
          <small>Mt CO₂</small>
        </div>
        <p className="dial-caption">
          <strong>{s.name}.</strong> {s.description} PUE {s.pue}, WUE {s.wue} L/kWh, grid factor {s.ef} t/MWh.{' '}
          <Link href="/simulator/">Change the assumptions</Link>
        </p>
      </div>
      <div className="dial-controls">
        <fieldset>
          <legend>How is it powered and cooled?</legend>
          <div className="seg">
            {SCENARIOS.map((x) => (
              <button key={x.id} type="button" aria-pressed={x.id === sid} onClick={() => setSid(x.id)}>
                {x.id}. {x.name}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>How big does the pipeline get?</legend>
          <div className="seg">
            {PIPELINES.map((p) => (
              <button key={p.mw} type="button" aria-pressed={p.mw === mw} onClick={() => setMw(p.mw)}>
                {p.label}
              </button>
            ))}
          </div>
        </fieldset>
        <p className="dial-caption" style={{ marginTop: 0, fontSize: '0.92rem' }}>
          {pipeline.basis}.
        </p>
        <div className="dial-side">
          <div>
            <b><span translate="no">{fmt(power, 1)}</span></b>
            <span>TWh of electricity a year</span>
          </div>
          <div>
            <b><span translate="no">{fmt(water, 1)}</span></b>
            <span>billion litres of cooling water a year</span>
          </div>
        </div>
      </div>
    </section>
  );
}
