import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/portal.css';
import '@fontsource/plus-jakarta-sans/700.css';
import { HomePage } from './home/HomePage.jsx';

const rootEl = document.getElementById('root');
const app = (
  <StrictMode>
    <HomePage />
  </StrictMode>
);

if (rootEl.hasChildNodes() && !rootEl.firstChild?.nodeValue?.includes('app-html')) {
  hydrateRoot(rootEl, app);
} else {
  createRoot(rootEl).render(app);
}
