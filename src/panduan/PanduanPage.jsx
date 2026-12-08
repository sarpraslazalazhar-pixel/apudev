import { useState } from 'react';
import { aplikasi } from '../data/aplikasi.js';
import { Header } from '../components/Header.jsx';
import { Footer } from '../components/Footer.jsx';
import { PreviewDialog } from '../components/PreviewDialog.jsx';
import { GuideIndex } from './GuideIndex.jsx';
import { GuideDetail } from './GuideDetail.jsx';

export function PanduanPage() {
  const [previewApp, setPreviewApp] = useState(null);
  const appId =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('app') : null;
  const currentApp = aplikasi.find((app) => app.id === appId) || null;

  return (
    <>
      <a className="skip" href="#utama">
        Lewati navigasi
      </a>
      <Header page="panduan" />
      <main className="container docs-main" id="utama">
        {currentApp ? (
          <GuideDetail app={currentApp} onPreview={setPreviewApp} />
        ) : (
          <GuideIndex missingAppId={appId} />
        )}
      </main>
      <Footer page="panduan" />
      <PreviewDialog app={previewApp} onClose={() => setPreviewApp(null)} />
    </>
  );
}
