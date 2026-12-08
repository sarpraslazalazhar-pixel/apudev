import { useState } from 'react';
import { Header } from '../components/Header.jsx';
import { Footer } from '../components/Footer.jsx';
import { PreviewDialog } from '../components/PreviewDialog.jsx';
import { Hero } from './Hero.jsx';
import { AppShowcase } from './AppShowcase.jsx';
import { Services } from './Services.jsx';
import { About } from './About.jsx';
import { TechStrip } from './TechStrip.jsx';
import { Contact } from './Contact.jsx';

export function HomePage() {
  const [previewApp, setPreviewApp] = useState(null);

  return (
    <>
      <a className="skip" href="#utama">
        Lewati navigasi
      </a>
      <Header page="home" />
      <main id="utama">
        <Hero />
        <AppShowcase onPreview={setPreviewApp} />
        <Services />
        <About />
        <TechStrip />
        <Contact />
      </main>
      <Footer page="home" />
      <PreviewDialog app={previewApp} onClose={() => setPreviewApp(null)} />
    </>
  );
}
