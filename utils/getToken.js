import Cookies from 'js-cookie';

export function getToken(cookie = Cookies.get('token')) {
  if (!cookie) return null;
  try {
    const session = JSON.parse(cookie);
    if (!session?.user || typeof session.token !== 'string' || !session.token) return null;
    return { ...session.user, token: session.token };
  } catch {
    return null;
  }
}
