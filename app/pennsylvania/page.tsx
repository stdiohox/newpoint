import Link from 'next/link';
import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { PageFaq } from '@/components/sections/PageFaq';
import { PageCta, PENNSYLVANIA_DELIVERY } from '@/components/sections/PageCta';
import { PlanCloud } from '@/components/sections/PlanCloud';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { stagger } from '@/lib/motion';
import { INSURANCE, PENNSYLVANIA_PAGE, PROVIDERS, SERVICE_PAGES } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbSchema, faqSchemaFlat, organizationRef, stateServiceSchema } from '@/lib/schema';

/**
 * /pennsylvania — the state page. ADDED 2026-12-21.
 *
 * WHAT IT IS FOR. The practice is licensed in two states, and until now only
 * one of them had a page: the homepage carries a Lawrence Township address and
 * ranks as a New Jersey business. Pennsylvania appeared as a word inside pages
 * about other things. This is the page whose SUBJECT is psychiatric care in
 * Pennsylvania, which is what both a search engine and an AI assistant need
 * before either will name the practice for that state.
 *
 * NO PHOTOGRAPH, and that is a content decision rather than an omission.
 * `PageHero` renders a flat brand ground when `image` is absent. Any interior
 * or exterior shot beside an H1 reading "in Pennsylvania" reads as a picture of
 * a Pennsylvania office, and no PA address is confirmed — see
 * PENNSYLVANIA_PAGE in lib/content.ts for the three candidates and why none of
 * them may be published. A stock photograph would be the single most
 * misleading element the page could carry.
 *
 * EVERY FACT IS READ FROM EXISTING CONSTANTS. Providers, services and payers
 * come from PROVIDERS, SERVICE_PAGES and INSURANCE, so this page cannot drift
 * from the rest of the site and cannot assert anything the site has not already
 * confirmed. The payer run is filtered to the both-states group on purpose; the
 * filter is load-bearing and is commented where it happens.
 */
export const metadata = pageMetadata({
  title: PENNSYLVANIA_PAGE.metaTitle,
  description: PENNSYLVANIA_PAGE.metaDescription,
  path: '/pennsylvania',
});

/**
 * The payers this page is allowed to name.
 *
 * ONLY the "Accepted in both states" group, and only its confirmed entries.
 * Pennsylvania's own group — Capital Blue Cross, Highmark, Independence Blue
 * Cross, Geisinger — is `confirmed: false` throughout, with a note in
 * lib/content.ts that a PA patient booking on the strength of seeing Highmark
 * would have been told something the practice has not confirmed. /insurance
 * publishes those four under a `review` allowance from the client; this page
 * does not, because the reasoning behind that note is at its strongest on a
 * page written for Pennsylvania readers. Do not widen this filter to `review`
 * to match /insurance.
 */
const BOTH_STATES_PAYERS = (
  INSURANCE.groups.find((group) => group.scope === 'Accepted in both states')?.payers ?? []
)
  .filter((payer) => payer.confirmed)
  .map((payer) => payer.name);

export default function PennsylvaniaPage() {
  const [licensure, appointments, where, before] = PENNSYLVANIA_PAGE.sections;

  return (
    <>
      <JsonLd
        schemas={[
          organizationRef(),
          /* The node that actually answers "who provides psychiatric care in
             Pennsylvania": a Service whose areaServed is the state and whose
             provider is the practice. The MedicalClinic's own areaServed
             already lists both states, but that node hangs off the homepage
             and /contact, where the address pins it to New Jersey. */
          stateServiceSchema('Pennsylvania', '/pennsylvania'),
          faqSchemaFlat(PENNSYLVANIA_PAGE.faqs),
          breadcrumbSchema([{ name: 'Pennsylvania', path: '/pennsylvania' }]),
        ]}
      />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <PageHero
          title={PENNSYLVANIA_PAGE.title}
          intro={PENNSYLVANIA_PAGE.intro}
          /* No `image`, so no `scrim` either — PageHero ignores the scrim
             without one, and passing a value would imply a photograph is
             coming. See the header note. */
          align="center"
          copyAlign="center"
          showCta={false}
        />

        <div className="py-20 md:py-28">
          <Container>
            {/* THE LICENSURE SECTION LEADS, because it is the only thing on the
                page a Pennsylvania reader cannot get from any other page, and
                it is the claim the whole page rests on. Both provider names
                link to their own pages: the licensure statement is published
                there in each provider's own words, so a reader who doubts this
                paragraph has somewhere to check it. */}
            <Reveal>
              <h2 className="text-h2 max-w-[22ch]">{licensure.heading}</h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="text-body-l text-np-neutral-600 mt-5 max-w-[62ch]">{licensure.body}</p>
            </Reveal>

            {/* `role="list"` IS NOT REDUNDANT HERE. Tailwind's preflight sets
                `list-style: none`, and WebKit then drops the list semantics
                altogether, so VoiceOver announces neither the list nor its
                length. Every other list on this site carries the attribute for
                that reason — see PlanCloud and the four lists on /services.
                The Reveal is the `<li>` itself rather than a wrapper around
                one: `as` defaults to 'div', and `<ul><div><li>` is invalid
                markup that costs the list its semantics a second way. */}
            <ul role="list" className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
              {PROVIDERS.map((provider, i) => (
                <Reveal
                  key={provider.slug}
                  as="li"
                  delay={stagger(i, 0.08)}
                  className="border-np-neutral-300 border-t pt-6"
                >
                  <h3 className="text-h3">
                    <Link
                      href={`/providers/${provider.slug}`}
                      className="decoration-np-neutral-400 hover:text-np-blue-600 focus-visible:text-np-blue-600 underline decoration-1 underline-offset-4 hover:decoration-current"
                      /* THE CREDENTIALS GO IN THE ACCESSIBLE NAME, not just
                         beside it on screen. The two <p> elements below carry
                         them visually, which satisfies the client's condition
                         for a sighted reader — but an accessible name is a
                         serialised string with no "beside", and in a rotor or
                         a links list this would otherwise announce as a bare
                         "Dr. Funmilayo Whitaker": the one unqualified doctoral
                         title on the site, which is the exact readout NJ/PA
                         title protection and CLAUDE.md's rule exist to stop.
                         ProviderCard and Providers do the same thing, and
                         ClosingPortrait does it by putting the credentials
                         inside the anchor instead. SC 2.5.3 holds because the
                         visible label opens the accessible name, in order.
                         assertTitlesQualified() cannot catch this: it reads
                         strings, not markup. */
                      aria-label={`${provider.displayName}, ${provider.credentials}`}
                    >
                      {/* displayName, NOT name: it carries the "Dr." prefix
                          the client asked for on 2026-09-30 and reaffirmed,
                          and /providers renders it the same way. `name` is
                          the bare form and is for schema. */}
                      {provider.displayName}
                    </Link>
                  </h3>
                  <p className="text-body text-np-neutral-600 mt-2">{provider.credentials}</p>
                  <p className="text-body text-np-neutral-600 mt-1">{provider.licensed}</p>
                </Reveal>
              ))}
            </ul>

            {/* The four services, each linking to the page that describes it.
                Named here rather than re-described: every service page already
                states that it is delivered in New Jersey and Pennsylvania, so
                this is a route into them, not a second copy of them. */}
            <div className="mt-20">
              <Reveal>
                <h2 className="text-h2 max-w-[24ch]">What we provide in Pennsylvania</h2>
              </Reveal>
              <ul role="list" className="mt-8 grid gap-6 md:grid-cols-2 md:gap-8">
                {SERVICE_PAGES.map((service, i) => (
                  <Reveal
                    key={service.slug}
                    as="li"
                    delay={stagger(i, 0.06)}
                    className="border-np-neutral-300 border-t pt-6"
                  >
                    {/* UNDERLINED AT REST, not on hover. These headings are
                        the only links in their list items and they inherit the
                        heading's ink, so until the pointer arrives nothing
                        marks them as links at all — and on a phone the pointer
                        never arrives. A quiet neutral underline that darkens
                        to the link colour on hover reads as a link at rest
                        without competing with the heading. */}
                    <h3 className="text-h3">
                      <Link
                        href={`/services/${service.slug}`}
                        className="decoration-np-neutral-400 hover:text-np-blue-600 focus-visible:text-np-blue-600 underline decoration-1 underline-offset-4 hover:decoration-current"
                      >
                        {service.title}
                      </Link>
                    </h3>
                  </Reveal>
                ))}
              </ul>
            </div>

            {/* Insurance. The heading says "both states" rather than
                "Pennsylvania" so the scope of the list is legible before the
                names are read — the same reasoning the /insurance page's scope
                labels exist for. The body sends an unlisted PA plan to a
                conversation instead of to an inference. */}
            <div className="mt-20">
              <Reveal>
                <h2 id="pa-payers" className="text-h2 max-w-[24ch]">
                  Insurance accepted in both states
                </h2>
              </Reveal>
              <PlanCloud plans={BOTH_STATES_PAYERS} labelledBy="pa-payers" />
              <Reveal delay={0.2}>
                <p className="text-body-l text-np-neutral-600 mt-8 max-w-[62ch]">
                  If your plan is a Pennsylvania one and you do not see it here, ask us. We will
                  check your coverage before your first appointment.{' '}
                  <Link
                    href="/insurance"
                    className="text-np-blue-600 underline underline-offset-4"
                  >
                    See every plan and how payment works
                  </Link>
                  .
                </p>
              </Reveal>
            </div>

            <div className="mt-20 grid gap-10 md:grid-cols-3 md:gap-8">
              {[appointments, where, before].map((section, i) => (
                /* `amount="some"` BECAUSE THESE ARE THE TALLEST BLOCKS ON THE
                   PAGE. Reveal's default threshold of 0.3 cannot be satisfied
                   by anything taller than about 3.3 viewports, and at a 320px
                   width with text scaled to 200% a column of a heading plus
                   ~330 characters approaches that. The failure mode is
                   silent and total: the block keeps the hidden start state
                   and never appears. The same latent risk sits on the
                   equivalent row in /insurance. */
                <Reveal key={section.heading} delay={stagger(i, 0.08)} amount="some">
                  <div className="border-np-neutral-300 border-t pt-6">
                    <h2 className="text-h3">{section.heading}</h2>
                    <p className="text-body text-np-neutral-600 mt-3">{section.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </div>

        <PageFaq items={PENNSYLVANIA_PAGE.faqs} heading="Questions from Pennsylvania" />

        {/* NO "Keep reading" grid, matching /insurance, /providers, /contact and
            the service routes — all had it removed by client instruction. With
            nothing between this CTA and the footer, the footer's 988 / 911
            strip is the next content a reader meets, which is the arrangement
            the Compliance section in CLAUDE.md requires on the routes that
            carry no in-page crisis panel. If a card grid is ever added below
            this, the crisis panel has to come with it. */}
        <PageCta
          /* THE BAND'S OWN DELIVERY STRINGS, not the sitewide pair. By
             default this block says "In person or by telehealth" in the pill
             and repeats DELIVERY_LINE under the buttons — both a few hundred
             pixels below copy telling a Pennsylvania reader they are seen by
             video and that the office is in New Jersey. The constant's block
             comment carries the reasoning; neither client string is edited. */
          badge={PENNSYLVANIA_DELIVERY.badge}
          assurances={PENNSYLVANIA_DELIVERY.assurances}
          heading="Book from anywhere in Pennsylvania"
          body="Call or email us to ask about an appointment or a free 15-minute consultation. Calling is the fastest way to reach us. Please don’t include any health details in a message."
        />
      </main>
      <Footer />
    </>
  );
}
