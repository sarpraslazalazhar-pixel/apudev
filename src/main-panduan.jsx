import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/portal.css';
import '@fontsource/plus-jakarta-sans/700.css';
import { PanduanPage } from './panduan/PanduanPage.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PanduanPage />
  </StrictMode>
);
