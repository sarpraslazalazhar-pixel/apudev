import { BrandLogo } from './Header.jsx';

export function Footer({ page = 'home' }) {
  const isHome = page === 'home';

  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <BrandLogo href={isHome ? '#beranda' : 'index.html'} />
        {isHome ? (
          <p>
            Solusi digital untuk mendukung operasional
            <br />
            dan kemaslahatan umat.
          </p>
        ) : (
          <p>
            Dokumentasi aplikasi
            <br />
            Al-Azhar Peduli Umat.
          </p>
        )}
        <a className="footer-link" href={isHome ? 'panduan.html' : 'index.html#kontak'}>
          {isHome ? 'Semua Panduan' : 'Hubungi tim'}
        </a>
      </div>
    </footer>
  );
}
