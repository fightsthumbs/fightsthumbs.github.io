import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import '@fontsource/im-fell-double-pica/400.css';
import '@fontsource/im-fell-double-pica/400-italic.css';
import '@fontsource/libre-caslon-text/400.css';
import '@fontsource/libre-caslon-text/400-italic.css';
import '@fontsource/libre-caslon-text/700.css';
import './styles.css';

import App from './App.jsx';
import { site } from './lib/content';

document.documentElement.lang = site.lang;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
