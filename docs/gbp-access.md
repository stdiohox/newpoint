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

## 2. Ask Google to switch on the Business Profile API — SUBMITTED 2026-12-19

**Nothing to do. Do not submit a second request.** Google's page is explicit: "please
submit only one request. Creating multiple cases for the same project may result in
delayed processing times."

| | |
|---|---|
| **Support case ID** | `5-0325000041923` |
| Submitted | 2026-12-19, by Koret over CDP, signed in as `newpointhealthcare@gmail.com` |
| Google's stated review time | 7–10 business days |
| Answer arrives | by email to `newpointhealthcare@gmail.com` — forward it to Koret |

### The Cloud project, which did not exist until now

This doc used to say "select the project **newpoint-marketing** (the one used for Search
Console)". There was no such project, on any account — Search Console is not a Cloud
project, so nothing had ever been created. It exists now, on the practice's own account,
because Google requires the applying email to be an owner or manager on the listing:

| | |
|---|---|
| Project name | `newpoint-marketing` |
| **Project ID** | `newpoint-marketing-518212` |
| **Project number** | `1087439500477` (this is what the application form asks for) |
| Owner | `newpointhealthcare@gmail.com` |

### APIs enabled

- **My Business Account Management API** — enabled 2026-12-19.
- **My Business Business Information API** — enabled 2026-12-19.
- **Google My Business API (v4.9)** — *cannot* be enabled yet. Its Library page fails to
  load outright; Google keeps v4.9 hidden until the allowlist request is approved. This
  is the one that carries Reviews, so it is the one the case above is really for.

### Answers given on the form

The form is not the generic contact form. It is a six-step wizard at
`https://support.google.com/business/workflow/16726127`, reached from
`https://support.google.com/business/contact/api_default` → "Application For Basic API
Access" → "Apply for Google Business Profile API access".

| Question | Answer given |
|---|---|
| Google Cloud project number | `1087439500477` |
| Company website | `https://www.newpointnp.com` |
| How did you hear about this form? | Google's Business Profile APIs documentation, Prerequisites page |
| Primary reason for seeking access | To read and reply to reviews on our own single Business Profile |
| GBP verified for 60 days? | **Yes** — see the evidence below |
| Already have an allowlisted project? | **No** |

"Verified for 60 days" was answered Yes on evidence, not assumption: Business Profile
Manager reports the location as **Verified** and the account as "100% verified", and the
listing's only rating is dated **Sep 5, 2025** — more than a year of history.

### Checking the status without asking anyone

Google: quota of 0 QPM means not approved, 300 QPM means approved.
`https://console.cloud.google.com/apis/api/mybusinessaccountmanagement.googleapis.com/quotas?project=newpoint-marketing-518212`
already reads **300 QPM** for Account Management, which is the newer v1 surface. Treat the
v4.9 Library page loading at all as the real signal that the case was approved.

### Other facts read from Business Profile Manager on 2026-12-19

- The account manages **one** business only. The Fairless Hills, PA listing that shows in
  Google's AI Overview is **not** in this account — so it is either someone else's record
  of the practice or a duplicate nobody here controls. Still unresolved.
- Store code `00334767812533621498`.
- The one rating (Katie, Sep 5 2025, no text) has **never been replied to**.
- There is **1 pending "Google update"** on the profile — a change Google wants to make
  that nobody has accepted or rejected. Worth looking at.

## 3. One-time sign-in (Koret does this, after 1 and 2)

Koret creates an OAuth client in **`newpoint-marketing-518212`**, signs in once as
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
