import { useMemo, useSyncExternalStore } from 'react';
import Cookies from 'js-cookie';
import { getToken } from '@/utils/getToken';

const sessionEvent = 'blog-session-change';

function subscribe(notify) {
  window.addEventListener(sessionEvent, notify);
  window.addEventListener('focus', notify);
  return () => {
    window.removeEventListener(sessionEvent, notify);
    window.removeEventListener('focus', notify);
  };
}

export function updateSession(session) {
  if (session) Cookies.set('token', JSON.stringify(session));
  else Cookies.remove('token');
  window.dispatchEvent(new Event(sessionEvent));
}

export function useCurrentUser() {
  const cookie = useSyncExternalStore(subscribe, () => Cookies.get('token') ?? null, () => null);
  return useMemo(() => getToken(cookie), [cookie]);
}
