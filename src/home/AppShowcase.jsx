import { useRef, useState } from 'react';
import { aplikasi } from '../data/aplikasi.js';
import { Icon } from '../components/Icon.jsx';

export function AppShowcase({ onPreview }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);

  function focusTab(nextIndex) {
    setActive(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  function handleKeyDown(event) {
    const count = aplikasi.length;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      focusTab((active + 1) % count);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      focusTab((active - 1 + count) % count);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusTab(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusTab(count - 1);
    }
  }

  return (
    <section className="showcase" id="aplikasi" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head">
          <h2 id="projects-title">Panduan Aplikasi</h2>
          <p>Pilih aplikasi untuk melihat fitur, langkah penggunaan, dan dokumentasinya.</p>
        </div>

        <div className="app-tabs" role="tablist" aria-label="Pilih aplikasi" onKeyDown={handleKeyDown}>
          {aplikasi.map((app, index) => (
            <button
              key={app.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`tab-${app.id}`}
              type="button"
              role="tab"
              className="app-tab"
              aria-selected={index === active}
              aria-controls={`panel-${app.id}`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
            >
              <span className="tab-logo" aria-hidden="true">
                <img src={`assets/${app.logo}`} alt="" />
              </span>
              <span>{app.nama}</span>
            </button>
          ))}
        </div>

        {aplikasi.map((app, index) => (
          <div
            key={app.id}
            id={`panel-${app.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${app.id}`}
            className="showcase-panel"
            hidden={index !== active}
          >
            <div className="showcase-copy">
              <div className="tags">
                <span className={`tag tag-${app.tagBidang}`}>{app.bidang}</span>
                <span className="tag tag-blue">{app.platform}</span>
              </div>
              <h3>{app.nama}</h3>
              <p>{app.deskripsiKartu}</p>
              <ul className="topic-links" aria-label={`Topik panduan ${app.nama}`}>
                {app.topik.map((topic) => (
                  <li key={topic.id}>
                    <a href={`panduan.html?app=${app.id}#${topic.id}`}>{topic.judul}</a>
                  </li>
                ))}
              </ul>
              <div className="showcase-actions">
                <button
                  type="button"
                  className="btn btn-secondary preview-trigger"
                  data-preview={app.id}
                  aria-haspopup="dialog"
                  aria-label={`Pratinjau ${app.nama}`}
                  onClick={() => onPreview(app)}
                >
                  <Icon name="eye" />
                  Pratinjau
                </button>
                <a className="btn btn-primary" href={`panduan.html?app=${app.id}`}>
                  Baca panduan
                </a>
              </div>
            </div>

            <figure className="showcase-media">
              <img
                src={`assets/${app.sampul}`}
                alt={app.altSampul}
                width="1280"
                height="720"
                loading="lazy"
              />
            </figure>
          </div>
        ))}

        <div className="showcase-footer">
          <a className="btn btn-secondary" href="panduan.html">
            Semua Panduan
          </a>
        </div>
      </div>
    </section>
  );
}
