import { useEffect } from 'react';

const BASE_TITLE = 'मे. पार्थ कृषी केंद्र | Parth Krushi Kendra';

/**
 * Updates document.title cleanly for each route.
 */
export function useDocumentTitle(pageTitle) {
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} — ${BASE_TITLE}` : BASE_TITLE;
    return () => {
      document.title = BASE_TITLE;
    };
  }, [pageTitle]);
}
