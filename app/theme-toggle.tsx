'use client';

import { useEffect, useRef } from 'react';
import { themeColors } from './theme';

export function ThemeToggle() {
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dark = document.documentElement.dataset.theme === 'dark';
    button.current?.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColors[next]);
    button.current?.setAttribute('aria-label', next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');

    try {
      localStorage.setItem('theme', next);
    } catch {
      // Keep the current page theme usable when browser storage is unavailable.
    }
  }

  return (
    <button ref={button} className="theme" type="button" aria-label="Switch to dark theme" onClick={toggleTheme}>
      <svg className="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg className="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    </button>
  );
}
