import { useEffect, useState } from 'react';
import { ThemeToggle } from './ThemeToggle.jsx';

const homeNavItems = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'aplikasi', label: 'Aplikasi' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'kontak', label: 'Kontak' },
];

export function BrandLogo({ href }) {
  return (
    <a className="brand" href={href} aria-label="APUDEV, beranda">
      <img
        className="brand-logo-light"
        src="assets/apudev.png"
        alt="APUDEV"
        width="512"
        height="95"
      />
      <img
        className="brand-logo-dark"
        src="assets/apudev-dark.png"
        alt="APUDEV"
        width="512"
        height="95"
      />
    </a>
  );
}

export function Header({ page = 'home' }) {
  const [activeId, setActiveId] = useState(page === 'home' ? 'beranda' : 'aplikasi');

  useEffect(() => {
    if (page !== 'home') return undefined;

    const sections = homeNavItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)
      .sort((a, b) => a.offsetTop - b.offsetTop);

    const header = document.querySelector('.topbar');
    if (!sections.length || !header) return undefined;

    let queued = false;
    function syncNav() {
      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= header.offsetHeight + 70) {
          current = section;
        }
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1];
      }
      setActiveId(current.id);
      queued = false;
    }

    function queueSync() {
      if (!queued) {
        queued = true;
        requestAnimationFrame(syncNav);
      }
    }

    window.addEventListener('scroll', queueSync, { passive: true });
    window.addEventListener('resize', queueSync);
    window.addEventListener('pageshow', queueSync);
    syncNav();

    return () => {
      window.removeEventListener('scroll', queueSync);
      window.removeEventListener('resize', queueSync);
      window.removeEventListener('pageshow', queueSync);
    };
  }, [page]);

  const prefix = page === 'home' ? '' : 'index.html';

  return (
    <header className="topbar">
      <div className="container header-row">
        <BrandLogo href={`${prefix}#beranda`} />
        <nav className="main-nav" aria-label="Navigasi utama">
          {homeNavItems.map((item) => (
            <a
              key={item.id}
              href={`${prefix}#${item.id}`}
              aria-current={activeId === item.id ? 'location' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
