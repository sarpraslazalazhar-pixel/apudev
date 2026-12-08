export function Hero() {
  return (
    <section className="hero" id="beranda" aria-labelledby="intro-title">
      <div className="container">
        <div className="hero-head">
          <h1 id="intro-title">Kami Tim APUDEV</h1>
          <p className="hero-lead">
            Hi Sobat Al-Azhar, pelajari panduan tiket, pencatatan donasi, dan pengelolaan aset lembaga.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#aplikasi">
              Lihat Panduan Aplikasi
            </a>
            <a className="btn btn-secondary" href="#tentang">
              Tentang Kami
            </a>
          </div>
        </div>

        <div className="hero-stage" aria-label="Tim APUDEV bersama cuplikan aplikasi">
          <div className="stage-wing stage-wing-left">
            <figure className="stage-tile">
              <img
                src="assets/pratinjau/amana-label.png"
                alt="Cuplikan pengaturan cetak label QR di aplikasi AMANA"
                width="1142"
                height="622"
              />
            </figure>
            <figure className="stage-tile">
              <img
                src="assets/pratinjau/mobile-tiket.png"
                alt="Cuplikan formulir tiket di Halo APU Mobile"
                width="824"
                height="1720"
              />
            </figure>
          </div>

          <figure className="stage-center">
            <img
              src="assets/tim-apudev.jpg"
              alt="Ilustrasi tim APUDEV berdiskusi di depan layar komputer"
              width="519"
              height="456"
              fetchPriority="high"
            />
          </figure>

          <div className="stage-wing stage-wing-right">
            <figure className="stage-tile">
              <img
                src="assets/pratinjau/web-laporan.png"
                alt="Cuplikan laporan layanan di Sistem Tiketing Halo APU"
                width="1190"
                height="840"
              />
            </figure>
            <figure className="stage-tile">
              <img
                src="assets/pratinjau/donasi-kiosk.jpg"
                alt="Cuplikan layar perolehan donasi Satu Hati untuk Palestina"
                width="1440"
                height="900"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
