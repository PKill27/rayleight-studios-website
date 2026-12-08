import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

// Puts the visitor in the right place after every navigation: at the section
// named in the URL (/#contact), or at the top of the page when there is none.
export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    // Moving within a page may glide; arriving on a new page should not.
    const behavior = previousPathname.current === pathname ? 'auto' : 'instant';
    previousPathname.current = pathname;

    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) {
      target.scrollIntoView({ behavior });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior });
    }
  }, [pathname, hash, key]);

  return null;
}
