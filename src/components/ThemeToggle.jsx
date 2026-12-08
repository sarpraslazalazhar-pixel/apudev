import { useEffect, useState } from 'react';
import { Icon } from './Icon.jsx';

function applyTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.content = dark ? '#111b2a' : '#faf8f4';
  }
}

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    let isDark = document.documentElement.dataset.theme === 'dark';
    if (!isDark) {
      try {
        isDark = localStorage.getItem('apudev-theme') === 'dark';
      } catch {
        isDark = false;
      }
    }
    applyTheme(isDark);
    setDark(isDark);
  }, []);

  function toggleTheme() {
    const next = !dark;
    applyTheme(next);
    setDark(next);
    try {
      localStorage.setItem('apudev-theme', next ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted environments.
    }
  }

  const label = dark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap';

  return (
    <button
      className="theme-switch"
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      aria-pressed={dark}
    >
      <Icon name={dark ? 'sun' : 'moon'} />
    </button>
  );
}
