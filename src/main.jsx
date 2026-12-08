import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { normalizePath } from './seo';
import './index.css';

// The host also answers at /bowl-big.html; the router knows that page as /bowl-big.
const { pathname, search, hash } = window.location;
if (normalizePath(pathname) !== pathname) {
  window.history.replaceState(null, '', normalizePath(pathname) + search + hash);
}

const container = document.getElementById('root');
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// The built site ships each page as ready-made HTML (scripts/prerender.mjs),
// so React attaches to it. In development the page starts empty.
if (container.hasChildNodes()) {
  ReactDOM.hydrateRoot(container, app);
} else {
  ReactDOM.createRoot(container).render(app);
}
