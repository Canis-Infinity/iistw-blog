import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import axios from 'axios';
import { updateSession, useCurrentUser } from '@/hooks/useCurrentUser';
import { useDashboardList } from '@/hooks/useDashboardList';

vi.mock('axios', () => ({ default: { get: vi.fn() } }));

let root;
let container;

function Dashboard({ page }) {
  const user = useCurrentUser();
  const { data, isLoading, error } = useDashboardList('published', user?.token, page);
  if (!user) return 'anonymous';
  return isLoading ? 'loading' : error || data.join(',');
}

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  container = document.createElement('div');
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  updateSession(null);
  vi.unstubAllGlobals();
  vi.resetAllMocks();
});

it('loads only authenticated requests, discards stale pages and clears the list on logout', async () => {
  const first = Promise.withResolvers();
  axios.get.mockReturnValueOnce(first.promise)
    .mockResolvedValueOnce({ data: { data: ['second'], total: 2, page: 2 } });
  act(() => root.render(createElement(Dashboard, { page: 1 })));
  expect(axios.get).not.toHaveBeenCalled();
  act(() => updateSession({ token: 'test', user: { username: 'tester' } }));
  expect(container.textContent).toBe('loading');
  await act(async () => root.render(createElement(Dashboard, { page: 2 })));
  expect(axios.get.mock.calls[0][1].signal.aborted).toBe(true);
  expect(axios.get.mock.calls[1][1].params.page).toBe(2);
  await act(async () => first.resolve({ data: { data: ['stale'] } }));
  expect(container.textContent).toBe('second');
  act(() => updateSession(null));
  expect(container.textContent).toBe('anonymous');
});

it('reports a list request failure', async () => {
  axios.get.mockRejectedValueOnce(new Error('offline'));
  updateSession({ token: 'test', user: { username: 'tester' } });
  await act(async () => root.render(createElement(Dashboard, { page: 1 })));
  expect(container.textContent).toContain('載入失敗');
});
