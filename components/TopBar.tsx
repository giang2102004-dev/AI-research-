'use client';

import { useEffect, useState } from 'react';

// Site-wide utility bar: project label, light/dark theme, language.
// Languages use Google's website translator, loaded only when a language other than English is chosen.

const LANGS: { code: string; label: string }[] = [
  { code: 'en', label: 'EN — English' },
  { code: 'id', label: 'ID — Bahasa Indonesia' },
  { code: 'zh-TW', label: 'ZH-TW — 繁體中文' },
  { code: 'tl', label: 'FIL — Filipino' },
  { code: 'vi', label: 'VI — Tiếng Việt' },
  { code: 'fr', label: 'FR — Français' },
];

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: { translate?: { TranslateElement: new (opts: object, id: string) => unknown } };
  }
}

function readLang(): string {
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]+\/([^;]+)/);
  return m ? decodeURIComponent(m[1]) : 'en';
}

function writeLang(code: string) {
  const host = location.hostname;
  const domains = ['', host, `.${host}`];
  const expire = 'expires=Thu, 01 Jan 1970 00:00:00 GMT';
  for (const d of domains) {
    const dom = d ? `;domain=${d}` : '';
    document.cookie = `googtrans=;path=/${dom};${expire}`;
    if (code !== 'en') document.cookie = `googtrans=/en/${code};path=/${dom}`;
  }
}

// Google's translator moves text nodes React still holds; keep React from crashing when that happens.
function guardDomForTranslation() {
  const proto = Node.prototype as Node & { __gcGuard?: boolean };
  if (proto.__gcGuard) return;
  proto.__gcGuard = true;
  const remove = proto.removeChild;
  proto.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child;
    return remove.call(this, child) as T;
  };
  const insert = proto.insertBefore;
  proto.insertBefore = function <T extends Node>(this: Node, node: T, ref: Node | null): T {
    if (ref && ref.parentNode !== this) return insert.call(this, node, null) as T;
    return insert.call(this, node, ref) as T;
  };
}

function loadTranslator() {
  if (document.getElementById('gt-script')) return;
  guardDomForTranslation();
  window.googleTranslateElementInit = () => {
    const T = window.google?.translate?.TranslateElement;
    if (T) new T({ pageLanguage: 'en', includedLanguages: LANGS.map((l) => l.code).join(','), autoDisplay: false }, 'gt-holder');
  };
  const s = document.createElement('script');
  s.id = 'gt-script';
  s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  s.async = true;
  document.body.appendChild(s);
}

const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
  </svg>
);
const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
const GlobeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3Z" />
  </svg>
);

export function TopBar() {
  const [dark, setDark] = useState(false);
  const [lang, setLang] = useState('en');

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === 'dark');
    const l = readLang();
    setLang(l);
    if (l !== 'en') loadTranslator();
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    try {
      localStorage.setItem('gc-theme', next ? 'dark' : 'light');
    } catch {}
  };

  const changeLang = (code: string) => {
    setLang(code);
    writeLang(code);
    location.reload();
  };

  return (
    <div className="topbar notranslate" translate="no">
      <div className="wrap">
        <span className="tb-badge">Academic Policy Prototype</span>
        <div className="tb-actions">
          <button type="button" className="tb-btn" onClick={toggleTheme} aria-pressed={dark}>
            {dark ? <SunIcon /> : <MoonIcon />}
            <span className="tb-label">{dark ? 'Light' : 'Dark'}</span>
          </button>
          <label className="tb-lang">
            <GlobeIcon />
            <span className="sr-only">Language</span>
            <select value={lang} onChange={(e) => changeLang(e.target.value)}>
              {LANGS.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
      <div id="gt-holder" hidden />
    </div>
  );
}
