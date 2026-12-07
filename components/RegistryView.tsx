'use client';

import { useState } from 'react';
import { COLUMNS, FACILITIES, LEVEL_LABEL, type Hub, type Level } from '@/lib/registry';

const DOT: Record<Level, React.CSSProperties> = {
  y: { background: '#1f9d55' },
  p: { background: '#e0a032' },
  u: { background: '#fff', boxShadow: 'inset 0 0 0 2px #c9d3ce' },
};

const HUBS: { id: Hub; name: string; grid: string; note: string }[] = [
  {
    id: 'jamali',
    name: 'Greater Jakarta / West Java',
    grid: '≈760 g/kWh',
    note: 'JAMALI grid (Java–Madura–Bali). National placeholder until the official ESDM factor is confirmed.',
  },
  {
    id: 'batam',
    name: 'Batam / Riau Islands',
    grid: '≤975 g/kWh',
    note: 'Dated upper bound (2014 data). High water stress: no large rivers, rain-fed reservoirs only.',
  },
];

export function RegistryView() {
  const [hub, setHub] = useState<Hub | 'all'>('all');
  const list = FACILITIES.filter((f) => hub === 'all' || f.hub === hub);

  return (
    <>
      <div className="hub-row">
        {HUBS.map((h) => {
          const n = FACILITIES.filter((f) => f.hub === h.id).length;
          return (
            <button key={h.id} type="button" className="hub-card" aria-pressed={hub === h.id} onClick={() => setHub(hub === h.id ? 'all' : h.id)}>
              <span className="muted-s">{h.name}</span>
              <span className="hub-big">{h.grid}</span>
              <span className="hub-note">{h.note}</span>
              <span className="b14">{n} facilities</span>
            </button>
          );
        })}
      </div>
      <div className="filter-row" role="group" aria-label="Filter by hub">
        {[
          { id: 'all' as const, label: 'All hubs' },
          { id: 'jamali' as const, label: 'Greater Jakarta (JAMALI)' },
          { id: 'batam' as const, label: 'Batam' },
        ].map((b) => (
          <button key={b.id} type="button" className="mini-chip pill-chip" aria-pressed={hub === b.id} onClick={() => setHub(b.id)}>
            {b.label}
          </button>
        ))}
        <span className="reg-legend" style={{ marginTop: 0, marginLeft: 'auto', fontSize: 13 }}>
          <span style={{ color: '#14804a' }}>● Published</span>
          <span style={{ color: '#a66400' }}>● Partial or design target</span>
          <span>○ No public figure</span>
        </span>
      </div>
      <div className="fac-grid" aria-live="polite">
        {list.map((f) => (
          <article key={f.name} className="fac-card">
            <h3>{f.name}</h3>
            <p className="muted-s">
              {f.operator !== f.name ? `${f.operator} · ` : ''}
              {f.place}
            </p>
            <dl>
              {COLUMNS.map((c) => {
                const [lvl, text] = f[c.key];
                return (
                  <div key={c.key}>
                    <span className="reg-dot" style={DOT[lvl]} aria-hidden="true" />
                    <dt>{c.label}</dt>
                    <dd>
                      <span className="sr-only">{LEVEL_LABEL[lvl]}: </span>
                      {text}
                    </dd>
                  </div>
                );
              })}
            </dl>
            <p className="fac-src">Source: {f.src}</p>
          </article>
        ))}
      </div>
    </>
  );
}
