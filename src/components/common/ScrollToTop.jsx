import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function scrollWindowToTop() {
  try {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  } catch {
    window.scrollTo(0, 0);
  }
}

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const scrollToTarget = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return true;
        }
        return false;
      };

      if (scrollToTarget()) return undefined;
      const timer = window.setTimeout(scrollToTarget, 180);
      return () => window.clearTimeout(timer);
    }

    scrollWindowToTop();
    return undefined;
  }, [pathname, hash]);

  return null;
}
