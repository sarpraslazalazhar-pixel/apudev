import { layanan } from '../data/aplikasi.js';
import { Icon } from '../components/Icon.jsx';

export function Services() {
  return (
    <section className="services" aria-labelledby="layanan-title">
      <div className="container services-layout">
        <div className="section-head">
          <h2 id="layanan-title">Layanan Kami</h2>
          <p>
            Kami membangun, mendokumentasikan, dan merawat aplikasi yang digunakan dalam kegiatan sehari-hari lembaga.
          </p>
        </div>

        <ul className="service-list">
          {layanan.map((item) => (
            <li className="service-row" key={item.judul}>
              <span className="service-glyph" aria-hidden="true">
                <Icon name={item.icon} />
              </span>
              <div className="service-row-copy">
                <h3>{item.judul}</h3>
                <p>{item.isi}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
