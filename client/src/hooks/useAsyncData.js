import { useCallback, useEffect, useState } from 'react';

/**
 * Reusable async data-fetching hook with cancellation safety.
 * Prevents stale state updates when dependencies change or components unmount.
 */
export function useAsyncData(fetcher, deps = [], { initialData = null, errorMessage = 'माहिती लोड करताना अडचण आली.' } = {}) {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadToken, setReloadToken] = useState(0);

  const refetch = useCallback(() => {
    setReloadToken((t) => t + 1);
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    Promise.resolve()
      .then(() => fetcher())
      .then((res) => {
        if (active) setData(res);
      })
      .catch((err) => {
        if (active) setError(err?.message || errorMessage);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, reloadToken]);

  return { data, loading, error, refetch };
}
