/**
 * schema.org JSON-LD.
 *
 * Only confirmed data is emitted. License/NPI identifiers are deliberately
 * omitted rather than fabricated: an incorrect `identifier` on a MedicalClinic
 * is worse than an absent one, and they are listed in OPEN_CLIENT_ITEMS.
 *
 * `address` WAS omitted on those same grounds until 2026-12-19, when the
 * practice's own Google Business Profile confirmed it. It is emitted now — see
 * BUSINESS.address in ./content for what confirmed it and why it is not a
 * synthesised address. `openingHoursSpecification` is emitted too, as of the
 * same day: the client supplied the week in writing, and the listing was
 * corrected to match it in the same session.
 *
 * `@id` values are stable and cross-referenced, so the organization, the two
 * providers, and each service page describe one connected graph rather than
 * three unrelated blobs.
 *
 * Note on scope: search engines evaluate structured data per document, not
 * across a site. An `{'@id': ...}` stub only resolves if the full node is in
 * the SAME page's markup. So the homepage emits the full provider and service
 * nodes alongside the organization, and each interior page re-emits the node
 * it is about. The shared `@id` is what lets engines reconcile them as one
 * entity across URLs.
 *
 * The practice is a `MedicalClinic`; the two providers are each a `Person`
 * with a nurse-practitioner `jobTitle`. Never `Physician` — see
 * `personSchemaFor` and this repo's CLAUDE.md.
 */
import {
  DELIVERY_LINE,
  BUSINESS,
  PROVIDERS,
  INSURANCE,
  WHAT_WE_TREAT,
  SERVICE_PAGES,
  type Provider,
  type ServicePage,
} from './content';

const ORG_ID = `${BUSINESS.domain}/#organization`;

/**
 * The practice's one confirmed office, as a `PostalAddress`.
 *
 * It is a function rather than a constant so every emitted node gets its own
 * object. JSON-LD is serialised per document and a shared object reference is a
 * silent way to let one page's mutation reach another's markup.
 *
 * `streetAddress` carries the suite. schema.org has no separate suite property,
 * and dropping the suite would publish a building rather than the practice: it
 * is a multi-tenant address, so "6 Colonial Lake Drive" alone does not identify
 * where a patient should go. The suite is load-bearing, not decoration.
 */
/**
 * The week, as schema.org wants it. A function, not a constant, for the same
 * reason postalAddress() is one: each emitted node gets its own objects rather
 * than sharing a reference across documents.
 *
 * Sunday is emitted as opens 00:00 / closes 00:00, which is Google's documented
 * way to say "closed all day" — see BUSINESS.hours for the reference.
 *
 * The Saturday "by appointment only" caveat is NOT expressible here. schema.org
 * has no per-day appointment flag on OpeningHoursSpecification, and inventing one
 * would put an unparseable string where a crawler expects a time. It is carried
 * in the visible copy instead, which is where a patient reads it anyway.
 */
const openingHours = () =>
  BUSINESS.hours.spec.map((row) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: row.days.map((d) => `https://schema.org/${d}`),
    opens: row.opens,
    closes: row.closes,
  }));

const postalAddress = () => ({
  '@type': 'PostalAddress',
  streetAddress: `${BUSINESS.address.street}, ${BUSINESS.address.suite}`,
  addressLocality: BUSINESS.address.locality,
  addressRegion: BUSINESS.address.region,
  postalCode: BUSINESS.address.postalCode,
  addressCountry: BUSINESS.address.country,
});

export const providerId = (slug: string) => `${BUSINESS.domain}/providers/${slug}#provider`;
export const serviceId = (slug: string) => `${BUSINESS.domain}/services/${slug}#service`;

/**
 * The job title both providers hold, written once.
 *
 * This is the expansion of PMHNP-BC, which is in both providers' post-nominals
 * in /research/people-trust.md. It is not a credential claim beyond what the
 * research already records.
 */
const PROVIDER_JOB_TITLE = 'Psychiatric-Mental Health Nurse Practitioner';

export function medicalClinicSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    '@id': ORG_ID,
    name: BUSINESS.legalName,
    alternateName: BUSINESS.shortName,
    url: BUSINESS.domain,
    slogan: BUSINESS.tagline,
    description: `Outpatient psychiatric and behavioral health nurse practitioner practice. ${DELIVERY_LINE}. Psychiatric evaluation and medication management.`,
    medicalSpecialty: 'Psychiatric',
    telephone: BUSINESS.phonePrimary,
    faxNumber: BUSINESS.fax,
    logo: `${BUSINESS.domain}/icon.png`,
    image: `${BUSINESS.domain}/opengraph-image`,
    // THE ADDRESS, confirmed 2026-12-19 from the practice's own Google Business
    // Profile (BUSINESS.address). It must keep matching that listing character
    // for character in order, suite and ZIP — this node is the corroboration
    // Google looks for when it decides whether the listing and the site are the
    // same business.
    address: postalAddress(),
    hasMap: BUSINESS.address.mapsHref,
    // `sameAs` ON THE CLINIC NODE, ADDED 2026-12-21, and it is one link on
    // purpose. sameAs is for profiles that are unambiguously THIS entity
    // elsewhere; the place record is exactly that, and it is the practice's
    // own, so naming it is the clearest statement that the site and the
    // listing are one business. The practitioner directories that also carry
    // these providers are NOT listed here: they are marketplaces that compete
    // for the same searches, and a Person node's sameAs note (further down)
    // explains why the same restraint applies there.
    sameAs: [BUSINESS.address.mapsHref],
    // `areaServed` STAYS, and is not made redundant by the address. The address
    // is where the practice is; areaServed is where it may treat people, which
    // for a telehealth practice licensed in two states is much larger. Removing
    // it alongside adding an address would narrow the practice to one town.
    areaServed: [
      ...BUSINESS.serviceArea.map((s) => ({ '@type': 'State', name: s })),
      {
        '@type': 'City',
        name: BUSINESS.serviceAreaTown,
        containedInPlace: { '@type': 'State', name: 'New Jersey' },
      },
    ],
    availableService: SERVICE_PAGES.map((s) => ({ '@id': serviceId(s.slug) })),
    // CLIENT: confirm insurer relationships before treating these as formal
    // network claims. Sourced from the practice's own published list.
    paymentAccepted: 'Cash, Credit Card, Debit Card, Insurance',
    currenciesAccepted: 'USD',
    employee: PROVIDERS.map((p) => ({ '@id': providerId(p.slug) })),
    knowsAbout: [...WHAT_WE_TREAT.conditions],
    // CLIENT: `isAcceptingNewPatients` omitted. Nothing in the source material
    // states the practice is open to new patients, and it is a machine-readable
    // operational claim that goes stale the day a panel closes. Add it back once
    // confirmed.
    // THE HOURS, confirmed by the client 2026-12-19 and matching the listing,
    // which was corrected the same day (it had been publishing Tuesday to
    // Thursday as closed). Nothing here is guessed: a wrong opening time on a
    // clinic sends a patient to a locked door, which is why this field sat
    // empty for months rather than being filled from a directory.
    openingHoursSpecification: openingHours(),
  };
}

/**
 * The organization's core identity, without the `employee` and
 * `availableService` cross-reference arrays.
 *
 * Interior pages emit this. Their primary entity (a provider, a service) points
 * at the organization via `worksFor` / `provider`, and a reference whose target
 * is not in the same document resolves to nothing — so the organization has to
 * be present wherever it is referenced. The relationship arrays are left to the
 * homepage, which carries the full nodes they point at.
 */
export function organizationRef() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    '@id': ORG_ID,
    name: BUSINESS.legalName,
    alternateName: BUSINESS.shortName,
    url: BUSINESS.domain,
    medicalSpecialty: 'Psychiatric',
    telephone: BUSINESS.phonePrimary,
    logo: `${BUSINESS.domain}/icon.png`,
    // THE ADDRESS BELONGS ON THE REF TOO, and this is the one place it is worth
    // the repetition. Structured data is evaluated per document: an interior
    // page that names the organization without its address asserts a clinic
    // with no location on that URL. Name, telephone and address travelling
    // together on every indexable page IS the NAP signal — a single homepage
    // address is the weaker version of this.
    address: postalAddress(),
    // HOURS TRAVEL WITH THE ADDRESS, for the same per-document reason. /contact
    // is the page a patient and a crawler go to for "when are they open", and it
    // emits this ref rather than the full clinic node — so without this line the
    // one page that most needs machine-readable hours would be the one page
    // without them.
    openingHoursSpecification: openingHours(),
    areaServed: [
      ...BUSINESS.serviceArea.map((s) => ({ '@type': 'State', name: s })),
      {
        '@type': 'City',
        name: BUSINESS.serviceAreaTown,
        containedInPlace: { '@type': 'State', name: 'New Jersey' },
      },
    ],
  };
}

/**
 * One provider, fully described. Emitted on that provider's own page.
 *
 * `Person`, never `Physician`. Both providers are advanced practice nurses, not
 * physicians, and New Jersey and Pennsylvania both have title-protection
 * statutes around "physician". A machine-readable type assertion is exactly
 * where that distinction gets flattened, because knowledge panels and answer
 * engines read the type and not the disclaimer next to it.
 *
 * `Person` is also the structurally correct choice: schema.org's `Physician`
 * descends from Organization, so the `givenName`, `familyName` and `jobTitle`
 * this node needs were never valid on it. They are valid here.
 *
 * The role is carried by `jobTitle` and `hasOccupation`; the post-nominals go
 * in `honorificSuffix` exactly as /research/people-trust.md records them.
 */
export function personSchemaFor(p: Provider) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': providerId(p.slug),
    url: `${BUSINESS.domain}/providers/${p.slug}`,
    name: p.name,
    /**
     * The title lives HERE and nowhere else in the markup.
     *
     * `name` stays the legal name, `jobTitle` stays the ANCC role string, and
     * the type stays Person — never Physician. honorificPrefix is the property
     * schema.org provides for exactly this, so a consumer reads "Dr." as a form
     * of address rather than as a claim about the occupation, which the
     * jobTitle and hasOccupation beside it describe correctly.
     */
    honorificPrefix: 'Dr.',
    givenName: p.name.split(' ')[0],
    familyName: p.name.split(' ').slice(-1)[0],
    // Verbatim from the research, split into the three distinct post-nominals
    // rather than one comma-joined string. No credential is added to either.
    honorificSuffix: p.credentials.split(',').map((c) => c.trim()),
    jobTitle: PROVIDER_JOB_TITLE,
    hasOccupation: {
      '@type': 'Occupation',
      name: PROVIDER_JOB_TITLE,
      /**
       * O*NET-SOC code for Nurse Practitioners. A standard occupational
       * classification, not a claim about either individual. Tagged with its
       * defining set, because a bare "29-1171.00" identifies no taxonomy.
       *
       * There is no PMHNP-specific SOC code, so this is broader than the role
       * in `name` above — broader is the safe direction.
       */
      occupationalCategory: {
        '@type': 'CategoryCode',
        codeValue: '29-1171.00',
        name: 'Nurse Practitioners',
        inDefinedTermSet: 'https://www.onetonline.org/',
      },
      /**
       * Licensure geography lives here, not in `areaServed`. `areaServed` is
       * not a valid property of Person — it was only valid on the old
       * `Physician` node because that type descends from Organization. On
       * `Occupation` this also reads as "licensed to practise in", which is
       * what is actually meant.
       */
      occupationalLocation: BUSINESS.serviceArea.map((s) => ({ '@type': 'State', name: s })),
    },
    /* The whole bio, paragraphs rejoined. `bio` became an array when the
       providers' own multi-paragraph Headway text replaced the third-person
       summary; schema.org wants one string, and truncating to the first
       paragraph would drop half of what each provider says about herself. */
    description: p.bio.join(' '),
    image: `${BUSINESS.domain}${p.image.jpg1120}`,
    email: p.email,
    telephone: BUSINESS.phonePrimary,
    worksFor: { '@id': ORG_ID },
    knowsAbout: p.treats,
    /* Omitted entirely where the provider has no structured languages, rather
       than emitted empty: an absent property says nothing, and `[]` says "no
       languages", which is false for both of them. Both providers carry the
       field since 2026-10-02 — see the note on Provider.knowsLanguage.

       PLAIN NAMES, AND SCHEMA.ORG WOULD RATHER HAVE BCP-47. Its definition of
       `knowsLanguage` asks for a Language object or an IETF tag; consumers
       accept bare names in practice, and the research records names rather
       than tags. If this ever needs to be lossless, the upgrade is
       { '@type': 'Language', name: 'Yoruba', alternateName: 'yo' } — not a
       rewrite of the content field. */
    ...(p.knowsLanguage ? { knowsLanguage: p.knowsLanguage } : {}),
    // CLIENT: `identifier` (NPI) and license numbers omitted, not published.
    // CLIENT: `hasCredential` omitted, the certifying body is not stated anywhere.
    // CLIENT: `sameAs` omitted. It is the strongest signal for tying this name
    // to the same person on Psychology Today, LinkedIn or the NPI registry, and
    // no profile URL is confirmed for either provider. Supply them and add here.
  };
}

/** Both providers. Used on the homepage, which lists them both. */
export function providersSchema() {
  return PROVIDERS.map(personSchemaFor);
}

/**
 * One service page, as a service offered by the practice.
 *
 * The type varies per service rather than being MedicalTherapy across the
 * board: an assessment is diagnostic, not therapeutic. See `schemaType` in
 * content.ts.
 */
export function serviceSchemaFor(s: ServicePage) {
  return {
    '@context': 'https://schema.org',
    '@type': s.schemaType,
    '@id': serviceId(s.slug),
    url: `${BUSINESS.domain}/services/${s.slug}`,
    name: s.title,
    /* Only where the service has a second name that the page itself uses in
       visible copy. `alternateName` is valid on any schema.org Thing, and it is
       how the evaluation page tells an engine that "psychiatric assessment"
       names the same procedure without the H1 having to say it. Omitted rather
       than emitted empty when a service has no synonym. */
    ...(s.alternateName ? { alternateName: s.alternateName } : {}),
    description: s.schemaDescription ?? s.intro,
    /* `provider` AND `availableIn` WERE REMOVED HERE, and they were not doing
       what they looked like they were doing.

       Two of the three service nodes are MedicalProcedure and the third is
       MedicalTherapy. Neither is a subtype of Service, and `provider` is a
       property of Service, not of MedicalEntity — so it was invalid on every
       node this function emits. `availableIn` is not a schema.org property at
       all; the intended spelling for a Service would have been `areaServed`,
       and this is not a Service.

       The relationship they were reaching for is expressed in the valid
       direction instead: the clinic node that every one of these pages also
       emits is what ties the practice to its services, and the geography is
       already on the clinic. If a page ever needs the link stated explicitly,
       `MedicalClinic.availableService` is the valid property and it belongs on
       the clinic, not here. */
  };
}

/**
 * A state the practice is licensed in, as a Service node. ADDED 2026-12-21 for
 * /pennsylvania.
 *
 * WHY A SEPARATE NODE AT ALL. `MedicalClinic.areaServed` already lists both
 * states, but that node also carries `address`, and structured data is read per
 * document: on every page that emits the clinic, the strongest geographic
 * signal is a Lawrence Township street address. A reader is told "serves
 * Pennsylvania" by a property hanging off a New Jersey business. This node says
 * the thing directly — a service, delivered in Pennsylvania, provided by the
 * practice — on the one URL whose subject is that.
 *
 * `Service`, NOT MedicalProcedure or MedicalTherapy. That is the whole reason
 * this function can do what `serviceSchemaFor` deliberately cannot: `provider`
 * and `areaServed` are properties of Service, and the note in that function
 * records that they were removed from it as INVALID on a MedicalEntity
 * subtype. They are valid here because this node really is a Service. Do not
 * "harmonise" the two by copying either property back there.
 *
 * NO `address` AND NO `openingHoursSpecification`. Both would be wrong: there
 * is no confirmed Pennsylvania premises and no Pennsylvania hours, and an
 * address on a node whose areaServed is a state would assert an office in it.
 * The practice's real address travels on the `organizationRef()` that the page
 * emits beside this, which is where it belongs.
 */
export function stateServiceSchema(state: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${BUSINESS.domain}${path}#service`,
    url: `${BUSINESS.domain}${path}`,
    name: `Psychiatric care in ${state}`,
    serviceType: 'Psychiatric and behavioral health care',
    /* Points at the clinic's own @id rather than restating the practice. The
       page emits organizationRef() alongside, so this resolves in-document —
       the same pattern contactPageSchema() uses for `mainEntity`. */
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'State', name: state },
    /* The four services the state claim covers.
       NODES, NOT `@id` REFERENCES, and the first draft had it wrong twice.
       It emitted `itemOffered: { '@id': serviceId(s.slug) }`, which failed on
       both counts: (1) those nodes live on the four /services/* documents and
       are NOT emitted here, and structured data is read per document — the
       note on `serviceRef` in this file says exactly that — so all four
       references resolved to nothing; (2) their targets are MedicalProcedure
       and MedicalTherapy, and `Offer.itemOffered` expects Product, Service,
       CreativeWork, Event, Trip, AggregateOffer or MenuItem, so the type was
       wrong even where a reference would have resolved.
       Inline `Service` nodes are valid under `itemOffered` and resolve in
       place. `url` points at the page that describes each one, which is the
       link between this node and the fuller description; `@id` is deliberately
       absent so this does not contend with the MedicalProcedure node that owns
       that identifier on its own page. */
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `Services available in ${state}`,
      itemListElement: SERVICE_PAGES.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.title,
          url: `${BUSINESS.domain}/services/${s.slug}`,
        },
      })),
    },
    /* Telehealth is how care reaches this state, and `availableChannel` is the
       valid way to say so. NOT a `Place`: that is the property an office would
       go in, and there is none to name. */
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: `${BUSINESS.domain}/contact`,
      availableLanguage: 'en',
    },
  };
}

/**
 * The contact page as a ContactPage node, joined to the same graph.
 *
 * `mainEntity` points at the clinic's `@id` rather than restating the practice,
 * and the page emits `organizationRef()` alongside it so that reference
 * resolves in-document. Contact channels are expressed as ContactPoint nodes so
 * the phone numbers and inboxes are machine-readable rather than only visible.
 *
 * NO `address` HERE, AND THAT IS NOT THE OLD REASON. The address is confirmed
 * as of 2026-12-19 and IS emitted — on the clinic node and on the
 * `organizationRef()` this page carries beside it, which is where an address
 * belongs. Restating it on the ContactPage would be a second copy of one fact
 * in one document, with nothing keeping the two in step.
 *
 * CLIENT: no `hoursAvailable`. Hours are still unconfirmed, and an invented one
 * on a ContactPage is exactly the kind of error a patient acts on.
 */
export function contactPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${BUSINESS.domain}/contact#page`,
    url: `${BUSINESS.domain}/contact`,
    name: `Contact ${BUSINESS.legalName}`,
    description: `Phone, email, and appointment requests for Newpoint Healthcare Services. ${DELIVERY_LINE}.`,
    isPartOf: { '@id': ORG_ID },
    mainEntity: { '@id': ORG_ID },
    /**
     * `contactType` is free text in schema.org. These values are chosen to read
     * accurately for a clinical practice rather than to match Google's short
     * recognised list, because the Knowledge Panel's call action reads
     * `telephone` on the organization node — which medicalClinicSchema() already
     * carries — not this array. This is additive detail, not load-bearing.
     */
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'Appointments',
        telephone: BUSINESS.phonePrimary,
        areaServed: BUSINESS.serviceArea.map((state) => ({ '@type': 'State', name: state })),
        availableLanguage: 'English',
      },
      ...PROVIDERS.map((p) => ({
        '@type': 'ContactPoint',
        contactType: 'Provider',
        name: `${p.name}, ${p.credentials}`,
        email: p.email,
        areaServed: BUSINESS.serviceArea.map((state) => ({ '@type': 'State', name: state })),
        /* DERIVED, NOT HARDCODED, since 2026-10-01. This read a flat 'English'
           for every provider, which the moment `knowsLanguage` reached the
           Person node meant two documents answering the same question
           differently for the same person — /providers said English and
           Yoruba, /contact said English. A provider without the structured
           field falls back to English, which is what this said before and is
           the one language both providers' prose `languages` records. */
        availableLanguage: p.knowsLanguage ?? 'English',
      })),
    ],
  };
}

export function faqSchema(groups: readonly { items: readonly { q: string; a: string }[] }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: groups.flatMap((g) =>
      g.items.map((i) => ({
        '@type': 'Question',
        name: i.q,
        acceptedAnswer: { '@type': 'Answer', text: i.a },
      }))
    ),
  };
}

/** FAQ blocks on interior pages, which carry a flat list rather than groups. */
export function faqSchemaFlat(items: readonly { q: string; a: string }[]) {
  return faqSchema([{ items }]);
}

/**
 * Breadcrumbs. Emitted on every page below the root so search results show the
 * site's hierarchy rather than a bare URL.
 *
 * `trail` excludes the home crumb, which is prepended here.
 */
export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  const all = [{ name: 'Home', path: '/' }, ...trail];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: `${BUSINESS.domain}${crumb.path === '/' ? '' : crumb.path}`,
    })),
  };
}

/**
 * The payer names, for any structured-data consumer that wants them.
 *
 * `INSURANCE.payers` is already filtered to `confirmed` plans, so the candidates
 * from the directory capture cannot reach a JSON-LD block through here. The gate
 * lives on the data rather than in this function on purpose: a second emitter
 * added later inherits it instead of having to remember it.
 *
 * NOTE this is currently unreferenced — no page emits payer names today. It is
 * kept because it is the obvious place to wire them up, and it is correct now if
 * something does.
 */
export function insuranceNote() {
  return INSURANCE.payers;
}
