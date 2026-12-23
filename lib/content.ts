/**
 * All site copy in one place.
 *
 * SOURCING RULE (per CLAUDE.md): marketing, service, and bio copy is generated
 * from /research. Verifiable regulated facts are never invented. Anything not
 * confirmed in /research is listed in `OPEN_CLIENT_ITEMS` below and marked at
 * its point of use with a `CLIENT:` comment.
 *
 * SERVER ONLY, AND IT MATTERS. Nothing under a `'use client'` directive may
 * import from this file: a client component's import graph is shipped to the
 * browser, so one import here puts every bio, FAQ answer and payer name into a
 * public JS chunk. The three constants a client component legitimately needs —
 * the nav, the CTA and the practice name — live in `lib/nav.ts`, which imports
 * nothing. See the note at the top of that file.
 */

import { BRAND } from './nav';

/**
 * Re-exported so the server components that already read these from here keep
 * working. `lib/nav.ts` is the definition; this is an alias, not a copy.
 */
export { NAV, CTA, CONTACT_AND_FAQ, PENNSYLVANIA_LINK } from './nav';

/**
 * HOW AND WHERE CARE IS DELIVERED, IN THE CLIENT'S OWN WORDS. Confirmed
 * 2026-10-02, and it is the one sentence every practice-level surface uses.
 * The call sites, as of 2026-10-03: FOOTER.modality; the closing CTA band's
 * meta row (the PILL takes DELIVERY_SHORT below, so the band says it once);
 * CONTACT_PAGE.intro and .areaNote; the appointment form; the assessment
 * page's modality label; the "Where do you practice?" and "Can the assessment
 * be done by telehealth?" FAQ answers, which ship it into FAQPage JSON-LD;
 * the /services hero; the /new-patients expectation; both JSON-LD
 * descriptions; and the provider pages' standfirst.
 *
 * IT SUPERSEDES THE CARE-MODALITY RULE IT BREAKS, WHICH IS WHY IT IS ONE
 * CONSTANT AND NOT A STRING COPIED EIGHT TIMES. Until today CLAUDE.md required
 * in-person care to be stated WITHOUT a state, because the only place-level
 * evidence in /research is one New Jersey township and a Pennsylvania reader
 * could otherwise set off for an office nobody had confirmed. This sentence
 * attaches both states to both modes. The client decided that, in writing, on
 * 2026-10-02; the rule in CLAUDE.md is rewritten to record it rather than left
 * to contradict the site. A future reviewer who flags "in person" next to two
 * state names is reading a rule that has been superseded — point them here.
 *
 * NO FULL STOP. It renders as a standalone line in most places (a pill, a meta
 * row, a modality label) and as a sentence in a few, where the call site adds
 * the period. Editing it changes nine surfaces at once, which is the point.
 */
export const DELIVERY_LINE = 'In person or telehealth services across New Jersey and Pennsylvania';

/**
 * THE SHORT FORM, for a slot too small for the sentence: today that is the
 * closing CTA band's pill, which sits about 300px above the meta row carrying
 * the full line. Both held the long version for a day and printed the same 66
 * characters twice in one block.
 *
 * IT IS HERE, NOT HARDCODED IN THE COMPONENT, so the two cannot drift apart.
 * If the client ever narrows the delivery claim, both strings are in front of
 * whoever changes it — a literal in PageCta would have gone on asserting both
 * modes on six routes with nothing to catch it.
 *
 * MODE ONLY, NO STATES, and that is the division of labour: the pill says what
 * kind of care, the meta row under the buttons says that and where.
 */
export const DELIVERY_SHORT = 'In person or by telehealth';

/**
 * The Google place record's CID. Used twice — the Maps link and the listing
 * block — so it is named once. See `BUSINESS.listing` for where it came from.
 */
const GOOGLE_LISTING_CID = '2650341130345026309';

export const BUSINESS = {
  /**
   * Canonical name per CLAUDE.md, defined in lib/nav.ts because the navbar
   * needs it without needing the rest of this file. The live site spells it
   * four different ways.
   * CLIENT: confirm exact legal name from the LLC formation documents,
   * "Newpoint" (one word) vs "New Point" (two words), before any GBP or citation work.
   */
  legalName: BRAND.legal,
  shortName: BRAND.short,
  tagline: 'Your Health is our Priority',
  domain: 'https://www.newpointnp.com',

  // Confirmed in /research/business-nap.md
  phonePrimary: '(609) 527-9438',
  phonePrimaryHref: '+16095279438',
  phoneAlt: ['(215) 526-4153', '(215) 987-2847'],
  // Corrected by the client, 2026-11-02 (was (609) 527-9437, from the crawl).
  fax: '(609) 527-0937',

  /**
   * No practice-wide inbox exists; only the two named provider addresses.
   * CLIENT: supply a general inbox (info@ or contact@) for the contact form.
   */
  emails: {
    whitaker: 'fwhitaker@newpointnp.com',
    ofoegbu: 'aofoegbu@newpointnp.com',
  },

  /**
   * THE STREET ADDRESS, CONFIRMED 2026-12-19 — the longest-running open item in
   * this file is closed.
   *
   * What closed it: the practice's OWN Google Business Profile, which Newpoint
   * manages ("You manage this Business Profile", verified, screenshot 2026-12-19),
   * publishes `6 Colonial Lake Dr Ste D, Lawrence Township, NJ 08648` beside the
   * phone number already in `phonePrimary` and the domain already in `domain`.
   * That is the practice publishing its own address, which is exactly the
   * written confirmation OPEN_CLIENT_ITEMS asked for — not a third-party
   * directory and not an inference. It agrees with the three directories in
   * /research/provider-directories.md (Grow Therapy, Headway, U.S. News) down to
   * the suite.
   *
   * SO THE "never synthesise an address" RULE IS NOT BEING BENT. Nothing here is
   * derived; every field is read off the practice's own listing.
   *
   * WHY IT MATTERS ENOUGH TO SHIP THE SAME DAY: `MedicalClinic` is a
   * `LocalBusiness` subtype, the site claims in-person care on every page, and
   * Google will not seriously consider a Local Pack or Maps result whose website
   * does not corroborate the listing's name, address and phone. The listing and
   * the site have been disagreeing by omission for months.
   *
   * SPELLED OUT, NOT ABBREVIATED. Google renders its own listing as "Dr"/"Ste";
   * the site writes "Drive"/"Suite" because that is how the directories write it
   * and how a patient reads it. Google normalises the two, so NAP consistency is
   * not spent on it — but the ORDER, the suite and the ZIP must never drift.
   *
   * `mapsHref` IS NOW THE LISTING'S OWN PLACE URL, resolved 2026-12-21 from the
   * owner account; the note on the field itself says how. It used to be a plain
   * Maps SEARCH on the address string, which could land a patient at a
   * neighbour's door in the same multi-tenant building.
   *
   * COORDINATES ARE STILL NOT PUBLISHED, and that costs nothing. The place
   * record carries a latitude and longitude, but Google geocodes the postal
   * address and uses the listing's own pin for proximity, so schema.org `geo`
   * is not a ranking lever and publishing it would not move the pin a patient
   * is actually sent to. The pin sits on the building rather than on Suite D;
   * that is a job on the listing, and it is in OPEN_CLIENT_ITEMS.
   *
   * NEVER WRITE THE STREET AS "Dr." WITH A PERIOD. `assertTitlesQualified()`
   * walks this whole object looking for `/\bDr\.\s/`, because the clinician
   * title rule says "Dr." may only appear beside the credentials or the words
   * "nurse practitioner". "6 Colonial Lake Dr. Ste D" would fail the build with
   * a clinician-title error that says nothing about addresses. Spelling it out
   * was already the house style; it is now also a build constraint.
   */
  address: {
    street: '6 Colonial Lake Drive',
    suite: 'Suite D',
    locality: 'Lawrence Township',
    region: 'NJ',
    postalCode: '08648',
    country: 'US',
    /** One line, for the footer and anywhere a single string is wanted. */
    oneLine: '6 Colonial Lake Drive, Suite D, Lawrence Township, NJ 08648',
    /**
     * THE LISTING'S OWN PLACE URL, not a search string. `?cid=` is Google's
     * canonical, permanent handle for one place record; it resolves to this
     * practice and to nothing else.
     *
     * This replaced a Maps SEARCH on the address string, which an earlier note
     * on this block flagged as provisional and asked be swapped out "once
     * someone with the Owner login copies it". That happened on 2026-12-21:
     * see `listing` below for where the id came from and how it was checked.
     * The old search string could resolve to a neighbour in the same
     * multi-tenant building, which on a clinic page is a patient at the wrong
     * door.
     *
     * STABLE, NOT ETERNAL. A CID lasts as long as the place record does. If
     * Google ever merges this listing with a duplicate, the surviving record
     * has a different CID and this link would 404 or land on the wrong place.
     * Re-check it whenever the listing is merged, moved or re-verified.
     */
    mapsHref: `https://www.google.com/maps?cid=${GOOGLE_LISTING_CID}`,
  },

  /**
   * THE PRACTICE'S GOOGLE BUSINESS PROFILE, as handles rather than as copy.
   *
   * `cid` IS THE PLACE RECORD'S OWN ID, and it is NOT the id in the
   * Business Profile editor's own URL. Those are different numbers: the
   * editor's `/l/<id>` is an internal location id and `maps?cid=<that>`
   * resolves to nothing. This value was read out of the review link that
   * Google itself generates under "Ask for reviews" (decoded: the link is a
   * base64url protobuf whose fixed64 field 1 is the CID), then checked by
   * loading `maps?cid=` and confirming the page that came back was titled
   * "NewPoint Healthcare Services, LLC". Both steps were done signed in as the
   * owner account on 2026-12-21.
   *
   * `reviewHref` IS GOOGLE'S OWN LINK, COPIED, NOT CONSTRUCTED. It is the
   * string in the "Get more reviews" panel of the profile. It opens the write
   * review composer directly, which is two taps fewer than sending someone to
   * the listing — and on a card at a front desk, two taps is most of the drop
   * off. Do not hand-edit it: the trailing segment encodes which action Google
   * opens, and the neighbouring value in the same page markup (`...EAI`) opens
   * the listing instead of the composer.
   *
   * WHY ANY OF THIS IS IN THE REPO. The listing had one rating, from September
   * 2025, when this was added. Review count and recency move a Local Pack
   * result more than anything else the site can change, and unlike the rest of
   * the Business Profile work it needs no API approval to start.
   */
  listing: {
    cid: GOOGLE_LISTING_CID,
    /**
     * DO NOT PASTE THIS INTO `PHI_GOOGLE_REVIEW_URL`. That variable is the one
     * thing still holding back the PHI zone's patient-targeted review-request
     * path — `phi.review_requests`, `reviews.request-review` and the
     * `review_request` SMS template are all written and waiting on it, and the
     * automation README says in as many words that without the link no review
     * text goes out. Having the URL in this file does not make that decision;
     * it is a separate one, with its own preconditions: signed BAAs, the
     * consent kind recorded per patient, and the exclusions in
     * `automation/src/domain/eligibility/review-eligibility.ts` (adults only,
     * no crisis in the last 90 days, the treating clinician's 24-hour veto, a
     * 12-month cap). This constant exists for a printed card and for the
     * `/review` redirect, neither of which knows who anybody is.
     */
    reviewHref: 'https://g.page/r/CQWT0kc358ckEBM/review',
    /**
     * The spoken and printed form. `/review` on the site 302s to `reviewHref`
     * (next.config.ts). A patient can be told it out loud or type it off a
     * card; the QR code goes straight to Google so the common path never
     * depends on this site being up.
     */
    shortPath: '/review',
  },

  /**
   * HOURS OF OPERATION, CONFIRMED BY THE CLIENT 2026-12-19 (Samuel, in writing).
   * Monday to Friday 9am-5pm; Saturday 10am-2pm BY APPOINTMENT ONLY; Sunday closed.
   *
   * This replaced what the Google listing had been publishing, which was wrong in
   * both directions: it showed Tuesday, Wednesday and Thursday as CLOSED, and it
   * showed Monday ending at 4pm and Saturday at 4pm. The listing was corrected the
   * same day and the site follows it, so the two agree — which is the whole point
   * of carrying hours at all. If one changes, change both, in that order.
   *
   * `appointmentOnly` IS A SEPARATE FIELD, NOT PART OF THE TIME STRING, because it
   * is a different kind of claim and it applies to SATURDAY ONLY. The client said
   * "by appointment only" of Saturday and said nothing of the weekdays, so nothing
   * here may imply the weekdays are appointment-only or that they are not. Google
   * Business Profile has no per-day appointment flag, so on the listing this lives
   * in the description instead.
   *
   * `spec` IS 24-HOUR AND SEPARATE FROM `display` on purpose. schema.org wants
   * ISO-ish "09:00"; a patient wants "9:00 AM". Deriving one from the other would
   * put a parser between the client's instruction and what Google reads.
   *
   * SUNDAY IS WRITTEN AS opens 00:00 / closes 00:00, WHICH IS GOOGLE'S DOCUMENTED
   * FORM for a closed day ("To show a business is closed all day, set both opens
   * and closes properties to 00:00" — Google's local business structured data
   * reference). Omitting the day validates too, and that is what this first
   * shipped as, but the explicit pair is what Google asks for and it says
   * "closed on Sunday" rather than "Sunday was not mentioned". seo-specialist,
   * 2026-12-19.
   */
  hours: {
    /* TYPED, NOT INFERRED. Under `as const` an array of object literals becomes
       a union of three exact shapes, and `row.appointmentOnly` then fails to
       compile at every call site because two of the three members do not have
       the key. One shared row type is the fix; the alternative is writing
       `appointmentOnly: false` on days where the idea does not apply. */
    display: [
      { days: 'Monday to Friday', time: '9:00 AM to 5:00 PM' },
      { days: 'Saturday', time: '10:00 AM to 2:00 PM', appointmentOnly: true },
      { days: 'Sunday', time: 'Closed' },
    ] as ReadonlyArray<{
      readonly days: string;
      readonly time: string;
      readonly appointmentOnly?: boolean;
    }>,
    spec: [
      {
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '17:00',
      },
      { days: ['Saturday'], opens: '10:00', closes: '14:00' },
      /* Sunday, closed, written the way Google documents it. */
      { days: ['Sunday'], opens: '00:00', closes: '00:00' },
    ],
    appointmentOnlyNote: 'Saturday visits are by appointment only.',
  },

  /**
   * In-person care IS confirmed by the client (see CLAUDE.md, "Care modality").
   * The street address is now confirmed too (above). What is still open is WHICH
   * STATES in-person care covers — the Morrisville, PA signal is one platform,
   * one provider — so the service area stays stated as a service area, and the
   * one confirmed office is stated as an address. They are different claims and
   * the site makes both, separately.
   */
  serviceArea: ['New Jersey', 'Pennsylvania'],
  serviceAreaNote: 'Lawrence Township, New Jersey',
  /** The town alone. schema.org's City node takes the state via containedInPlace. */
  serviceAreaTown: 'Lawrence Township',
} as const;

export const HERO = {
  /**
   * "Mental and behavioral care", not "Psychiatric care" — the owners' wording,
   * 2026-09-29. It widens the door: a lot of people who would never search for
   * a psychiatrist will search for mental health help, and "behavioral health"
   * is the term their insurer uses on the benefit they are trying to spend.
   *
   * WHAT THIS COSTS, stated honestly: "psychiatric" is now in no heading on the
   * homepage at all. It was in the H1 and it is not in any H2 — checked against
   * the rendered page, not assumed. What still carries it is the title tag
   * ("Psychiatric Nurse Practitioners in NJ and PA"), `subtext` immediately
   * below, and WHAT_WE_TREAT.body's opening sentence.
   *
   * That is judged acceptable rather than ideal, and it is the owners' call.
   * If the term needs a heading back, the honest place is an H2 — NOT this
   * headline, which they specified. Watch Search Console after launch for
   * Google rewriting the homepage title toward the H1, which it does when the
   * two diverge this much.
   */
  headline: 'Mental and behavioral care across New Jersey and Pennsylvania',
  /**
   * The same headline, broken into two lines. The literal \n is the split point
   * for the hero's per-character entrance animation. No wording differs from
   * `headline` above.
   *
   * THE \n DOES NOT CONTROL THE RENDERED LINE COUNT, and never did. The copy
   * occupies one half of a two-column grid at lg — about 656px at 1440 — and
   * xl:text-7xl overruns that well before either of these lines ends, so both
   * wrap again on their own. Measured at 1440: the old "Psychiatric care
   * across / New Jersey and Pennsylvania" rendered as four lines, and this
   * longer headline renders as five. That is the design as it shipped, not a
   * regression introduced with the new wording.
   *
   * So treat the \n as what AnimatedHeading actually uses it for: the boundary
   * that restarts the character stagger. Re-splitting it does not change the
   * rag. Changing the rag means changing the type scale or the column, and
   * neither has been asked for.
   */
  headlineLines: 'Mental and behavioral care across\nNew Jersey and Pennsylvania',
  /**
   * CLIENT WORDING, 2026-10-19. "Remove (and telehealth), insert (and
   * behavioral health management from two doctorate-prepared psychiatric and
   * family nurse practitioners serving…)". The "serving New Jersey and
   * Pennsylvania" tail is dropped here only because the headline directly above
   * already says it; the link-preview description in app/layout.tsx carries the
   * full sentence. "We see patients in person and also by telehealth" is the
   * client's own sentence too: telehealth is a delivery mode, stated as one.
   *
   * CLIENT INSTRUCTION, 2026-10-22: "behavioral health management" is replaced
   * by "weight management" here, in `tag`, and in the layout and /services
   * descriptions that carry the same sentence.
   *
   * CLIENT INSTRUCTION, 2026-11-02: "weight management" is replaced by
   * "wellness services" in the same places. The weight-management service
   * page itself was not renamed.
   */
  subtext:
    'Psychiatric evaluation, medication management, and wellness services from two doctorate-prepared psychiatric and family nurse practitioners. We see patients in person and also by telehealth.',
  /**
   * The service names for the hero's glass tag, word-for-word as `subtext`
   * already names them. No new service is claimed here. Telehealth left the
   * tag on 2026-10-19 with the telehealth service page: it is a delivery mode,
   * which `subtext` states, not a service.
   */
  tag: 'Assessment. Medication management and Wellness services.',
} as const;

/**
 * Compact practice facts. Adapted from Grove AI's proof-point formula, with the
 * big-number treatment and small-caps labels deliberately removed. See
 * references/disposition.md for the reasoning.
 *
 * Every line restates something already confirmed in /research/people-trust.md.
 * No figure is invented and no certifying body is named, because none is stated
 * anywhere in the source material.
 */
export const PRACTICE_FACTS = [
  { fact: 'Two providers', detail: 'Both hold a Doctor of Nursing Practice' },
  { fact: 'Dual board-certified', detail: 'PMHNP-BC and FNP-BC, both providers' },
  { fact: 'Two states', detail: 'Licensed in New Jersey and Pennsylvania' },
] as const;

/**
 * Accepted plans, grouped by where they apply. Source of truth for the flat
 * `INSURANCE.payers` below, which is derived from it.
 *
 * WHY GROUPED: the list used to be seven flat names with NOT ONE Pennsylvania
 * plan among them, on a site that sells care in two states. A Pennsylvania
 * visitor with Highmark scanned it, saw nothing from their state, and had no
 * way to tell "not listed" from "not covered". That is the single biggest
 * conversion problem this page had.
 *
 * WHERE THE NEW NAMES COME FROM, and the caveat that governs all of them:
 * research/provider-directories.md, captured 2026-09-29. Those lists are the
 * plans GROW THERAPY and HEADWAY are contracted with for these providers — a
 * patient who books through a marketplace is billed by the marketplace. That is
 * not automatically the same as Newpoint accepting a plan directly, which is
 * why only names corroborated across BOTH platforms were taken, and why every
 * one of them is flagged in OPEN_CLIENT_ITEMS for the practice to confirm
 * before launch.
 *
 * Previously excluded, now listed at the client's instruction (2026-10-01):
 * - Blue Cross Blue Shield of Massachusetts. The note here read "a Headway
 *   national-network artifact", because Massachusetts is not a state this
 *   practice serves. The client asked for it by name from Dr. Whitaker's
 *   Headway profile, so it ships under `review` rather than being dropped, and
 *   it sits under "Other plans" because its name states a state the practice
 *   does not serve.
 * Still excluded:
 * - UPMC, Amerihealth, Humana, Braven, Surest, Centivo, AvMed and the long tail
 *   of Aetna and UnitedHealthcare sub-plans. All Grow-only, i.e. one
 *   marketplace's network and nothing else, and none of them was asked for.
 *
 * "Accept", never "in network", throughout — see `heading` below.
 *
 * ---
 *
 * TWO FIELDS GATE A PAYER, AND THEY GATE DIFFERENT SURFACES. This was one
 * field until 2026-10-01; the second exists because the client asked for the
 * gated candidates to be published while they are still being confirmed.
 *
 * `confirmed`
 *   true  = the practice's own, from research/business-nap.md. Rendered on the
 *           insurance page, on the homepage card and its "and N more" count,
 *           and emitted in the JSON-LD.
 *   false = not confirmed by the practice. Never reaches `INSURANCE.payers`,
 *           so never reaches the homepage card or the schema.
 *
 * `review`
 *   A CLIENT-REVIEW note. Set on a payer the CLIENT asked to publish before
 *   the practice has confirmed it. It renders the name ON THE INSURANCE PAGE
 *   ONLY — `INSURANCE.payers` still derives from `confirmed` alone, so the
 *   homepage card, its count and the JSON-LD are untouched by it. The note
 *   says where the name came from and what has to be confirmed.
 *
 * So the page may now show a name the schema does not assert. That asymmetry
 * is deliberate and it is the narrowest way to honour the instruction: the
 * page is where the plan list is read and where the "ask us and we will check
 * your coverage" sentence sits beside it; the schema is a machine claim about
 * the business that nobody has confirmed yet.
 *
 * A name with NEITHER flag is still invisible everywhere, which is what the
 * original gate was for. When the practice confirms one, set `confirmed: true`
 * and delete its `review` note: the card, the count and the schema pick it up
 * at once. Deleting the entry instead throws away the sourcing notes and the
 * reason it was a candidate, so flip, do not delete.
 */
type Payer = {
  readonly name: string;
  readonly confirmed: boolean;
  /** CLIENT-REVIEW note. Publishes the name on /insurance only. See above. */
  readonly review?: string;
};

/**
 * The note every plan added on 2026-10-01 carries, dictated by the client.
 *
 * ONE CONSTANT, NOT NINE COPIES, so it cannot drift between entries and so a
 * grep for it returns the whole set. The source is Dr. Whitaker's Headway
 * profile: https://care.headway.co/providers/funmilayo-whitaker-2
 */
const HEADWAY_WHITAKER_REVIEW =
  "CLIENT-REVIEW: Listed on Dr. Whitaker's Headway profile; confirm practice-wide and for Dr. Ofoegbu.";

const PAYER_GROUPS: readonly { readonly scope: string; readonly payers: readonly Payer[] }[] = [
  {
    /* National carriers and Medicare: they do not vary by state, so they lead.
       Aetna, Cigna, United Healthcare and Optum are the practice's own, from
       research/business-nap.md. Oscar and Oxford are the best-evidenced
       additions in the whole capture — both providers, both platforms. Carelon
       is both providers, Headway only; it is a behavioral-health carve-out
       network rather than a plan, which is exactly the kind of thing a practice
       contracts with directly, so it is kept as a candidate rather than
       dropped. All three stay unconfirmed until the practice says otherwise. */
    scope: 'Accepted in both states',
    payers: [
      { name: 'Aetna', confirmed: true },
      { name: 'Cigna Evernorth', confirmed: true },
      { name: 'United Healthcare', confirmed: true },
      { name: 'Optum', confirmed: true },
      /* The client's 2026-10-01 list names all three, so all three now
         publish.

         THE NOTE UNDERSTATES WHAT IS BEHIND THEM, AND THE "for Dr. Ofoegbu"
         HALF IS ALREADY ANSWERED FOR ALL THREE: each appears on Ofoegbu's own
         Headway profile as well as Whitaker's
         (research/directories/headway-ofoegbu.txt). Oscar and Oxford are also
         on Grow Therapy for Whitaker; Carelon is Headway-only — the earlier
         note here claimed Grow for all three and was wrong, caught in review
         2026-10-01. The note is still carried verbatim on all nine, because
         the thing the practice has to confirm is the same for every one of
         them: that NEWPOINT bills the plan directly, rather than a
         marketplace billing it for a provider's work on that marketplace. */
      { name: 'Oscar', confirmed: false, review: HEADWAY_WHITAKER_REVIEW },
      { name: 'Oxford', confirmed: false, review: HEADWAY_WHITAKER_REVIEW },
      { name: 'Carelon Behavioral Health', confirmed: false, review: HEADWAY_WHITAKER_REVIEW },
      { name: 'Medicare', confirmed: true },
    ],
  },
  {
    /* Both the practice's own, from research/business-nap.md. Unchanged. */
    scope: 'New Jersey',
    payers: [
      { name: 'Blue Cross Blue Shield Horizon NJ', confirmed: true },
      { name: 'NJ Medicaid', confirmed: true },
    ],
  },
  {
    /* ALL FOUR WERE UNCONFIRMED AND INVISIBLE, so this group rendered the
       coverage-check invitation instead of a list. On 2026-10-01 the client
       asked for all four by name, so all four now carry `review` and the
       group renders as a list. The practice has still never published a
       Pennsylvania plan; these four come from the providers' marketplace
       profiles.

       THREE OF THE FOUR WERE RENAMED TO THE CLIENT'S SPELLING, not added
       alongside the existing entries — "Capital Blue Cross Pennsylvania",
       "Highmark Blue Cross Blue Shield Pennsylvania" and "Independence Blue
       Cross Pennsylvania (Virtual National Network)" are the same carriers
       this group already held under shorter names. Listing both spellings
       would show one insurer twice and read as two different contracts.
       Geisinger's name is identical in both lists.

       Each appears on BOTH Grow Therapy and Headway, and each is a major
       Pennsylvania carrier, which is the coverage a PA patient is actually
       looking for — so they are worth confirming rather than discarding.

       They are Whitaker-only on Headway. That is not evidence Ofoegbu does not
       take them: her entire Headway profile is configured NJ-only, including a
       licensure field the client has since confirmed understates her — she is
       licensed in both states. Per-provider marketplace configuration is not a
       practice-level payer fact either way.

       CLIENT: these four carry the most upside on the page and the most risk.
       A PA patient who saw Highmark listed and booked on that basis would have
       been told something the practice has not confirmed, which is why they are
       gated. Confirm and flip, or cut. */
    scope: 'Pennsylvania',
    payers: [
      {
        name: 'Capital Blue Cross Pennsylvania',
        confirmed: false,
        review: HEADWAY_WHITAKER_REVIEW,
      },
      {
        name: 'Highmark Blue Cross Blue Shield Pennsylvania',
        confirmed: false,
        review: HEADWAY_WHITAKER_REVIEW,
      },
      {
        name: 'Independence Blue Cross Pennsylvania (Virtual National Network)',
        confirmed: false,
        review: HEADWAY_WHITAKER_REVIEW,
      },
      /* Grouped here because this group already held it, not because the name
         states a state — "Geisinger" on its own does not. */
      { name: 'Geisinger', confirmed: false, review: HEADWAY_WHITAKER_REVIEW },
    ],
  },
  {
    /* NEW GROUP, 2026-10-01, for the two plans in the client's list whose
       names place them outside New Jersey and Pennsylvania or say nothing at
       all about where they apply. The instruction was to group by what the
       plan NAMES state and to put anything unclear here.

       Blue Cross Blue Shield of Massachusetts names a state this practice
       does not serve. It is not a mistake to list it — a patient can carry a
       Massachusetts plan and be seen in New Jersey — but it is not a New
       Jersey or a Pennsylvania plan, and claiming it as one would be wrong.

       The Health Plan states nothing: no state, no carrier family, no
       network. It is a West Virginia and Ohio carrier by that exact name, but
       nothing in the string says so, so nothing here assumes it.

       PROVENANCE, since it is the one name in the client's list that no
       earlier research note ever discussed: it is on Dr. Whitaker's Headway
       profile (research/directories/headway-whitaker.txt) and nowhere else in
       the capture — not on Grow Therapy, and not on Ofoegbu's profile.
       Massachusetts is on BOTH providers' Headway profiles. */
    scope: 'Other plans',
    payers: [
      {
        name: 'Blue Cross Blue Shield of Massachusetts',
        confirmed: false,
        review: HEADWAY_WHITAKER_REVIEW,
      },
      { name: 'The Health Plan', confirmed: false, review: HEADWAY_WHITAKER_REVIEW },
    ],
  },
];

export const INSURANCE = {
  /**
   * "Accept", never "in network". The research records only "Accepted Insurance
   * Plans" — a practice can accept a plan and still bill out of network, so
   * asserting network participation states a contract we have not seen.
   * CLIENT: confirm in-network participation per payer if the practice wants to
   * make that stronger claim.
   */
  heading: 'We accept most major plans',
  body: 'We accept the plans below. Don’t see yours? Ask us, and we’ll check your coverage before your first appointment.',
  groups: PAYER_GROUPS,
  /**
   * CONFIRMED PAYERS ONLY, flat, and derived so it cannot drift from the groups
   * above. This is what the homepage card and the schema emitter consume, so
   * gating happens once, here, rather than at each call site where a future
   * consumer could forget it. The card's "and N more" count follows from it.
   *
   * Anything needing the unconfirmed candidates too reads `groups` directly
   * and filters for itself. Since 2026-10-01 one surface does: the insurance
   * page renders a payer with `confirmed` OR a `review` note. This derived
   * list stays `confirmed`-only, which is what keeps the review notes off the
   * homepage card and out of the JSON-LD.
   *
   * KEEP THE @__PURE__ ANNOTATION. It is not decoration. `navbar-1.tsx` is a
   * client component and imports NAV, CTA and BUSINESS from this file, which
   * pulls the whole module into the browser bundle; tree-shaking then drops
   * whatever the client provably does not use. A bare `PAYER_GROUPS.flatMap(…)`
   * is a call expression the bundler cannot prove is side-effect free, so it
   * kept PAYER_GROUPS alive and shipped every UNCONFIRMED payer name — seven at
   * the time, nine now, each with its review note — in
   * static/chunks/app/layout-*.js — readable by anyone who opened devtools,
   * even though nothing rendered them. Measured before and after: with the
   * annotation the names are absent from the client bundle entirely.
   *
   * So the gate holds in three places, not two: the page, the schema, and the
   * bytes we serve.
   */
  payers: /* @__PURE__ */ PAYER_GROUPS.flatMap((g) =>
    g.payers.filter((p) => p.confirmed).map((p) => p.name)
  ),
  /**
   * Shown in place of a group's list while that group has nothing to publish:
   * no payer in it is `confirmed` and none carries a `review` note. No group
   * is in that state today.
   *
   * Near-identical to `coverageCheckNote` and deliberately its own string: that
   * one sits on a card about a plan we DO accept, this one stands where a list
   * would be and has to carry the absence without drawing attention to it. They
   * will diverge the moment either context changes.
   */
  unconfirmedScopeNote:
    'Tell us your plan, and we’ll check your coverage before your first appointment.',
  selfPay:
    'Paying without insurance? There’s a session fee, and a sliding scale is available. We accept cash and all major credit and debit cards.',
  /**
   * Homepage grid only. Medicare and NJ Medicaid each get a card there and
   * neither had a line of its own, so both use this one.
   *
   * It asserts nothing new. Acceptance of both plans is already recorded in
   * `payers` above and in INSURANCE_PAGE.faqs ("Yes. We accept Medicare, and
   * NJ Medicaid"), and the coverage-check promise is `body`'s, which already
   * covers every plan in the list. This states it against a named plan rather
   * than inventing a claim about either one.
   */
  coverageCheckNote:
    'Tell us your plan details, and we’ll check your coverage before your first appointment.',
} as const;

/**
 * Footer copy.
 *
 * NOTHING HERE IS NEW. `description` is the sentence the old footer already
 * carried, lifted out of the component so the copy lives where the rest of it
 * does. `modality` is DELIVERY_LINE, the client's own delivery sentence, which
 * SUPERSEDES the care-modality rule this note used to say it restated. No
 * claim on this surface is made that is not already made on a page.
 *
 * The footer carries the street address AND the week, both confirmed on
 * 2026-12-19 — the address from the practice's own Google Business Profile
 * (BUSINESS.address), the hours from the client in writing (BUSINESS.hours).
 */
export const FOOTER = {
  /* NO DELIVERY SENTENCE HERE ANY MORE. It carried one for two commits — first
     as a hardcoded copy, then interpolated — and either way the footer printed
     the same 13-word sentence twice, in the brand column and again in the
     contact column, on every route. Both reviewers flagged it. `modality`
     below is the single delivery statement, which is the right one of the two:
     it sits with the phone number and the inboxes, where "how and where" is
     the question being answered. This stays a blurb. */
  description: 'Outpatient psychiatric and behavioral health care.',
  /**
   * THE CLIENT'S DELIVERY LINE, VERBATIM, CONFIRMED 2026-10-02. The same
   * sentence now carries every practice-level statement of how and where care
   * is delivered — see DELIVERY_LINE below and the care-modality section of
   * CLAUDE.md, which this supersedes.
   *
   * The U+2011 non-breaking hyphen that used to be here went with the old
   * wording: "In person" is two words in the client's line, so there is no
   * hyphen left to break.
   */
  modality: DELIVERY_LINE,
  /** Column headings. Labels only. */
  columns: {
    services: 'Services',
    practice: 'Practice',
    contact: 'Contact',
  },
  /* "any time" ADDED 2026-12-19, when the office hours went into this card.
     The footer strip is the ONLY crisis guidance on /insurance, /services,
     /services/*, /providers and /providers/[slug], and it now sits a few lines
     under a week containing the word "Closed". A reader can carry that frame
     onto the 988 line. "any time" is a fact about 988, not a claim about
     Newpoint, and it is already the site's own wording in CRISIS.items[0].
     STILL "call 988" AND NEVER "text 988" — the client's standing instruction
     is untouched. healthcare-reviewer, 2026-12-19. */
  crisis: {
    before: 'In a crisis, call',
    between: ', any time. In an emergency, call',
    after: '.',
  },
  /** Not a disclaimer the practice invented; it is the one the old footer had. */
  legalNote: 'This website is for general information only. It is not medical advice.',
} as const;

export type Provider = {
  slug: string;
  /**
   * The legal name, with no title.
   *
   * THIS IS WHAT MACHINES READ. schema.org `Person.name`, the breadcrumb trail,
   * every page's metadata and the portrait `alt` all use it, and none of them
   * may carry "Dr." — see CLAUDE.md's clinician-titles section. Visible copy
   * uses `displayName`.
   */
  name: string;
  /**
   * The name as it is SHOWN, with the "Dr." prefix the client asked for.
   *
   * A SEPARATE FIELD, NOT A PREFIX WRITTEN INTO `name`, and the separation is
   * the whole of the override. Structured data keeps `name` clean and carries
   * the title as `honorificPrefix`, so the markup still describes two advanced
   * practice nurses while the page says "Dr.".
   *
   * THE CONDITION ON USING IT: wherever this renders, the credentials or the
   * words "nurse practitioner" must be visible beside it. A surface that cannot
   * show one of those keeps `name` — the footer's inbox list is the one place
   * in the repo that currently does.
   */
  displayName: string;
  credentials: string;
  role: string;
  image: {
    webp560: string;
    webp1120: string;
    jpg560: string;
    jpg1120: string;
    alt: string;
    /**
     * The 4:5 portrait AT EXACTLY THE PIXELS SUPPLIED, lossless, checked
     * pixel-for-pixel against the original (client request, 2026-10-19). Used
     * where the photo is shown large: the homepage provider cards and the
     * provider page. Never route it through next/image or a lossy re-encode;
     * that is what the client asked to undo. The squares above are the old
     * tight crops and only serve the small circular avatars.
     */
    portrait: { src: string; width: number; height: number };
  };
  licensed: string;
  experience: string;
  approach: string;
  /**
   * Degree-granting institutions. NOT the certifying body for the
   * "board-certified" claim, which is still unknown and must not be inferred
   * from a university — see OPEN_CLIENT_ITEMS and CLAUDE.md's schema rules,
   * where `hasCredential` stays omitted for exactly this reason.
   */
  education: string;
  /** Languages the provider sees patients in, as prose, for the fact rows. */
  languages: string;
  /**
   * The same languages, one per entry, for the surfaces that need them
   * structured rather than as a sentence: `knowsLanguage` in the Person
   * JSON-LD and the Languages line on the /providers card.
   *
   * OPTIONAL, AND NOW SET ON BOTH PROVIDERS. It arrived on 2026-10-01 for
   * Dr. Whitaker alone, because the client's instruction that day named her;
   * Dr. Ofoegbu's was added later the same day, once it was clear that the
   * asymmetry published nothing new about her either way — her three
   * languages were already on her own page, from the same single Headway
   * source and with the same confidence, so the only thing the gap achieved
   * was two cards that disagreed.
   *
   * BOTH ARE CONFIRMED BY THE PRACTICE. Dr. Whitaker's on 2026-10-02;
   * Dr. Ofoegbu's finished on 2026-10-03, when the question of whether Yoruba
   * was merely unconfirmed or actually wrong was put back and answered — she
   * is English and Igbo, not the three her Headway profile lists. The field
   * note on her entry carries that exchange. The CLIENT-REVIEW flags are gone from both. The
   * prose `languages` field stays the source for the fact rows on the provider
   * pages; this is the same fact structured, so the JSON-LD and the card do
   * not have to parse a sentence.
   */
  knowsLanguage?: readonly string[];
  /**
   * The provider's own introduction, in her own voice, one entry per paragraph.
   *
   * FIRST PERSON, AND AN ARRAY, both since 2026-09-29. These are the providers'
   * own Headway bios, which the client asked for verbatim — see
   * research/provider-directories.md and the note on PROVIDERS below. The array
   * exists because Whitaker's runs to two paragraphs; the provider page uses
   * [0] as the hero standfirst and renders the rest as body copy.
   */
  bio: string[];
  /** Her own answer to "My approach to therapy". First person. */
  approachFull: string;
  /** Her own answer to "What you can expect from me". First person. */
  expect: string;
  treats: string[];
  email: string;
};

/**
 * Facts here come from /research/people-trust.md (the practice's own site,
 * crawled 2026-08-27) and, since 2026-09-29, from
 * /research/provider-directories.md — the providers' own profiles on Grow
 * Therapy, Headway, U.S. News and Doximity.
 *
 * The directory capture is self-entered by the providers and in several places
 * self-contradictory, so only two classes of fact were taken from it:
 * corroborated ones, and ones that are not regulated. Applied below: education
 * (three sources agree on the doctorate), languages, and additions to `treats`
 * that BOTH providers publish on at least one platform each.
 *
 * Deliberately NOT applied, and still open: licence numbers, NPI, the street
 * address, ages served (the two platforms directly contradict each other),
 * named therapy modalities (four candidates, no two agreeing), and anything
 * from the patient reviews.
 *
 * Years of experience was on that list — Grow said 15 for Whitaker, Headway
 * said 10 — and came off it on 2026-10-02, when the client confirmed 15. It is
 * still a regulated fact under CLAUDE.md; it is simply a confirmed one now.
 *
 * ---
 *
 * BIOS ARE THE PROVIDERS' OWN HEADWAY PROFILES, VERBATIM, at the client's
 * request (2026-09-29). `bio`, `approachFull` and `expect` map one-to-one onto
 * Headway's "Great to meet you!", "My approach to therapy" and "What you can
 * expect from me" blocks. They are reproduced as written, in the first person,
 * with four classes of exception and no others:
 *
 * 1. THE APPOINTMENT IS A PSYCHIATRIC EVALUATION. Both providers wrote
 *    "evaluation". From 2026-09-29 the site said "assessment" instead; the
 *    client reversed that on 2026-10-25, so their own word is back and this is
 *    no longer a deviation from verbatim. See CLAUDE.md's terminology section.
 * 2. Objective typos are fixed: a stray full stop in "My name is Anastasia.
 *    Ofoegbu", and "reading an most of all".
 * 3. British spellings are Americanised ("travelling"), matching the rest of
 *    the site and both states served.
 * 4. Mid-sentence capitals on common nouns are lowered, and one missing article
 *    restored, in Ofoegbu's approach line. Marketplace profiles are typed into
 *    a form; a practice site is typeset.
 * 5. TWO CLIENT CORRECTIONS OF FACT, 2026-10-02, and this class is different
 *    from the four above because it changes what the bio SAYS rather than how
 *    it reads. "dual-certified" becomes "dual board-certified" in both bios,
 *    and Whitaker's "over ten years" becomes "over 15 years". The client is
 *    the only party who can correct their own providers' profiles, and they
 *    did, in writing. Each is recorded again at the field it touches.
 *
 * The unedited originals are in research/directories/headway-*.txt. Diff
 * against those before changing anything here — and expect the differences in
 * class 5 to show up, because the originals are a capture of what the
 * marketplace said, not of what the practice has since confirmed.
 */
export const PROVIDERS: Provider[] = [
  {
    slug: 'funmilayo-whitaker',
    name: 'Funmilayo Whitaker',
    displayName: 'Dr. Funmilayo Whitaker',
    credentials: 'DNP, FNP-BC, PMHNP-BC',
    /* CLIENT INSTRUCTION, 2026-10-22: her role is "psych mental health, family
       and addiction practitioner". It names all three areas she practises in;
       "Nurse Practitioner" stays the noun because both NJ and PA protect the
       title and the "Dr." override needs those words beside the name.
       THIS IS THE VISIBLE ROLE ONLY. Schema `jobTitle` is PROVIDER_JOB_TITLE in
       lib/schema.ts and stays the ANCC string per CLAUDE.md: no addictions
       certification (e.g. CARN-AP) is on file, so no machine-readable claim
       asserts one. */
    role: 'Psychiatric-Mental Health, Family and Addiction Nurse Practitioner',
    image: {
      webp560: '/images/providers/funmilayo-whitaker-560.webp',
      webp1120: '/images/providers/funmilayo-whitaker-1120.webp',
      jpg560: '/images/providers/funmilayo-whitaker-560.jpg',
      jpg1120: '/images/providers/funmilayo-whitaker-1120.jpg',
      // The studio portrait as sent, uncropped.
      portrait: {
        src: '/images/providers/funmilayo-whitaker-portrait.webp',
        width: 1122,
        height: 1402,
      },
      alt: 'Funmilayo Whitaker, DNP, FNP-BC, PMHNP-BC, psychiatric mental health nurse practitioner at Newpoint',
    },
    licensed: 'Licensed in New Jersey and Pennsylvania',
    /**
     * CONFIRMED BY THE CLIENT, 2026-10-02: 15, not 10.
     *
     * The question is closed. Three numbers were in play — the practice's own
     * site said "more than 10", Headway said 10 and Grow Therapy said 15 — and
     * this field carried the lowest of them precisely because it was true
     * whichever of the others was right. The practice has now said 15, so the
     * hedge comes off here and in her bio, which the homepage and her provider
     * page both render and which feeds `description` in her Person JSON-LD.
     *
     * Years of experience stay a regulated fact under CLAUDE.md. This one is
     * now confirmed rather than inferred; do not raise it again without the
     * practice saying so.
     */
    experience: 'More than 17 years of direct patient care',
    approach: 'Warm, empathic, non-judgmental, and collaborative',
    /* Doximity, Headway and U.S. News independently give the doctorate as
       University of North Florida, which is as corroborated as anything in the
       directory capture gets. The master's is Headway only.
       The Liberty University certificate is the client's own addition,
       2026-10-22: "Family nurse prac cert, Liberty University acute care track". */
    /* REPLACED BY THE CLIENT, 2026-11-02, in her own form: "DNP/PMHNP-BC,
       FNP-BC, MSN (acute care track), Liberty University". The North Florida
       and Tennessee State entries from the directory capture are gone. */
    education: 'DNP/PMHNP-BC, FNP-BC, MSN (acute care track), Liberty University',
    /* CONFIRMED BY THE CLIENT, 2026-10-02. Headway listed Yoruba and U.S. News
       recorded "Speaks English"; the practice has now confirmed both. */
    languages: 'English and Yoruba',
    /**
     * CONFIRMED BY THE CLIENT, 2026-10-02: English and Yoruba. It arrived on
     * 2026-10-01 from her Headway profile under a CLIENT-REVIEW flag, and the
     * practice has now confirmed it, so the flag is gone.
     *
     * THE PROSE FIELD ABOVE ALREADY SAID THIS and is unchanged; this is the
     * same fact structured, so `knowsLanguage` can reach the JSON-LD and the
     * card without either surface parsing a sentence. The two must stay in
     * step: edit both or neither.
     */
    knowsLanguage: ['English', 'Yoruba'],
    /**
     * From Headway, her paragraph break kept, AND NO LONGER WORD FOR WORD.
     * Two client changes on 2026-10-02 edited it:
     *
     *   "over ten years" -> "over 15 years"   (the practice confirmed 15)
     *   "dual-certified" -> "dual board-certified"
     *
     * Both are the client correcting their own provider's profile, which is
     * the only party who can. Recorded here because this field was documented
     * as verbatim and a future editor diffing it against Headway will find two
     * differences; those are the two, and they are deliberate. Her bio feeds
     * `description` on her Person JSON-LD, so the number moved there with it.
     *
     * The "across the lifespan" age claim that the practice's own site made,
     * and that OPEN_CLIENT_ITEMS has always flagged, does not appear in her own
     * bio — so adopting her wording resolves that exposure rather than
     * reintroducing it. Good, because the directory capture makes the age
     * question worse, not better: Grow says adults and elders with no children,
     * Headway says adults, adolescents AND children.
     *
     * The first paragraph is reproduced verbatim on the homepage cards and is
     * asserted at build time by assertSourced() in components/sections/
     * Providers.tsx. Do not reword it without updating CARD_SENTENCE.
     */
    bio: [
      'I am a dual board-certified Mental Health Nurse Practitioner (DNP-PMHNP) and Family Nurse Practitioner (FNP) with over 17 years of direct patient care experience.',
      'I have worked in diverse roles, diagnosing and treating mental health disorders in group practice, community settings, and telehealth. I offer medication management for various mental health conditions for individuals with psychiatric disorders such as depression, anxiety, bipolar disorder, panic attacks, PTSD, schizophrenia, addiction, etc.',
    ],
    /* Verbatim. The short `approach` above is the scannable version of this
       same sentence and is what the facts list used to show; the page now
       prints her own words instead, so the two never appear together. */
    approachFull:
      'I use a warm, empathic, non-judgmental, and collaborative approach in treating individuals with mental illness.',
    /**
     * Verbatim. See the block comment above PROVIDERS on "evaluation".
     *
     * This passage is also the origin of WHAT_TO_EXPECT on the homepage — the
     * live practice site carries a near-identical version, recorded verbatim at
     * research/content/services.md. The two should stay in step.
     */
    expect:
      'The initial visit consists of completing a comprehensive psychiatric evaluation and identifying risk factors that might affect an individual’s mental health. Diagnoses of mental illness are made based on assessment, and then the most effective care plan for the individual is determined. The treatment plan consists of psychotherapy modalities and psychopharmacology to improve the person’s mental health. As we evaluate progress, we will continue to provide support and education as needed.',
    /**
     * The last three are new on 2026-09-29, from her own directory profiles.
     * ADHD and substance use are each published by her on BOTH Grow Therapy
     * and Headway; insomnia comes from Grow and from U.S. News, which names
     * "insomnia and sleep apnea" among her areas of expertise.
     *
     * Both were live CLIENT questions — OPEN_CLIENT_ITEMS asked whether ADHD's
     * absence was "an omission rather than a deliberate exclusion", and whether
     * substance use is an active service line. Her own published profiles
     * answer both, and they are a better source than the practice site these
     * lists were originally built from, because they are more recent and she
     * maintains them herself.
     *
     * ADHD IS NOW ALSO IN SERVICE_PAGES' "Conditions we prescribe for" list on
     * the medication-management page, added 2026-10-01 at the client's
     * instruction. This note used to say the opposite and to ask the client to
     * confirm prescribing scope first. BE PRECISE ABOUT WHAT CHANGED: the
     * client instructed the line, which is not the same as answering the scope
     * question. Whether the practice prescribes stimulants for ADHD, and under
     * whose DEA registration, is still open and still tracked in
     * OPEN_CLIENT_ITEMS — and the line is publishable without that answer
     * because ADHD pharmacotherapy is not exclusively controlled. The
     * reasoning is recorded in full beside that list. Insomnia and substance use are NOT in
     * it — they were not asked for, and treating a condition and prescribing
     * for it remain different claims.
     */
    treats: [
      'Depression',
      'Anxiety',
      'Bipolar disorder',
      'Panic attacks',
      'OCD',
      'PTSD',
      // Swapped with Dr. Ofoegbu's "Schizophrenia", client 2026-11-02.
      'Psychotic disorders',
      'ADHD',
      'Insomnia',
      'Substance use and addiction',
      'Weight management',
    ],
    email: BUSINESS.emails.whitaker,
  },
  {
    slug: 'anastasia-ofoegbu',
    name: 'Anastasia O. Ofoegbu',
    displayName: 'Dr. Anastasia O. Ofoegbu',
    credentials: 'DNP, FNP-BC, PMHNP-BC',
    /* MATCHED TO WHITAKER'S, 2026-10-23, so neither card reads as the more
       qualified provider. Sourced from her own record, not invented: she holds
       FNP-BC (family) as well as PMHNP-BC, and her bio says her last 11 years
       were "in Mental Health and Addiction". Visible role only; schema
       `jobTitle` stays PROVIDER_JOB_TITLE. CLIENT: confirm she is happy with
       the same wording as Dr. Whitaker. */
    role: 'Psychiatric-Mental Health, Family and Addiction Nurse Practitioner',
    image: {
      // Round avatars, client 2026-11-02: the supplied 520x564 crop
      // (design-research/assets/providers/source/) cut square from the top to
      // 520x520 and not upscaled, so all four "560"/"1120" files are 520x520.
      webp560: '/images/providers/anastasia-ofoegbu-2026-11-560.webp',
      webp1120: '/images/providers/anastasia-ofoegbu-2026-11-1120.webp',
      jpg560: '/images/providers/anastasia-ofoegbu-2026-11-560.jpg',
      jpg1120: '/images/providers/anastasia-ofoegbu-2026-11-1120.jpg',
      // New headshot, client 2026-10-26: the 2400x3000 4:5 original
      // (design-research/assets/providers/source/) scaled to 1120x1400.
      portrait: {
        src: '/images/providers/anastasia-ofoegbu-portrait.webp',
        width: 1120,
        height: 1400,
      },
      alt: 'Anastasia O. Ofoegbu, DNP, FNP-BC, PMHNP-BC, psychiatric mental health nurse practitioner at Newpoint',
    },
    /**
     * CONFIRMED BY THE CLIENT, 2026-09-29. Both providers are licensed in New
     * Jersey and Pennsylvania, and the site may keep reasoning from it.
     *
     * Kept here because the question was live for a few hours and the reasoning
     * is worth not repeating: Headway's structured licensure field gives her New
     * Jersey ONLY, and her whole profile there is NJ-shaped — one NJ location,
     * no PA-specific payers, where Whitaker's carries both states, a PA office
     * and five PA plans. That is a deliberate NJ-only configuration of her
     * Headway practice, not a blank field, which is why it was worth asking
     * about. It says nothing about the licence itself: a clinician can hold a
     * PA licence and simply not route one marketplace's bookings through it.
     *
     * Recorded as the client's confirmation, NOT as a register check. The PA
     * Department of State's licensee search sits behind reCAPTCHA and was not
     * queried. The licence NUMBER is still outstanding and is folded into the
     * licence-numbers item in OPEN_CLIENT_ITEMS.
     */
    licensed: 'Licensed in New Jersey and Pennsylvania',
    /* CONFIRMED BY THE CLIENT, 2026-11-02: 16 years of direct patient care.
       Replaces "14 years in nursing, the last 11 focused on mental health and
       addiction". */
    experience: '16 years of direct patient care',
    approach: 'Evidence-based and patient-centered',
    /* REPLACED BY THE CLIENT, 2026-11-02: "DNP/PMHNP-BC, FNP-BC, Walden
       University". The North Florida entry from the directory capture is gone. */
    education: 'DNP/PMHNP-BC, FNP-BC, Walden University',
    languages: 'English and Igbo',
    /**
     * CONFIRMED BY THE CLIENT, 2026-10-02: English and Igbo. YORUBA IS OFF,
     * and that is a correction rather than a trim.
     *
     * Her Headway profile lists "Igbo, Yoruba, English"
     * (research/directories/headway-ofoegbu.txt), and this site published all
     * three from 2026-09-29 under a CLIENT-REVIEW flag — the prose field and
     * this one.
     *
     * THE QUESTION IS CLOSED, NOT PARTLY ANSWERED. The first record of this
     * said the practice had "confirmed two of the three", which healthcare-
     * reviewer rightly pointed out is not the same as disconfirming the third
     * — and removal is the lossy direction on a psychiatric site, where
     * language access is a real signal. Put back to the client on 2026-10-03
     * and answered: English and Igbo is the complete list, Yoruba comes OFF.
     * So Yoruba is off her card, her page and her `knowsLanguage`, and it
     * stays on Dr. Whitaker, where the practice confirmed it. Do not restore
     * it from the directory capture.
     *
     * The research file is NOT edited to match: it records what the directory
     * said, which is still what the directory says. The difference between a
     * capture and a confirmation is the whole point of keeping both.
     *
     * The two fields must stay in step: edit both or neither.
     */
    knowsLanguage: ['English', 'Igbo'],
    /**
     * Verbatim from Headway, as one paragraph, with one typo fix: her "My name
     * is Anastasia. Ofoegbu" loses its stray full stop.
     *
     * Her closing personal sentence ("I enjoy traveling, reading and, most of
     * all, love spending time with my family.") was REMOVED at the client's
     * request on 2026-10-19. Do not restore it from the Headway capture.
     *
     * She states her own Pennsylvania licensure here, in her own words, and the
     * client confirmed it on 2026-09-29. See `licensed` above.
     *
     * The second sentence is reproduced verbatim on the homepage cards and
     * asserted at build time by assertSourced() in components/sections/
     * Providers.tsx. Do not reword it without updating CARD_SENTENCE.
     */
    bio: [
      // Client, 2026-11-02: opens "A dual…" instead of "My name is…", and her
      // years are now 16 of direct patient care (was "a nurse for 14 years with
      // the last 11 years in Mental Health and Addiction").
      'A dual board-certified Psychiatric Mental Health (DNP-PMHNP) and Family Nurse Practitioner (FNP) with 16 years of direct patient care experience. I am licensed in the states of New Jersey and Pennsylvania.',
    ],
    /**
     * Verbatim except: the missing article in "I utilize Evidence-based ...
     * approach" is restored, and her mid-sentence capitals on common nouns are
     * lowered. Her sentence structure and word choices are untouched.
     */
    approachFull:
      'I utilize an evidence-based and patient-centered therapeutic approach to provide psychiatric evaluations, medication management and supportive counseling for patients with depression, anxiety and panic attacks, bipolar disorder, and other psychotic and mood disorders.',
    /* Verbatim, unedited. */
    expect:
      'I am passionate about working with patients with mental health disorders to manage symptoms and improve their quality of life.',
    /**
     * Expanded 2026-09-29 from her Headway profile, which lists all of these as
     * her specialties. Substance use is listed FIRST there, which together with
     * her existing experience line ("the last 11 focused on mental health and
     * addiction") is what moves it from a hint to a stated service.
     *
     * Same carve-out as Whitaker: treated, not claimed as prescribed. See the
     * note on her `treats` above.
     */
    treats: [
      'Depression',
      'Anxiety and panic attacks',
      'Bipolar disorder',
      'Mood disorders',
      // Swapped with Dr. Whitaker's "Psychotic disorders", client 2026-11-02.
      'Schizophrenia',
      'ADHD',
      'OCD',
      'PTSD',
      'Insomnia',
      'Anger management',
      'Substance use and addiction',
      'Weight management',
    ],
    email: BUSINESS.emails.ofoegbu,
  },
];

export const WHAT_WE_TREAT = {
  heading: 'What we treat, and how',
  /**
   * Reflects the practice's brochure (client, 2026-10-19: "we can use this but
   * cannot display it word for word"): assessment and diagnosis, medication
   * management, psychotherapy and counseling, for emotional, behavioral and
   * mental health challenges. Paraphrased; "evaluation" is the brochure's own word.
   */
  body: 'Your care starts with a comprehensive psychiatric evaluation and a treatment plan built around it. From there, we offer medication management, psychotherapy, and supportive counseling for emotional, behavioral, and mental health challenges, and we track your progress with standardized clinical measures.',
  /**
   * Conditions aggregated in /research/services-analysis.md, plus three added
   * on 2026-09-29 from /research/provider-directories.md.
   *
   * The practice-wide list is the union of what the two providers treat, so a
   * condition earns a place here when it is in either `PROVIDERS[].treats`.
   * ADHD, sleep and substance use are each published by both providers on their
   * own profiles; see the notes on those arrays above for the sourcing.
   * Substance use has its own service page since 2026-10-22.
   *
   * ADHD IS THE MOST VALUABLE LINE IN THIS ARRAY. OPEN_CLIENT_ITEMS carried it
   * for weeks as one of the highest-volume queries a psychiatric NP practice
   * can answer, absent from the source material and possibly by accident. The
   * evidence says omission rather than exclusion — both providers publish it
   * on their own profiles — though nobody at the practice has said why it was
   * missing, so that is an inference and is labelled one. The client closed
   * the question on 2026-10-01: ADHD is
   * now also in the medication-management page's "Conditions we prescribe for"
   * list, and the open item has been removed. Sleep and substance use are in
   * this list only — prescribing for them has not been asked for or confirmed.
   */
  conditions: [
    'Depression',
    'Anxiety',
    'ADHD',
    'Bipolar disorder',
    'Panic attacks',
    'OCD',
    'PTSD',
    'Schizophrenia',
    'Mood disorders',
    'Psychosis',
    'Substance use and addiction',
    'Insomnia',
    // Client, 2026-11-02: added to medication management's list, and here so
    // the practice-wide list matches it.
    'Borderline personality disorder',
    'Irritability and anger',
    'Stress and burnout',
  ],
  /**
   * Treatment options named on the live site.
   *
   * `href` points at the service's own page where one exists. The last entry
   * has none: the source material describes counseling and referral in a single
   * line, which is not enough to carry a page without invention.
   *
   * TELEHEALTH IS NOT A SERVICE HERE, by client instruction of 2026-10-19. It
   * is how the services above are delivered — every patient already has it as
   * an option — so it lives in DELIVERY_LINE, not in this list.
   */
  services: [
    {
      title: 'Comprehensive psychiatric evaluation',
      body: 'A structured first appointment where we identify risk factors, reach a diagnosis, and build your treatment plan.',
      href: '/services/psychiatric-evaluation',
    },
    {
      title: 'Medication management',
      body: 'Ongoing prescribing and check-ins, using standardized rating scales to track your progress and catch changes early.',
      href: '/services/medication-management',
    },
    {
      // Renamed 2026-10-19: the practice's brochure lists "Psychotherapy &
      // Counseling" as a service in its own right.
      title: 'Psychotherapy and counseling',
      body: 'Psychotherapy and supportive counseling for emotional, behavioral, and mental health concerns, plus referrals to follow-up services and coordination with your other clinicians.',
      href: null,
    },
  ],
} as const;

/**
 * Long-form service pages.
 *
 * Each one is an indexable destination targeting a single query cluster, rather
 * than another anchor on the homepage. The homepage `WHAT_WE_TREAT.services`
 * cards stay as the overview and link down into these.
 *
 * SOURCING: every clinical claim below restates something confirmed in
 * /research/services-analysis.md or /research/content/services.md. The practice
 * describes its own process in detail on the live Services page, which is what
 * makes these pages possible without invention. Where the source is silent —
 * session length, appointment frequency, named modalities, age range, hours —
 * the page stays silent too and the gap is marked CLIENT.
 */
export type ServicePage = {
  slug: string;
  nav: string;
  /**
   * A hero photograph of this service's own, replacing the video poster the
   * page otherwise borrows from its homepage card.
   *
   * WHY THIS IS OPTIONAL AND NOT A DEFAULT. The card posters are 1280x720
   * frames pulled from the section videos, and next/image never upscales, so a
   * full-bleed hero stretches 1280px across 1440 CSS px and is soft on any
   * retina screen. A page only escapes that once a real hero asset exists for
   * it, so this is set per service as the artwork arrives rather than switched
   * on for all three.
   */
  heroImage?: {
    src: string;
    alt?: string;
    objectPosition?: string;
    sizes?: string;
    quality?: number;
  };
  /**
   * Overrides the scrim that would otherwise be derived from `heroImage`.
   *
   * The derivation in app/services/[slug]/page.tsx is: a page with a real hero
   * master gets `hero`, a page on a video poster gets `poster`. That covers two
   * of the three. `medication-management` is the third case — it has a master
   * but was asked to carry the HOMEPAGE's overlay verbatim instead, so it names
   * its scrim here rather than inheriting one.
   *
   * The hero's vertical alignment follows the scrim, not this field — see the
   * note beside the derivation — so setting this also keeps that page's copy
   * bottom-anchored, which is what `home`'s ramps are shaped for.
   */
  heroScrim?: 'poster' | 'hero' | 'home';
  /**
   * Overrides the hero's vertical alignment, which otherwise follows the scrim.
   *
   * The derivation pairs `hero` with centred copy, because that scrim's radial
   * sits behind a centred block, and leaves everything else bottom-anchored.
   * medication-management is the exception: it carries the homepage's overlay
   * but was asked for the centred treatment anyway, so it says so here rather
   * than having the scrim imply it.
   */
  heroAlign?: 'bottom' | 'center';
  /**
   * schema.org type for this service. Not MedicalTherapy across the board: an
   * assessment is a diagnostic procedure, and telehealth is how care is
   * delivered rather than a treatment in itself.
   */
  schemaType: 'MedicalProcedure' | 'MedicalTherapy' | 'Service';
  /** H1. */
  title: string;
  /**
   * A second name the same service genuinely goes by, emitted as schema.org
   * `alternateName`. Set it ONLY when the page's own visible copy uses the
   * synonym too — it is a statement about what the service is called, not a
   * keyword slot.
   */
  alternateName?: string;
  /** The `%s` in the layout's title template. Keep under ~50 characters. */
  metaTitle: string;
  metaDescription: string;
  intro: string;
  /**
   * The structured-data description, when it must differ from `intro`.
   * serviceSchemaFor() falls back to `intro`. Weight management sets it so
   * the brand names in its visible intro do not ship in JSON-LD on /, /services
   * and its own page.
   */
  schemaDescription?: string;
  /**
   * How this service is delivered, in one sentence. Rendered as the "How it is
   * delivered" row on the /services hub.
   *
   * THE COMPOSITION RULE THIS FIELD USED TO ENFORCE IS SUPERSEDED. It required
   * a value to put telehealth first and bind the states to it, because "In
   * person and by telehealth" on a page scoped "in NJ and PA" was the exact
   * composition CLAUDE.md's care-modality rule existed to prevent. The client
   * replaced that rule on 2026-10-02, and the assessment's value is now
   * DELIVERY_LINE — in-person-first, with both states bound to both modes.
   *
   * THE OTHERS KEEP NARROWER LINES, AND THAT IS NOT AN OVERSIGHT.
   * Medication management names no state because nothing in its own content
   * scopes it, and a service page should describe its own service rather than
   * restate the practice. Practice-level claims use the constant; per-service
   * ones describe the service.
   *
   * Still deliberately NOT read off the homepage card's `footerText`: that
   * field is card chrome, written for a tile rather than for a definition row.
   */
  modality: string;
  /**
   * Which body layout this service's `sections` render in.
   *
   * Absent (the default) is the shared prose layout: a sticky contents rail
   * beside a single column of headings and paragraphs. Weight management
   * uses it.
   *
   * `'feature'` is the assessment page's bespoke layout, and it is opt-in
   * because it makes claims the other two cannot support. It renders the first
   * two sections as image-and-copy rows, the third as a tinted statement band,
   * and hands the last two to ServiceFeature as a left column and an image
   * card. That split assumes five sections in roughly that shape; a service
   * with four, or with a list on the wrong one, will not read the way this
   * does. Check the shape before switching a third service onto it.
   *
   * IT ALSO CHANGES WHAT THE PAGE ENDS WITH. On this layout the shared crisis
   * panel and the "Keep reading" link cluster are both dropped, at the
   * client's request of 2026-09-30. See the note at the call site in
   * app/services/[slug]/page.tsx for why that is safe here and would not
   * automatically be safe elsewhere.
   *
   * Replaces the earlier `journey` and `featurePair` booleans, which were two
   * flags describing one decision.
   */
  /**
   * `'cards'` is medication-management's layout: the Feature73 arrangement,
   * adapted in components/sections/ServiceCards.tsx. The modality callout leads
   * the section, the first four sections become cards, and anything after the
   * fourth falls through to its own block below the grid — which is where
   * "Conditions we prescribe for" renders, because it carries a chip list and
   * no photograph. It drops the "On this page" rail; the section ids stay, so
   * existing deep links keep working.
   */
  layout?: 'feature' | 'cards';
  /**
   * Drop the appointment button out of this service's hero.
   *
   * Client request, 2026-09-30, for the psychiatric evaluation page only. It is
   * a flag rather than a deletion in PageHero because that header is shared by
   * six routes and the other five were not part of the request.
   *
   * The page keeps three other routes to an appointment — the sticky navbar
   * button, PageCta's button and phone number, and the footer's — so this
   * removes the above-the-fold prompt, not the ability to book. If it is ever
   * extended to the other two services, check that is still true of them.
   */
  hideHeroCta?: boolean;
  /**
   * `detail` is a SECOND PARAGRAPH, rendered under `body` where the layout
   * supports it. Added 2026-09-30 when the client asked for the diagnosis and
   * treatment-plan sections to carry more than a single paragraph.
   *
   * EVERY SENTENCE IN ONE IS GENERATED FROM research/, per CLAUDE.md's
   * instruction to write marketing and service copy from that source, and
   * nothing in one is a verifiable regulated fact. Specifically absent, and
   * deliberately: appointment durations, named therapy modalities, who
   * delivers psychotherapy, the age range served, and whether the plan is
   * handed over in writing. All five are open client items, several with
   * directory evidence that actively disagrees with itself, and none of them
   * is a gap prose can close.
   */
  /**
   * `bodyLinks` turns phrases that ALREADY EXIST in `body` into internal links.
   * It adds no words: each entry names a phrase and where it should point, and
   * the renderer splits the string around it.
   *
   * WHY IT EXISTS. The "Keep reading" cluster was removed from this route at
   * the client's request, on the understanding that its six destinations were
   * all reachable from the navbar. Checked against the built HTML, that is not
   * true: the Services submenu is not in the static markup at all, so a
   * crawler sees one link to /services, and the sibling services survive only
   * through the footer. This puts contextual links back into sentences that
   * were already written, with richer anchor text than a nav label, without
   * restoring the grid the client asked to remove.
   *
   * `body` stays a plain string, so nothing downstream changes: the schema
   * derives from `intro` and the FAQ answers, never from this.
   */
  sections: {
    heading: string;
    body: string;
    detail?: string;
    list?: string[];
    /**
     * One line that renders IMMEDIATELY AFTER `list`, in every layout.
     *
     * It exists because a bare list of diagnoses under a heading like
     * "Conditions we prescribe for" reads as a promise about all of them, and
     * the line that stops it doing so has to be impossible to separate from
     * it. <SectionList /> renders the two together and is the only thing any
     * layout uses to render `list`, so a layout change cannot drop one and
     * keep the other — which is exactly what could happen while the hedge
     * lived in `bullets`.
     *
     * REQUIRED ON A PRESCRIBING LIST, optional elsewhere:
     * assertPrescribingHedged() at the foot of this file fails the build if a
     * section whose heading says "prescribe" carries a `list` without one. The
     * assessment page's two lists ("The tools we use", "Your treatment plan")
     * name procedures rather than claims about every patient, so neither is
     * required to carry a note and neither has one.
     */
    listNote?: string;
    bodyLinks?: { phrase: string; href: string }[];
    /**
     * "What this means for you" — short points under the section's own copy.
     *
     * RENDERED BY THE CARD LAYOUT ONLY. The prose and feature layouts ignore
     * them, so adding them to a service on either of those changes nothing.
     *
     * EVERY LINE IS EITHER SOURCED OR GENERIC, and the comment above each one
     * says which. A sourced line cites the research file it comes from. A
     * generic line is ordinary patient-education wording that makes no claim
     * about Newpoint at all — no duration, no frequency, no medication name,
     * no named rating scale, no outcome and no credential. Anything that
     * cannot be one of those two things does not go here; it goes to the
     * client as a question.
     */
    bullets?: string[];
    /** One short closing line under the bullets. Same sourcing rule. */
    highlight?: string;
  }[];
  faqs: { q: string; a: string }[];
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    /**
     * The page is named "psychiatric evaluation" (client, 2026-10-25, reversing
     * the owners' 2026-09-29 "assessment" rule), and so is the slug. It is also
     * the far higher-volume query of the two in US search. "Psychiatric
     * assessment" is kept as `alternateName` so the page still answers to it.
     *
     * NOT kept for its history — it has none. The site has not launched, so
     * this path has never been indexed and a rename now would need no redirect.
     * That makes this a free decision TODAY and an expensive one after launch,
     * when it would need a 301 from the old path in next.config.ts.
     */
    slug: 'psychiatric-evaluation',
    nav: 'Psychiatric evaluation',
    /**
     * OBJECT-POSITION READS OFF THE FRAME, not off taste. Measured on the
     * master: the patient occupies x 0-48%, the clinician's hands, pen and
     * notepad sit at x 63-88%, and the wall between them is clear from 30% to
     * 62%. That clear band is what the centred copy sits on.
     *
     * The 70% only bites below about 1024, where the hero is taller than the
     * source's 16:9 and the crop starts working horizontally. At 390 it puts
     * the window on 45%-81% of the width, which holds the side table, the plant
     * and the clinician writing: the assessment itself, rather than an empty
     * corner of the room, which is what a centred 50% would have framed.
     * Above that the full width shows and only the 30% matters, which keeps
     * the patient's head off the top edge while dropping the floor.
     */
    heroImage: {
      src: '/images/services/assessment-session-2752.webp',
      objectPosition: '70% 30%',
      /* Same reasoning as /services: 100vw describes the box, and below lg
         object-cover scales this by height and draws it wider than the
         viewport. 1200px is the widest drawn width down there. */
      /* MEASURED, NOT ESTIMATED. Below lg the hero box is taller than it is
         wide and object-cover scales by height, so the image draws wider than
         the viewport. Measured drawn width across 320 to 1023: 806px at 600,
         899px at 390, 967px at 768, and a maximum of 1070px at 320, where the
         box is tallest.

         1024px covers that maximum with a small margin AND lands a DPR 2
         device on the 2048 candidate instead of 3840. The old 1200px asked for
         2400 device pixels, which is past the 2048 step, so every 2x phone
         downloaded the 3840 variant: 434 KB, for a frame whose visible portion
         is under half its width. At 1024 the same phone gets 2048.

         quality 82, not 90. The q90 reasoning in app/services/[slug]/page.tsx
         is about the 1280x720 VIDEO POSTERS, where a re-encode sits on top of
         an already-soft upscale. This is a 2752px master being downscaled, so
         the resampling dominates and the encoder setting is not the binding
         constraint. Measured on this asset: 3840w costs 434 KB at q90 and
         271 KB at q82, and 2048w costs 234 KB at q90 and 135 KB at q82. */
      sizes: '(min-width: 1024px) 100vw, 1024px',
      quality: 82,
    },
    schemaType: 'MedicalProcedure',
    title: 'Comprehensive psychiatric evaluation',
    alternateName: 'Psychiatric assessment',
    metaTitle: 'Psychiatric Evaluation in NJ and PA',
    metaDescription:
      'A comprehensive psychiatric evaluation in NJ and PA: full history, rating scales, a diagnosis, and a treatment plan.',
    intro:
      'Every patient at Newpoint starts here. In a comprehensive psychiatric evaluation, we take your full history, get a clear picture of what brought you in, and finish with a diagnosis and a treatment plan built around it. Everything else builds on this visit.',
    modality: DELIVERY_LINE,
    /* The one service on the bespoke layout. See the field's own comment on
       the type for the shape it assumes. */
    layout: 'feature',
    /* Client asked for the hero's appointment button to come off this page. */
    hideHeroCta: true,
    sections: [
      {
        heading: 'What the assessment covers',
        body: 'The assessment follows a set structure, not just a conversation, so nothing important gets missed. We go through your history and current symptoms and look for the risk factors that may be affecting your mental health — the things that make a condition harder to manage or easier to miss.',
      },
      {
        heading: 'The tools we use',
        body: 'Along with the conversation, we use a few structured tools. They give us a baseline measurement, so we can tell real progress from a good week.',
        list: [
          'A comprehensive psychiatric evaluation questionnaire',
          'Standardized clinical rating scales, recorded at baseline',
          'Screening tests to identify conditions for treatment',
        ],
      },
      {
        heading: 'Reaching a diagnosis',
        body: 'We reach a diagnosis through assessment, not assumption. We’ll tell you what we found and what it means, in plain language.',
      },
      {
        heading: 'Your treatment plan',
        // "A treatment plan", not "a written treatment plan you have agreed to":
        // the source says a plan of care is determined, not that it is written
        // down or countersigned. CLIENT: confirm if patients receive it in writing.
        body: 'Where both are indicated, your plan combines psychotherapy approaches and psychopharmacology, matched to your diagnosis and your situation. We also collaborate on your care with other providers to manage your health.',
        /* Both halves are research/content/services.md's "as we evaluate
           progress, we will continue to provide support and education as
           needed". AS NEEDED IS LOAD-BEARING AND IS NOT A SOFTENER: it is the
           source's own clinical-judgement qualifier. This sentence previously
           ended "for as long as you are with us", which turned a qualified
           statement into an open-ended commitment a patient could hold the
           practice to. Do not drop it again.

           A first sentence was cut here as well. It opened "No two plans are
           the same" and contrasted the plan with "a standard protocol". The
           individualisation is sourced, but the absolute is a stronger and
           unfalsifiable version of it, "standard protocol" is an unsourced
           differentiator, and the section's own body copy two lines up already
           says the plan is matched to your diagnosis and your circumstances.

           No modality is named anywhere here, because which ones the practice
           offers is still open and the four candidates in the directories
           contradict each other. */
        detail:
          'We revisit the plan as we see how you respond to treatment, and we keep offering support and education as needed.',
        /* THE PRACTICE'S OWN PUBLISHED LIST of treatment options, from
           research/content/services.md, and none of it has appeared on this
           page before. Three of the six are taken.

           LEFT OUT ON PURPOSE: "skill building groups" and "support groups".
           research/services-analysis.md flags both as named on the live site
           and never described anywhere — no cadence, no format, no topics — so
           putting them on a service page would advertise something the site
           cannot explain and the practice may no longer run. "Psychiatric
           consultation" is left out as well: on this page it would describe
           the appointment the reader is already on.

           CLIENT: confirm whether skill-building groups and support groups are
           still offered. If they are, they are a fourth item here and
           plausibly a section of their own, and we need format and cadence to
           describe them. */
        list: [
          'Medication, when indicated',
          /* "Individual counseling" is the practice's own name for this option
             and it stands alone here on purpose. It previously read
             "alongside your medication care", which did two things the source
             does not: it implied Newpoint delivers the counselling, when who
             delivers psychotherapy is an open client item, and it made a
             standalone option conditional on being on medication. The live
             site's own framing is that it will "work with you to find" an
             option, which is weaker than providing it. */
          'Individual counseling',
          'Referrals to follow-up services for anything outside what we provide',
        ],
      },
      {
        heading: 'What happens after',
        body: 'The plan is not the end of it. We keep checking your progress and offer support and education as you go. Follow-up care is usually medication management, in person or by telehealth.',
        /* The phrase is already in the sentence above and names a page of its
           own, so this is a link the copy was asking for rather than one added
           to it. The anchor text is the service's own name, which is what the
           removed cards used to supply. "telehealth" was linked too until its
           service page was removed on 2026-10-19. */
        bodyLinks: [{ phrase: 'medication management', href: '/services/medication-management' }],
      },
    ],
    faqs: [
      {
        q: 'Is the first appointment always an assessment?',
        a: 'Yes. Every new patient starts with a comprehensive psychiatric evaluation, because your treatment plan depends on it.',
      },
      {
        q: 'Can the assessment be done by telehealth?',
        /* Same correction as the /contact "Where do you practice?" answer, and
           it ships in this page's FAQPage JSON-LD for the same reason. */
        a: `Yes. ${DELIVERY_LINE}. Ask us when you reach out, and we’ll confirm what works for you.`,
      },
      {
        q: 'What do I leave with?',
        a: 'A diagnosis and a treatment plan that combines psychotherapy approaches and medication where appropriate.',
      },
    ],
  },
  {
    slug: 'medication-management',
    nav: 'Medication management',
    /**
     * This page's own hero master, replacing the 1280x720 video poster it used
     * to borrow from its homepage card. 2400px wide, which is the cap the
     * artwork was supplied against; next/image resizes down from it.
     *
     * NO MEDICATION IS DEPICTED, and that is worth keeping. The frame is a man
     * at a kitchen window with a glass of water — it illustrates the ongoing,
     * at-home half of medication management without picturing pills, a bottle
     * or a label, none of which this repo could caption accurately.
     */
    heroImage: {
      src: '/images/services/medication-hero-2400.webp',
      /* Describes the photograph and stops there: no claim that this is a
         patient of the practice, and none about where he is. */
      alt: 'A man standing at a kitchen window with a glass of water, looking out, with potted herbs on the sill beside him.',
      /**
       * MEASURED OFF THE FRAME, not chosen by eye. On the master his hair
       * starts at y 4%, his eyes sit at y 20% and his chin at y 36%; his face
       * spans x 64-78%, centred on x 70%.
       *
       * THE DEFAULT 50% PUT HIS FACE UNDER THE NAVBAR. The source is 1.79:1
       * and this header is wider than that at the two desktop widths, so cover
       * scales by WIDTH and crops vertically. At 1440 the image draws 804px
       * tall into a 540px box: at y-position 50% the crop starts 132px down,
       * which lands his eyes at box y 29 — above the navbar pill's lower edge
       * at about y 83. At 1024 it put them at y 59, also behind it.
       *
       * 10% starts the crop 26px down instead, which puts his eyes at box y 134
       * at 1440 and y 103 at 1024, both clear of the bar. Below lg the box is
       * TALLER than 1.79:1, so cover scales by height, there is no vertical
       * crop at all, and his eyes fall where the frame puts them — y 123 at 768
       * and y 113 at 390. The y value does nothing at those two widths.
       *
       * x 72% is for those same two widths, where the crop works horizontally
       * instead: it holds his face at x 465-619 of 768, and x 200-341 of 390,
       * rather than letting it run off the right edge. It does nothing at 1440
       * or 1024, where the full width is shown.
       *
       * THE GLASS OF WATER IS CROPPED OUT AT 1440 and that is the trade. It
       * sits at y 78% of the frame, below the 540px window any face-clearing
       * y-position leaves. Keeping it needs a y near 50%, which is the value
       * that hid his face.
       */
      objectPosition: '72% 10%',
    },
    /* The homepage's overlay verbatim, rather than the `hero` treatment a
       master would otherwise select. See the field's note on the type. */
    heroScrim: 'home',
    /* Centred between the navbar and the hero's bottom edge, matching the fix
       on the assessment page. PageHero's `center` branch centres on the area
       BELOW THE NAV rather than on the header box, which matters because the
       header pulls itself up by --nav-h so the photograph runs behind the bar. */
    heroAlign: 'center',
    /* Feature73 card grid rather than the shared prose rail. This layout
       assumes four sections that each want a photograph, plus a list-carrying
       section to close. */
    layout: 'cards',
    /* No appointment button in this hero. The page keeps the navbar's,
       PageCta's and the footer's, so the booking route is intact — the same
       reasoning the assessment page's `hideHeroCta` note records. */
    hideHeroCta: true,
    schemaType: 'MedicalTherapy',
    title: 'Medication management',
    metaTitle: 'Medication Management in NJ and PA',
    metaDescription:
      'Ongoing psychiatric medication management in New Jersey and Pennsylvania, with standardized rating scales to track how you’re responding.',
    intro:
      'Medication management is the ongoing part of psychiatric care: prescribing, reviewing, and adjusting your treatment as we see how you respond. Both providers are psychiatric mental health nurse practitioners, so whichever provider you see can both prescribe your medication(s) and track your progress.',
    modality: 'By telehealth and in person.',
    sections: [
      {
        heading: 'Prescribing that follows the plan',
        /* LEAD COPY. "Not on its own" was cut by the client, 2026-11-02. */
        body: 'We prescribe medication as part of the treatment plan from your comprehensive psychiatric evaluation. When both are indicated, we combine medication with psychotherapy approaches.',
        /* CLIENT INSTRUCTION, 2026-11-02: the "Diagnosis comes first" and
           "When therapy and medication are both indicated" bullets, and the
           "Medication is one part of a plan" highlight, were removed. */
        bullets: [
          /* CLIENT-REVIEW — GENERIC patient education. No claim about Newpoint,
             no medication named, nothing about how long or how often. */
          'Feel free to ask what a medication is supposed to do and why we chose it.',
          /* CLIENT-REVIEW — GENERIC patient education. Standard pre-appointment
             advice; names nothing and promises nothing.
             "To hand", not "bring": this service is delivered by telehealth as
             well as in person, and "bring" quietly assumes the appointment is
             the in-person one. Raised by healthcare-reviewer, 2026-10-01. */
          'It helps to have a list of everything you already take, including anything over the counter.',
        ],
      },
      {
        heading: 'Measured, not guessed',
        body: 'We use standardized clinical rating scales to track your progress against the baseline from your assessment.',
        bullets: [
          /* CLIENT-REVIEW — SOURCED, across two places, and the split matters.
             research/content/services.md:21 gives the baseline itself: "Use of
             standardized clinical rating scales to establish individual
             baseline and to monitor progress or decompensation over time." It
             does NOT say when the baseline is taken. "At your assessment" comes
             from this page's own pre-existing body and FAQ, which already place
             it there — so the line adds no new claim, but services.md:21 alone
             does not carry it. Noted by healthcare-reviewer, 2026-10-01. */
          'We take a baseline at your assessment.',
          /* CLIENT-REVIEW — SOURCED. Same line: the same measures are used to
             monitor progress or decompensation over time. NO SCALE IS NAMED,
             here or anywhere — which instruments the practice uses is still an
             open client item. */
          'We repeat the same measures at follow-up.',
          /* CLIENT-REVIEW — SOURCED. research/content/services.md:21:
             "Screening tests to aid in making a diagnosis and ruling out other
             disorders". */
          'We also use screening tests to rule out other conditions.',
          /* CLIENT-REVIEW — GENERIC. Positions a score as a prompt rather than
             a verdict; makes no claim about any instrument or any result. */
          'A score is something to talk about, not a verdict on how you feel.',
        ],
      },
      {
        heading: 'Adjusting as things change',
        body: 'Psychiatric medication rarely lands perfectly the first time. Follow-up appointments are where we look at how you’re responding, what side effects you’re dealing with, and what needs to change. We keep checking your progress and offer support and education along the way.',
        bullets: [
          /* CLIENT-REVIEW — GENERIC patient education. No frequency, no
             duration, no medication named, no outcome promised. */
          'Tell us about side effects, even small ones — they often shape what we change next.',
          /* CLIENT-REVIEW — SOURCED. research/content/services.md:18: "As we
             evaluate progress, we will continue to provide support and
             education as needed." AS NEEDED IS LOAD-BEARING and is kept: it is
             the source's own clinical-judgement qualifier, not a softener. */
          'Support and education continue alongside your treatment, as needed.',
          /* REMOVED BY healthcare-reviewer, 2026-10-01. The line was "Changing
             one thing at a time is what keeps it clear which change did what."
             Dressed as a general principle, but in a section about how THIS
             practice adjusts treatment it asserts a one-variable-at-a-time
             titration protocol that research/ nowhere states — and it sets an
             expectation that ordinary practice (a cross-taper, two changes at
             once) would contradict. Do not reinstate it without the client. */
          /* CLIENT-REVIEW — SOURCED. research/content/home.md:28: "Together, we
             can identify what works and what isn't working". */
          'Figuring out what’s helping and what is not is something we do together.',
        ],
        /* The "Needing an adjustment is an ordinary part of treatment" highlight
           was removed by the client, 2026-11-02. */
      },
      {
        heading: 'Working with your other clinicians',
        body: 'If you already see a therapist, a primary care provider, or another specialist, we work together as a team and partner with them in your treatment and care. If you need something outside what we provide, we can refer you to follow-up services.',
        bullets: [
          /* CLIENT-REVIEW — SOURCED. research/content/services.md:18: "The
             treatment plan involves collaborating with other professionals to
             set a regimen of therapy and prescription medication". */
          'Working with your other providers is part of how we build your treatment plan.',
          /* CLIENT-REVIEW — GENERIC patient education. Says why telling us is
             useful; claims nothing about what the practice then does. */
          'Let us know who else is treating you. It helps us avoid gaps and overlap.',
          /* CLIENT-REVIEW — SOURCED. research/content/services.md:28-34 lists
             the practice's own treatment options, which include "Referral to
             follow-up services". */
          'Referrals to follow-up services are one of the options we offer.',
        ],
      },
      {
        heading: 'Conditions we treat',
        body: 'We offer medication management for conditions including:',
        bullets: [
          /* CLIENT-REVIEW — SOURCED. research/content/services.md:28-34, the
             practice's own "We will work with you to find the best treatment
             option available such as" list, which names psychiatric
             consultation, medication treatment, individual counseling and
             referral alongside each other — so medication is one option among
             several rather than the only one. */
          'Medication is one option, not the only one.',
          /* THE HEDGE USED TO BE THE SECOND BULLET HERE. It moved to
             `listNote` on 2026-10-01 so that it travels with the list itself
             rather than with a field some layouts ignore. Same
             string, same position on the page, one place it can no longer
             fall out of. */
          /* REWRITTEN AFTER healthcare-reviewer, 2026-10-01. The line read
             "Which of these applies to you is settled at your assessment,
             before anything is prescribed." SETTLED was the problem: it
             asserts diagnostic finality at one appointment, which
             services.md:18 does not say and which this repo's own assessment
             copy explicitly hedges — see the assessment page's "A diagnosis
             where one can be established". The "before anything is prescribed"
             half was sound and is kept.

             CLIENT-REVIEW — SOURCED. research/content/services.md:18 for the
             diagnosis-then-plan order; the "where one can be established"
             hedge is the one the assessment page already uses. */
          'Before medication is prescribed, we make a diagnosis at your initial evaluation.',
        ],
        /**
         * Deliberately NOT a spread of WHAT_WE_TREAT.conditions. That list also
         * carries "Irritability and anger" and "Stress and burnout", which the
         * live site names as things the practice helps with, not as prescribing
         * indications. Listing them under this heading would assert
         * pharmacotherapy for non-diagnostic states.
         *
         * ADHD WAS ADDED ON 2026-10-01 AT THE CLIENT'S INSTRUCTION, and the
         * note this file carried against doing so is superseded rather than
         * forgotten. It argued that treating a condition and prescribing for
         * it are different claims, and that for ADHD the prescribing claim
         * implies stimulants and therefore a DEA registration CLAUDE.md lists
         * as a regulated fact nobody has confirmed. BOTH HALVES STILL STAND AS
         * FACTS; what changed is that the practice, which is the only party
         * who can answer them, asked for the line. Both providers publish ADHD
         * among the conditions they treat — see PROVIDERS[].treats — so the
         * practice-wide treating claim was never the question.
         *
         * WHAT THIS LIST DOES NOT SAY, and must not be edited into saying: it
         * names no medication and no class of medication, here or anywhere on
         * the page. The hedge — "Appearing on this list does not mean
         * medication is the answer in every case" — is what keeps the heading
         * from reading as "every one of these is prescribed for", and it is
         * load-bearing for this entry in particular.
         *
         * THE HEDGE IS IN `listNote`, NOT IN `bullets`, SINCE 2026-10-01, and
         * that is a structural fix rather than a tidy-up. In `bullets` it
         * reached only the layouts that render bullets — `cards` —
         * so flipping this service's `layout` to the prose fallback would have
         * published the chip list with no hedge at all. `listNote` is rendered
         * by <SectionList />, which is the ONE component every layout now uses
         * to render `list`, so the two cannot be separated by a layout change.
         * assertPrescribingHedged() at the foot of this file fails the build if
         * a prescribing list ever loses it.
         *
         * It still renders AFTER the chips, which is deliberate: the line says
         * "this list" and has no referent until the chips are on screen.
         *
         * AND IT HEDGES MODALITY, NOT SCOPE. "Medication is not always the
         * answer" does not say which medications are in scope for ADHD, which
         * is the question a transferring patient arrives with. That one is in
         * OPEN_CLIENT_ITEMS and is not answered anywhere on the site.
         */
        list: [
          'Depression',
          'Anxiety',
          'ADHD',
          'Bipolar disorder',
          'Panic attacks',
          'OCD',
          'PTSD',
          'Schizophrenia',
          'Mood disorders',
          'Psychosis',
          /* CLIENT INSTRUCTION, 2026-11-02: "add insomnia, borderline
             personality disorder". No medication is named for either; the
             listNote hedge covers them like every other entry. */
          'Insomnia',
          'Borderline personality disorder',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I get medication management without an assessment first?',
        a: 'No. Medication management depends on the diagnosis and baseline measurements from your comprehensive psychiatric evaluation.',
      },
      {
        q: 'How often are follow-up appointments?',
        a: 'It depends on your treatment plan and how you’re responding. We’ll set a schedule with you at your assessment.',
      },
      /**
       * CLIENT: the age range served is not stated as a practice policy
       * anywhere. An earlier draft answered a "do you prescribe for children"
       * question with "our providers care for patients across a range of ages",
       * which extrapolated one clinician's bio into a practice-wide scope claim
       * for paediatric psychiatric prescribing. Removed. Restore a real answer
       * once the client confirms the age range.
       */
    ],
  },
  {
    /**
     * MEDICAL WEIGHT MANAGEMENT — NEW SERVICE LINE, CLIENT INSTRUCTION 2026-10-06.
     *
     * The brief arrived as a competitor's printed flyer: doctor-supervised,
     * weekly injections, semaglutide and tirzepatide, 10% off the first month.
     * What is taken from it is the SERVICE. What is not, and why, is the whole
     * of this note — because the next person to read it will have the flyer in
     * front of them and will wonder what happened to three of its four lines.
     *
     * 1. "DOCTOR-SUPERVISED" IS NOT USED, AND COULD NOT BE. Newpoint has no
     *    physician. Both providers are DNP, FNP-BC, PMHNP-BC — doctorally
     *    prepared nurse practitioners, which is why CLAUDE.md's title rule lets
     *    the site say "Dr." beside visible credentials at all. In a weight-loss
     *    advertisement "doctor-supervised" is read as physician-supervised by
     *    every patient who reads it, and asserting it here would be the exact
     *    regulated-fact invention CLAUDE.md forbids. The replacement is not a
     *    weaker claim, it is a more specific one: FNP-BC is the certification
     *    that covers general medical care rather than psychiatric care alone,
     *    and naming it says something true that the flyer cannot.
     *
     * 2. THE NAME IS NOT "WEIGHT LOSS SOLUTIONS". That is the trading name of
     *    the practice on the flyer, at 134 Franklin Corner Road, Lawrenceville
     *    — which is the same town the open address item puts Newpoint in.
     *    Adopting a direct competitor's name in its own market is not a
     *    copy decision. "Medical weight management" is also the term the rest
     *    of this file would have chosen anyway: the sibling services are
     *    "Comprehensive psychiatric evaluation" and "Medication management".
     *
     * 3. THERE IS NO OFFER AND NO PRICE, by the client's decision of
     *    2026-10-06. The flyer's "10% off your first month" implies a monthly
     *    price, a term and an interaction with insurance billing, none of which
     *    anyone has stated. See OPEN_CLIENT_ITEMS.
     *
     * 4. NO OUTCOME IS CLAIMED ANYWHERE ON THIS PAGE. No pounds, no
     *    percentages, no timeframe, no before-and-after. That is an FTC
     *    exposure on any weight-loss page and a clinical one here, and the page
     *    says so out loud in its last section rather than just staying quiet.
     *
     * WHAT MAKES THIS PAGE DEFENSIBLE AT ALL is that the two things it does
     * assert are both already established in this file: the medications are the
     * ones the client named, and the credentials are PROVIDERS[].credentials
     * verbatim. Everything else on the page is either generic patient education
     * or an explicit refusal to claim. There is no research/ source for this
     * service — it postdates the crawl entirely — so the usual "SOURCED" label
     * is unavailable on every line here, and that is itself the reason the copy
     * stays this narrow.
     *
     * THE PROSE LAYOUT IS DELIBERATE, and it makes this the only service page
     * that renders the in-page crisis panel. CLAUDE.md records that the other
     * three dropped it by client decision and that it must return wherever
     * "Keep reading" returns — the prose fallback carries both, so that
     * pairing holds. It is also the right call on this page specifically: a
     * behavioural-health practice advertising weight loss will be read by
     * people with eating disorders, and that is the one service page where the
     * crisis affordance should be above the footer rather than in it. The
     * other layouts were not chosen because 'feature' and 'cards' assume a
     * section shape and a set of photographs this service does not have.
     *
     * NO HERO MASTER YET, so the page falls back to no hero photograph at all —
     * there is no homepage card for this service to borrow a video poster
     * from. PageHero degrades cleanly, because it has a bg-np-blue-900 ground
     * under the image slot; the /services hub did NOT, and drew a transparent
     * hole where the row's photograph goes until that was given a neutral
     * block of its own. See app/services/page.tsx. The artwork is in
     * OPEN_CLIENT_ITEMS.
     *
     * DO NOT GIVE THIS SERVICE A `layout`. It is the one change that could
     * separate the prescribing list from its hedge: `listNote` renders through
     * <SectionList />, which every layout uses today, and the two build
     * assertions guard the data and the render — but the whole arrangement is
     * load-bearing here in a way it is not on a list of diagnoses. The prose
     * layout is also what brings the crisis panel, which is the reason given
     * above for choosing it. Changing the layout changes both.
     *
     * THE DRUG NAMES REACH STRUCTURED DATA ON THREE ROUTES, and that is a
     * decision rather than something inherited. `serviceSchemaFor()` emits
     * `description: s.intro`, and the homepage and /services both map every
     * entry in this array — so a MedicalTherapy node naming semaglutide and
     * tirzepatide ships on / and /services as well as here, on two pages whose
     * visible copy names neither. CLAUDE.md's ADHD note records the opposite
     * property ("it reaches no structured data") and it does not transfer: the
     * ADHD names were in a `list`, these are in `intro`. What travels with
     * them is the intro's own "where a weekly injection is appropriate"; the
     * `listNote` does not. Judged acceptable because the intro's hedge is in
     * the same sentence as the drug names. Revisit if the intro is ever
     * rewritten. Found by healthcare-reviewer, 2026-10-06.
     *
     * REWRITTEN BY THE CLIENT, 2026-11-02, and that hedge went with it. The
     * intro now reads "Some of the medications we prescribe are semaglutide
     * and tirzepatide", so the node carries the names with no clause about
     * when they are appropriate. Recorded, not reverted: it was the client's
     * wording.
     */
    slug: 'weight-management',
    nav: 'Weight management',
    /**
     * This page's own hero master, delivered 2026-10-06. 2752x1536 supplied,
     * served at 2400x1340 — the size both sibling heroes use.
     *
     * OBJECT-POSITION MEASURED OFF THE FRAME. She sits in the right third:
     * her hair starts at y 8%, her eyes sit at y 13% and her chin at y 19%;
     * her face spans x 76-93%, centred on x 84%. The seated figure with her
     * back to the camera is at the far left, and the whole middle of the frame
     * is one continuous wall.
     *
     * The source is 1.79:1 and this header is wider than that at desktop, so
     * cover crops VERTICALLY there — which on this frame means cropping toward
     * her face. y 22% keeps the crop high enough that her eyes stay in the box
     * at 1440 and 1024 without pushing her chin into the navbar pill, whose
     * lower edge sits at about y 83. At 390 the box is taller than 1.79:1,
     * cover scales by height instead, and there is no vertical crop at all.
     *
     * x 50%, not a push to either side: the composition is already balanced
     * about the centre, and moving it horizontally either loses her or loses
     * the figure opposite, which is half of what makes the frame read as a
     * conversation rather than a portrait.
     *
     * CONTRAST IS MEASURED AND RECORDED BELOW, beside the scrim choice. This
     * master is the brightest of the three service heroes — the centre of the
     * frame is a near-white wall — and that is exactly the case the old
     * telehealth hero failed, so it was measured before shipping rather than
     * after.
     */
    heroImage: {
      src: '/images/services/weight-hero-2400.webp',
      /* Describes the photograph and stops there. No claim that either woman is
         a patient, a clinician or anyone at this practice, and no claim that
         this is a Newpoint room — the same restraint the assessment alts
         carry. */
      alt: 'A woman sitting in a sage-green armchair in a plain, light room, listening to someone seated opposite her whose back is to the camera. A notebook and pen rest on a small wooden table between them.',
      objectPosition: '50% 22%',
    },
    /* No appointment button in this hero, matching all three siblings. The
       navbar's, PageCta's and the footer's all remain. */
    hideHeroCta: true,
    /* THE CARD LAYOUT, as on medication-management, since 2026-10-06 — the
       client asked for this page to be built like the others rather than left
       on the prose fallback. The shape fits almost exactly: four sections
       become the grid, and the fifth falls through to its own block below it,
       which is where a chip list belongs and is precisely where
       medication-management's "Conditions we prescribe for" renders. The
       medications section is LAST in this array for that reason, not by
       narrative preference.

       THIS REVERSES A "DO NOT GIVE THIS SERVICE A LAYOUT" NOTE THAT STOOD HERE
       FOR ONE COMMIT, and the reason it was wrong is worth recording. It
       argued the layout could separate the prescribing list from its hedge.
       It cannot: ServiceCards' fall-through block renders the list through
       <SectionList /> with `note={section.listNote}`, which is the same
       component every other layout uses, and both build assertions still fire.
       The hedge was never at risk.

       WHAT THE CHANGE DOES COST is the in-page crisis panel and the "Keep
       reading" cluster, which only the prose fallback carries. That is now
       consistent with all three siblings — CLAUDE.md records that each of them
       dropped both by client decision, and the footer's 988/911 strip is the
       crisis guidance on those routes and renders sitewide. It is a real loss
       on this page specifically, for the reason the eating-disorder line
       exists, and it is recorded here rather than argued: the client asked for
       the pages to match. */
    layout: 'cards',
    /* MedicalTherapy, not MedicalProcedure: this is an ongoing treatment, where
       the assessment is a diagnostic procedure and telehealth is a delivery
       mode. Same reasoning as the note on the schemaType field. */
    schemaType: 'MedicalTherapy',
    /* RENAMED BY THE CLIENT, 2026-10-22: "just put weight management", without
       "medical". The word went from the title, the first section heading, the
       alternateName, the meta strings and the intro together, so the copy and
       the structured data still agree on what the service is called. */
    title: 'Weight management',
    /* Licensed by the intro, which opens on the exact phrase in the page's own
       voice — the field's rule is that this names what the service is actually
       called, not what it could rank for, and an alternateName the copy never
       uses fails that test. Keep the two in step. */
    alternateName: 'Weight management',
    /* "Weight loss" IS IN THE TITLE TAG AND THE H1 IS NOT, deliberately. The H1
       stays "Weight management", which is what the service is called; the
       title tag carries the phrase a patient types. */
    metaTitle: 'Weight Loss and Weight Management in NJ and PA',
    /* ~155 characters. "After an appointment" is in here because it is the
       gate the page is built on, and a search result that states it filters
       out the reader looking for a prescription without one.
       "MEDICALLY SUPERVISED" WAS CUT FROM THIS STRING, and that is finer than
       it looks. healthcare-reviewer, 2026-10-06: it is a term of art in
       weight-loss advertising that readers take to mean PHYSICIAN-supervised,
       and this is the one string most readers meet with no credential beside
       it — in a search result, three sentences of context away from the page
       that would qualify it. The intro still carries it because there the
       supervisor is named in the same sentence. */
    metaDescription:
      'Weight management in NJ and PA. Weekly semaglutide or tirzepatide injections, prescribed and reviewed by our nurse practitioners after an appointment.',
    /* REPHRASED BY THE CLIENT, 2026-11-02: "not referred out" and "when a
       weekly injection is appropriate" came off, and "some of the medications
       we prescribe" replaced "the two we prescribe".
       BRAND NAMES, client request 2026-11-02, in the reviewed form: Wegovy and
       Zepbound only, the two brands approved for weight management. Ozempic
       and Mounjaro (approved for type 2 diabetes) were asked for and left out
       on healthcare-reviewer's advice. True only if the practice prescribes
       the branded products, not compounded ones; see OPEN_CLIENT_ITEMS. The
       not-affiliated sentence sits here, not in the FAQ, because FAQ answers
       ship in FAQPage JSON-LD. */
    intro:
      'Weight management, supervised by our own nurse practitioners. Some of the medications we prescribe are semaglutide (Wegovy®) and tirzepatide (Zepbound®). We’re not affiliated with their manufacturers.',
    /* No brands in JSON-LD, and the "when appropriate" hedge travels with the
       molecule names, since this ships on / and /services too. */
    schemaDescription:
      'Weight management, supervised by our own nurse practitioners. When a weekly injection is appropriate, the medications we may prescribe include semaglutide and tirzepatide.',
    /* Names no modality, and that is not an oversight: whether injections are
       given in the office or self-administered at home is unconfirmed, and
       either answer changes this line. It names the two states because both
       providers are licensed in both, which the client confirmed on
       2026-09-29. See OPEN_CLIENT_ITEMS. */
    modality: 'Prescribed and reviewed by our nurse practitioners in New Jersey and Pennsylvania.',
    /**
     * FOUR CARDS. The card layout renders sections 1-4 as the grid and anything
     * after the fourth as its own block below it; the fifth section (the
     * medications chip list) was removed by the client on 2026-11-02.
     *
     * THE COPY WAS CUT TO FIT, not fitted by shrinking the type. The first
     * draft of this page was written for the prose fallback, which renders a
     * `detail` paragraph under each `body`; the card layout renders `body`,
     * `bullets` and `highlight` and ignores `detail` entirely, so every one of
     * those paragraphs would have vanished silently. Rather than leave them
     * dangling, the half of each that was doing work moved into the body or
     * into a bullet and the rest went. Nothing here is a claim that was not on
     * the page before the redesign.
     */
    sections: [
      {
        heading: 'What weight management involves',
        /* CLIENT-REVIEW — GENERIC. Describes ongoing prescribing care in
           general terms. No duration, no frequency of review, no price, no
           eligibility threshold, no outcome. */
        body: 'This is ongoing care, not a one-time prescription. It starts with an appointment where we go over your health history, what you’ve already tried, and anything you’re currently taking. If a medication is appropriate, we prescribe it from there and review it as you go.',
        bullets: [
          /* CLIENT-REVIEW — GENERIC, and between them these two are the whole
             argument for having this service here rather than at a weight-loss
             clinic. Both are ordinary clinical knowledge rather than claims
             about this practice, and neither names a medication, a mechanism
             or an outcome. */
          'Weight, appetite, sleep, and mood often move together.',
          'Some medications used in psychiatry affect weight directly.',
        ],
        /* The "Run by the providers who already handle your psychiatric
           prescriptions" highlight was removed by the client, 2026-11-02. */
      },
      {
        /* "PRESCRIBES AND REVIEWS", NOT "SUPERVISES", since healthcare-reviewer
           of 2026-10-06. Two reasons, and the second is the stronger one.
           It is more accurate: a nurse practitioner delivers this care rather
           than supervising someone else delivering it. And it breaks a chain —
           "medically supervised" in the intro, a heading asking who supervises,
           and two "Dr."s answering it reassembled the physician inference that
           dropping the flyer's "Doctor-Supervised" was meant to prevent. Boards
           and the FTC judge the net impression, not the vocabulary. */
        heading: 'Who prescribes and reviews your care',
        /**
         * THE CREDENTIALS ARE PROVIDERS[].credentials VERBATIM, and the role
         * clause is what licenses the "Dr." prefix under CLAUDE.md's title
         * rule — assertTitlesQualified() requires "nurse practitioner" or the
         * post-nominals in the same string, and this has both.
         */
        body: 'Dr. Funmilayo Whitaker and Dr. Anastasia O. Ofoegbu are each certified as family nurse practitioners as well as psychiatric-mental health nurse practitioners — DNP, FNP-BC, PMHNP-BC.',
        bullets: [
          /* THE LOAD-BEARING LINE ON THIS PAGE. It is the only thing that puts
             weight management inside these providers' scope at all, and it is
             why the flyer's "doctor-supervised" was worth replacing rather
             than softening: more specific, true, and already evidenced in this
             file. Note what it does NOT say — board certification is not state
             prescriptive authority, and that question is open. */
          'The family certification covers general medical care, not just psychiatric care.',
          /* CLIENT-REVIEW — GENERIC. Claims nothing about chart systems or
             about coordination with outside prescribers. */
          'The provider prescribing for you already knows what else you’re taking.',
        ],
      },
      {
        heading: 'Before medication is prescribed',
        /**
         * THE EATING-DISORDER LINE IS THE POINT OF THIS SECTION, and it is here
         * on clinical-safety grounds rather than marketing ones. A behavioural
         * health practice advertising weight loss will be read by people with a
         * history of anorexia, bulimia or binge eating, for whom appetite
         * suppression is not a neutral intervention. Asking is standard of
         * care; a weight-loss page that does not ask is the thing worth
         * noticing. IT ASKS, IT DOES NOT SCREEN: no criterion is named, nobody
         * is excluded, and nothing invites a history into the contact form,
         * which CLAUDE.md's HIPAA rule forbids.
         *
         * IT MATTERS MORE SINCE THE REDESIGN, not less. On the prose layout
         * this page also carried the shared crisis panel; the card layout does
         * not, so this is now the only eating-disorder-aware content above the
         * footer on the one page that needs it.
         */
        body: 'Tell us what you’re already taking, including medication prescribed elsewhere, and let us know if you have a history of an eating disorder.',
        /* CLIENT INSTRUCTION, 2026-11-02: both bullets ("If you do have that
           history…" and "Nothing is prescribed before an appointment.") were
           removed. The appointment gate is still stated in the FAQ. */
      },
      {
        /**
         * THE REFUSAL SECTION. Unusual on a marketing page and kept on purpose.
         *
         * Weight-loss advertising is the category where outcome claims are
         * policed hardest — by the FTC on the marketing side and by the boards
         * on the clinical side — and the ordinary way a site handles that is to
         * stay silent. Saying it instead does three things silence does not: it
         * tells a patient who has read a competitor's numbers why there are
         * none here, it binds a future editor who might be tempted to add
         * some, and it is the honest answer to the question the page raises.
         */
        heading: 'What we do not promise',
        /* CLIENT-REVIEW — GENERIC. Every clause is a refusal to claim. */
        /* Rephrased at the client's request, 2026-11-02. Still a refusal to
           claim: no amount, no timeframe, no before-and-after. */
        body: 'We don’t promise how much weight you’ll lose or how quickly, and we don’t use before-and-after photos.',
        bullets: [
          /* The standard caveat on these drugs' own labelling, stated about
             the drugs rather than about this practice. */
          'Response varies from person to person, and these medications are not right for everyone.',
        ],
      },
      /* CLIENT INSTRUCTION, 2026-11-02: the fifth section, "The medications we
         prescribe: semaglutide and tirzepatide", with its chip list and hedge,
         was removed. The drugs are now named in the intro only. */
    ],
    faqs: [
      {
        q: 'Do I need an appointment before a weight loss injection is prescribed?',
        a: 'Yes. We don’t prescribe without an appointment with one of our providers.',
      },
      {
        q: 'Are semaglutide and tirzepatide the same thing?',
        a: 'No. Both are weekly injections, but they’re different medications and are not interchangeable. You and your provider decide which one, if either, is right for you.',
      },
      {
        // CLIENT: whether the practice bills insurance for weight-management
        // medication, or runs it as a cash-pay service, is unconfirmed — and it
        // is the question a patient will ask first. This answer states only
        // what is true of US coverage generally and commits the practice to
        // nothing. Replace it with a real answer once that is settled.
        //
        // MEDICARE IS NAMED, and that is a correction rather than detail.
        // healthcare-reviewer, 2026-10-06: /insurance advertises that the
        // practice accepts Medicare, and the exclusion of drugs used for
        // weight loss is STATUTORY under Part D rather than a plan-by-plan
        // variation. "Varies by plan" alone understated it for the one payer
        // on this site's own wall where the answer is close to settled, and a
        // Medicare beneficiary could read the softer version as leaving the
        // door open.
        q: 'Will my insurance cover weight-management medication?',
        a: 'Coverage varies by plan, and many exclude medication prescribed for weight loss — Medicare drug plans generally don’t cover it at all. Check with your insurance company, and let us know what your plan says when you reach out.',
      },
      /**
       * CLIENT: "do I have to be an existing Newpoint patient?" is the other
       * question this page obviously raises, and it is deliberately unanswered
       * — nobody has said whether this is open to new patients, to existing
       * psychiatric patients only, or to both. An invented answer here either
       * turns away business that exists or promises access that does not. See
       * OPEN_CLIENT_ITEMS.
       */
    ],
  },
  {
    /**
     * SUBSTANCE USE AND ADDICTION MANAGEMENT — NEW SERVICE LINE, CLIENT
     * INSTRUCTION 2026-10-22. This closes the OPEN_CLIENT_ITEMS question of
     * whether substance use is an active service line: the practice says it is.
     * The directories already said so — Grow lists addiction for Whitaker,
     * Headway lists "Substance use / addiction" first for Ofoegbu, and both
     * `PROVIDERS[].treats` arrays carry it.
     *
     * WHAT THE PAGE DOES NOT SAY, and why each one is a decision:
     *
     * 1. NO MEDICATION IS NAMED, NOT EVEN A CLASS. Medication for opioid use
     *    disorder means buprenorphine, a Schedule III drug: a DEA registration
     *    and, by telehealth, the DEA's telemedicine rules. Nobody has confirmed
     *    either, so the page says medication management treats the mental
     *    health conditions that come with substance use and says nothing about
     *    prescribing for addiction itself. See OPEN_CLIENT_ITEMS.
     * 2. NO LEVEL OF CARE BEYOND OUTPATIENT. No detox, no withdrawal
     *    management, no residential or intensive outpatient program. Where
     *    someone needs more, the page says we help them find it, which is the
     *    live site's own "referral to follow-up services".
     * 3. NO OUTCOME, NO RECOVERY RATE, NO "SOBRIETY". Same rule as weight
     *    management, for the same reason.
     * 4. NOTHING INVITES A HISTORY INTO THE CONTACT FORM. Substance use records
     *    carry federal confidentiality rules of their own (42 CFR Part 2 where
     *    it applies), on top of CLAUDE.md's HIPAA rule. The FAQ tells people to
     *    leave health details out of their message.
     *
     * THE CARD LAYOUT, as on medication and weight management, since
     * 2026-10-22: the client asked for this page to look like the others. It
     * shipped on the prose layout the same day and moved for that reason.
     *
     * WHAT THE MOVE COSTS, AND WHAT REPLACES IT. The card layout drops the
     * in-page crisis panel and "Keep reading", as it does on both siblings.
     * On an addiction page the crisis lines cannot be left to the footer's
     * fine print, so the FIFTH SECTION, "If you’re in a crisis or an emergency", carries 988,
     * 911 and the SAMHSA National Helpline. ServiceCards renders everything
     * after the fourth section as its own block below the grid, so it sits
     * directly above the FAQ. Keep it fifth and keep it in this array.
     *
     * PHOTOGRAPHS: five, delivered 2026-10-22 from the prompts in
     * design-research/image-prompts-substance-use.md (hero below, cards in
     * app/services/[slug]/page.tsx).
     */
    slug: 'substance-use-and-addiction',
    nav: 'Substance use and addiction',
    /**
     * The hero master, delivered 2026-10-22: 2752x1536, served at 2400x1340
     * like the sibling heroes. He sits in the right third (face at about
     * x 68-78%, y 18-35%), the woman opposite is at the far left with her back
     * to the camera, and the middle is plain wall for the centred copy.
     *
     * y 10%: the header is wider than 1.79:1 at desktop, so cover crops
     * vertically, and a low value keeps his head clear of the navbar pill.
     * x 70%: below lg the box is narrower than the frame and crops
     * horizontally, and 70% keeps him in the window, as on /services.
     */
    heroImage: {
      src: '/images/services/addiction-hero-2400.webp',
      /* Describes the photograph and stops there: no claim that either person
         is a patient, a provider or anyone at this practice. */
      alt: 'A man in an olive sweater sitting forward in a sage-green armchair, listening to a woman seated opposite him with her back to the camera. A notebook and pen rest on a small wooden table between them.',
      objectPosition: '70% 10%',
    },
    hideHeroCta: true,
    layout: 'cards',
    /* MedicalTherapy: ongoing treatment, as with medication and weight
       management. */
    schemaType: 'MedicalTherapy',
    /* The client's name for the service, verbatim. */
    title: 'Substance use and addiction management',
    /* Used in the intro below, which is the condition the field sets. */
    alternateName: 'Addiction treatment',
    metaTitle: 'Addiction and Substance Use Treatment in NJ, PA',
    metaDescription:
      'Outpatient addiction treatment in NJ and PA from psychiatric nurse practitioners, with substance use and mental health looked at in the same plan.',
    intro:
      'Outpatient addiction treatment from our psychiatric nurse practitioners. We look at substance use and your mental health together, in one plan, without judgment.',
    modality: `${DELIVERY_LINE}.`,
    /**
     * FOUR CARDS AND A FALL-THROUGH, which is what the card layout renders.
     * Every line is GENERIC patient education or restates something already
     * established in this file (the assessment as the first appointment, the
     * PMHNP-BC credential, the live site's referral to follow-up services).
     * No medication, no drug class, no outcome, no level of care beyond
     * outpatient.
     */
    sections: [
      {
        heading: 'What substance use and addiction care involves',
        /* The first step is the practice's own: every new patient starts with
           the comprehensive psychiatric evaluation (WHAT_TO_EXPECT). */
        body: 'This is outpatient care for problems with alcohol, drugs, or other substances. It starts with a comprehensive psychiatric evaluation, and your plan is built from there.',
        bullets: [
          'We go over your history, what you’re using, and what you’ve already tried.',
          'You decide with us what you want to change.',
        ],
        highlight: 'No judgment, at the first appointment or after it.',
      },
      {
        heading: 'Substance use and mental health, treated together',
        /* GENERIC clinical knowledge, plus PROVIDERS[].credentials: both are
           PMHNP-BC, which is what puts the mental-health half in scope. */
        body: 'Substance use rarely happens on its own. Depression, anxiety, trauma, and trouble sleeping often occur, and each can make the other harder to treat.',
      },
      /* NO "WHO YOU'LL SEE" SECTION, deliberately. CLAUDE.md's service-page
         furniture rule bars a providers block under a named service, and the
         client did not ask for one. Both provider pages already list this
         service, and both `treats` arrays carry it. */
      {
        /* PATIENT SAFETY, healthcare-reviewer 2026-10-22. An outpatient page
           that offers no withdrawal management must not leave a reader to quit
           alone: stopping alcohol or sedatives abruptly can cause seizures.
           Names no medication and no class. The FAQ below repeats it in
           question form. */
        heading: 'Getting sober',
        body: 'Stopping substances or some medications suddenly can be dangerous. Talk to your providers before you stop, rather than going it alone.',
        bullets: [
          'If you’re in a crisis or an emergency, call 911 or 988, or go to the nearest hospital.',
        ],
      },
      {
        /* "medication management for the mental health conditions" IS THE
           WHOLE MEDICATION CLAIM, and it is scoped on purpose. See note 1
           above. The referral bullet ("If you need more support than
           outpatient care can give…") was removed by the client, 2026-11-02. */
        heading: 'Your treatment plan',
        body: 'Your plan is built around your goals. It can combine psychotherapy and counseling with medication management for the mental health conditions that come with substance use.',
        bullets: ['We review progress with you and adjust medication as needed.'],
      },
      {
        /* THE FALL-THROUGH BLOCK, and the reason it exists: the card layout
           has no crisis panel. Public federal services, stated as they are.
           988 and 911 match CRISIS; the SAMHSA National Helpline is free,
           confidential and open 24/7. */
        heading: 'If you’re in a crisis or an emergency',
        body: 'If you’re in crisis, call 988. In an emergency, call 911. For free, confidential treatment referral and information, SAMHSA’s National Helpline is open 24 hours a day at 1-800-662-4357.',
      },
    ],
    faqs: [
      {
        q: 'What happens at my first appointment for substance use?',
        a: 'A comprehensive psychiatric evaluation, the same first appointment every new patient has. We’ll talk about substance use alongside your mental health, your history, and what you want from treatment.',
      },
      {
        q: 'Do I need a referral for addiction treatment?',
        a: 'No. You can contact us directly. If your insurance plan requires a referral for behavioral health, check with your plan first. Please don’t include health details in your message.',
      },
      {
        /* PATIENT SAFETY, healthcare-reviewer 2026-10-22. An outpatient page
           that offers no withdrawal management must not leave a reader to quit
           alone: stopping alcohol or sedatives abruptly can cause seizures.
           Names no medication and no class. */
        q: 'Should I stop using before my first appointment?',
        a: 'Not on your own. Stopping substances or some medications suddenly can be dangerous. Talk to your providers before you stop, and if you’re in a crisis or an emergency, call 911 or 988, or go to the nearest hospital.',
      },
      {
        /* Answers the question an opioid-use reader arrives with, and commits
           to nothing: whether the practice prescribes for SUD itself is open
           (OPEN_CLIENT_ITEMS, item 1 of the substance-use entry). */
        q: 'Can you prescribe medication for addiction itself?',
        a: 'Ask us when you reach out. Whether medication for the substance use itself is part of your plan is something we’ll talk through at your assessment.',
      },
    ],
  },
];

/**
 * "Therapy, psychiatric care, or both?" on /services. The IDEA comes from
 * SonderMind's therapy and psychiatry pages (client, 2026-10-19: "ideas for
 * the site"); NONE OF THE WORDING DOES, and none of their facts do.
 *
 * Every line is something Newpoint has confirmed:
 *   - psychotherapy and counseling as a service, and "emotional, behavioral,
 *     and mental health challenges": the practice's brochure, 2026-10-19;
 *   - prescribing by the providers: both are PMHNP-BC (PROVIDERS[].credentials);
 *   - "where both are indicated, your plan combines them": the owners,
 *     2026-09-29 (see CLAUDE.md, Terminology);
 *   - care starting with the assessment: WHAT_TO_EXPECT.body (worded as
 *     "you start with", not "every new patient", while weight-management
 *     intake is open).
 *   - who delivers therapy is NOT stated, and the prescribing line beside it
 *     must not be read as an answer; see the psychotherapy OPEN_CLIENT_ITEMS
 *     entry. (healthcare-reviewer, 2026-10-19)
 *
 * DELIBERATELY ABSENT, because nobody has said: who delivers therapy, which
 * modalities (CBT, DBT, ...), session length and frequency. SonderMind states
 * all three for itself; copying their numbers would be inventing ours. Add a
 * row only when the client answers the matching OPEN_CLIENT_ITEMS entry.
 */
export const CARE_GUIDE = {
  heading: 'Therapy, psychiatric care, or both?',
  intro:
    'They help in different ways, and many people benefit from both. Here’s how they differ, so you can tell us, in general terms, what you’re looking for.',
  columns: [
    {
      title: 'Psychotherapy and counseling',
      rows: [
        {
          label: 'What it is',
          value: 'Talk-based care for emotional, behavioral, and mental health challenges.',
        },
        {
          label: 'What it helps with',
          value:
            'Working through what you’re facing, understanding it better, and building ways to cope.',
        },
        { label: 'Medication', value: 'Not part of therapy itself.' },
      ],
    },
    {
      title: 'Psychiatric care',
      rows: [
        {
          label: 'What it is',
          value:
            'Clinical care for mental health conditions, from assessment and diagnosis to medication management.',
        },
        {
          label: 'What it helps with',
          value:
            'Understanding what’s going on, deciding whether medication could help, and managing a condition over time.',
        },
        {
          label: 'Medication',
          value:
            'Prescribed by our psychiatric-mental health nurse practitioners, where appropriate.',
        },
      ],
    },
  ],
  together:
    // "You start with", not "every new patient": whether weight management
    // intake is the same assessment is still open (OPEN_CLIENT_ITEMS, item 8).
    'Where both are indicated, your treatment plan combines them. For therapy, psychiatric care, or both, you start with a comprehensive psychiatric evaluation.',
} as const;

export const GETTING_STARTED = {
  heading: 'Getting started',
  body: 'Three steps from first contact to ongoing care.',
  steps: [
    {
      title: 'Reach out',
      body: 'Call or email us. Calling is the fastest way to reach us, and you can also ask for a free 15-minute consultation. Tell us how to reach you and, in general terms, what you’re looking for.',
    },
    {
      title: 'Comprehensive psychiatric evaluation',
      body: 'Your first appointment is a full psychiatric evaluation. We review your history, identify risk factors, reach a diagnosis, and build a treatment plan with you.',
    },
    {
      title: 'Ongoing care',
      body: 'At follow-up appointments, we manage your medication and track your progress, in person or by telehealth, on a schedule that works for you.',
    },
  ],
} as const;

/**
 * Homepage "What to expect", the four-step patient journey.
 *
 * This is the homepage's process section. It replaces <GettingStarted /> on the
 * homepage, which said the same thing in three steps; that export stays because
 * /new-patients still renders it, and FEATURED_SERVICES still quotes its body.
 *
 * SOURCING: the whole sequence comes from one verbatim passage on the live
 * Services page, recorded at /research/content/services.md line 18:
 *
 *   "The initial visit involves completing a comprehensive psychiatric
 *   evaluation, which identifies risk factors that may impact a patient's
 *   mental health. Mental illness diagnoses are made based on assessments, and
 *   then an effective plan of care is determined using psychotherapy modalities
 *   and psychopharmacology for the individual. The treatment plan involves
 *   collaborating with other professionals to set a regimen of therapy and
 *   prescription medication to improve the person's mental health. As we
 *   evaluate progress, we will continue to provide support and education as
 *   needed."
 *
 * Step 1 is the exception, and comes from /research/content/contact.md instead:
 * contact is phone, email, or the form, and the research explicitly records
 * that there is NO online scheduling widget. "Request an appointment" is the
 * CTA label, not a booking tool, and the copy must not imply one.
 *
 * What is deliberately NOT said here, because no source states it:
 * - How long any step takes, or how long until you are seen. No timings exist
 *   anywhere in /research, and "no invented timings" is the rule for this list.
 * - That the treatment plan is given to you in writing. The source says a plan
 *   of care is "determined", not recorded or countersigned. Still open, see
 *   OPEN_CLIENT_ITEMS.
 * - Named therapy modalities. The source says "psychotherapy modalities"
 *   generically and never names one, so neither does this.
 * - Appointment length, frequency, or cost.
 */
export const WHAT_TO_EXPECT = {
  /**
   * The section's eyebrow pill. Deliberately NOT `heading`: the two were the
   * same string when the bento grid first landed, so the page rendered "What to
   * expect" twice, once as the pill and once as the h2. This names what the
   * section does instead of repeating its title.
   */
  badge: 'How it works',
  heading: 'What to expect',
  body: 'Four steps, from the first contact to ongoing care. Every new patient starts with the same comprehensive psychiatric evaluation.',
  steps: [
    {
      title: 'Request an appointment',
      /**
       * Form or phone, never "book online": /research/services-analysis.md
       * records that intake is phone, email, or contact form only.
       *
       * CLIENT INSTRUCTION, 2026-11-02: "Please don’t include health details
       * in any message" was removed from this step and from GETTING_STARTED's.
       * The contact flow itself still collects no health information.
       */
      body: 'Call or email us. Calling is the fastest way to reach us, and you can also ask for a free 15-minute consultation. Tell us how to reach you and why you’re reaching out.',
    },
    {
      title: 'Comprehensive psychiatric evaluation',
      /**
       * "may be affecting", matching SERVICE_PAGES and the source verbatim
       * ("identifies risk factors that MAY impact a patient's mental health").
       * Dropping the hedge asserts to every reader that risk factors are
       * affecting them, before anyone has assessed them.
       */
      body: 'Your first appointment. We take a full history, identify the risk factors that may be affecting your mental health, and use structured questionnaires and rating scales to set a baseline.',
    },
    {
      title: 'Your treatment plan',
      /**
       * "where both are indicated" is not padding. Without it this promises
       * that every plan includes medication, which is a stronger claim than
       * the source makes ("for the individual") and contradicts this file's
       * own sourced copy in SERVICE_PAGES, two clicks away. It also tells a
       * patient who does not want to be prescribed that this practice will
       * prescribe regardless.
       */
      body: 'We reach a diagnosis through assessment, then build a care plan that combines psychotherapy approaches and medication when both are indicated. If other clinicians are already involved, we set the plan with them.',
    },
    {
      title: 'Follow-up care',
      body: 'At follow-up appointments, we manage your medication and track your progress against that baseline, in person or by telehealth. We adjust as we see how you respond.',
    },
  ],
} as const;

/**
 * Featured services, for the homepage services section.
 *
 * Titles and descriptions are the existing service copy — WHAT_WE_TREAT.services
 * for the two service slots. The last took GETTING_STARTED.body until
 * <WhatToExpect /> arrived above this section with a different step count; it
 * now carries its own literal description, for the reason recorded on that
 * entry. Nothing new is claimed in either case; this is a presentation layer
 * over content that already existed and was already sourced from /research.
 *
 * `footerText` states the care modality exactly as the site states it elsewhere.
 * The telehealth slot was removed on 2026-10-19 with its service page:
 * telehealth is how both services are delivered, not a service of its own.
 * In-person care is never paired with a state — see CLAUDE.md, "Care modality":
 * telehealth is evidenced in both NJ and PA, but the only place-level evidence
 * anywhere in /research is Lawrence Township, New Jersey.
 *
 * `categoryColor` values are existing brand tokens, and `categoryText` is the
 * label colour on them: white (client preference, 2026-10-26; 1.95:1 on
 * turquoise, below AA), white on success (5.04:1).
 */
export type FeaturedService = {
  type: 'featured' | 'card';
  badge: string | null;
  title: string;
  description: string;
  footerText: string | null;
  category: string;
  categoryColor: string;
  categoryText: string;
  video: string;
  poster: string;
  href: string;
  displayOrder: number;
};

export const FEATURED_SERVICES: FeaturedService[] = [
  {
    type: 'featured',
    badge: 'Start here',
    title: 'Comprehensive psychiatric evaluation',
    description:
      'A structured first appointment where we identify risk factors, reach a diagnosis, and build your treatment plan.',
    footerText: 'In person and by telehealth',
    category: 'Assessment',
    categoryColor: 'var(--color-np-turquoise)',
    categoryText: '#ffffff',
    // This footage depicts a person and must not imply a treatment outcome.
    video: '/video/services/evaluation.mp4',
    poster: '/video/services/evaluation-poster.webp',
    href: '/services/psychiatric-evaluation',
    displayOrder: 1,
  },
  {
    type: 'card',
    badge: null,
    title: 'Medication management',
    description:
      'Ongoing prescribing and check-ins, using standardized rating scales to track your progress and catch changes early.',
    footerText: 'In person and by telehealth',
    category: 'Ongoing care',
    categoryColor: 'var(--color-np-turquoise)',
    categoryText: '#ffffff',
    // This footage depicts a person and must not imply a treatment outcome.
    video: '/video/services/medication-management.mp4',
    poster: '/video/services/medication-management-poster.webp',
    href: '/services/medication-management',
    displayOrder: 2,
  },
  {
    type: 'card',
    badge: null,
    title: 'New patients',
    /**
     * A literal string, no longer GETTING_STARTED.body, and deliberately with
     * no step count in it.
     *
     * GETTING_STARTED.body says "Three steps from first contact to ongoing
     * care." That is still true of /new-patients, which lists exactly three and
     * is where this card links. It stopped being true of the HOMEPAGE when
     * <WhatToExpect /> landed directly above this section counting four: a
     * visitor scrolled past four numbered steps and then read a card telling
     * them the process is three, one screen apart. Self-contradiction on a
     * single page is the specific failure the audit records against the live
     * site, so the count comes out of the card rather than out of either
     * section.
     *
     * Edited HERE and not at GETTING_STARTED.body on purpose: that constant is
     * also rendered on /new-patients, above the three-step list it introduces,
     * where "three steps" is the correct and useful thing to say.
     */
    description:
      'How to get in touch, what the first appointment covers, and how ongoing care works.',
    /**
     * No modality line on this slot. The other two describe how CARE is
     * delivered; this one is a process, and "In person and by telehealth" next
     * to "New patients" reads as "you can start by walking in" — which, with
     * the street address still an open item, is the exact impression the
     * care-modality rule in CLAUDE.md exists to prevent. GETTING_STARTED.steps
     * begins with the form or a phone call, not a visit.
     */
    footerText: null,
    category: 'Getting started',
    categoryColor: 'var(--color-np-success)',
    categoryText: '#ffffff',
    // This footage depicts a person and must not imply a treatment outcome.
    video: '/video/services/new-patients.mp4',
    poster: '/video/services/new-patients-poster.webp',
    href: '/new-patients',
    displayOrder: 3,
  },
];

/**
 * The homepage card image for a route, so an interior page's hero and the card
 * that links to it show the same frame. Returns the poster rather than the
 * video: a hero is a still, and the poster is the frame the card shows at rest
 * anyway. Undefined for any route with no card, which is the signal to fall
 * back to the gradient.
 */
export function cardPosterFor(href: string): string | undefined {
  return FEATURED_SERVICES.find((service) => service.href === href)?.poster;
}

/**
 * The homepage sign-off: both providers together, with the client's tag.
 * CLIENT REQUEST, 2026-10-22: "at the end of the home page their picture and
 * with the tag health is wealth". Rendered by <ClosingPortrait />.
 *
 * THE PHOTO IS AT THE EXACT PIXELS SUPPLIED, lossless, on the same rule the
 * client set for the provider portraits (2026-10-19): no next/image, no lossy
 * re-encode. It is lazy and last on the page, so its ~1 MB does not touch the
 * first paint.
 *
 * REPLACED, 2026-11-05 (request, "change the group picture to this"): the
 * supplied 1123x1083 file, whole and uncropped. It is the same photograph as the
 * 2026-10-22 original with 148px off the bottom, tagged Display P3. The tag is
 * kept in the WebP and the pixels are identical to the JPEG supplied. This
 * replaces the 2026-10-30 960x960 crop, so her watch is back in frame.
 *
 * LEFT IS WHITAKER, RIGHT IS OFOEGBU: the left figure wears the same black
 * blazer and polka-dot blouse as Whitaker's studio portrait. The alt carries no
 * "Dr." (CLAUDE.md: never in alt text); the visible caption does, beside the
 * credentials, which is the condition on the prefix.
 */
export const CLOSING_PORTRAIT = {
  tag: 'Health is wealth.',
  image: {
    src: '/images/providers/providers-together.webp',
    width: 1123,
    height: 1083,
    alt: 'Funmilayo Whitaker and Anastasia O. Ofoegbu standing back to back with their arms folded, smiling, against a blue studio backdrop.',
  },
} as const;

export const FAQ = {
  /**
   * The section's eyebrow. A label for the block, not a claim.
   */
  eyebrow: 'FAQ',
  heading: 'Questions before you book',
  /**
   * The only new string in this block, and deliberately not a fact: it
   * restates the invitation the answers below already make ("ask us", in
   * `groups`, and INSURANCE.body's "If yours is not listed, ask us"). Nothing
   * here asserts anything verifiable about the practice.
   */
  intro: 'Don’t see your question? Ask us when you reach out, and we’ll answer it before you book.',
  groups: [
    {
      title: 'Getting started',
      items: [
        {
          q: 'Who will I see?',
          a: 'One of our two providers, Dr. Funmilayo Whitaker or Dr. Anastasia O. Ofoegbu. Both hold a Doctor of Nursing Practice and are dual board-certified as psychiatric mental health and family nurse practitioners, and both are licensed in New Jersey and Pennsylvania.',
        },
        {
          /* CLIENT, 2026-10-19: "We also offer 15 minutes consultations free
             of charge." Who takes the call, and in what format, are open
             items (see OPEN_CLIENT_ITEMS), so this answer commits to neither. */
          q: 'Do you offer a free consultation?',
          a: 'Yes. We offer a free 15-minute consultation, so you can ask your questions before you book. Call or email us to set one up, and please don’t include health details in your message.',
        },
        {
          q: 'What happens at the first appointment?',
          a: 'A comprehensive psychiatric evaluation. We take a full history, identify risk factors, use standardized screening and rating scales where helpful, and finish with a diagnosis and a treatment plan.',
        },
        {
          /* "We see patients in person and also by telehealth" is the
             client's sentence, 2026-10-19. The schedule claim stays bound to
             telehealth, as everywhere else on the site. */
          q: 'Do you see patients in person or by telehealth?',
          a: 'Both. We see patients in person and also by telehealth. Telehealth is available on an expanded schedule, including weekends, evenings, and holidays by request.',
        },
        /* Two questions patients commonly ask (seen on SonderMind's psychiatry
           page, 2026-10-19), answered only with Newpoint's own confirmed
           facts: the assessment comes first (WHAT_TO_EXPECT.body), and the
           plan combines psychotherapy and medication where indicated (owners,
           2026-09-29). Placed after the homepage's four-item preview. */
        {
          q: 'Can I get medication only?',
          a: 'Care starts with a comprehensive psychiatric evaluation. If medication is appropriate, it can be part of your plan with or without psychotherapy. We don’t prescribe without an initial psychiatric evaluation.',
        },
        {
          q: 'Do I need to be in therapy first?',
          a: 'No. You can contact us directly. Care starts with a comprehensive psychiatric evaluation, and we build your plan from there.',
        },
        {
          q: 'Do I need a referral?',
          a: 'You can contact us directly to ask about an appointment. If your insurance plan requires a referral for behavioral health, check with your plan first.',
        },
        {
          q: 'Where do you practice?',
          /* IN LINE WITH DELIVERY_LINE SINCE 2026-10-03. It read "Telehealth is
             available to patients across New Jersey and Pennsylvania. We also
             see patients in person", which bound the states to telehealth
             only — the superseded care-modality construction. This answer is
             quoted verbatim in `Answer.text` on /contact, on the same document
             whose ContactPage.description carries the client's line, so the
             two were contradicting each other in structured data. */
          a: `${DELIVERY_LINE}. Ask us when you reach out, and we’ll confirm what’s available to you.`,
        },
      ],
    },
    {
      title: 'Insurance and costs',
      items: [
        {
          q: 'Which insurance do you accept?',
          a: 'Aetna, Optum, Cigna Evernorth, United Healthcare, Medicare, NJ Medicaid, and Blue Cross Blue Shield Horizon NJ. If your plan is not listed, ask us, and we’ll check.',
        },
        {
          q: 'What if I don’t have insurance?',
          a: 'There’s a session fee, and a sliding scale is available. Ask us about it when you reach out.',
        },
        {
          q: 'How can I pay?',
          a: 'We accept all major credit and debit cards, and cash.',
        },
      ],
    },
  ],
} as const;

export const CONTACT = {
  heading: 'Get in touch',
  body: 'Send us your details and we’ll reach out about an appointment.',
  /**
   * HIPAA-aware v1 per CLAUDE.md: name, email, phone, and a constrained
   * reason-for-contact only. No symptoms, diagnoses, medications, insurance ID,
   * date of birth, free-text clinical prompt, or file upload.
   */
  privacyNote:
    'Please don’t include health information, medical history, or insurance ID numbers in this form.',
  /**
   * Under the phone field, which is REQUIRED since 2026-11-24 (client
   * instruction: "the phone number is a must"). Owner request 2026-11-17: a lead
   * who gives a number gets a call from Joyce, the automated assistant
   * (docs/lead-crm.md "Lead calls"). Said before they submit, so leaving a number
   * is consent to that call (TCPA: automated and AI-voice calls need prior
   * express consent). No "If you add a number": every lead now gives one.
   */
  phoneNote:
    'Joyce, our automated assistant, will call you about your request. The call is recorded, and she may leave a voicemail. You can tell her on the call if you’d rather not be called.',
  reasons: [
    'New patient inquiry',
    'Existing patient',
    'Insurance or billing question',
    'Something else',
  ],
  /**
   * Rendered only once /api/leads has stored the lead in the staff CRM (a 201;
   * docs/lead-crm.md). Never shown for a submission nothing took: someone who
   * believes they are on a waiting list does not call. The form shows the
   * practice's phone number as a link beneath it.
   */
  success: {
    heading: 'Thanks, we got it',
    body: 'We have your details and will reach out about an appointment. If you need us sooner, please call the practice.',
  },
  /**
   * Under the contact form's success and failure messages: focus lands there,
   * and the footer's crisis strip is far below. "Call 988", never "call or
   * text" (client instruction, 2026-11-02).
   */
  crisisNote: 'If you’re in a crisis, call 988, or 911 in an emergency.',
  /**
   * Used ONLY when NEXT_PUBLIC_INTAKE_URL is set, i.e. when the form posts to the
   * BAA-covered intake handler (automation/edge/intake). With the flag off (the
   * default) the site renders OnboardingForm, which posts to /api/leads.
   */
  live: {
    body: 'Send us your details and we’ll reach out about an appointment.',
    codeHeading: 'Check your phone',
    codeBody:
      'We texted a 6-digit code to the number you gave. Enter it here so we know the number is yours.',
    /** Optional. Neutral by design: no reason given, nothing clinical. */
    ageQuestion: 'Are you 18 or older?',
  },
} as const;

/**
 * SMS consent, shown beside an UNTICKED checkbox on the live intake form only.
 *
 * Must match automation/src/domain/consent/wording.ts word for word, version
 * included: the intake handler stores that server-side text verbatim as the
 * consent evidence and refuses a submission made against another version. A
 * test in automation/ fails if the two drift.
 *
 * <!-- CLIENT: placeholder wording (D20). Counsel approves it before the form
 * goes live; production automation refuses to start until it is approved. -->
 */
export const SMS_CONSENT = {
  version: 0,
  text: 'I agree that Newpoint Healthcare Services may text this number about my inquiry and appointments. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of care.',
} as const;

/**
 * `textable` records whether the line accepts SMS, and is a clinical fact, not
 * a presentation flag — which is why it lives here beside the number rather
 * than in whichever component happens to render it.
 *
 * 988 accepts text nationwide. 911 does not: text-to-911 depends on the local
 * PSAP supporting it and is not available everywhere, so offering a Text
 * button would promise a route that can silently go nowhere in an emergency.
 * Any line added here must have this checked, not guessed.
 *
 * CLIENT INSTRUCTION, 2026-11-02: the site says "call 988", never "call or
 * text". 988 still accepts text, so `textable` is false on it by the client's
 * choice, not because the fact changed. That removes the "Text 988" button.
 */
export const CRISIS = {
  heading: 'If you’re in a crisis or an emergency',
  items: [
    {
      label: '988',
      href: 'tel:988',
      textable: false,
      title: 'Suicide and Crisis Lifeline',
      body: 'Call 988, any time, for free and confidential support in a crisis.',
    },
    {
      label: '911',
      href: 'tel:911',
      textable: false,
      title: 'Medical emergency',
      body: 'Call 911 or go to your nearest emergency room if you or someone else is in immediate danger.',
    },
  ],
} as const;

/**
 * Insurance and billing as its own destination.
 *
 * The audit flags that coverage information is currently buried at the bottom
 * of the live Services page. Cost is the first objection most people arrive
 * with, and "does Newpoint take Aetna" is a query that needs a page to land on.
 *
 * Payer list, session fee, sliding scale, and accepted payment methods are all
 * confirmed in /research/services-analysis.md. Nothing else is claimed: no
 * copay figures, no self-pay rate, no sliding-scale criteria.
 */
export const INSURANCE_PAGE = {
  title: 'Insurance and payment',
  metaTitle: 'Insurance Accepted | Psychiatric Care NJ and PA',
  // Payer names are written exactly as the practice publishes them, here and
  // everywhere else. An abbreviation in a meta description is still a second
  // spelling of a verifiable name, and NAP-style consistency applies to payers
  // as much as to the practice name.
  metaDescription:
    'Newpoint accepts Aetna, Optum, Cigna Evernorth, United Healthcare, Medicare, NJ Medicaid, and Blue Cross Blue Shield Horizon NJ.',
  intro:
    'We accept most major plans in New Jersey and Pennsylvania, and we offer a sliding scale if you’re paying without insurance. If cost is why you’ve been putting this off, start here, then ask us.',
  sections: [
    {
      heading: 'Plans we accept',
      body: 'Don’t see your plan? Ask us anyway. We can check your coverage before your first appointment.',
    },
    {
      heading: 'Paying without insurance',
      body: 'If you’re paying out of pocket, there’s a session fee, and a sliding scale is available. Ask us what your appointment will cost before you book.',
      // CLIENT: the self-pay session fee and the sliding-scale criteria are not
      // published anywhere. Publishing both is a meaningful conversion win and a
      // strong signal for "psychiatrist cost" queries. Supply figures to add here.
    },
    {
      heading: 'How you can pay',
      body: 'We accept all major credit and debit cards, and cash.',
    },
    {
      heading: 'Before your first appointment',
      body: 'Have your insurance info handy when you reach out so we can verify your coverage.',
    },
  ],
  faqs: [
    {
      q: 'Do you take Medicare?',
      a: 'Yes. We accept Medicare and NJ Medicaid.',
    },
    {
      q: 'What if my plan is not listed?',
      a: 'Ask us. We’ll check your coverage before your first appointment and tell you what it would cost if you’re out of network.',
    },
    {
      q: 'Do I need a referral?',
      a: 'You can contact us directly. If your plan requires a referral for behavioral health, check with your plan first.',
    },
    {
      q: 'Is there a sliding scale?',
      a: 'Yes, for patients paying without insurance. Ask us about it when you reach out.',
    },
  ],
} as const;

/**
 * The Pennsylvania page. ADDED 2026-12-21.
 *
 * WHY IT EXISTS. The practice is licensed in two states and says so on nine
 * pages, but until now Pennsylvania appeared only as a WORD on pages whose
 * subject is something else — a service, a provider, a payer list. There was no
 * page whose subject is psychiatric care in Pennsylvania, so there was nothing
 * for that search to match and nothing for an AI assistant to cite when asked
 * who treats Pennsylvania. `seo.keyword-research` has been seeding PA terms at
 * state level since launch (automation/src/domain/seo/seed-matrix.ts) and every
 * one of them pointed at a page that did not exist.
 *
 * EVERY CLAIM BELOW IS ALREADY CONFIRMED AND ALREADY PUBLISHED ELSEWHERE ON
 * THIS SITE. Nothing here is new about the practice, which is the only safe way
 * to write a state page for a regulated client. Specifically:
 *   - PA licensure for both providers: PROVIDERS[].licensed, and Dr. Ofoegbu
 *     states hers in her own words in her bio.
 *   - Delivery across both states: DELIVERY_LINE, BUSINESS.serviceArea.
 *   - The four services: SERVICE_PAGES, each already described as delivered in
 *     New Jersey and Pennsylvania.
 *   - The payers named: the "Accepted in both states" group ONLY, and only its
 *     `confirmed: true` entries.
 *
 * TWO THINGS THIS PAGE MUST NEVER SAY, and both are easy to add by accident:
 *
 * 1. THAT THERE IS A PENNSYLVANIA OFFICE. Three PA addresses have surfaced
 *    (Morrisville, 225 Lincoln Hwy Ste 176 Fairless Hills, and the directory
 *    listings) and NOT ONE is confirmed as a place that sees patients — see
 *    OPEN_CLIENT_ITEMS. This page therefore leads with telehealth, which is
 *    unambiguous, and claims no PA location, no PA phone and no PA hours. It
 *    also carries no photograph, because any interior shot beside an H1 reading
 *    "in Pennsylvania" reads as a picture of a Pennsylvania office.
 *
 * 2. THAT THE PENNSYLVANIA-SPECIFIC CARRIERS ARE ACCEPTED. Capital Blue Cross,
 *    Highmark, Independence Blue Cross and Geisinger are all `confirmed: false`
 *    in PAYER_GROUPS, deliberately, with the note that a PA patient who booked
 *    on the strength of seeing Highmark would have been told something the
 *    practice has not confirmed. That reasoning is STRONGER on a page written
 *    for Pennsylvania readers, not weaker. Only the both-states carriers appear
 *    here, and the page sends readers to /insurance to ask rather than implying
 *    the list is complete.
 */
export const PENNSYLVANIA_PAGE = {
  title: 'Psychiatric care in Pennsylvania',
  /* The H1 and the meta title carry the search term plainly. "Nurse
     practitioner", never "psychiatrist": neither provider is one, and the
     titles rule in CLAUDE.md is a licensure matter, not a style choice — which
     is also why "psychiatrist" is not seeded in the keyword matrix. "Psychiatric
     care" is the honest term for what they do and is the higher-volume query. */
  /* NO "| Newpoint" SUFFIX HERE. The root layout's title template is
     `%s | Newpoint` (app/layout.tsx), so a suffix written into a metaTitle is
     emitted twice — the first draft of this page shipped
     "Psychiatric Care in Pennsylvania | Newpoint | Newpoint". No other
     metaTitle in this file carries the brand, and none should. "Telehealth"
     earns its place in front: it is the modality this page is actually about
     and it is in the queries a Pennsylvania reader types. 43 characters, 54
     with the suffix, inside Google's ~60 character display limit. */
  metaTitle: 'Telehealth Psychiatric Care in Pennsylvania',
  /* NO AGE RANGE. An earlier draft said "for adults"; the age range the
     practice treats is an OPEN CLIENT ITEM (see OPEN_CLIENT_ITEMS), so the
     word would have been the one unconfirmed fact on a page whose whole
     premise is that it asserts nothing new. */
  metaDescription:
    'Telehealth psychiatric evaluation and medication management for Pennsylvania residents, from two doctorate-prepared nurse practitioners licensed there.',
  /* THE FIRST FORTY WORDS NAME THE PRACTICE AND ITS BASE, which is what an AI
     assistant quotes and what a search engine resolves an entity from. An
     earlier draft opened with "a Newpoint provider" and never said who
     Newpoint is or where it sits — a passage that reads fine on a site and
     carries nothing when lifted off it. Naming Lawrence Township up front also
     keeps the page honest: the reader learns the office is in New Jersey
     before they read that they can be seen anywhere in Pennsylvania. */
  intro:
    'Newpoint Healthcare Services is an outpatient psychiatric and behavioral health practice based in Lawrence Township, New Jersey. Both of our nurse practitioners are licensed in Pennsylvania, so if you live in Pennsylvania you can be seen by telehealth, anywhere in the state, without travelling.',
  sections: [
    {
      heading: 'Licensed to treat you in Pennsylvania',
      /* "NOT BY A LOCUM OR A ROTA" WAS REMOVED, 2026-12-21. It was written as
         a flourish on the sentence before it, but it is a claim about how the
         practice staffs itself, nothing on this site sources it, and it would
         be falsified the day a third clinician or any cover arrangement
         appears. What remains follows directly from PROVIDERS: there are two
         of them and both hold both licences. */
      /* "AS PSYCHIATRIC MENTAL HEALTH AND FAMILY NURSE PRACTITIONERS" IS NOT
         OPTIONAL HERE. The first draft read "...hold a Doctor of Nursing
         Practice and are dual board-certified", with no practitioner noun
         anywhere in the sentence. The build check's qualifier set is
         /nurse practitioner|PMHNP-BC|FNP-BC/i and it deliberately EXCLUDES
         "Doctor of Nursing Practice" — a degree name beside a bare "Dr." reads
         more physician-like, not less. Two strings shipped this way on
         2026-10-01 and were caught; this was the third. It escaped the
         assertion only because PENNSYLVANIA_PAGE was not in the RENDERED list
         at the foot of this file, which it now is. */
      body: 'Dr. Funmilayo Whitaker and Dr. Anastasia O. Ofoegbu both hold a Doctor of Nursing Practice and are dual board-certified as psychiatric mental health and family nurse practitioners. Both are licensed in New Jersey and in Pennsylvania, so a Pennsylvania resident is seen by the same two clinicians as a New Jersey one.',
    },
    {
      heading: 'How appointments work from Pennsylvania',
      /* "BY VIDEO", NOT "BY SECURE VIDEO", 2026-12-21. The site names no
         video platform and nothing in this repo records a BAA with one, so
         "secure" was an assertion about a technical control on a page whose
         whole premise is that it asserts nothing new. It carries no
         information "by video" does not. Restore it only once the practice
         names the platform and confirms the BAA. */
      body: 'Appointments are by video. You need a private space, a phone or computer with a camera, and an internet connection. Telehealth runs on an expanded schedule, including evenings and weekends by request, which is usually how people fit a first appointment around work.',
    },
    {
      heading: 'Where you can be seen',
      /* Deliberately a statement about LICENSURE and nothing about premises.
         "Anywhere in Pennsylvania" follows from a state licence; it does not
         imply an office, and the sentence does not mention one. */
      body: 'Anywhere in Pennsylvania. A state licence covers the whole state, so where you live in it makes no difference to whether you can be seen — Philadelphia, Pittsburgh, Erie, Scranton or a town with no psychiatric provider nearby.',
    },
    {
      heading: 'Before you book',
      body: 'Every new patient starts with a comprehensive psychiatric evaluation. A free 15-minute consultation is available first if you would rather talk before committing to one. Have your insurance details to hand when you reach out so we can check your coverage.',
    },
  ],
  faqs: [
    {
      q: 'Do I have to live in Pennsylvania to be seen?',
      a: 'You need to be physically in Pennsylvania or New Jersey at the time of your appointment, because those are the two states Newpoint’s providers are licensed in. Where you are matters more than where you live.',
    },
    {
      q: 'Is this in person or online?',
      /* Answers the premises question head-on instead of leaving a reader to
         infer an office. The in-person offer is stated for the state where
         there is a confirmed address, and for nowhere else. */
      a: 'For Pennsylvania patients, by video. The practice’s office is in Lawrence Township, New Jersey, and in-person appointments there can be arranged if you would prefer to travel.',
    },
    {
      q: 'Which insurance do you take in Pennsylvania?',
      a: 'Newpoint accepts Aetna, Cigna Evernorth, United Healthcare, Optum and Medicare in both New Jersey and Pennsylvania. If your plan is a Pennsylvania one and you do not see it, ask us — we will check your coverage before your first appointment rather than guess.',
    },
    {
      q: 'Can you prescribe for me in Pennsylvania?',
      /* NO DRUG AND NO DRUG CLASS IS NAMED, and that is deliberate. An earlier
         draft of this answer said "controlled substances in particular", which
         would have implied a DEA registration — a regulated fact nobody has
         confirmed, and the exact thing the ADHD prescribing rule in CLAUDE.md
         keeps off /services/medication-management. The same rule binds here:
         what will be prescribed is decided clinically and is not a promise
         this page can make. Do not add a class back.

         "UNDER THE SAME PENNSYLVANIA LICENCE AS EVERY OTHER PART OF YOUR
         CARE" WAS REMOVED, 2026-12-21, and the clause was wrong in law rather
         than merely unsourced. Pennsylvania does NOT grant prescriptive
         authority with the CRNP licence: the Board grants it separately and
         requires a written collaborative agreement with a physician, with
         further limits by controlled-substance schedule. This repo already
         held the correct statement — see part (7) of the weight-management
         entry in OPEN_CLIENT_ITEMS below — and an earlier version of this
         comment asserted the opposite, which is how the clause survived a
         read. It is worse than ordinary copy: `faqSchemaFlat` emits every
         answer verbatim as `acceptedAnswer.text`, so it shipped as
         machine-readable FAQPage on the route. Do not restate the mechanism
         in any form; that prescribing happens in both states is already
         published on the two service pages and needs no explanation here. */
      a: 'Yes. Medication management is one of our four services and is provided to patients in both states. What is right for you is decided at your evaluation, not in advance.',
    },
    {
      /* REPLACED THE WAIT-TIME QUESTION, 2026-12-21. It read "How soon can I
         be seen? — Reach out and we will tell you", which is a non-answer: it
         carries nothing for a reader and nothing for an engine or an assistant
         quoting the page, and the CTA below already says to call. A real wait
         time cannot go here — none is sourced, and publishing one would be a
         promise about capacity. This question is answerable from what the page
         already says and is the thing a first-time telehealth patient has to
         arrange before the appointment. */
      q: 'What do I need for a video appointment?',
      /* "JOINING INSTRUCTIONS", NOT "THE LINK ... NOTHING TO INSTALL", 2026-12-23.
         Same reason the section above says "by video" and not "by secure
         video": the site names no video platform and nothing in this repo
         records one. "A link, nothing to install" is a claim about which
         platform the practice uses — it rules out every client that needs an
         app — and these FAQs ship as FAQPage JSON-LD, so it would have been
         asserted machine-readably too. A patient told to expect a browser
         link and then sent an app install has been told something the
         practice never confirmed. Restore the specific wording once the
         practice names the platform. */
      a: 'A private space where you can talk, a phone or computer with a camera, and an internet connection. Newpoint sends joining instructions before your appointment.',
    },
  ],
} as const;

/**
 * New patient page. Expands GETTING_STARTED into a destination that can rank
 * for "how to start psychiatric treatment" style queries and carry the HIPAA
 * and crisis guidance where a new patient will actually read it.
 */
export const NEW_PATIENTS_PAGE = {
  title: 'Starting care at Newpoint',
  metaTitle: 'New Patients | Starting Psychiatric Care',
  metaDescription:
    'What to expect as a new patient at Newpoint: how to get in touch, your first psychiatric evaluation, and how ongoing care works in NJ and PA.',
  intro:
    'Starting psychiatric care can feel like a big step, so here’s the whole process, start to finish. Three steps, no surprises.',
  expectations: [
    {
      heading: 'You’ll see a provider directly',
      body: 'There are two of us. You’ll see Dr. Funmilayo Whitaker or Dr. Anastasia O. Ofoegbu. Both hold a Doctor of Nursing Practice and are dual board-certified as psychiatric mental health and family nurse practitioners.',
    },
    {
      // Scope, not duration: session length is not published anywhere, so no
      // relative claim about appointment length is made.
      heading: 'Your first appointment',
      body: 'It’s a comprehensive psychiatric evaluation that covers risk factors, structured questionnaires and your symptoms, concluding with a diagnosis and treatment plan.',
    },
    {
      heading: 'Follow-up appointments can be in person or by video',
      /* IN LINE WITH DELIVERY_LINE SINCE 2026-10-03. It read "Telehealth runs
         across New Jersey and Pennsylvania … In-person appointments are
         available too", which bound the states to telehealth and left
         in-person attached to none — the construction the client superseded.
         This page renders the CTA band, whose meta row is the client's line,
         so the two were disagreeing about geography a screen apart. The
         schedule sentence stays bound to telehealth, for the reason recorded
         on CONTACT_PAGE.areaNote. */
      body: `${DELIVERY_LINE}. Telehealth runs on an expanded schedule including weekends, evenings, and holidays by request — ask us which works best for you.`,
    },
  ],
  // CLIENT: no "what to bring" checklist is published anywhere and none is
  // invented here. A short list (photo ID, insurance card, current medication
  // list, pharmacy details) is standard and would strengthen this page — confirm
  // what the practice actually asks for before adding it.
  // "What not to send us" (privacyHeading/privacyBody) removed by the client,
  // 2026-11-02.
  /**
   * This aside is exactly where someone realising they cannot get help through
   * the form is looking, so the crisis numbers belong in it rather than only in
   * the page's closing block.
   */
  privacyCrisis:
    'If you’re in a crisis or an emergency, call 988 for the Suicide and Crisis Lifeline, or call 911 or go to your nearest emergency room.',
} as const;

/**
 * Contact page copy.
 *
 * Every fact is already in BUSINESS above or in /research/content/contact.md.
 * Nothing new is introduced: no hours, no address, no general inbox, and no
 * booking link — the research confirms the live site has no online scheduling
 * widget, so the page routes to the existing appointment form, the phone
 * numbers and the two provider inboxes.
 */
export const CONTACT_PAGE = {
  title: 'Contact Newpoint',
  metaTitle: 'Contact | Psychiatric Care in NJ and PA',
  metaDescription:
    'Contact Newpoint for psychiatric care across New Jersey and Pennsylvania, by telehealth and in person. Call or email us to request an appointment.',
  intro: `Call or email us to request an appointment. ${DELIVERY_LINE}.`,
  /**
   * CLIENT: no practice-wide inbox exists, so both named provider addresses are
   * listed rather than inventing an info@ or contact@.
   * Hours of operation were confirmed by the client on 2026-12-19 and /contact
   * now shows the week in the office card, from BUSINESS.hours.
   * The street address IS confirmed (2026-12-19) and /contact now shows it
   * under the service area, not instead of it: the service area is where care
   * may be given, the address is the one office we can name. Both are true and
   * they are different claims.
   */
  // Verbatim roles only: research/business-nap.md records (609) 527-9438 as the
  // primary number and the other two as additional lines. It does not say which
  // is answered first, and it does not label any of them by state — the 215 area
  // code is an inference, not a published fact.
  phoneNote: 'Try the main line first. The other two numbers reach the practice too.',
  // Same prohibition set as CONTACT.privacyNote and NEW_PATIENTS_PAGE.privacyBody,
  // including date of birth. /contact may be a patient's only read.
  emailNote: 'Email goes straight to the providers.',
  /**
   * BOTH MODES, BOTH STATES, matching DELIVERY_LINE. This paragraph used to
   * bind the two states to telehealth and leave in-person attached to neither,
   * under the care-modality rule that CLAUDE.md superseded on 2026-10-02 — and
   * the result was a page that asserted the client's line in its intro and
   * hedged it under a heading reading "Where we see patients". healthcare-
   * reviewer raised that contradiction as a High; this is the half of the fix
   * that lives in the copy.
   *
   * THE SCHEDULE SENTENCE IS KEPT WORD FOR WORD, AND IT STAYS BOUND TO
   * TELEHEALTH, and it is a DIFFERENT claim from the office hours confirmed on
   * 2026-12-19. BUSINESS.hours says when the OFFICE is open; this sentence says
   * telehealth runs wider than that, by request, and nobody has quantified how
   * much wider. Do not let the arrival of office hours collapse the two.
   *
   * It was briefly a trailing clause on the delivery line, which kept every
   * word and still changed the claim: "in person or telehealth services …, on
   * an expanded schedule including weekends, evenings and holidays" offers a
   * Saturday IN-PERSON appointment, which nobody at the practice has said
   * exists. The client's 2026-10-02 decision was about where and how care is
   * delivered, not when. healthcare-reviewer caught it as a High the same day.
   * Every other surface in this file binds that schedule to telehealth; so
   * does this one again.
   */
  areaNote: `${DELIVERY_LINE}. Telehealth runs on an expanded schedule including weekends, evenings, and holidays by request. Ask us what works for you.`,
} as const;

/**
 * Every indexable route, in one place, consumed by app/sitemap.ts. Adding a
 * page means adding it here, or it will not be submitted to search engines.
 *
 * `priority` is a hint only and search engines largely ignore it; it is kept
 * because it costs nothing and expresses the intended hierarchy.
 *
 * Not `as const`: the spread entries are computed by .map() and so are already
 * widened to { path: string; priority: number }. `as const` would only freeze
 * the one hand-written entry and read as a stronger guarantee than it gives.
 */
/* FAQ_PAGE IS GONE, 2026-10-01, and it was deleted rather than left orphaned.
   It held two strings: a metaTitle and a metaDescription for /faq. That route
   was merged into /contact and deleted, so the only page that read them does
   not exist, and /contact keeps CONTACT_PAGE's own pair — a page gets one
   title and one description, not two. Nothing else referenced it.

   The FAQ's actual content was never here: the questions, answers, group
   titles, heading and intro are all in FAQ above, where they always were, and
   they now render on /contact under id="faq". */

/**
 * The /providers index.
 *
 * It exists because the navbar's "Providers" link pointed at `/#providers`, a
 * homepage anchor, while `/providers/[slug]` pages already existed with nothing
 * linking to them as a set. The link now has a destination of its own.
 *
 * NO NEW CLAIMS. `title` is the heading app/services/page.tsx already uses for
 * its provider section. `intro` is NEW_PATIENTS_PAGE's own sentence, reused
 * verbatim rather than rewritten — the only edit is dropping its opening
 * "There are two of us." which reads as a line in a numbered list of
 * expectations rather than as a page introduction. Everything it asserts is
 * confirmed: both providers' doctorate and dual certification are in their own
 * bios, and the two-provider count is in PRACTICE_FACTS.
 *
 * The cards themselves render nothing but PROVIDERS fields, verbatim.
 *
 * "Dr." IS IN THIS INTRO, under the sitewide override of 2026-10-01, and the
 * sentence carries "nurse practitioners" itself — which is the condition the
 * override puts on the prefix rather than an accident of phrasing. Do not trim
 * that clause without removing the titles with it.
 *
 * THE VERIFIED BADGE IS STILL /services-ONLY. The two were decided separately,
 * and the title override does not widen the badge.
 */
export const PROVIDERS_PAGE = {
  title: 'Providers you’ll see',
  /* CLIENT-REVIEW — metadata, composed from confirmed facts only: the
     two-provider count (PRACTICE_FACTS), the role string (CLAUDE.md's
     canonical "Psychiatric-Mental Health Nurse Practitioner", here in its
     plural common-noun form) and the licensure confirmed by the client on
     2026-09-29. No credential is claimed that a bio does not already state. */
  metaTitle: 'Our Providers',
  metaDescription:
    'The two psychiatric-mental health nurse practitioners at Newpoint, both licensed in New Jersey and Pennsylvania.',
  intro:
    'You’ll see Dr. Funmilayo Whitaker or Dr. Anastasia O. Ofoegbu. Both hold a Doctor of Nursing Practice and are dual board-certified as psychiatric mental health and family nurse practitioners.',
} as const;

export const ROUTES: { path: string; priority: number }[] = [
  { path: '/', priority: 1.0 },
  { path: '/services', priority: 0.9 },
  ...SERVICE_PAGES.map((s) => ({ path: `/services/${s.slug}`, priority: 0.8 })),
  { path: '/insurance', priority: 0.8 },
  { path: '/new-patients', priority: 0.8 },
  /* 0.9, level with /services and /contact rather than with the 0.8 interior
     pages. The practice is licensed in two states and this is the only page
     that addresses the second one; the homepage covers New Jersey by carrying
     the address. Added 2026-12-21. */
  { path: '/pennsylvania', priority: 0.9 },
  /* 0.9, and it now carries the FAQ as well. /faq was a route of its own with
     priority 0.7 until 2026-10-01; its questions, its FAQPage schema and its
     URL all moved here, and next.config.ts 301s the old path to /contact#faq.
     Re-adding it to this list would put a redirecting URL in the sitemap,
     which is the one thing a sitemap should never contain. */
  { path: '/contact', priority: 0.9 },
  /* The index sits above its own detail pages, same as /services does. */
  { path: '/providers', priority: 0.8 },
  ...PROVIDERS.map((p) => ({ path: `/providers/${p.slug}`, priority: 0.7 })),
];

/**
 * Every regulated fact still missing. Keep this list current: it is the
 * single place to check what is still owed by the client before launch.
 *
 * MANY OF THESE NOW HAVE A CANDIDATE ANSWER, and none of them has a confirmed
 * one. `research/provider-directories.md` (captured 2026-09-29) reconciles what
 * the providers have published about themselves on Grow Therapy, Headway, U.S.
 * News and Doximity. It supplies a street address corroborated three ways, an
 * NPI, both state licence numbers, a Pennsylvania office, and candidate answers
 * on ADHD, substance use, age range and therapy modalities.
 *
 * A directory profile is not a primary source. Items below say where the
 * evidence now sits; they stay open until the client confirms.
 *
 * One item the capture opened has already closed. Headway's licensure field
 * gave Ofoegbu New Jersey only, which put the site's two-state claim for her in
 * doubt; the client confirmed on 2026-09-29 that both providers are licensed in
 * both states. Her licence NUMBER is still outstanding and lives in the
 * licence-numbers item below.
 */
export const OPEN_CLIENT_ITEMS = [
  'FREE 15-MINUTE CONSULTATION, added 2026-10-19 on the client\'s instruction ("We also offer 15 minutes consultations free of charge"). It now appears in the FAQ, in step one of "What to expect" and "Getting started", and in the closing band\'s assurance row on nine pages. The site deliberately says nothing about HOW it works, because nobody has said: (1) who takes it, a provider or front-desk staff; (2) by phone, by video, or either; (3) new patients only, or anyone; (4) whether it is clinical (it must not imply an assessment, a diagnosis or a prescription happens in 15 minutes); (5) how to book it, if not the same call or email as an appointment; (6) whether a caller outside New Jersey and Pennsylvania can have one, since both providers are licensed in those two states only; (7) if a provider takes it, whether it starts a clinical relationship (documentation, what happens if a caller is in crisis). ALSO: /services lists "Psychiatric consultation" among treatment options, a different thing with nearly the same name; a reader can take the free one for that clinical one. Confirm what "Psychiatric consultation" is, or rename one of them. The FAQ answer and the band are written so a yes to any of these needs at most one added clause',
  'PRE-LAUNCH — MEDICAL WEIGHT MANAGEMENT: SIX FACTS, AND THE PAGE SHIPS WITHOUT ANY OF THEM. /services/weight-management was built on 2026-10-06 from a one-line brief and a competitor\'s flyer. Everything it asserts is either the client\'s own instruction (semaglutide, tirzepatide, weekly injections) or PROVIDERS[].credentials verbatim; everything below is what it had to refuse to say, and each one is a real question a patient asks before booking. (1) IS THIS OPEN TO NEW PATIENTS, or to existing psychiatric patients only, or both? The page cannot say, and the FAQ that would answer it is deliberately absent. This is the one that decides whether the page earns anything. (2) BRAND OR COMPOUNDED? The page names generic molecules only, which is true either way, and names no brand anywhere. If the practice dispenses or prescribes compounded semaglutide or tirzepatide that is a materially different claim with live FDA exposure, and the page would need to say so. (3) IN-OFFICE OR SELF-ADMINISTERED INJECTIONS? `modality` names no delivery mode because of this. The flyer implies a weekly visit; an at-home pen is the more common arrangement; neither is confirmed. (4) PRICE AND TERMS. The client declined an introductory offer on 2026-10-06, so nothing about money ships. If the flyer\'s "10% off your first month" is ever wanted, it needs the monthly price, the term, the expiry, and whether it applies to insurance-billed patients. (5) INSURANCE OR CASH-PAY. The FAQ answers this with what is true of US coverage generally and commits the practice to nothing. (6) DOES IT HOLD FOR BOTH PROVIDERS? app/providers/[slug]/page.tsx lists every SERVICE_PAGES entry on both provider pages, so adding this service has already asserted that both of them offer it. Both hold FNP-BC, so it is plausible for both — but it is the same practice-wide-versus-per-provider question the payer list and the ADHD line both carry, and nobody has answered it for this service either. (7) STATE PRESCRIPTIVE AUTHORITY, WHICH IS THE ONE THAT PUTS THIS SERVICE INSIDE THE PROVIDERS\' LEGAL SCOPE AT ALL. The page names FNP-BC, which is a BOARD CERTIFICATION and not a state authorization — healthcare-reviewer, 2026-10-06. Pennsylvania ties a CRNP\'s practice and prescriptive authority to the specialty registered WITH THE BOARD and requires a written collaborative agreement plus separately granted prescriptive authority; New Jersey prescribing runs under a joint protocol with a collaborating physician unless the APN qualifies for the practice-hours exemption. This repo holds no evidence either provider\'s NJ APN or PA CRNP credential is registered in the FAMILY specialty — the one candidate number, PA SP016195, carries no specialty, and every directory signal in research/ is psychiatric. Ask the practice to confirm family-specialty registration in both states, and that the PA collaborative agreement and the NJ joint protocol cover weight-management prescribing. Nothing on the page changes if the answers are yes. ESCALATED 2026-12-21, AND THIS PART IS NOW BLOCKING RATHER THAN BACKGROUND: /pennsylvania publishes all four services under \'What we provide in Pennsylvania\' and emits all four as Offers under a Service node whose areaServed is the state, so the family-specialty claim is now asserted to Pennsylvania readers in copy AND in structured data, on a route whose only stated modality is video. The repo escalates an open item when the claim it guards starts shipping; this is that. Do not remove the service from the page — get the answer before the route is submitted for indexing, and ask the two telehealth halves alongside it: whether prescriptive authority for each class holds BY VIDEO in Pennsylvania, and whether the collaborative agreement covers it. /pennsylvania is the first route that answers \'can you prescribe\' with \'Yes\' to a reader who will never be in the room. (8) WHICH APPOINTMENT IS THE INTAKE, AND THIS ONE HAS A CONSENT DIMENSION. The weight-management page says "an appointment" five times and never says which. The homepage says "Every new patient starts with the same comprehensive psychiatric evaluation", and /new-patients says it again. Either that is still true — in which case a patient enquiring about weight loss is being psychiatrically assessed and having a psychiatric record created, and the page should say so before they book — or it is no longer true, and the homepage now makes a claim on behalf of a service line that postdates it. There is a billing question underneath: a weight-management intake coded as a comprehensive psychiatric evaluation is an exposure of its own. CLOSE THIS ONE FIRST',
  'Exact legal business name from the LLC formation documents ("Newpoint" vs "New Point")',
  "MAP PIN. OPENED 2026-12-21, when the listing's place record was resolved from the owner account (BUSINESS.listing). Google's pin for this place is 40.2583648, -74.7250653, which is what Maps gives a patient for driving directions, and it sits on the building — the practice is Suite D inside a multi-tenant address. THE ACTION IS ON THE LISTING, NOT IN THIS REPO: ask the practice to drop the pin at the door they want people at, inside the Business Profile. Publishing schema.org `geo` on the site would NOT move that pin and would not change ranking (Google geocodes the postal address and uses the GBP pin for proximity); it is omitted only because a second published coordinate that nobody has checked against the door is a thing to keep in step for no gain. If the pin is ever confirmed, adding `geo` to match it is optional.",
  'CLOSED 2026-12-19 — STREET ADDRESS. Kept, not deleted, because the next person to read lib/schema.ts will want to know what let the address ship. The practice\'s OWN Google Business Profile — which Newpoint manages, verified — publishes 6 Colonial Lake Dr Ste D, Lawrence Township, NJ 08648 with the phone number and domain this file already held. That is the practice making the claim in public, which is the written confirmation this item asked for, and it matches the three directories exactly. Now live in BUSINESS.address, both JSON-LD nodes, the footer and /contact. WHAT IS STILL OPEN from the original item: nothing about this office. The Morrisville PA address is a separate item below. The ORIGINAL ITEM, for the record: NOW THE HIGHEST-VALUE OPEN ITEM: the client has confirmed care is delivered in person as well as by telehealth, so the site claims in-person care and the organization is marked up as a MedicalClinic. Google expects an address on that type, a patient told they can be seen in person has nowhere to go, and Local Pack and Maps eligibility are blocked until it exists. The former "or confirm service-area only" alternative is closed — in-person care is confirmed. EVIDENCE NOW EXISTS: 6 Colonial Lake Drive, Suite D, Lawrence Township (Lawrenceville), NJ 08648 — named by Grow Therapy, Headway and U.S. News, across BOTH providers, and U.S. News pairs it with (609) 527-9438, which is already BUSINESS.phonePrimary. Needs the client to confirm in writing, and to confirm the suite format, before it ships',
  'Which states in-person care covers. A SECOND ADDRESS HAS SURFACED: Headway lists 803 West Trenton Avenue Ste 3, Morrisville, PA 19067 for Whitaker as "Location 1 of 2". This is the first Pennsylvania place-level signal in any Newpoint research and would relax CLAUDE.md\'s rule that in-person care is stated without a state. One platform, one provider, unconfirmed — it may be a Headway location rather than a Newpoint office. A THIRD ADDRESS, 2026-12-21: MapQuest and Yellow Pages both publish "Newpoint Healthcare Services, LLC, 225 Lincoln Hwy, Ste 176, Fairless Hills, PA 19030" against (215) 526-4153 — which IS the practice\'s own number, BUSINESS.phoneAlt[0], so this is the practice and not a namesake. What it is NOT is a confirmed place to see a patient: 225 Lincoln Hwy is a ~101-acre multi-tenant campus letting units from 110 sq ft, and nothing says Suite 176 is a clinic rather than an office or a mail drop. There is NO Google listing there — Maps returns the bare street address, "partial match", no business — so it is not a duplicate listing and not a suspension risk, which was the worry. Until the practice says which of the three PA addresses, if any, sees patients, the site still states in-person care without attaching a state',
  'State nursing license numbers for both providers, or confirmation they prefer not to publish them. CANDIDATES for Whitaker: NJ 26NJ00646400 (APN) and PA SP016195 (CRNP), per Grow Therapy and Headway. Note the two states use different regulatory titles for the same role — APN in New Jersey, CRNP in Pennsylvania — so publish each number with the right one. NOTHING FOUND FOR OFOEGBU IN EITHER STATE: the client confirmed on 2026-09-29 that she holds both, but no number for her appears on any directory, so both of hers have to come from the practice',
  'NPI numbers for both providers, or confirmation they prefer not to publish them. CANDIDATE for Whitaker: 1760719512, per U.S. News. Nothing found for Ofoegbu',
  'PRE-LAUNCH — CERTIFYING BODY for the "board-certified" claim. The post-nominals imply one (PMHNP-BC and FNP-BC both expand to Board Certified) but no body is named anywhere in the source material and none is assumed here, which is why `hasCredential` stays out of the JSON-LD. RAISED TO PRE-LAUNCH ON 2026-10-02, when the client changed every "dual-certified" to "dual board-certified": the claim now ships in both providers\' bios, in the FAQ answer, on the homepage, and inside `description` on both Person nodes. The repo escalates an open item when the claim it guards starts shipping — the nine payers and the ADHD prescribing line were both raised on that trigger. Ask the practice to name the body (ANCC is the expected answer for both certifications, and expected is not confirmed)',
  'CLOSED 2026-12-19 — HOURS OF OPERATION. The client supplied the week in writing (Samuel): Monday to Friday 9am-5pm, Saturday 10am-2pm BY APPOINTMENT ONLY, Sunday closed. They are now in BUSINESS.hours, in openingHoursSpecification on both the clinic node and the organization ref, and visible in the footer and the /contact office card. The Google listing was corrected the same day and in the same session: it had been publishing Tuesday, Wednesday and Thursday as CLOSED, Monday ending at 4pm and Saturday at 4pm, so for an unknown length of time it was telling patients the practice was shut three days a week. Saturday\u2019s appointment-only caveat has no field in Google Business Profile, so it was added to the listing DESCRIPTION instead. STILL OPEN, and it is a different question: what the \u201Cexpanded schedule including weekends, evenings, and holidays by request\u201D for TELEHEALTH actually covers \u2014 the directories repeat that phrase verbatim and none of them quantifies it.',
  'PRE-LAUNCH — AGES SERVED. Confirmed age range (adults only, or across the lifespan as a practice policy). Headway lists CHILDREN AND ADOLESCENTS for Dr. Whitaker, which is the strongest paediatric signal in any Newpoint source and the reason this cannot wait: the site now names ADHD under "Conditions we prescribe for", and a parent reading that has nothing on the page telling them whether their child can be seen. STILL OPEN, AND THE EVIDENCE CONFLICTS: Grow Therapy says Whitaker serves adults 18-64 and elders 65+ with NO children, while Headway says she serves adults, adolescents AND children. Same clinician, two platforms, opposite answers. Paediatric psychiatric prescribing is not a claim to resolve from a directory field. RAISED TO PRE-LAUNCH ON 2026-10-01, when ADHD was added to "Conditions we prescribe for": it is the highest-paediatric-volume condition on that list, so a parent can now read a prescribing claim on a page that says nothing about age, and the one FAQ answer that addressed it was removed for being an extrapolation. See the ADHD prescribing-scope item below',
  "SUBSTANCE USE AND ADDICTION MANAGEMENT — what the new page could not say. The service line itself is CONFIRMED (client, 2026-10-22) and /services/substance-use-and-addiction is built; these are the questions it was written around. (1) MEDICATION FOR ADDICTION: does the practice prescribe for substance use disorders themselves (buprenorphine for opioid use disorder, naltrexone, acamprosate and similar), and if so, under whose DEA registration and by telehealth or in person only? Buprenorphine is Schedule III, so the DEA telemedicine rules apply. The page names no medication and claims only medication management for the co-occurring mental health conditions until this is answered. (2) LEVEL OF CARE: confirm the practice offers no detox or withdrawal management, intensive outpatient program or residential care. The page says it helps people find more support when they need it. (3) 42 CFR PART 2: if the practice is a federally assisted program holding itself out as providing SUD treatment, Part 2 confidentiality applies to its records, and advertising this service may be what triggers it. Get the practice's view. (4) BOTH PROVIDERS? The page names both, which their own directory profiles support, but the practice has not said so per provider. (5) AGES SERVED, as for every service.",
  'Named therapy modalities offered (CBT, DBT, EMDR, and similar), if any. UPDATED 2026-10-19: the practice\'s brochure now lists "Psychotherapy & Counseling" as a service in its own right, and the homepage says the practice offers psychotherapy and supportive counseling. The brochure does NOT say who delivers it (the only delivery evidence is Whitaker\'s Headway profile; Ofoegbu is listed for medication management only) or which modalities, so no provider may be bound to it and none is named on /services. RAISED IN PRIORITY: the owners confirmed on 2026-09-29 that medication management is delivered combined with psychotherapy, and /services now names that as a way visits run — so the site asserts psychotherapy happens while still being unable to say what kind, who delivers it, or whether it is a visit of its own. It is also the obvious fourth service page. FOUR CANDIDATES NOW EXIST AND THEY DISAGREE: Grow says Compassion Focused for Whitaker; Headway says Motivational Interviewing, Behavior Modification and Cognitive Behavioral Family Therapy for her. Headway does corroborate the owners on delivery — it lists "individual therapy" and "family therapy" as care types — but ONLY for Whitaker. Ofoegbu\'s care type there is medication management alone, which is directly relevant to the CLIENT question in app/services/page.tsx about binding providers to services',
  /* The ADHD item was REMOVED on 2026-10-01, closed rather than dropped. It
     asked whether ADHD is treated at all; both providers publish it, it has
     been in WHAT_WE_TREAT.conditions since 2026-09-29, and the client has now
     asked for it in the medication-management prescribing list as well. The
     insomnia/sleep half of that item closed with it — sleep is in
     WHAT_WE_TREAT.conditions and is not in the prescribing list, which is the
     state the client asked for. */
  "ADHD PRESCRIBING SCOPE — CLOSE THIS BEFORE LAUNCH. ADHD is named in \"Conditions we prescribe for\" on /services/medication-management at the client's instruction of 2026-10-01. The page names no medication and no drug class anywhere, so nothing on it asserts a controlled substance, and the line is publishable as it stands BECAUSE ADHD PHARMACOTHERAPY IS NOT EXCLUSIVELY CONTROLLED — atomoxetine, guanfacine and bupropion need no DEA registration. That is very likely the answer, and it is the one the practice has never given. Four parts to the question, and a no to any of them changes the page: (1) does the practice prescribe stimulants for ADHD, and under whose DEA registration; (2) if not, does it prescribe non-stimulants for ADHD, which is what keeps the line true; (3) does it hold for BOTH providers, since this list is practice-wide and Ofoegbu's Headway care type is medication management alone; (4) does it hold by TELEHEALTH, which is how most of this practice's care is delivered and the most regulated corner of controlled-substance prescribing. If the answer to (1) and (2) is no, the ADHD chip comes out of that list and stays in WHAT_WE_TREAT.conditions, where it is a treating claim both providers publish. SEE ALSO the age-range item above: ADHD is the highest-paediatric-volume condition on that list, so publishing it raises the stakes on an age range the site still cannot state",
  'Whether the practice holds in-network contracts with the listed payers, or accepts them while billing out of network. The site says "accept" throughout, which is the weaker and safer claim',
  "CONFIRM THE NINE PLANS NOW PUBLISHED UNDER CLIENT-REVIEW, or cut them. THIS ITEM CHANGED ON 2026-10-01 AND IT IS NOW URGENT RATHER THAN HOUSEKEEPING. Until then these names sat in PAYER_GROUPS with `confirmed: false` and appeared nowhere a patient or a crawler could see them. The client asked for them to be published, so they now render on /insurance under a `review` note sourced to Dr. Whitaker's Headway profile (https://care.headway.co/providers/funmilayo-whitaker-2). They are: Oscar, Oxford, Carelon Behavioral Health, Capital Blue Cross Pennsylvania, Highmark Blue Cross Blue Shield Pennsylvania, Independence Blue Cross Pennsylvania (Virtual National Network), Geisinger, Blue Cross Blue Shield of Massachusetts and The Health Plan. WHAT THE PRACTICE IS BEING ASKED TO CONFIRM, for each name: that NEWPOINT accepts it directly, not that a marketplace is contracted for it — a patient who books through Headway or Grow Therapy is billed by the marketplace — and that it holds for Dr. Ofoegbu as well as Dr. Whitaker. A patient who reads one of these names, books on that basis and is then billed out of network has been told something nobody at the practice has confirmed. FOUR OF THE NINE ARE BETTER EVIDENCED THAN THE NOTE SAYS, so do not spend equal attention on all of them: Oscar, Oxford, Carelon Behavioral Health and Blue Cross Blue Shield of Massachusetts are on DR. OFOEGBU'S Headway profile as well as Dr. Whitaker's, which answers the \"and for Dr. Ofoegbu\" half for those four. The dictated note is carried verbatim on all nine anyway, because the practice-wide half is open for every one of them. To confirm one, set `confirmed: true` and delete its `review` note; the homepage card, its \"and N more\" count and the JSON-LD then pick it up too, none of which the review note touches. TO CUT ONE, IT DEPENDS WHICH: for the six that arrived with this instruction, delete the entry; for Capital Blue Cross Pennsylvania, Highmark Blue Cross Blue Shield Pennsylvania and Independence Blue Cross Pennsylvania, cutting means reverting to the repo's shorter name with `confirmed: false` and no `review`, because those three were corroborated candidates on Grow Therapy and Headway before the client's list existed and deleting them would throw that away. The seven payers from the practice's own site are unaffected",
  'PRE-LAUNCH — INDEPENDENCE BLUE CROSS: ALL PLANS, OR THE VIRTUAL NATIONAL NETWORK ONLY? The page currently names "Independence Blue Cross Pennsylvania (Virtual National Network)", which is the spelling the client supplied from Dr. Whitaker\'s Headway profile. It is the one entry on the wall that names a NETWORK rather than a carrier, on a page whose copy policy is "accept, never in network", and it narrows badly in both directions: an Independence member on Keystone HMO or Personal Choice reads it as "my plan is not listed", while a reader who takes the parenthetical at face value has been told the practice participates in a specific network nobody has confirmed. Two answers close it — "all Independence plans", which makes the entry plain "Independence Blue Cross", or "that network only", which makes the parenthetical a claim the practice has to stand behind',
  'PRE-LAUNCH — CONFIRM ALL NEWLY ADDED INSURANCE PLANS. The nine plans published under CLIENT-REVIEW on 2026-10-01 are listed name by name in the payer item above, with what has to be confirmed for each. This entry exists so the question appears in the pre-launch pass as well as in the payer section: no plan added on 2026-10-01 should still be carrying a `review` note on launch day. Either it is confirmed and `confirmed: true`, or it comes off the page',
  'The two plans in the 2026-10-01 list whose names do not place them: Blue Cross Blue Shield of Massachusetts and The Health Plan, both now under the "Other plans" heading on /insurance. Massachusetts is not a state this practice serves, and this repo previously excluded that name as a Headway national-network artifact; it is listed now because the client asked for it, and it is grouped apart because claiming it as a New Jersey or Pennsylvania plan would be wrong. "The Health Plan" states no state, carrier family or network at all — it matches a West Virginia and Ohio carrier of exactly that name, which nothing here assumes. THE RISK HERE IS LICENSURE, NOT ONLY BILLING: both providers are licensed in New Jersey and Pennsylvania only, and for telehealth the governing location is the PATIENT\'S, so a Massachusetts resident who recognises their own plan on this page has been given a reason to enquire about care the practice cannot lawfully deliver to them where they are. Nothing beside the wall states the two-state limit; the only place on the page that does is the hero intro. Confirm what each plan actually is, whether either belongs on a two-state practice\'s list, and whether the list needs a visible scope line',
  'ONE DECISION THE CLIENT STILL OWES ON THE PUBLISHED PLANS: whether /insurance should say, visibly, that some of the plans listed are still being confirmed. As it stands all sixteen names render identically under "We accept the plans below", so a patient cannot tell the seven the practice confirmed from the nine it has not. Adding a hedge was NOT done unilaterally — it softens the client\'s own instruction to publish them, and that is their call to make. The page already owns a string for it if they want one: INSURANCE.unconfirmedScopeNote. This item closes either way, by confirming the nine or by adding the line',
  'Exact payer plan names and any sub-plans, confirmed against the practice records. The list was scraped from an unseparated string on the live site',
  'Whether patients receive their treatment plan in writing',
  'PRE-LAUNCH — UPDATE DR. WHITAKER\'S HEADWAY PROFILE TO 17 YEARS BEFORE LINKING IT. The practice confirmed 15 on 2026-10-02 and raised it to 17 on 2026-11-02, and the site now says so in her bio, her Experience row and `description` on her Person node. Her Headway profile still says 10 (research/directories/headway-whitaker.txt). Grow Therapy already says 15 and agrees; the U.S. News capture carries no figure at all, so neither of those is blocked. The claim ships on her bio, her Experience row, `description` on her Person node, AND the provider cards on the homepage and /providers, which are the two highest-traffic surfaces carrying it. HER HEADWAY URL IS DELIBERATELY NOT IN sameAs, and must not be added until the profile is updated: sameAs tells a search engine "this is the same person", so linking a profile that disagrees about her career length publishes the disagreement rather than the fact. DR. OFOEGBU\'S HEADWAY PROFILE IS BLOCKED TOO, on two counts: it says 8 years where the practice now gives 16 years of direct patient care (2026-11-02), and as of 2026-10-03 it lists Igbo, Yoruba and English where the practice has confirmed English and Igbo',
  "Public profile URLs for each provider (Psychology Today, LinkedIn, NPI registry, hospital or association listing). These would populate `sameAs` on each provider's Person schema, which is the main signal search engines use to tie a name on this site to the same person elsewhere. Nothing is guessed, so `sameAs` is currently absent. FIVE URLS ARE NOW IN HAND — the Grow Therapy, Headway (both providers), U.S. News and Doximity profiles listed in research/provider-directories.md. This is the cheapest remaining SEO win in the list and needs only the client's okay, since linking to a competing marketplace's profile is a business decision, not a technical one. TWO OF THE FIVE ARE BLOCKED, NOT MERELY UNAPPROVED — both providers' Headway profiles disagree with confirmed facts on this site. See the item directly above",
  'A general practice inbox address for the contact form, since only named provider addresses exist',
  "Self-pay session fee and the sliding scale criteria. Grow Therapy lists $150 per session for Whitaker, but that is the marketplace's rate for her time on that platform and is not Newpoint's fee",
  'Original logo file, vector preferred',
  'Service-section footage. Every card on the homepage services section currently reuses the hero clip, which shows a person in a meadow. On a behavioral-health service tile that reads as an implied treatment outcome, which is the same category as a testimonial. Replacement clips must not depict a patient or imply an outcome',
  'Optional upgrade only, no longer a gap: written permission or brand assets for insurer logos, if the practice ever wants payer marks instead of the typographic wall',
  'Patient testimonials with documented consent, if the practice wants them later',
  "Reshoot of both provider portraits at 2000px or more with headroom, to unlock the deferred hero treatment. HALF DONE, 2026-10-19: a studio portrait of Funmilayo Whitaker arrived and replaced her selfie (the 560/1120 squares and the 600/1200 cards). It has headroom but is 1122x1402, under the 2000px asked for. Since the same day the homepage cards show both portraits at native resolution, uncropped for Whitaker, so head size no longer matches between the two. The 560/1120 squares are still the tight upscaled crops. Still needed: Anastasia Ofoegbu's portrait, and Whitaker's original at full resolution if one exists",
  'WEIGHT MANAGEMENT BRAND NAMES, added 2026-11-02. The intro now says "semaglutide (Wegovy®) and tirzepatide (Zepbound®)" with a not-affiliated line. CONFIRM THE PRACTICE PRESCRIBES THESE BRANDED PRODUCTS: if it uses compounded semaglutide or tirzepatide, naming a brand implies an FDA-approved product it is not supplying, and the brands must come off. Ozempic and Mounjaro were also requested and were left out: both are approved for type 2 diabetes, not weight management, so naming them on a weight-loss page advertises an unapproved use',
  'BORDERLINE PERSONALITY DISORDER ON THE MEDICATION LIST, added 2026-11-02 at the client\'s instruction. /services/medication-management lists it under "We offer medication management for conditions including". No medication is approved for BPD and its first-line treatment is psychotherapy, so confirm the practice wants it on the medication page and not only on the practice-wide "Conditions we treat" list, where it now also appears. The list\'s hedge ("does not mean medication is the answer in every case") covers it meanwhile',
] as const;

/* ------------------------------------------------------------------------- *
 * BUILD-TIME ASSERTION: every rendered "Dr." carries its qualifier.
 * ------------------------------------------------------------------------- */

/**
 * The qualifiers that satisfy CLAUDE.md's condition on the title.
 *
 * "nurse practitioner" matches its own plural, and the two role-identifying
 * post-nominals are accepted because `credentials` is "DNP, FNP-BC, PMHNP-BC"
 * and either of those two names the role.
 *
 * `DNP` AND "Doctor of Nursing Practice" ARE DELIBERATELY NOT HERE. A degree
 * name is the very thing "Dr." is claiming, so it disambiguates nothing — put
 * next to a bare honorific it reads more physician-like, not less. Two strings
 * shipped on 2026-10-01 qualified only that way and were caught in review
 * rather than by a check; accepting it here would have let them through.
 */
const TITLE_QUALIFIER = /nurse practitioner|PMHNP-BC|FNP-BC/i;

/** The honorific, as a whole word followed by a name. */
const TITLE_PREFIX = /\bDr\.\s/;

/**
 * Collects every string under a content root, remembering where it came from
 * so a failure names the field rather than the value.
 *
 * `displayName` is SKIPPED. It is "Dr. Funmilayo Whitaker" by design: the
 * qualifier for it lives in the markup beside it — the credentials pill, the
 * dropdown's detail line, the `, ${credentials}` on the provider page heading —
 * not inside the string.
 *
 * A Payer's `review` note is SKIPPED TOO, for a different reason: it is not
 * copy at all. It is a CLIENT-REVIEW note addressed to whoever is building the
 * site, in the same category as OPEN_CLIENT_ITEMS and the sourcing comments,
 * and the only thing any surface does with it is test whether it exists. The
 * wording the client dictated names both providers without their credentials,
 * which is right for a note to the practice and would be wrong on a page — so
 * this exemption holds ONLY while nothing renders the string. If a surface
 * ever prints a review note, delete the exemption and the build will tell you.
 *
 * IT IS MATCHED BY PATH, NOT BY KEY NAME, and that is the difference between
 * an exemption and a hole. `displayName` is a bespoke key; "review" is an
 * ordinary word this content layer already uses in prose about medication
 * review, so a future object with a `review` field would have silently
 * inherited an exemption written for one gated payer list.
 *
 * Every other string is page copy that has to carry its own qualifier.
 */
const PAYER_REVIEW_PATH = /^INSURANCE\.groups\[\d+\]\.payers\[\d+\]\.review$/;

function collectStrings(node: unknown, path: string, out: [string, string][]) {
  if (typeof node === 'string') {
    if (PAYER_REVIEW_PATH.test(path)) return;
    out.push([path, node]);
  } else if (Array.isArray(node)) {
    node.forEach((v, i) => collectStrings(v, `${path}[${i}]`, out));
  } else if (node && typeof node === 'object') {
    for (const [k, v] of Object.entries(node)) {
      if (k === 'displayName') continue;
      collectStrings(v, `${path}.${k}`, out);
    }
  }
}

/**
 * Fails the build rather than the compliance review, the same way
 * `assertSourced()` in components/sections/Providers.tsx does.
 *
 * WHAT IT COVERS AND WHAT IT CANNOT. It reads the content layer, which is where
 * prose is edited and where both of the 2026-10-01 breaches were. It cannot
 * know whether a COMPONENT renders `displayName` without a qualifier nearby —
 * that is a layout question, not a string one, and the four surfaces that do
 * render it are documented in CLAUDE.md. Adding a fifth still needs a human to
 * check the markup; this stops the much likelier mistake of a copy edit.
 *
 * The roots are listed rather than swept, because OPEN_CLIENT_ITEMS and the
 * sourcing notes are addressed to whoever is building the site, not to a
 * patient, and a "Dr." inside one of those is not a claim on any page.
 */
function assertTitlesQualified() {
  const RENDERED: [string, unknown][] = [
    ['BUSINESS', BUSINESS],
    ['HERO', HERO],
    ['PRACTICE_FACTS', PRACTICE_FACTS],
    ['INSURANCE', INSURANCE],
    ['FOOTER', FOOTER],
    ['PROVIDERS', PROVIDERS],
    ['WHAT_WE_TREAT', WHAT_WE_TREAT],
    ['SERVICE_PAGES', SERVICE_PAGES],
    ['GETTING_STARTED', GETTING_STARTED],
    ['WHAT_TO_EXPECT', WHAT_TO_EXPECT],
    ['CARE_GUIDE', CARE_GUIDE],
    ['FEATURED_SERVICES', FEATURED_SERVICES],
    ['FAQ', FAQ],
    ['CLOSING_PORTRAIT', CLOSING_PORTRAIT],
    ['CONTACT', CONTACT],
    ['CRISIS', CRISIS],
    ['INSURANCE_PAGE', INSURANCE_PAGE],
    ['NEW_PATIENTS_PAGE', NEW_PATIENTS_PAGE],
    ['CONTACT_PAGE', CONTACT_PAGE],
    ['PROVIDERS_PAGE', PROVIDERS_PAGE],
    /* ADDED 2026-12-21, and adding it mattered more than the string it
       caught. PENNSYLVANIA_PAGE shipped a "Dr." sentence with no practitioner
       noun, and this assertion did not see it because the constant was not on
       this list. Every new page-copy constant belongs here the moment it
       exists; a page whose strings are unchecked is where the next one hides. */
    ['PENNSYLVANIA_PAGE', PENNSYLVANIA_PAGE],
  ];

  const strings: [string, string][] = [];
  for (const [name, root] of RENDERED) collectStrings(root, name, strings);

  const offenders = strings.filter(
    ([, value]) => TITLE_PREFIX.test(value) && !TITLE_QUALIFIER.test(value)
  );

  if (offenders.length > 0) {
    const detail = offenders
      .map(([path, value]) => `  ${path}\n    "${value.slice(0, 120)}"`)
      .join('\n');
    throw new Error(
      `content: ${offenders.length} string(s) use "Dr." without the qualifier CLAUDE.md requires.\n` +
        `Every rendered "Dr." must have the credentials (PMHNP-BC or FNP-BC) or the words ` +
        `"nurse practitioner" in the same string. A degree name — "DNP", "Doctor of Nursing ` +
        `Practice" — does NOT qualify: it is what the title is claiming.\n` +
        `Either add the qualifier to the copy or drop the prefix.\n${detail}`
    );
  }
}

assertTitlesQualified();

/* ------------------------------------------------------------------------- *
 * BUILD-TIME ASSERTION: a prescribing list never ships without its hedge.
 * ------------------------------------------------------------------------- */

/**
 * Fails the build if a section whose heading says "prescribe" carries a `list`
 * with no `listNote`.
 *
 * WHY A BUILD CHECK AND NOT A COMMENT. A bare list of diagnoses under
 * "Conditions we prescribe for" reads as a promise about every one of them,
 * and the line that stops it doing so spent three weeks in `bullets` — a field
 * some layouts ignore. A comment saying "do not separate these" is
 * exactly the kind of thing a later edit does not read.
 *
 * ITS TWIN LIVES IN components/sections/SectionList.tsx and fails on a
 * different mistake: this one catches a section written without a note, that
 * one catches a layout that renders the list and forgets the note. Both are
 * needed; neither replaces the other.
 *
 * THE MATCH IS ON THE HEADING, deliberately — see `requiresNote()` in
 * SectionList.tsx for why a flag in the data would be the weaker test. The two
 * regexes are the same expression and must stay in step.
 *
 * The other two lists on the site — "The tools we use" and "Your treatment
 * plan" on the assessment page — name procedures rather than claims about
 * every patient, so they are not required to carry a note and do not.
 */
function assertPrescribingHedged() {
  const offenders: string[] = [];

  for (const service of SERVICE_PAGES) {
    for (const section of service.sections) {
      if (!section.list || section.list.length === 0) continue;
      if (!/prescrib/i.test(section.heading)) continue;
      if (section.listNote && section.listNote.trim().length > 0) continue;
      offenders.push(`${service.slug} → "${section.heading}" (${section.list.length} items)`);
    }
  }

  if (offenders.length > 0) {
    throw new Error(
      `content: ${offenders.length} prescribing list(s) render without a listNote.\n` +
        `A list of diagnoses under a "we prescribe for" heading reads as a promise about ` +
        `every item on it unless a qualifying line sits with it. Add listNote to the ` +
        `section in lib/content.ts; do not move the line into bullets, which only the ` +
        `card layout renders.\n` +
        offenders.map((o) => `  ${o}`).join('\n')
    );
  }
}

assertPrescribingHedged();
