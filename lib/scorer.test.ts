// Run with: npm test   (Node ≥ 22.18 strips the TypeScript types natively)
import { score, TEST_CASES } from './scorer.ts';
import { compute, SCENARIOS } from './model.ts';

let failed = 0;
for (const t of TEST_CASES) {
  const r = score(t.facility);
  const ok = t.check(r);
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${t.facility.name}: v2 ${t.v2} -> v3 ${r.grade}${r.total !== null ? ` (${r.total})` : ''}; expected ${t.expect}`);
}

// Model check against the revision plan's illustrative re-run (LF 0.70).
const expected: [number, string, number, number, number][] = [
  [1631, 'A', 15.0, 11.4, 18.0],
  [2000, 'A', 18.4, 14.0, 22.1],
  [2000, 'B', 18.4, 2.9, 22.1],
  [2000, 'C', 14.7, 1.9, 4.9],
  [4280, 'A', 39.4, 29.9, 47.2],
  [4280, 'C', 31.5, 4.0, 10.5],
];
for (const [mw, id, e, c, w] of expected) {
  const s = SCENARIOS.find((x) => x.id === id)!;
  const r = compute(mw, 0.7, s);
  const ok = Math.abs(r.eTotal - e) < 0.06 && Math.abs(r.co2 - c) < 0.06 && Math.abs(r.water - w) < 0.06;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${mw} MW scenario ${id}: ${r.eTotal.toFixed(1)} TWh, ${r.co2.toFixed(1)} Mt, ${r.water.toFixed(1)} bn L`);
}

if (failed) {
  console.error(`${failed} check(s) failed`);
  process.exit(1);
}
console.log('All checks passed');
