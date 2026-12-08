import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { canonicalUrl, pageMeta } from '../seo';

// Keeps the tab title, description and canonical link in step with the page
// being viewed. The first load already has them from the prerendered HTML.
export default function usePageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = pageMeta(pathname);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl(pathname));
  }, [pathname]);
}
