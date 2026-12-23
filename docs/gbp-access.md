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
- The one rating (Katie, Sep 5 2025, no text) — **REPLIED 2026-12-21**, and this line used
  to say it never had been. Read from the listing on 2026-12-23: Katie is a Local Guide
  with 15 reviews and 10 photos, the rating is **five stars**, and the owner reply reads
  "Thank you for the five stars. We appreciate you taking the time to leave a rating."
  That reply is within the card's own rules — it names nobody, repeats nothing, says
  nothing clinical, and does not imply the reviewer was ever a patient. **Do not reply
  again**; the profile allows one owner reply per review and a second attempt edits the
  first.
- **THE "GOOGLE UPDATE" IS AN ACCESSIBILITY CLAIM, AND IT NEEDS THE PRACTICE TO ANSWER IT.**
  Opened 2026-12-23. Google did not propose this and then wait — it has **already applied
  it** to the live listing, and the banner ("Your attributes were updated by Google") only
  offers an OK that dismisses the notice. Under Accessibility:

  | | |
  |---|---|
  | PREVIOUS | wheelchair accessible seating, wheelchair accessible restroom |
  | **CURRENT** | those two, **plus wheelchair accessible entrance, plus wheelchair accessible parking lot** |

  The two new ones are inferences Google made about a suite in a multi-tenant office
  building. Nobody at the practice confirmed either, and this repo holds no evidence for
  them. That puts them in the same class as the street address and the opening hours:
  a verifiable fact about the premises, published in the practice's name, which this file
  and CLAUDE.md both say is never to be asserted on an inference. The failure here is
  concrete rather than theoretical — a wheelchair user can choose this practice **because**
  Google promises an accessible entrance and accessible parking, travel to Lawrence
  Township, and find neither. It is also a public accessibility representation by a
  healthcare provider.

  **OK was deliberately not clicked, and the attributes were deliberately not edited.**
  Both are the practice's call, not Koret's.

  **IT IS ONE QUESTION, NOT TWO.** Researched 2026-12-23 before troubling anyone with it:

  - **Parking — do not ask.** A ~13,000 sq ft multi-tenant medical building in New Jersey
    has marked accessible spaces: the Barrier Free Subcode of the NJ Uniform Construction
    Code requires them, and any re-striping or tenant fit-out since 1993 triggers it.
    Near-certainly true and low consequence. Treat this attribute as correct.
  - **Entrance — ask, and ask it about the suite rather than the building.** The reason is
    specific to this address. 6 Colonial Lake Drive was **built in 1978**, so it predates
    the ADA and gets no compliance from its construction date; it has **at least two
    floors** (Suite G is marketed as a 2nd-floor unit); and **no public source — broker
    listings or the parcel record — mentions an elevator**. Newpoint is Suite D. If Suite D
    is upstairs with no lift, "wheelchair accessible entrance" is wrong FOR THIS PRACTICE
    even though the building's own front door may be perfectly level, and that is the worst
    version of this error because it reads as true.

  So the question for Dr. Whitaker is: **is there step-free access from the car park all
  the way into Suite D?** Anyone who works there answers it in five seconds.

  **"Switch them off to be safe" IS NOT THE SAFE DEFAULT, and do not treat it as one.** If
  the suite is genuinely step-free, hiding that stops a wheelchair user from knowing they
  would be fine. A false negative is also a harm, just a quieter one. Get the answer;
  do not guess in either direction.

  Yes → dismiss the banner, change nothing. No → turn the entrance attribute off in
  Business information → More → Accessibility before anyone relies on it.
  Screenshot of the banner as it stood: `~/Downloads/newpoint-gbp-accessibility-2026-12-23.png`.

## Why Pennsylvania surfaces this practice, and why it is hurting New Jersey

Read from the **NPPES registry itself** on 2026-12-23 (`https://npiregistry.cms.hhs.gov/api/?number=1922750736&version=2.1`),
not from a directory that copies it.

| NPI 1922750736 — NEWPOINT HEALTHCARE SERVICES, LLC | |
|---|---|
| Status | Active |
| Enumerated | 2022-01-23 |
| **Last updated** | **2022-01-23 — never touched since** |
| Authorized official | FUNMILAYO WHITAKER, PMHNP |
| **Practice location** | **225 Lincoln Hwy Ste 176, Fairless Hills, PA 19030-1103 · (215) 526-4153** |
| Mailing | PO Box 761, Langhorne, PA 19047 |
| Taxonomy | Nurse Practitioner, Psych/Mental Health (primary) — **no state, no licence number recorded** |

**THE FEDERAL RECORD PLACES THIS PRACTICE IN PENNSYLVANIA AND DOES NOT MENTION NEW JERSEY
AT ALL.** That is the answer to "why does Newpoint come up in Pennsylvania searches". It is
not the website and not the Google listing — it is NPPES. Healthcare directories ingest
NPPES wholesale, which is why MapQuest, Yellow Pages, npifinder, datalabs and stedi all
publish Fairless Hills against the practice's own number: they are not independent
sources, they are one source repeated.

**It is also working against everything done on 19–21 December.** Local ranking leans hard
on NAP consistency, and the practice currently presents two of everything:

| | Address | Phone |
|---|---|---|
| Site, GBP, JSON-LD | 6 Colonial Lake Dr, Suite D, Lawrence Township, **NJ** 08648 | (609) 527-9438 |
| NPPES → every directory | 225 Lincoln Hwy Ste 176, Fairless Hills, **PA** 19030 | (215) 526-4153 |

Publishing the confirmed street address, the hours and the listing CID was all aimed at
removing Google's doubt about where this business is. A stale federal record is putting
that doubt back from the outside, at a scale the site cannot outvote.

**What this is NOT: evidence of a Pennsylvania clinic.** 225 Lincoln Hwy is a ~101-acre
multi-tenant campus letting units from 110 sq ft; the mailing address is a PO Box in
Langhorne; the record has not been edited since the LLC was enumerated in January 2022;
and there is no Google listing at the address. It reads as a formation-era administrative
address, not a place that sees patients. Do not treat it as a second location.

**THE ASK, AND IT IS THE HIGHEST-VALUE ONE OUTSTANDING.** Dr. Whitaker is the authorized
official, so only she can change it. NPPES is free, and the edit takes about fifteen
minutes through the I&A / NPPES portal:

1. Does Fairless Hills still see patients? If no — set the practice location to the
   Lawrence Township address and phone. That single edit propagates to the directories
   that currently disagree with the site, and it is the cheapest local-SEO win available.
   If yes — keep it, and it becomes a real second location with its own listing, which is
   a different and larger piece of work.
2. Either way, add the licence number and state to the taxonomy; both are blank.

Until that record is corrected, every Pennsylvania signal this repo builds is competing
with a federal record that points somewhere else.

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

## Why the marketing project produced nothing for six weeks

Checked 2026-12-19, directly against the marketing database: **every table in the
`marketing` schema is empty** — `keywords`, `keyword_snapshots`, `geo_prompts`, `geo_runs`,
`content_backlog`, all zero — and has been since the 2026-11-10 deploy.

The cause was one missing environment variable, and the blast radius was the schema's
fault rather than the variable's. `ANTHROPIC_API_KEY_PUBLIC` was **required** in
`marketingEnvSchema` (`automation/src/lib/env.ts`), and
`automation/src/trigger/marketing/init.ts` validates the entire environment in
`onStartAttempt` — so a marketing task with that variable missing failed before it ran a
single line, whether or not it ever calls Anthropic. It was never set in Trigger
production. The lead CRM is unaffected: it loads `crmEnvSchema`, a different contract,
which is why leads, alerts and Joyce's calls kept working while none of the SEO/GEO side
did.

**Fixed in the repo, 2026-12-21.** The key is now `.optional()` at load, and the two tasks
that never call a model — `seo.rank-tracker` and `ops.geo-retention` — run with no key at
all. The tasks that do reason call `llmEnv()` at the point of use and fail by name, one
task at a time, the way `gbpEnv()` already did. `runtime.ts` builds the
Anthropic client lazily, so nothing is constructed for a task that never reasons.

**Still needs doing by hand:** paste a public-org Anthropic key (`sk-ant-…`) into
Trigger.dev production for project `proj_xueejjzxufoytsmtozfo` and redeploy. Without it
`seo.keyword-research`, `geo.probe` and `geo.recommendations` stay down, and so do
`gbp.sync` and the reply drafter when Google approves.

### SwitchRouter was tested as a replacement, and rejected

Asked on 2026-12-21 whether the Koret SwitchRouter key could stand in for Anthropic here.
Tested live against `https://api.switchrouter.dev/v1` with neutral prompts only — no
client data was sent. Findings, so nobody re-litigates this:

- **It has web search, but not the kind this measures.** Corrected on 2026-12-21 after a
  first pass got this wrong: a plain request answers `NO_WEB_ACCESS`, but the `:online`
  model suffix and the `plugins: [{"id":"web"}]` form both work and come back with real
  `url_citation` annotations. The catch is the mechanism. The gateway runs the search
  itself and pastes the snippets in as context; asked point blank, the model replies that
  the results "were placed in my prompt as context before I saw anything" and that it made
  no tool call. Anthropic's own `web_search_20260209` server tool is still refused
  ("tools[0] must be a function tool definition").
  That difference is the entire point of `geo.probe`. It measures whether **Claude's own
  grounded answer** names this practice, because that is what a prospective patient asking
  Claude actually sees. Run through `:online` it would measure whether the gateway's
  retriever surfaces the practice instead — a real number, but the answer to a question
  nobody asked. So `geo.probe` stays on Anthropic, and the key is needed regardless.
- `output_config` and `betas` both return **400 "not supported"** — no effort control and
  no server-side fallback. Dropping `effort` silently *inverts* this repo's §5 routing:
  Sonnet 5.5 defaults to `high` where the policy sets `medium`, Opus 5.5 to `medium` where
  the policy sets `high`.
- The OpenAI response shape has no `stop_reason: "refusal"`, so a model declining a task
  arrives as `invalid_output`. This costs diagnosis rather than safety: the drafter fails
  closed on either, and the gates that actually stop a disclosure — the crisis check, the
  reply validator, the staff approval gate and the poster's re-check before the PUT — are
  all deterministic and involve no model. But a policy decline would then look like a
  parsing bug, on the one path that publishes text in the practice's name.
- `response_format: {type: "json_schema", strict: true}` does work and is genuinely
  enforced, which is the one thing in its favour.
- The workload does not justify the swap: `seo.keyword-research` (`0 5 2 * *`) and
  `geo.recommendations` (`0 8 4 * *`) are **two LLM calls a month**, plus the gated
  drafter. `seo.rank-tracker` uses no model at all.

Also: SwitchRouter's upstream for many models is OpenRouter, which fans a request out to
an unbounded set of inference providers under terms Newpoint has never reviewed, and whose
retention and training posture is not recorded anywhere.

That rules it out for this zone, not only for the PHI zone — because the marketing zone
does carry one sensitive payload. `gbp.reply-drafter` sends the **raw text of a patient's
Google review** to the model (`replyUser`, `automation/src/prompts/gbp.ts`). A real review
of a psychiatric practice routinely contains self-disclosed clinical detail. The text is
public and the prompt omits the author's name, so sending it is not a disclosure *by the
practice* — but "fine for marketing" is the wrong frame for that one call, and it is the
call a gateway would be used for.

---

## What does not wait for Google: asking for reviews

Added 2026-12-21. Everything above is blocked on Google's queue or on a key only
Samuel can paste. This is not.

The profile has **one** rating — five stars, September 2025, no text — and it is now
answered. Review count and recency move a Local Pack result more than anything else
this repo can change, so the practice needs a way to ask.

**Print `public/print/review-card.pdf` and put the cards on the front desk.**
`newpointnp.com/print/review-card.pdf` reaches it from any device; it is `noindex`.
Two cards to a Letter sheet, cut along the dashed line. The source is
`docs/print/review-card.html`, and the long comment at the top of that file records
every constraint the copy has to meet — read it before changing a word.

**Why a card, and not a text message or an email.** Writing to patients to ask for a
review would mean holding a list of people who attend a psychiatric practice and
sending them mail about it. A card on the counter is picked up by whoever wants one:
the practice records nothing about who was asked, who scanned or who reviewed, and
nothing leaves the building that ties a named person to this practice. Do not turn
this into a campaign without a signed BAA and a decision made above this repo.

**The cards do not go out alone.** Print
`public/print/review-card-staff-note.pdf` with them and put it where the front desk
will see it. The card's whole safety argument is "a stack on the counter, whoever
wants one takes one" — and that is a procedure, not a property of the card. The same
card handed over by the clinician who writes the prescriptions is a request from the
prescriber; the same card offered only to patients who seemed pleased is review
gating. The note says so, in the words staff need: leave them on the counter, never
hand one over, never in a consultation room, never selectively, never with anything
offered in return, and never write down who took one.

**Replies are the part that is still manual, and it is the part that can disclose.**
A reply is written by the practice and is public forever, and a reply can reveal that
the reviewer is a patient even when their review does not — "thank you for trusting
us with your care" is the classic version. `automation/` already contains a drafter
that enforces seven rules, a check that routes any review mentioning self-harm to the
clinical lead instead of answering it, and a staff approval step at `/crm/reviews`.
None of it is deployed: `gbp` is still in `NOT_YET_LIVE` and the marketing zone has
never run (see the section below). Until it is, the seven rules are printed in plain
English on page two of the staff note, and they are the only thing in front of
whoever types a reply into Google. **Do not put the cards out without that page.**

**The link.** `https://g.page/r/CQWT0kc358ckEBM/review`, which Google generates under
"Ask for reviews" in the profile. It is written in three places — `BUSINESS.listing`
in `lib/content.ts`, the `/review` redirect in `next.config.ts`, and the QR payload
recorded in the card's HTML — and `scripts/check-review-card.mjs` fails the lint if
they drift. The QR code points at Google directly so a scan never depends on this
site; `newpointnp.com/review` is printed as words and 302s to the same place.

**The place record.** The listing's CID is `2650341130345026309`. This is NOT the id
in the profile editor's own URL — that one is an internal location id, and
`maps?cid=<that>` resolves to nothing. The CID was decoded from the review link and
checked by loading `https://www.google.com/maps?cid=2650341130345026309` and
confirming the page came back as "NewPoint Healthcare Services, LLC". It is now what
the site's `hasMap` and `sameAs` point at.

**Still outstanding on the profile**, none of which needs the API:

- **Photos.** The strongest conversion lever on a listing, and there are none. These
  have to be real pictures of the suite, the waiting area and the entrance; a phone
  camera is fine. Nothing generated or stock may go on a real clinic's listing.
- **"Located in: Burnswick Village Apartments."** Not editable — there is no such
  field in the profile editor; Google derives it. It needs a Maps "Suggest an edit"
  or a Business Profile support case.
- **The map pin** sits on the building, not on Suite D. Ask the practice to move it
  to the door they want patients at.
- **Fairless Hills, PA (225 Lincoln Hwy #176)**, which Google's AI Overview cites for
  this business. The owner account manages exactly one listing, so whatever that is,
  it is not under the practice's control. If it is a duplicate it is a suspension
  risk and should be reported.
