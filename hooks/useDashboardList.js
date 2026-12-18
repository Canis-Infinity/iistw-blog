import { useEffect, useMemo, useReducer, useState } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '@/lib/config';

export function useDashboardList(path, token, page) {
  const [revision, refresh] = useReducer((value) => value + 1, 0);
  const request = useMemo(() => ({ path, token, page, revision }), [path, token, page, revision]);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!request.token) return;
    const controller = new AbortController();
    const { signal } = controller;
    axios.get(`${API_BASE_URL}/api/blog/${request.path}`, {
      headers: { Authorization: request.token },
      params: { page: request.page },
      signal,
    }).then(({ data }) => {
      if (!signal.aborted) setResult({ request, data: data.data, total: data.total, page: data.page });
    }).catch(() => {
      if (!signal.aborted) setResult({ request, error: '載入失敗，請稍後再試' });
    });
    return () => controller.abort();
  }, [request]);

  const current = result?.request === request ? result : null;
  return {
    data: current?.data ?? [],
    total: current?.total ?? 0,
    page: current?.page ?? page,
    isLoading: Boolean(token && !current),
    error: current?.error,
    refresh,
  };
}
