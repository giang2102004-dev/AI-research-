'use client';

// "Meet the team": a card per member; "Read more" opens their full introduction.
import { useEffect, useRef, useState } from 'react';
import { CONTACT, TEAM, type Member } from '@/lib/team';

function RoundPhoto({ m }: { m: Member }) {
  const [x, y] = m.face;
  return (
    <span className="tm-round" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={m.photo}
        alt=""
        width={320}
        height={400}
        loading="lazy"
        style={{ transformOrigin: `${x * 100}% ${y * 125}%` }}
      />
    </span>
  );
}

// Three small round faces, for the "Meet the team" button at the top of the home page.
export function TeamAvatars() {
  return (
    <span className="tm-avatars" aria-hidden="true">
      {TEAM.map((m) => (
        <RoundPhoto key={m.name} m={m} />
      ))}
    </span>
  );
}

export function Team() {
  const [open, setOpen] = useState<Member | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <section id="team" className="tm-section">
      <div className="tm-wrap">
        <h2 className="lp-h2">Meet the team</h2>
        <p className="lp-sub">Three students from Vietnam, Indonesia and the Philippines, working together at National Chung Hsing University.</p>
        <ul className="tm-grid">
          {TEAM.map((m) => (
            <li key={m.name} className="tm-card">
              <RoundPhoto m={m} />
              <h3 className="tm-name">{m.name}</h3>
              <p className="tm-major">{m.major}</p>
              <p className="tm-uni">{m.university}</p>
              <p className="tm-nat">{m.nationality}</p>
              <button type="button" className="btn tm-more" onClick={() => setOpen(m)}>
                Read more<span className="sr-only"> about {m.name}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="tm-contact">
          <h3>Contact</h3>
          <p>
            {CONTACT.name}
            <span aria-hidden="true"> · </span>
            <a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>
          </p>
        </div>
      </div>

      <dialog
        ref={dlg}
        className="tm-dialog"
        aria-labelledby="tm-dialog-name"
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(null);
        }}
      >
        {open && (
          <div className="tm-detail">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="tm-portrait" src={open.photo} alt={`Portrait of ${open.name}`} width={320} height={400} />
            <div className="tm-detail-text">
              <h2 id="tm-dialog-name" className="tm-detail-name">
                <span>{open.name}</span>
                <a
                  className="tm-linkedin"
                  href={open.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${open.name} on LinkedIn (opens in a new tab)`}
                >
                  <svg viewBox="0 0 24 24" width="48" height="48" aria-hidden="true">
                    <rect width="24" height="24" rx="3.5" fill="#0a66c2" />
                    <circle cx="7" cy="6.9" r="1.75" fill="#fff" />
                    <rect x="5.45" y="9.6" width="3.1" height="9.4" fill="#fff" />
                    <path
                      fill="#fff"
                      d="M10.6 9.6h3v1.3c.45-.8 1.5-1.55 3.1-1.55 3.25 0 3.85 2.1 3.85 4.85V19h-3.15v-4.25c0-1.05-.05-2.45-1.55-2.45-1.5 0-1.75 1.15-1.75 2.35V19H10.6z"
                    />
                  </svg>
                </a>
              </h2>
              <p className="tm-detail-role">
                {open.major}, {open.university} · {open.nationality}
              </p>
              <p className="tm-bio">{open.bio}</p>
            </div>
            <button type="button" className="tm-close" onClick={() => setOpen(null)} aria-label="Close">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
