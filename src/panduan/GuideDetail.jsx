import { useEffect } from 'react';
import { Icon } from '../components/Icon.jsx';

export function GuideDetail({ app, onPreview }) {
  useEffect(() => {
    document.title = `${app.nama} | Panduan APUDEV`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = app.ringkasan;

    if (window.location.hash) {
      const targetId = window.location.hash.slice(1);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.getElementById(targetId)?.scrollIntoView({ block: 'start' });
        });
      });
    }
  }, [app]);

  return (
    <>
      <nav className="crumb" aria-label="Jejak navigasi">
        <a href="index.html">Beranda</a>
        <span aria-hidden="true">/</span>
        <a href="panduan.html">Semua Panduan</a>
        <span aria-hidden="true">/</span>
        <span>{app.nama}</span>
      </nav>

      <header className="doc-intro">
        <div className="doc-intro-copy">
          <div className="tags">
            <span className={`tag tag-${app.tagBidang}`}>{app.bidang}</span>
            <span className="tag tag-blue">{app.platform}</span>
          </div>
          <h1>{app.nama}</h1>
          <p className="doc-summary">{app.ringkasan}</p>
          <button
            type="button"
            className="btn btn-secondary preview-trigger"
            aria-haspopup="dialog"
            data-preview={app.id}
            onClick={() => onPreview(app)}
          >
            <Icon name="eye" />
            Pratinjau aplikasi
          </button>
        </div>
        <div className="doc-logo">
          <img alt={`Logo ${app.nama}`} src={`assets/${app.logo}`} />
        </div>
      </header>

      <div className="doc-layout">
        <aside className="contents">
          <nav aria-label="Daftar isi panduan">
            <h2>Di halaman ini</h2>
            <ul>
              <li>
                <a href="#akses">Sebelum memulai</a>
              </li>
              {app.topik.map((topic) => (
                <li key={topic.id}>
                  <a href={`#${topic.id}`}>{topic.judul}</a>
                </li>
              ))}
              <li>
                <a href="#dokumentasi">Dokumentasi aplikasi</a>
              </li>
            </ul>
            <a className="back-index" href="panduan.html">
              Semua panduan
            </a>
          </nav>
        </aside>

        <article className="doc-body">
          <section className="topic" id="akses">
            <h2>Sebelum memulai</h2>
            <p>{app.akses}</p>
          </section>

          {app.topik.map((topic) => (
            <section className="topic" id={topic.id} key={topic.id}>
              <h2>{topic.judul}</h2>
              <ol className="steps">
                {topic.langkah.map(([label, text]) => (
                  <li key={label}>
                    <div>
                      <strong>{label}</strong>
                      <p>{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ))}

          <section className="topic" id="dokumentasi">
            <h2>Dokumentasi aplikasi</h2>
            <dl className="notes">
              {app.catatan.map(([label, text]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
            {app.gambar ? (
              <figure className="preview">
                <img
                  src={`assets/${app.gambar}`}
                  width="498"
                  height="280"
                  loading="lazy"
                  alt={app.keteranganGambar}
                />
                <figcaption>{app.keteranganGambar}</figcaption>
              </figure>
            ) : null}
            {app.sumber ? (
              <p className="source">
                <a href={app.sumber}>Repositori dan dokumentasi Satu Hati di GitHub</a>
              </p>
            ) : null}
          </section>

          <a className="btn btn-secondary" href="panduan.html">
            Kembali ke semua panduan
          </a>
        </article>
      </div>
    </>
  );
}
