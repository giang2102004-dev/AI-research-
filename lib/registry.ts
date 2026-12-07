// Facility disclosure gap tracker (report §3.6), compiled by the team from public documents.
// y = published, p = partial or design target only, u = no public figure found.
// "Undisclosed" means no public figure was found, not that the operator lacks the data.

export type Level = 'y' | 'p' | 'u';
export type Hub = 'jamali' | 'batam';

export interface Facility {
  name: string;
  operator: string;
  place: string;
  hub: Hub;
  pue: [Level, string];
  wue: [Level, string];
  s2: [Level, string];
  re: [Level, string];
  water: [Level, string];
  src: string;
}

const U = 'Undisclosed';

export const COLUMNS = [
  { key: 'pue', short: 'PUE', label: 'PUE' },
  { key: 'wue', short: 'WUE', label: 'WUE' },
  { key: 's2', short: 'S2', label: 'Site Scope 2 (location / market)' },
  { key: 're', short: 'RE', label: 'Renewable claim basis' },
  { key: 'water', short: 'H₂O', label: 'Water source' },
] as const;

export const FACILITIES: Facility[] = [
  { name: 'JK1', operator: 'Equinix', place: 'Jakarta', hub: 'jamali', pue: ['p', 'Design 1.41; operating about 3.02 during ramp-up'], wue: ['u', U], s2: ['u', U], re: ['p', '100% RECs'], water: ['u', U], src: 'Equinix (2025); Katadata (10 Nov 2026)' },
  { name: 'JC2', operator: 'Princeton Digital Group', place: 'Cibitung, Bekasi', hub: 'jamali', pue: ['u', U], wue: ['u', U], s2: ['p', 'Portfolio only: 409,787 t location / 0 t market'], re: ['p', 'PLN RECs (Kamojang); biomass option'], water: ['u', U], src: 'PDG (2026); DatacenterDynamics (2023)' },
  { name: 'CGK Campus', operator: 'Digital Edge', place: 'GIIC, Bekasi', hub: 'jamali', pue: ['p', 'Target 1.25 (design)'], wue: ['u', U], s2: ['u', 'Not yet operating'], re: ['p', '“Renewable integration”, unquantified'], water: ['y', 'Recycled water systems'], src: 'Investment Monitor (2026)' },
  { name: 'Cikarang AI Campus', operator: 'Edgnex / DAMAC', place: 'GIIC, Bekasi', hub: 'jamali', pue: ['p', 'Target 1.32 (design)'], wue: ['u', U], s2: ['u', 'Not yet operating'], re: ['u', U], water: ['u', U], src: 'DatacenterDynamics (2025); KPMG (2026)' },
  { name: 'DCI Indonesia', operator: 'DCI Indonesia', place: 'Cibitung / Karawang', hub: 'jamali', pue: ['u', U], wue: ['u', U], s2: ['p', 'Company total only'], re: ['p', 'RECs for 22,800 MWh'], water: ['u', U], src: 'Company sustainability report (2025)' },
  { name: 'Jakarta 3', operator: 'NTT DATA', place: 'Bekasi', hub: 'jamali', pue: ['u', U], wue: ['u', U], s2: ['u', U], re: ['u', U], water: ['u', U], src: 'No public figures found' },
  { name: 'BTM-1', operator: 'NeutraDC Nxera', place: 'Kabil, Batam', hub: 'batam', pue: ['u', U], wue: ['u', U], s2: ['u', U], re: ['p', '“Backed by renewables”, unquantified'], water: ['y', 'Up to about 3 million L/day reported'], src: 'Katadata; DatacenterDynamics (2025)' },
  { name: 'Nongsa campus', operator: 'DayOne', place: 'Nongsa, Batam', hub: 'batam', pue: ['u', U], wue: ['u', U], s2: ['u', U], re: ['u', U], water: ['y', 'Own desalination plant required by BP Batam'], src: 'Antara (2026)' },
  { name: 'Golden Digital Gateway', operator: 'Golden Digital Gateway', place: 'Nongsa, Batam', hub: 'batam', pue: ['u', U], wue: ['u', U], s2: ['u', U], re: ['u', U], water: ['u', U], src: 'No public figures found' },
];

export const LEVEL_LABEL: Record<Level, string> = { y: 'Published', p: 'Partial or design target', u: 'No public figure' };
