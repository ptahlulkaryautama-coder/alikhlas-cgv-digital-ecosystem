import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { newsArticles } from '../../data/newsData.js';
import { applyDocumentSeo, resolveRouteSeo } from '../../services/seo.js';

export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    applyDocumentSeo(resolveRouteSeo(pathname, newsArticles));
  }, [pathname]);

  return null;
}
