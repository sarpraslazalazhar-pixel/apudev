import { teknologi } from '../data/aplikasi.js';

export function TechStrip() {
  return (
    <section className="technology" aria-labelledby="tech-title">
      <div className="container">
        <div className="tech-head">
          <h2 id="tech-title">Teknologi Kami</h2>
          <p>Teknologi yang kami gunakan untuk mengembangkan aplikasi lembaga.</p>
        </div>
        <ul className="tech-strip">
          {teknologi.map((item) => (
            <li key={item.nama}>
              <img src={item.ikon} alt="" width="44" height="44" loading="lazy" />
              <span>{item.nama}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
