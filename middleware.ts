import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { CRM_COOKIE_OPTIONS, withSessionMaxAge } from '@/lib/crm/cookies';

/**
 * HOLDING-PAGE MODE.
 *
 * With MAINTENANCE_MODE=true, every page request to the production domain is
 * rewritten to /holding. The URL in the address bar does not change. Any other
 * host — the *.vercel.app aliases and previews, localhost — serves the full
 * site as normal, so the build can still be reviewed while the domain holds.
 *
 * MAINTENANCE_MODE is read when middleware runs, but Vercel binds environment
 * variables to a deployment: changing it in the dashboard takes effect on the
 * next deploy, not on the current one.
 *
 * Holding responses carry X-Robots-Tag: noindex, nofollow, and /holding's own
 * metadata says the same in the HTML. robots.txt on those hosts deliberately
 * does NOT disallow anything: a crawler barred from a URL never fetches it, so
 * it never sees the noindex, and pages already indexed linger as bare URLs.
 * sitemap.xml 404s there, so the domain advertises no URLs while it holds.
 */
/**
 * The practice's real domain, and the only host whose pages may be indexed.
 *
 * It is one set used for two jobs, because it is one fact: these are the hosts
 * that are the website. Holding mode rewrites exactly these to /holding; every
 * OTHER host is a copy of the site and is told not to be indexed (see
 * `noindexNonProductionHost`).
 */
const PRODUCTION_HOSTS = new Set(['newpointnp.com', 'www.newpointnp.com']);
const NOINDEX = 'noindex, nofollow';

/** Lowercased, port and trailing FQDN dot stripped: `newpointnp.com.` is the same host. */
function hostOf(request: NextRequest) {
  return (request.headers.get('host') ?? '').toLowerCase().split(':')[0].replace(/\.$/, '');
}

/**
 * /crm, the staff lead CRM (docs/lead-crm.md), on every host:
 * - it is NOT held: staff use it on the production domain while the public
 *   site shows the holding page;
 * - it is never indexed (X-Robots-Tag, plus the layout's metadata);
 * - the Supabase session is refreshed here, the one place a request can still
 *   set cookies before a Server Component reads them.
 */
async function crm(request: NextRequest) {
  let response = NextResponse.next({ request });
  const url = process.env.CRM_SUPABASE_URL;
  const key = process.env.CRM_SUPABASE_PUBLISHABLE_KEY;
  if (url && key) {
    const supabase = createServerClient(url, key, {
      cookieOptions: CRM_COOKIE_OPTIONS,
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (list) => {
          for (const { name, value } of list) request.cookies.set(name, value);
          response = NextResponse.next({ request });
          for (const { name, value, options } of list)
            response.cookies.set(name, value, withSessionMaxAge(options));
        },
      },
    });
    await supabase.auth.getUser();
  }
  response.headers.set('X-Robots-Tag', NOINDEX);
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}

/**
 * EVERY HOST THAT IS NOT THE PRACTICE'S DOMAIN IS TOLD NOT TO BE INDEXED.
 *
 * Added 2026-12-21, after finding `newpoint-rho.vercel.app` serving the entire
 * live site — `index, follow`, `Allow: /`, the full MedicalClinic JSON-LD with
 * the practice's name, address and phone — and showing up in Google's results
 * for the practice's own name. Two further copies, `newpoint-black.vercel.app`
 * and `newpointhealthcare.netlify.app`, were indexed and now 404.
 *
 * WHY IT MATTERS MORE HERE THAN ON AN ORDINARY SITE. A second indexable copy is
 * usually a duplicate-content nuisance. On a local business it is worse: the
 * copy asserts the same name, address and phone and the same LocalBusiness
 * node, so Google is shown two websites claiming to BE this practice. The
 * entire point of the address, hours and listing work is to leave exactly one
 * answer to "is the site and the listing the same business", and a second site
 * saying the same things is the one thing that reintroduces the doubt.
 * It is also a clinic: a patient who lands on a stale deployment from a search
 * result gets whatever that build said about hours, address and the crisis
 * line, forever, with nobody watching it.
 *
 * A CANONICAL TAG IS NOT ENOUGH, which is the trap. Every page already emits an
 * absolute `<link rel="canonical">` to www.newpointnp.com, and Google indexed
 * the preview anyway — a canonical is a hint it may ignore. `X-Robots-Tag` is a
 * directive it may not.
 *
 * THE HEADER, NOT A robots.txt DISALLOW, AND DELIBERATELY SO. A crawler barred
 * from a URL never fetches it, so it never sees the noindex, and anything
 * already indexed lingers as a bare URL. The same reasoning is written out for
 * the holding hosts above and for /forms and /print in next.config.ts. Preview
 * hosts therefore keep serving robots.txt with `Allow: /`.
 *
 * This does not change what any host SERVES. Previews and localhost still render
 * the whole site, so a build can still be reviewed on its *.vercel.app alias —
 * which is how this repo reviews them, previews being behind Vercel auth.
 */
function noindexNonProductionHost() {
  const response = NextResponse.next();
  response.headers.set('X-Robots-Tag', NOINDEX);
  return response;
}

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (path === '/crm' || path.startsWith('/crm/')) return crm(request);

  /* Before holding mode, so a preview is noindexed whether or not the domain
     is holding. /crm is already noindex on every host, above. */
  if (!PRODUCTION_HOSTS.has(hostOf(request))) return noindexNonProductionHost();

  if (process.env.MAINTENANCE_MODE !== 'true') return NextResponse.next();

  if (!PRODUCTION_HOSTS.has(hostOf(request))) return NextResponse.next();

  // Allow, not Disallow — see above. No Sitemap line, because it 404s here.
  if (request.nextUrl.pathname === '/robots.txt') {
    return new NextResponse('User-agent: *\nAllow: /\n', {
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': NOINDEX },
    });
  }

  if (request.nextUrl.pathname === '/sitemap.xml') {
    return new NextResponse(null, { status: 404, headers: { 'X-Robots-Tag': NOINDEX } });
  }

  const response = NextResponse.rewrite(new URL('/holding', request.url));
  response.headers.set('X-Robots-Tag', NOINDEX);
  return response;
}

export const config = {
  matcher: [
    /* These two have an extension, so the last pattern skips them; they are
       listed on their own so the holding hosts can answer them. */
    '/robots.txt',
    '/sitemap.xml',
    /* Everything except: Next's own assets (_next/), API routes (api/), any
       path with a file extension (public/ files, icon.png, sitemap.xml,
       favicon.ico), and /opengraph-image — the one extensionless asset route.
       Rewriting that last one would hand link-preview crawlers an HTML page
       where they expect the card image. */
    '/((?!_next/|api/|opengraph-image|.*\\.[^/]+$).*)',
  ],
};
