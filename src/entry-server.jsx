import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';

// Used only at build time by scripts/prerender.mjs.
export { PAGES, NOT_FOUND, SITE_URL, SITE_NAME, canonicalUrl, structuredData } from './seo';

export function render(path) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </React.StrictMode>
  );
}
