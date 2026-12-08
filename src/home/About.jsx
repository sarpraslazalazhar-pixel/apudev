export function About() {
  return (
    <section className="about" id="tentang" aria-labelledby="about-title">
      <div className="container about-grid">
        <figure className="building-frame">
          <img
            src="assets/Masjid.png"
            alt="Ilustrasi kantor layanan zakat Al Azhar"
            width="711"
            height="581"
            loading="lazy"
          />
        </figure>
        <div className="about-copy">
          <h2 id="about-title">Tentang Kami</h2>
          <p>
            APUDEV (Al Azhar Peduli Development) adalah tim pengembang teknologi di lingkungan Al-Azhar Peduli Umat. Kami bekerja bersama tim layanan, amil, dan pengelola aset untuk mempermudah pekerjaan mereka.
          </p>
          <ul className="checklist">
            <li>Mengembangkan aplikasi sesuai kebutuhan lapangan</li>
            <li>Mendokumentasikan alur kerja setiap aplikasi</li>
            <li>Mendampingi pengguna saat menemui kendala</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
