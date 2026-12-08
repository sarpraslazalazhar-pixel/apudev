import { useMemo, useRef, useState } from 'react';
import { aplikasi } from '../data/aplikasi.js';
import { Icon } from '../components/Icon.jsx';

export function GuideIndex({ missingAppId }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const filtered = useMemo(() => {
    const words = query.toLocaleLowerCase('id').trim().split(/\s+/).filter(Boolean);
    const results = [];
    let topicsFound = 0;

    for (const app of aplikasi) {
      const appTerms = [app.nama, app.bidang, app.platform].join(' ');
      const topics = app.topik.filter((topic) => {
        const terms = [appTerms, topic.judul, ...topic.langkah.flat()]
          .join(' ')
          .toLocaleLowerCase('id');
        return words.every((word) => terms.includes(word));
      });
      if (!topics.length) continue;
      results.push({ app, topics });
      topicsFound += topics.length;
    }

    return { results, topicsFound };
  }, [query]);

  function resetSearch() {
    setQuery('');
    inputRef.current?.focus();
  }

  return (
    <>
      <nav className="crumb" aria-label="Jejak navigasi">
        <a href="index.html">Beranda</a>
        <span aria-hidden="true">/</span>
        <span>Semua Panduan</span>
      </nav>

      <div className="index-heading">
        <h1>Semua Panduan</h1>
        <p>Cari aplikasi atau pekerjaan yang ingin Anda lakukan.</p>
      </div>

      {missingAppId ? (
        <p className="notice" role="status">
          Panduan yang dituju belum tersedia. Pilih aplikasi dari indeks berikut.
        </p>
      ) : null}

      <div className="search-box">
        <Icon name="search" />
        <input
          ref={inputRef}
          type="search"
          id="cari"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Cari aplikasi atau topik"
          placeholder="Cari aplikasi atau topik, misalnya label QR"
        />
      </div>

      <p id="index-count" className="result-count num" role="status">
        {filtered.topicsFound} topik dalam {filtered.results.length} aplikasi
      </p>

      <div className="index-grid">
        {filtered.results.length ? (
          filtered.results.map(({ app, topics }) => (
            <article className="index-card" key={app.id}>
              <div className="tags">
                <span className={`tag tag-${app.tagBidang}`}>{app.bidang}</span>
                <span className="tag tag-blue">{app.platform}</span>
              </div>
              <h2>
                <a href={`panduan.html?app=${app.id}`}>{app.nama}</a>
              </h2>
              <ul>
                {topics.map((topic) => (
                  <li key={topic.id}>
                    <a href={`panduan.html?app=${app.id}#${topic.id}`}>{topic.judul}</a>
                  </li>
                ))}
              </ul>
            </article>
          ))
        ) : (
          <div className="empty">
            <h2>Topik belum ditemukan</h2>
            <p>Coba kata lain seperti &ldquo;tiket&rdquo;, &ldquo;QRIS&rdquo;, atau &ldquo;aset&rdquo;.</p>
            <button className="btn btn-secondary" type="button" onClick={resetSearch}>
              Tampilkan semua topik
            </button>
          </div>
        )}
      </div>
    </>
  );
}
