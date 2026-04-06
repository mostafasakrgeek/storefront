import Cookies from 'universal-cookie';

export function setAccessTokenCookie(token: string, expiresInSeconds?: number) {
  const cookies = new Cookies();
  const expires =
    typeof expiresInSeconds === 'number'
      ? new Date(Date.now() + expiresInSeconds * 1000)
      : undefined;

  cookies.set('accessToken', token, {
    path: '/',
    sameSite: 'lax',
    secure: typeof window !== 'undefined' && window.location.protocol === 'https:',
    ...(expires ? { expires } : {}),
  });
}

export function getAccessTokenCookie(): string | null {
  if (typeof window === 'undefined') return null;
  return new Cookies().get('accessToken') ?? null;
}

export function clearAccessTokenCookie() {
  const cookies = new Cookies();
  cookies.remove('accessToken', { path: '/' });
}
