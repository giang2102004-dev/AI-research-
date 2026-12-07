'use client';

// "Ask Greebo": the site's Net Zero 2060 helper. Answers are written from the site's own
// data (lib/model, lib/scorer, lib/registry), so they always match the simulator, scorer
// and registry pages. No external AI service is called.

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { HOURS, DEFAULT_LF, PIPELINES, SCENARIOS, GRID_EMISSIONS_2025_MT, compute, fmt, EF_PRESETS } from '@/lib/model';
import { QUALITY, WEIGHTS, CARBON_KNOCKOUT_G } from '@/lib/scorer';
import { FACILITIES } from '@/lib/registry';

type Answer = { text: string; link?: { href: string; label: string } };
type Msg = { from: 'bot' | 'user'; text: string; link?: { href: string; label: string } };
type Topic = 'simulator' | 'scorer' | 'registry' | 'methodology';

const PIPE = PIPELINES[0]; // 2030 projected IT load
const run = (id: 'A' | 'B' | 'C') => {
  const s = SCENARIOS.find((x) => x.id === id)!;
  return { s, r: compute(PIPE.mw, DEFAULT_LF, s) };
};
const count = (key: 'pue' | 'wue' | 's2' | 're' | 'water', level: 'y' | 'p' | 'u') =>
  FACILITIES.filter((f) => f[key][0] === level).length;

const A = {
  pipeline(): Answer {
    const { s, r } = run('A');
    const share = (r.co2 / GRID_EMISSIONS_2025_MT) * 100;
    return {
      text: `At ${PIPE.label} of IT load running at ${Math.round(DEFAULT_LF * 100)}% (${PIPE.basis.toLowerCase()}), the "${s.name}" case uses about ${fmt(r.eTotal)} TWh of electricity a year and emits about ${fmt(r.co2)} Mt CO₂ (location-based Scope 2). That is roughly ${fmt(share)}% of Indonesia's on-grid power emissions in 2025 (≈${GRID_EMISSIONS_2025_MT} Mt).`,
      link: { href: '/simulator/', label: 'Try other capacities in the simulator' },
    };
  },
  water(): Answer {
    const a = run('A'), c = run('C');
    return {
      text: `Direct cooling water for the ${PIPE.label} pipeline: about ${fmt(a.r.water)} billion litres a year with evaporative cooling (WUE ${a.s.wue} L/kWh), or about ${fmt(c.r.water)} billion litres with closed-loop cooling (WUE ${c.s.wue}). Water used to generate the electricity is not included, so these are lower bounds.`,
      link: { href: '/simulator/', label: 'Compare the cases' },
    };
  },
  grid(): Answer {
    const [a, b, c] = (['A', 'B', 'C'] as const).map(run);
    return {
      text: `Same ${PIPE.label} pipeline, three cases: ${a.s.name} ${fmt(a.r.co2)} Mt CO₂/yr; ${b.s.name} ${fmt(b.r.co2)} Mt; ${c.s.name} ${fmt(c.r.co2)} Mt. The grid emission factor moves the result far more than efficiency does.`,
      link: { href: '/simulator/', label: 'Open the simulator' },
    };
  },
  certificates(): Answer {
    return {
      text: `Only partly. GreenCompute discounts clean-power claims by quality: ${QUALITY['unbundled-rec'].label}; ${QUALITY['pln-geas'].label}; ${QUALITY['additional-ppa'].label}. Unbundled certificates from existing plants do not change what the grid emits.`,
      link: { href: '/scorer/', label: 'Test a facility in the scorer' },
    };
  },
  grading(): Answer {
    return {
      text: `Gates come first: no disclosure means "Not rated", and implausible inputs are rejected. Then a weighted score: carbon ${WEIGHTS.carbon * 100}%, water ${WEIGHTS.water * 100}%, PUE ${WEIGHTS.pue * 100}%, governance ${WEIGHTS.governance * 100}%. Gold at 80, Silver at 60, Bronze at 40. Weights are proposed and still await expert validation.`,
      link: { href: '/scorer/', label: 'Score a facility' },
    };
  },
  knockout(): Answer {
    return {
      text: `Because carbon is gated. Above ${CARBON_KNOCKOUT_G} gCO₂/kWh effective intensity a site is capped at Bronze, however good its PUE. In a high water-stress area, WUE above 1.0 L/kWh without closed-loop or recycled water means it cannot reach Gold. Only government-level disclosure also caps it at Bronze.`,
      link: { href: '/scorer/', label: 'See the gates in the scorer' },
    };
  },
  disclosure(): Answer {
    return {
      text: `Of ${FACILITIES.length} major facilities reviewed, ${count('wue', 'y')} publish site-level WUE and ${count('s2', 'y')} publish site-level Scope 2. ${count('pue', 'p')} share only a design or partial PUE. "Undisclosed" means no public figure was found, not that the operator lacks the data.`,
      link: { href: '/registry/', label: 'Open the registry' },
    };
  },
  batam(): Answer {
    const bat = FACILITIES.filter((f) => f.hub === 'batam');
    return {
      text: `Batam has no large rivers and depends on reservoirs, so water-cooled data centres compete with households. ${bat.length} Batam facilities are in the registry: one reports up to about 3 million litres a day, and BP Batam requires another to build its own desalination plant. Batam's grid factor (0.975 t/MWh) is also the highest in the model, though it dates from 2014.`,
      link: { href: '/registry/', label: 'See the Batam facilities' },
    };
  },
  undisclosed(): Answer {
    return {
      text: `It means the team found no public figure in company reports, regulators' documents or the media. It does not mean the operator lacks the data. That gap is the point: without public PUE, WUE and site-level Scope 2, regulators and communities cannot check a facility.`,
      link: { href: '/registry/', label: 'Open the registry' },
    };
  },
  formulas(): Answer {
    return {
      text: `IT energy = MW × ${HOURS.toLocaleString('en-US')} h × load factor. Electricity = IT energy × PUE. CO₂ = electricity × grid factor. Cooling water = IT energy × WUE (litres per kWh of IT energy).`,
      link: { href: '/methodology/', label: 'Read the methodology' },
    };
  },
  factors(): Answer {
    return {
      text: `The model offers four grid factors, each with its status: ${EF_PRESETS.map((e) => `${e.label} (${e.status.toLowerCase()})`).join('; ')}.`,
      link: { href: '/methodology/', label: 'See all sources' },
    };
  },
  limits(): Answer {
    return {
      text: `The estimates cover operational electricity, location-based Scope 2 CO₂ and direct cooling water. Backup diesel (Scope 1), construction and hardware (Scope 3) and water used to generate the power are excluded, so totals are a lower bound.`,
      link: { href: '/methodology/', label: 'Read the limitations' },
    };
  },
};

const QUICK: Record<Topic, { label: string; icon: string; qs: [string, () => Answer][] }> = {
  simulator: { label: 'Simulator', icon: 'chart', qs: [['What happens if Indonesia builds its 2030 pipeline?', A.pipeline], ['How much water could the 2030 pipeline use?', A.water], ['How much does a cleaner grid change the result?', A.grid]] },
  scorer: { label: 'Scorer', icon: 'medal', qs: [['Do renewable certificates make a data centre green?', A.certificates], ['How does GreenCompute grade a facility?', A.grading], ['Why can a site with a great PUE still fail?', A.knockout]] },
  registry: { label: 'Registry', icon: 'table', qs: [['What do Indonesian data centres disclose?', A.disclosure], ['Why is Batam a water-stress hotspot?', A.batam], ['What does "Undisclosed" mean?', A.undisclosed]] },
  methodology: { label: 'Methodology', icon: 'flask', qs: [['How are electricity, CO₂ and water calculated?', A.formulas], ['Which grid emission factors are used?', A.factors], ['What does the model leave out?', A.limits]] },
};

// Free-text questions: keyword match in English, Bahasa Indonesia and Vietnamese.
const RULES: [RegExp, () => Answer][] = [
  [/certif|\brec\b|i-rec|geas|ppa|chứng chỉ|sertifikat/i, A.certificates],
  [/batam|nongsa|desal|water stress|tekanan air|căng thẳng/i, A.batam],
  [/undisclos|tidak diungkap|chưa công bố/i, A.undisclosed],
  [/disclos|registry|transparen|công bố|ungkap|registri/i, A.disclosure],
  [/water|wue|cool|nước|air|pendingin|làm mát/i, A.water],
  [/knock|fail|gate|cap|trượt|gagal/i, A.knockout],
  [/score|grade|gold|silver|bronze|certified|điểm|hạng|skor|nilai|emas/i, A.grading],
  [/factor|ef\b|grid|jamali|geothermal|lưới|jaringan|panas bumi|địa nhiệt/i, A.factors],
  [/formula|calculat|method|công thức|rumus|cách tính/i, A.formulas],
  [/limit|exclud|scope 1|scope 3|lower bound|giới hạn|batas/i, A.limits],
  [/cleaner|1\.5|benchmark|scenario|kịch bản|skenario/i, A.grid],
  [/2030|pipeline|co2|carbon|emission|electric|coal|phát thải|điện|than|emisi|listrik|batu bara|mw/i, A.pipeline],
];

function answerFor(q: string): Answer {
  const hit = RULES.find(([re]) => re.test(q));
  if (hit) return hit[1]();
  return {
    text: 'I answer from the GreenCompute report data, so I know about the 2030 pipeline, cooling water, grid emission factors, the scorer and its gates, renewable certificates and what Indonesian data centres disclose. Try one of the quick questions, or ask about one of those.',
  };
}

function Icon({ name }: { name: string }) {
  const p = { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
  if (name === 'chart') return <svg {...p}><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>;
  if (name === 'medal') return <svg {...p}><circle cx="12" cy="14" r="6" /><path d="M8.5 9.5 6 3h4l2 4 2-4h4l-2.5 6.5" /></svg>;
  if (name === 'table') return <svg {...p}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18M9 4v16" /></svg>;
  return <svg {...p}><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3" /></svg>;
}

export function GreeboMascot({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="23" fill="#e8f5ec" />
      <path d="M22 9c6 8 11 14 11 21a11 11 0 0 1-22 0c0-7 5-13 11-21z" fill="#3a9ad6" />
      <path d="M17 30a6 6 0 0 0 5 5" stroke="#bfe3f7" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="19.5" cy="27" r="1.6" fill="#12324a" />
      <circle cx="26.5" cy="27" r="1.6" fill="#12324a" />
      <path d="M20.5 31.5c1.6 1.4 3.4 1.4 5 0" stroke="#12324a" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M27 12c2-5 8-6 11-5-1 5-5 8-11 7z" fill="#2e8b47" />
      <path d="M28 13c3-2 5-3 8-4.5" stroke="#bfe9c8" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

const WELCOME: Msg = {
  from: 'bot',
  text: "Hi! I'm Greebo. Pick a tab below for instant answers, or ask me anything about clean data centres in Indonesia.",
};

export function Greebo() {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState<Topic>('simulator');
  const [showQuick, setShowQuick] = useState(true);
  const [msgs, setMsgs] = useState<Msg[]>([WELCOME]);
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, typing]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const ask = (question: string, make: () => Answer) => {
    const q = question.trim();
    if (!q || typing) return;
    setMsgs((m) => [...m, { from: 'user', text: q }]);
    setTyping(true);
    window.setTimeout(() => {
      const a = make();
      setMsgs((m) => [...m, { from: 'bot', text: a.text, link: a.link }]);
      setTyping(false);
    }, 450);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = draft;
    setDraft('');
    ask(q, () => answerFor(q));
  };

  return (
    <>
      {open && (
        <section className="greebo" role="dialog" aria-modal="false" aria-labelledby="greebo-title">
          <header className="greebo-head">
            <GreeboMascot size={44} />
            <div>
              <h2 id="greebo-title">Ask Greebo</h2>
              <p>Friendly Net Zero 2060 mascot</p>
            </div>
            <button type="button" className="greebo-x" aria-label="Close chat" onClick={() => { setOpen(false); launcherRef.current?.focus(); }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </header>

          <div className="greebo-log" ref={listRef} aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`greebo-row ${m.from}`}>
                {m.from === 'bot' && <GreeboMascot size={36} />}
                <div className="greebo-bubble">
                  <p>{m.text}</p>
                  {m.link && (
                    <Link href={m.link.href} onClick={() => setOpen(false)}>
                      {m.link.label}
                    </Link>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="greebo-row bot">
                <GreeboMascot size={36} />
                <div className="greebo-bubble greebo-typing" aria-label="Greebo is typing"><span /><span /><span /></div>
              </div>
            )}
          </div>

          <div className="greebo-quick">
            <div className="greebo-quick-head">
              <span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" /></svg>
                Quick questions
              </span>
              <button type="button" onClick={() => setShowQuick((v) => !v)} aria-expanded={showQuick}>
                {showQuick ? 'Hide' : 'Show'}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" style={{ transform: showQuick ? 'none' : 'rotate(180deg)' }}><path d="M6 9l6 6 6-6" /></svg>
              </button>
            </div>
            {showQuick && (
              <>
                <div className="greebo-tabs" role="tablist" aria-label="Question topics">
                  {(Object.keys(QUICK) as Topic[]).map((t) => (
                    <button key={t} type="button" role="tab" aria-selected={topic === t} onClick={() => setTopic(t)}>
                      <Icon name={QUICK[t].icon} />
                      {QUICK[t].label}
                    </button>
                  ))}
                </div>
                <div className="greebo-qs" role="tabpanel">
                  {QUICK[topic].qs.map(([q, fn]) => (
                    <button key={q} type="button" onClick={() => ask(q, fn)} disabled={typing}>
                      {q}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <form className="greebo-form" onSubmit={submit}>
            <label htmlFor="greebo-input" className="sr-only">Ask Greebo a question</label>
            <input id="greebo-input" ref={inputRef} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Ask Greebo a question…" autoComplete="off" maxLength={300} />
            <button type="submit" aria-label="Send" disabled={!draft.trim() || typing}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" /></svg>
            </button>
          </form>
          <p className="greebo-note">Answers come from the GreenCompute report data, not a live AI model.</p>
        </section>
      )}

      <button
        type="button"
        ref={launcherRef}
        className="greebo-launch"
        aria-expanded={open}
        aria-label={open ? 'Close Ask Greebo' : 'Open Ask Greebo'}
        onClick={() => setOpen((v) => !v)}
      >
        <GreeboMascot size={52} />
        {!open && <span className="greebo-launch-tag">Ask Greebo</span>}
      </button>
    </>
  );
}
