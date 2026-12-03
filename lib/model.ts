// Scenario model (report v3, §2.5). One shared parameter table for the model and the scorer.
//   E_IT    (MWh) = IT_MW × 8,760 × LF
//   E_total (MWh) = E_IT × PUE
//   Water   (L)   = E_IT (kWh) × WUE (L/kWh)        — WUE is always per kWh of IT energy
//   CO2_loc (t)   = E_total (MWh) × grid EF (t/MWh)  — location-based Scope 2

export type ScenarioId = 'A' | 'B' | 'C';

export interface Scenario {
  id: ScenarioId;
  name: string;
  short: string;
  pue: number;
  wue: number; // L/kWh of IT energy
  ef: number; // tCO2/MWh
  efLabel: string;
  description: string;
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'A',
    name: 'Business as usual',
    short: 'BAU',
    pue: 1.5,
    wue: 1.8,
    ef: 0.76,
    efLabel: 'Placeholder national grid, ≈0.76 t/MWh (Climate Analytics, 2019 historical)',
    description: 'Today’s coal-heavy grid, average efficiency and evaporative cooling.',
  },
  {
    id: 'B',
    name: '1.5°C benchmark grid',
    short: 'Benchmark grid',
    pue: 1.5,
    wue: 1.8,
    ef: 0.16,
    efLabel: '0.16 t/MWh, upper end of the 1.5°C-compatible 2030 range (a target, not a forecast)',
    description: 'Same facilities, but a grid that has decarbonised as a 1.5°C pathway requires.',
  },
  {
    id: 'C',
    name: 'GreenCompute Gold',
    short: 'Gold',
    pue: 1.2,
    wue: 0.4,
    ef: 0.126,
    efLabel: 'Dedicated geothermal, 0.126 t/MWh (Ulubelu Unit 1, measured)',
    description: 'Best-practice efficiency, closed-loop cooling and dedicated geothermal supply.',
  },
];

export interface Pipeline {
  mw: number;
  label: string;
  basis: string;
}

export const PIPELINES: Pipeline[] = [
  { mw: 1631, label: '1,631 MW', basis: 'Projected IT load, 2030 (Tenggara Strategics, 2026)' },
  { mw: 2000, label: '≈2,000 MW', basis: 'PLN-connected capacity (≈1,990 MVA, grid-side). A comparison point, not IT load' },
  { mw: 4280, label: '4,280 MW', basis: 'Projected IT load, 2035 (Tenggara Strategics, 2026)' },
];

export const HOURS = 8760;
export const DEFAULT_LF = 0.7;
export const LF_RANGE: [number, number] = [0.5, 0.9];

/** ≈280 MtCO2/yr on-grid power emissions in 2025, derived from Ember (captive coal ≈135 Mt ≈ 48% of grid emissions). */
export const GRID_EMISSIONS_2025_MT = 280;

export interface Result {
  eIT: number; // TWh
  eTotal: number; // TWh
  co2: number; // Mt
  water: number; // billion litres
}

export function compute(mw: number, lf: number, p: { pue: number; wue: number; ef: number }): Result {
  const eIT = (mw * HOURS * lf) / 1e6; // TWh
  const eTotal = eIT * p.pue;
  const co2 = eTotal * p.ef; // TWh × t/MWh = Mt
  const water = eIT * p.wue; // TWh × L/kWh = billion litres
  return { eIT, eTotal, co2, water };
}

export type Metric = 'eTotal' | 'co2' | 'water';

export const METRICS: Record<Metric, { label: string; unit: string; digits: number }> = {
  eTotal: { label: 'Electricity', unit: 'TWh/yr', digits: 1 },
  co2: { label: 'Scope 2 CO₂ (location-based)', unit: 'Mt/yr', digits: 1 },
  water: { label: 'Cooling water', unit: 'billion L/yr', digits: 1 },
};

export function fmt(n: number, digits = 1): string {
  return n.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

/** Grid emission factor presets for the model page. Every value carries its status. */
export const EF_PRESETS = [
  { value: 0.975, label: 'Batam, 0.975 t/MWh', status: 'Dated upper bound (2014 data, ESDM letter)' },
  { value: 0.76, label: 'National, ≈0.76 t/MWh', status: 'Placeholder until the official ESDM JAMALI factor is found' },
  { value: 0.16, label: '1.5°C benchmark, 0.16 t/MWh', status: 'Normative 2030 target (110–160 g/kWh), not a forecast' },
  { value: 0.126, label: 'Geothermal, 0.126 t/MWh', status: 'Ulubelu Unit 1 measured; global average 0.122 (range 0.004–0.74)' },
];
