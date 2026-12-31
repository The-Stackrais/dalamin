import { NextResponse, type NextRequest } from 'next/server';
import { backend } from '@/lib/backend';
import { adminPath, isAdminPath, passHeader, sessionCookie } from '@/lib/dashboard/address';
import { isLanguage, mainLanguage } from '@/lib/language';

export const config = {
  // Pages only. Files do not need the rules below.
  matcher: ['/((?!_next/static|_next/image|brand/|fonts/|media/|favicon.ico|icon.svg|apple-icon|opengraph-image|robots.txt|sitemap.xml|llms.txt).*)'],
};

const dev = process.env.NODE_ENV !== 'production';
const devScripts = dev ? " 'unsafe-eval'" : '';
const devSockets = dev ? ' ws:' : '';
const shared = "default-src 'self'; font-src 'self'; object-src 'none'; frame-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; style-src 'self' 'unsafe-inline'";
const google = 'https://*.google-analytics.com https://*.googletagmanager.com';
const siteRules = `${shared}; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com${devScripts}; img-src 'self' data: ${google}; connect-src 'self' ${google} https://*.analytics.google.com${devSockets}`;

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, first, ...rest] = pathname.split('/');

  if (adminPath && isAdminPath(first)) return dashboard(request, rest.join('/'));

  const response = toLanguage(request, first, rest);
  response.headers.set('Content-Security-Policy', siteRules);
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  return response;
}

/** Arabic pages have no language in their address, so "/about" is served by the folder app/[lang]/about with "ar". */
function toLanguage(request: NextRequest, first = '', rest: string[]) {
  const target = request.nextUrl.clone();
  if (first === mainLanguage) {
    target.pathname = `/${rest.join('/')}`;
    return NextResponse.redirect(target, 308);
  }
  if (isLanguage(first)) return NextResponse.next();
  // The real folder of the dashboard does not exist for visitors.
  target.pathname = /^dashboard$/i.test(first) ? `/${mainLanguage}/not-here` : `/${mainLanguage}${target.pathname.replace(/^\/$/, '')}`;
  return NextResponse.rewrite(target);
}

async function dashboard(request: NextRequest, rest: string) {
  const nonce = Buffer.from(crypto.getRandomValues(new Uint8Array(16))).toString('base64');
  const rules = `${shared}; script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${devScripts}; img-src 'self' data: blob:; connect-src 'self'${devSockets}`;

  const renewed = await renew(request);
  if (renewed) request.cookies.set(sessionCookie.name, renewed);

  const headers = new Headers(request.headers);
  headers.set(passHeader, adminPath!);
  headers.set('Content-Security-Policy', rules);
  headers.set('x-nonce', nonce);

  const target = request.nextUrl.clone();
  target.pathname = `/dashboard${rest ? `/${rest}` : ''}`;
  const response = NextResponse.rewrite(target, { request: { headers } });
  response.headers.set('Content-Security-Policy', rules);
  response.headers.set('Referrer-Policy', 'no-referrer');
  response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
  response.headers.set('Cache-Control', 'no-store');
  if (renewed) response.cookies.set(sessionCookie.name, renewed, sessionCookie.options);
  return response;
}

/** Swaps a session token that is older than five minutes for a new one. */
async function renew(request: NextRequest): Promise<string | null> {
  const token = request.cookies.get(sessionCookie.name)?.value;
  const isPrefetch = request.headers.has('next-router-prefetch') || request.headers.get('purpose') === 'prefetch';
  if (!token || isPrefetch || ageInMinutes(token) < 5) return null;
  try {
    const response = await backend('/admin/session/renew', {
      method: 'POST',
      cache: 'no-store',
      headers: { authorization: `Bearer ${token}`, 'x-forwarded-for': request.headers.get('x-forwarded-for') ?? '' },
    });
    return response.ok ? ((await response.json()) as { token: string | null }).token : null;
  } catch {
    // The page itself will say that the backend is not there.
    return null;
  }
}

/** Only decides when to ask for a new token. The backend checks whether the token is real. */
function ageInMinutes(token: string): number {
  try {
    const { iat } = JSON.parse(Buffer.from(token.split('.')[1]!, 'base64url').toString()) as { iat: number };
    return (Date.now() / 1000 - iat) / 60;
  } catch {
    return 0;
  }
}
