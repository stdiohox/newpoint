# Google Business Profile: getting access (owner steps)

Written for Samuel and Dr. Whitaker. Three things have to happen before the review
automation can run, and only the practice and Google can do the first two. Each is a
one-time step.

## 1. Listing access — ALREADY DONE, and not the way this doc first said

**Nothing to do here. Do not send a Manager invitation to `omanager167@gmail.com`.**

The practice's own `newpointhealthcare@gmail.com` holds **Owner** on the listing
(confirmed 2026-12-13, and used on 2026-12-19 to edit the profile). That is more than the
automation needs, so the Manager step this doc used to describe is redundant.

It was also pointed at the wrong account. `omanager167@gmail.com` has **no access to the
listing at all** — verified 2026-12-19, when the Business Profile panel did not render for
it. The OAuth sign-in in step 3 must therefore be done as
**`newpointhealthcare@gmail.com`**, not as omanager167, whatever this doc said before.

Listing facts worth having to hand, read from the profile on 2026-12-19:

| | |
|---|---|
| **Location id** | `5891608446372143955` |
| Profile editor | `https://www.google.com/local/business/5891608446372143955/editprofile/info?hl=en&authuser=0` |
| Owner | Funmilayo Whitaker, `newpointhealthcare@gmail.com` |
| Primary owner | "Jennifer", `jenniferarik@gmail.com` (can transfer; unrelated to API access) |

## 2. Ask Google to switch on the Business Profile API

Google keeps this API off until a business asks. Done by Samuel, from the Google account
that owns the **newpoint-marketing** Google Cloud project (the one used for Search Console).

1. Open https://console.cloud.google.com, select the project **newpoint-marketing**.
2. **APIs & Services → Library**: enable **My Business Account Management API**,
   **My Business Business Information API** and **Google My Business API**.
3. Fill in Google's access request form (search "Business Profile APIs access request" or
   go to https://developers.google.com/my-business/content/prereqs and follow "Request
   access"). Use these answers:
   - Business name: Newpoint Healthcare Services, LLC
   - Website: https://www.newpointnp.com
   - Google Cloud project: newpoint-marketing (the project id shown in the console)
   - Contact email: newpointhealthcare@gmail.com (the account that owns the listing)
   - Use case: "Single-location healthcare practice. We will read our own Google reviews
     into our staff CRM and post replies that a staff member has approved. One location,
     a few reviews a month, no resale, no third parties."
4. Google answers by email, usually within one to two weeks. Forward the answer to Koret.

## 3. One-time sign-in (Koret does this, after 1 and 2)

Koret creates an OAuth client in the same cloud project, signs in once as
**newpointhealthcare@gmail.com** — the account that actually holds the listing; signing in
as omanager167 grants access to nothing — and stores the resulting key in Trigger.dev. Google shows an "unverified app" warning during
that sign-in; that is expected for a private, single-business app and is clicked through.

After that: `GBP_OAUTH_CLIENT_ID`, `GBP_OAUTH_CLIENT_SECRET`, `GBP_OAUTH_REFRESH_TOKEN`,
`GBP_ACCOUNT_ID`, `GBP_LOCATION_ID` go into Trigger.dev production; `**/gbp/**` comes out
of `NOT_YET_LIVE` in `automation/trigger.marketing.config.ts`; deploy.

## What runs once it is live

- Every hour: new reviews are read in. Each unanswered one gets a drafted reply that
  passes the practice's reply rules (never implies the reviewer is a patient, names no
  one, repeats nothing from the review, no clinical words).
- Staff get an email and approve, edit or skip the reply at https://www.newpointnp.com/crm/reviews.
- Every 15 minutes: approved replies are posted. The rules are checked again first, and
  a reply someone already posted in Google is never overwritten.
- Nothing is ever posted without a staff decision.

---

## Before any of this is worth doing: the marketing project cannot start

Checked 2026-12-19, directly against the marketing database: **every table in the
`marketing` schema is empty** — `keywords`, `keyword_snapshots`, `geo_prompts`, `geo_runs`,
`content_backlog`, all zero — and has been since the 2026-11-10 deploy.

The cause is one missing environment variable. `ANTHROPIC_API_KEY_PUBLIC` is **required**
in `marketingEnvSchema` (`automation/src/lib/env.ts`), and
`automation/src/trigger/marketing/init.ts` validates the entire environment in
`onStartAttempt` — so a marketing task with that variable missing fails before it runs a
single line, whether or not it ever calls Anthropic. It was never set in Trigger
production. The lead CRM is unaffected: it loads `crmEnvSchema`, a different contract,
which is why leads, alerts and Joyce's calls kept working while none of the SEO/GEO side
did.

**Fix:** paste a public-org Anthropic key (`sk-ant-…`) into Trigger.dev production for
project `proj_xueejjzxufoytsmtozfo`. Five tasks then come up together:
`seo.keyword-research`, `seo.rank-tracker`, `geo.probe`, `geo.recommendations` and
`ops.geo-retention`. The GBP tasks still wait on the Google approval above.

Until that key exists, Business Profile API access buys nothing: `gbp.sync` and the reply
drafter would fail on the same check.
