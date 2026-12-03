// GreenCompute v3: gates first, then a weighted continuous score (report v3, §2.6).
// Weights, cut-offs and quality factors are proposed design choices awaiting AHP/Delphi validation.

export type Disclosure = 'none' | 'government' | 'public-verified';
export type Procurement = 'none' | 'unbundled-rec' | 'pln-geas' | 'additional-ppa';
export type Grade = 'Gold' | 'Silver' | 'Bronze' | 'Not certified' | 'Not rated' | 'Rejected';

export interface Facility {
  name: string;
  disclosure: Disclosure;
  pue: number;
  wue: number; // L/kWh
  highWaterStress: boolean;
  closedLoopOrRecycled: boolean;
  gridEf: number; // gCO2/kWh, location-based
  cleanShare: number; // 0–1 of total energy covered by clean claims
  procurement: Procurement;
  cleanEf: number; // gCO2/kWh of the clean source (e.g. geothermal ≈ 122)
  amdalPbgValid: boolean;
  publicReporting: boolean;
  grievanceChannel: boolean;
}

export const QUALITY: Record<Procurement, { factor: number; label: string }> = {
  none: { factor: 0, label: 'No clean-power claim' },
  'unbundled-rec': { factor: 0.25, label: 'Unbundled legacy REC / I-REC (×0.25)' },
  'pln-geas': { factor: 0.6, label: 'PLN GEAS / bundled green tariff (×0.6)' },
  'additional-ppa': { factor: 1, label: 'New local PPA or dedicated geothermal/solar (×1.0)' },
};

export const WEIGHTS = { carbon: 0.45, water: 0.25, pue: 0.2, governance: 0.1 } as const;

export const CARBON_KNOCKOUT_G = 400; // proposed decarbonisation line, gCO2/kWh
const clamp = (x: number) => Math.max(0, Math.min(100, x));
const linear = (x: number, zeroAt: number, fullAt: number) => clamp(((zeroAt - x) / (zeroAt - fullAt)) * 100);

export interface Gate {
  id: string;
  label: string;
  passed: boolean;
  effect: string;
}

export interface ScoreResult {
  grade: Grade;
  total: number | null;
  rawGrade: Grade | null;
  effectiveEf: number;
  marketEf: number;
  pillars: { carbon: number; water: number; pue: number; governance: number } | null;
  gates: Gate[];
  notes: string[];
}

const rank: Grade[] = ['Not certified', 'Bronze', 'Silver', 'Gold'];
const gradeFor = (t: number): Grade => (t >= 80 ? 'Gold' : t >= 60 ? 'Silver' : t >= 40 ? 'Bronze' : 'Not certified');
const capAt = (g: Grade, cap: Grade): Grade => (rank.indexOf(g) > rank.indexOf(cap) ? cap : g);

export function score(f: Facility): ScoreResult {
  const q = QUALITY[f.procurement].factor;
  const share = f.procurement === 'none' ? 0 : f.cleanShare;
  // Procurement-adjusted intensity: only the quality-weighted part of the clean claim displaces grid power.
  const effectiveEf = f.gridEf * (1 - share * q) + f.cleanEf * share * q;
  // What a market-based report would show if every certificate counted in full.
  const marketEf = f.gridEf * (1 - share) + f.cleanEf * share;
  const gates: Gate[] = [];
  const notes: string[] = [];

  const disclosed = f.disclosure !== 'none';
  gates.push({
    id: 'disclosure',
    label: 'Disclosure: energy, water and dual Scope 2 reported',
    passed: disclosed,
    effect: disclosed
      ? f.disclosure === 'public-verified'
        ? 'Public and third-party verified'
        : 'Reported to government only: capped at Bronze until verified'
      : 'Not rated: insufficient data',
  });

  const implausible = share === 0 && f.gridEf < 50;
  gates.push({
    id: 'plausibility',
    label: 'Plausibility: clean share and carbon intensity agree',
    passed: !implausible,
    effect: implausible ? 'Rejected: near-zero carbon with no clean supply is not possible on Indonesian grids' : 'Inputs are consistent',
  });

  if (!disclosed || implausible) {
    return {
      grade: !disclosed ? 'Not rated' : 'Rejected',
      total: null,
      rawGrade: null,
      effectiveEf,
      marketEf,
      pillars: null,
      gates,
      notes,
    };
  }

  const carbonFail = effectiveEf > CARBON_KNOCKOUT_G;
  gates.push({
    id: 'carbon',
    label: `Carbon knockout: effective intensity ≤ ${CARBON_KNOCKOUT_G} g/kWh`,
    passed: !carbonFail,
    effect: carbonFail ? 'Above the line: capped at Bronze' : 'Below the line',
  });

  const waterFail = f.highWaterStress && f.wue > 1.0 && !f.closedLoopOrRecycled;
  gates.push({
    id: 'water',
    label: 'Water knockout: WUE ≤ 1.0 L/kWh in high water stress (or closed-loop/recycled)',
    passed: !waterFail,
    effect: waterFail ? 'Fails in a water-stressed area: cannot reach Gold' : f.highWaterStress ? 'Meets the stressed-area rule' : 'Not a high water-stress site',
  });

  const carbon = clamp(100 * (1 - effectiveEf / 800));
  let water = linear(f.wue, 2.2, 0.4);
  if (f.highWaterStress && !f.closedLoopOrRecycled) {
    water = water / 2;
    notes.push('Water points halved: high water stress without closed-loop or recycled water.');
  }
  const pue = linear(f.pue, 1.7, 1.25);
  const governance = (f.amdalPbgValid ? 40 : 0) + (f.publicReporting ? 30 : 0) + (f.grievanceChannel ? 30 : 0);

  const total =
    WEIGHTS.carbon * carbon + WEIGHTS.water * water + WEIGHTS.pue * pue + WEIGHTS.governance * governance;

  const rawGrade = gradeFor(total);
  let grade = rawGrade;
  if (carbonFail) grade = capAt(grade, 'Bronze');
  if (waterFail) grade = capAt(grade, 'Silver');
  if (f.disclosure !== 'public-verified') grade = capAt(grade, 'Bronze');
  if (grade !== rawGrade) notes.push(`Points alone would give ${rawGrade}; the gates cap it at ${grade}.`);
  if (share > 0 && q < 1) {
    notes.push(
      `Certificates are discounted: a market-based report would show ${Math.round(marketEf)} g/kWh, GreenCompute counts ${Math.round(effectiveEf)} g/kWh.`,
    );
  }

  return {
    grade,
    total: Math.round(total * 10) / 10,
    rawGrade,
    effectiveEf,
    marketEf,
    pillars: { carbon, water, pue, governance },
    gates,
    notes,
  };
}

const goodGovernance = { amdalPbgValid: true, publicReporting: true, grievanceChannel: true };

/** The four loopholes the review found in v2, plus the certificate test. Each must now fail as described. */
export const TEST_CASES: { facility: Facility; v2: string; expect: string; check: (r: ScoreResult) => boolean }[] = [
  {
    facility: {
      name: 'Coal-only grid site, excellent PUE and WUE',
      disclosure: 'public-verified', pue: 1.25, wue: 0.4, highWaterStress: false, closedLoopOrRecycled: true,
      gridEf: 760, cleanShare: 0, procurement: 'none', cleanEf: 0, ...goodGovernance,
    },
    v2: 'Silver (61)',
    expect: 'Below Silver',
    check: (r) => r.grade === 'Bronze' || r.grade === 'Not certified',
  },
  {
    facility: {
      name: 'Batam site, WUE 2.5 without closed-loop cooling',
      disclosure: 'public-verified', pue: 1.25, wue: 2.5, highWaterStress: true, closedLoopOrRecycled: false,
      gridEf: 760, cleanShare: 1, procurement: 'additional-ppa', cleanEf: 122, ...goodGovernance,
    },
    v2: 'Gold (80)',
    expect: 'Not Gold',
    check: (r) => r.grade !== 'Gold',
  },
  {
    facility: {
      name: 'Site that discloses nothing',
      disclosure: 'none', pue: 1.25, wue: 0.4, highWaterStress: false, closedLoopOrRecycled: true,
      gridEf: 122, cleanShare: 1, procurement: 'additional-ppa', cleanEf: 122, ...goodGovernance,
    },
    v2: 'Gold (80)',
    expect: 'Not rated',
    check: (r) => r.grade === 'Not rated',
  },
  {
    facility: {
      name: '0% renewable but 0 g/kWh claimed',
      disclosure: 'public-verified', pue: 1.25, wue: 0.4, highWaterStress: false, closedLoopOrRecycled: true,
      gridEf: 0, cleanShare: 0, procurement: 'none', cleanEf: 0, ...goodGovernance,
    },
    v2: 'Gold (80)',
    expect: 'Rejected',
    check: (r) => r.grade === 'Rejected',
  },
  {
    facility: {
      name: '100% unbundled RECs on the grid',
      disclosure: 'public-verified', pue: 1.3, wue: 1.0, highWaterStress: false, closedLoopOrRecycled: false,
      gridEf: 760, cleanShare: 1, procurement: 'unbundled-rec', cleanEf: 0, ...goodGovernance,
    },
    v2: 'Top of the registry (20/20 renewable points)',
    expect: 'Below an additional-PPA site',
    check: (r) => {
      const ppa = score({ ...TEST_CASES[4].facility, procurement: 'additional-ppa', cleanEf: 122 });
      return (r.total ?? 0) < (ppa.total ?? 0);
    },
  },
];
