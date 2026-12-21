import type { NextConfig } from 'next';

/**
 * Permanent redirects from the live IONOS/Duda site.
 *
 * Source of truth is the crawl in /research/sitemap.md, which records exactly
 * five indexable URLs in the live sitemap.xml. Two of those paths — `/` and
 * `/services` — exist unchanged in the rebuild and are deliberately NOT listed
 * here: a URL that still resolves keeps its own history and needs no redirect.
 *
 * The rest are mapped below. Anything that 404s after launch is a link nobody
 * crawled in August 2026, and should be added here rather than left to fail.
 *
 * `statusCode: 301` rather than `permanent: true`, which emits 308. Google
 * treats 301 and 308 identically, but 301 is the older and more widely
 * understood status among third-party crawlers, analytics and link checkers,
 * and there is nothing here that needs 308's guarantee of method preservation.
 *
 * Next carries query strings through a redirect automatically, so a campaign
 * link like /contact-us?utm_source=x arrives at /contact?utm_source=x with the
 * parameters intact and readable by analytics.
 */
const legacyRedirects = [
  // NOTE: there is deliberately NO rule for `/contact`. It was previously
  // redirected to `/#contact`; `app/contact/page.tsx` now serves that path
  // directly, and a redirect here would shadow the route and never let it
  // render. The legacy URL therefore keeps working by resolving, not by
  // redirecting, which is strictly better for the equity it already holds.
  {
    // UNVERIFIED, by construction. These three are not in research/sitemap.md —
    // that crawl only captured what was still live and linked in August 2026,
    // not everything ever indexed. They are the paths a stale link or a typed
    // URL most plausibly uses, and a 301 nobody hits costs nothing.
    // To replace guesswork with evidence: export the legacy property's
    // Search Console "Performance > Pages" and "Links", or pull the Wayback
    // Machine URL list for newpointnp.com, and redirect what actually exists.
    // `/contact` itself is deliberately absent above, so there is no loop.
    source: '/contact-us',
    destination: '/contact',
    statusCode: 301,
  },
  {
    source: '/contactus',
    destination: '/contact',
    statusCode: 301,
  },
  {
    source: '/get-in-touch',
    destination: '/contact',
    statusCode: 301,
  },
  {
    /* NOT A LEGACY URL — A PAGE THIS REBUILD BUILT AND THEN RETIRED.
       /faq shipped on 2026-09-30 with the full eight questions and was merged
       into /contact on 2026-10-01 at the client's instruction. It was linked
       from the navbar, the footer and the homepage preview for a day, so it
       may already be bookmarked or crawled; the 301 is what keeps those
       working and what passes any equity it gathered to its content's new
       home.

       THE FRAGMENT SURVIVES THE REDIRECT because Next emits it in the Location
       header, and a browser keeps a fragment from the original request anyway
       when the target has none. Either way the reader lands on the questions
       rather than at the top of a page whose first section is a form.

       The questions themselves are unchanged and live at
       app/contact/page.tsx, under id="faq". */
    source: '/faq',
    destination: '/contact#faq',
    statusCode: 301,
  },
  {
    // Unedited Duda blog template, dated Feb 2017, byline "Duda Owner IONOS".
    // No equivalent content exists and none should. FLAGGED: no clear match,
    // so this goes to the homepage.
    source: '/my-first-blog-postf4fcb77a',
    destination: '/',
    statusCode: 301,
  },
  {
    // Second unedited Duda blog template. FLAGGED: no clear match, homepage.
    source: '/10-reasons-you-should-love-blogging6e3459e9',
    destination: '/',
    statusCode: 301,
  },
];

/**
 * Short paths that leave the site.
 *
 * These are NOT legacy redirects and are deliberately a separate array: nothing
 * ever linked to them, and their destinations are third-party URLs that this
 * practice does not control.
 *
 * 302, NOT 301. A permanent redirect is cached by browsers and by Google, and
 * the destination here is a Google-generated link that the practice could in
 * principle have reissued. A 302 can be changed and take effect the same day;
 * a cached 301 to a dead link cannot.
 */
const outboundShortlinks = [
  {
    /**
     * `/review` -> the practice's Google review composer.
     *
     * The destination is BUSINESS.listing.reviewHref, written out here because
     * next.config.ts runs in the Next build's own context and importing from
     * lib/ would pull the whole copy file — and everything it imports — into
     * the config graph. Both copies are the same string and both are checked
     * by scripts/check-review-card.mjs, which `npm run lint` runs; if one is
     * edited, change the other.
     *
     * WHY A SHORT PATH EXISTS AT ALL. The printed card's QR code points
     * straight at Google, so the fast path never depends on this site. This is
     * the slow path: the thing a receptionist can say out loud and a patient
     * can type. It also means the practice can be moved to a different review
     * destination without reprinting anything that carries only the words.
     */
    source: '/review',
    destination: 'https://g.page/r/CQWT0kc358ckEBM/review',
    statusCode: 302,
    /*
     * NEVER INSTRUMENT THIS PATH. No UTM on the destination, no click
     * redirector, no analytics event, and if analytics is ever added to this
     * site, `/review` is not a conversion to be tracked. A hit here means
     * somebody who was handed a card at a psychiatric practice typed the URL;
     * the platform access log already holds an IP and a timestamp against
     * that, which is as much as should ever exist. The card was built so that
     * the practice records nothing about who was asked or who reviewed, and
     * measuring this path is how that quietly stops being true.
     */
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  /**
   * THE LIVE INTAKE FORM'S BUILD FLAG (components/sections/ContactCrisis.tsx).
   *
   * Listed here, not only read as NEXT_PUBLIC_*, because Next inlines `env` into
   * the SERVER bundle as well as the client one. ContactCrisis is a server
   * component, so this is what makes the unset flag a constant there and lets the
   * build drop the intake form from the page entirely. Both stay empty — and the
   * site renders the old form, byte for byte — until the PHI zone and its BAAs are
   * live (automation/docs: Phase 6).
   */
  env: {
    NEXT_PUBLIC_INTAKE_URL: process.env.NEXT_PUBLIC_INTAKE_URL ?? '',
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '',
  },
  images: {
    formats: ['image/webp'],
    /**
     * EVERY QUALITY THIS SITE ASKS FOR, AND NOTHING ELSE.
     *
     * `qualities` is an allow-list: once it is set, next/image serves only these
     * values and any other `quality` prop is rejected rather than silently
     * honoured. So this list is not a preference — it is a contract with the
     * call sites, and adding a `quality` anywhere without adding it here breaks
     * that image.
     *
     * Enumerated from the call sites, not guessed:
     *   75  the optimiser's own default, which is what every <Image> with no
     *       `quality` prop gets — components/Footer.tsx, ServiceBody.tsx,
     *       faq-sections.tsx, onboarding-form.tsx,
     *       feature-section-with-bento-grid.tsx, the /services cards, and
     *       PageHero whenever its caller passes no `image.quality`. It is the
     *       one that is easiest to leave out and the one that would break the
     *       most images.
     *   82  lib/content.ts, the psychiatric-evaluation hero master. Its note
     *       there records the measurement: a 2752px master being downscaled, so
     *       resampling dominates and q90 buys nothing for the extra 160 KB.
     *   88  components/sections/Hero.tsx, the homepage LCP image.
     *   90  app/services/page.tsx and the service-page video posters, where a
     *       re-encode sits on top of an already-soft 1280x720 upscale. Both
     *       notes explain why the number is higher there.
     *
     * Ascending order, so a new value is obvious to place and a duplicate is
     * obvious to spot.
     */
    qualities: [75, 82, 88, 90],
  },
  async redirects() {
    return [...legacyRedirects, ...outboundShortlinks];
  },
  /**
   * Cache the provider photos. The large portraits are lossless at the exact
   * pixels supplied (client requirement, 2026-10-19), about 1.4 MB and 0.7 MB,
   * and the profile page's portrait is its LCP image. Vercel serves public/
   * with max-age=0, so without this every visit revalidated them, including a
   * visitor who had just loaded them on the homepage.
   *
   * A day, then served stale for a week while it revalidates in the
   * background. NOT `immutable`: the filenames are not versioned, so a
   * replaced photo must still show up without renaming the file.
   */
  async headers() {
    return [
      {
        source: '/images/providers/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=604800',
          },
        ],
      },
      {
        /* The new-patient intake form linked from the lead confirmation email
           (docs/lead-crm.md). For patients who asked to be contacted, not a
           search result. Source: docs/forms/new-patient-intake.html. */
        source: '/forms/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
      {
        /* Print assets for the practice's own staff — the review card at the
           front desk, and anything that joins it. Reachable by URL so the
           office can print one from whatever device is to hand, but never a
           search result: a clinic ranking for its own "please review us" card
           would be a worse result than the pages that are meant to rank.
           Source: docs/print/. */
        source: '/print/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ];
  },
};

export default nextConfig;
