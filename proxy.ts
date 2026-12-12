import { NextResponse, type NextRequest } from 'next/server';
import { isLocale, stripLocale, languageAlternates, paths } from './app/lib/i18n';
export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const first = pathname.split('/')[1];
  const locale = isLocale(first) ? first : 'es';
  if (first === 'es') { const url = request.nextUrl.clone(); url.pathname = stripLocale(pathname); return NextResponse.redirect(url, 308); }
  const headers = new Headers(request.headers);
  headers.set('x-vortex-locale', locale);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set('Content-Language', locale);
  const path = stripLocale(pathname).replace(/\/$/, '');
  if ((paths as readonly string[]).includes(path)) response.headers.set('Link', Object.entries(languageAlternates(path || '/')).map(([lang, url]) => `<${url}>; rel="alternate"; hreflang="${lang}"`).join(', '));
  return response;
}
export const config = { matcher: ['/((?!api|_next|.*\\..*).*)'] };
