import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon.jsx';

export function PreviewDialog({ app, onClose }) {
  const dialogRef = useRef(null);
  const [screenIndex, setScreenIndex] = useState(0);

  useEffect(() => {
    setScreenIndex(0);
  }, [app?.id]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (app) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [app]);

  const screen = app ? app.pratinjau[screenIndex] || app.pratinjau[0] : null;
  const src = screen ? `assets/pratinjau/${screen.file}` : '';
  const guideHref = app && screen ? `panduan.html?app=${app.id}#${screen.topik}` : 'panduan.html';
  const isPortrait = app?.platform === 'Mobile';

  function handleBackdropClick(event) {
    if (event.target === dialogRef.current) {
      onClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className={`screen-gallery${isPortrait ? ' portrait-gallery' : ''}`}
      aria-labelledby="gallery-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
    >
      {app && screen ? (
        <div className="gallery-inner">
          <header className="gallery-header">
            <div>
              <p className="gallery-header-label">Pratinjau aplikasi</p>
              <h2 id="gallery-title">{app.nama}</h2>
            </div>
            <button
              className="gallery-close"
              type="button"
              aria-label="Tutup pratinjau"
              onClick={onClose}
              autoFocus
            >
              <Icon name="close" />
            </button>
          </header>

          <div className="gallery-choices" role="group" aria-label="Pilih layar aplikasi">
            {app.pratinjau.map((item, index) => (
              <button
                key={item.file}
                type="button"
                aria-pressed={index === screenIndex}
                onClick={() => setScreenIndex(index)}
              >
                {item.layar}
              </button>
            ))}
          </div>

          <figure>
            <div className="gallery-stage">
              <img src={src} alt={`Tampilan ${screen.layar} di ${app.nama}`} />
            </div>
            <figcaption aria-live="polite">{screen.isi}</figcaption>
          </figure>

          <div className="gallery-actions">
            <a className="full-image" href={src} target="_blank" rel="noopener noreferrer">
              <Icon name="expand" />
              Gambar penuh
              <span className="sr-only"> (tab baru)</span>
            </a>
            <a className="btn btn-primary" href={guideHref} onClick={onClose}>
              Baca panduan
            </a>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
