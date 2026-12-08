export function Contact() {
  return (
    <div className="container contact-wrap">
      <section className="contact" id="kontak" aria-labelledby="contact-title">
        <h2 id="contact-title">Ada kendala saat menggunakan aplikasi?</h2>
        <a
          className="btn btn-primary"
          href="mailto:sarpras@alazharpeduli.or.id?subject=Bantuan%20aplikasi%20APUDEV"
        >
          Hubungi Tim Sarpras &amp; IT
        </a>
        <p className="contact-email">sarpras@alazharpeduli.or.id</p>
      </section>
    </div>
  );
}
