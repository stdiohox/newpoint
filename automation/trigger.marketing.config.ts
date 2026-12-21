import { defineConfig } from "@trigger.dev/sdk";

/**
 * Trigger.dev project `newpoint-marketing` — the PUBLIC zone.
 * See docs/automation-architecture.md §0.1 and §3.
 *
 * Only `src/trigger/marketing` is deployed from here. Tasks in this project
 * never hold a PHI-zone credential; `loadMarketingEnv()` refuses to start if
 * one is present in the environment.
 */
/**
 * The project ref is an identifier, not a secret. It is written here because
 * Trigger's cloud indexer imports this file without the local env; the env var
 * still overrides it for a local `trigger dev` against another project.
 */
const project = process.env["TRIGGER_PROJECT_REF_MARKETING"] ?? "proj_xueejjzxufoytsmtozfo";

/**
 * Tasks NOT deployed yet. Going live with one = delete its line here and redeploy.
 *
 * 2026-12-19: `seo/rank-tracker` and `geo/recommendations` CAME OFF this list.
 * Both were held for one reason — "the site is in holding mode" — and that
 * reason expired when the site launched. www.newpointnp.com now serves the real
 * pages, robots.txt allows crawling and sitemap.xml is advertised, so there is
 * something to rank and something whose schema is worth auditing. The schema
 * audit in particular is more useful than it has ever been: as of today every
 * page carries the confirmed PostalAddress (lib/content.ts, BUSINESS.address).
 *
 * READ THIS BEFORE EXPECTING ANY OF IT TO RUN. As of 2026-12-19 every table in
 * the marketing schema was EMPTY — keywords, geo_prompts, geo_runs,
 * keyword_snapshots, content_backlog, all zero since the 2026-11-10 deploy.
 * The cause was not this list. `ANTHROPIC_API_KEY_PUBLIC` was REQUIRED in
 * marketingEnvSchema, src/trigger/marketing/init.ts validates the whole env in
 * onStartAttempt, and the key was never set in Trigger production — so every
 * marketing task failed before its first line for six weeks. The lead CRM was
 * unaffected because it loads crmEnvSchema instead, which is why leads kept
 * arriving while none of this ran.
 *
 * Changed on 2026-12-21: the key is optional at load and demanded by `llmEnv()`
 * at the point of use, so a missing credential now stops only the work that
 * needs it. `seo.rank-tracker` and `ops.geo-retention` run with no key at all.
 * Three tasks still need it pasted into Trigger production — keyword-research,
 * geo.probe and geo.recommendations — plus the GBP drafter when Google
 * approves. Pasting it remains the one outstanding step; see docs/gbp-access.md.
 */
const NOT_YET_LIVE = [
  "**/gbp/**", // Business Profile access + Google API approval (docs/gbp-access.md)
];

export default defineConfig({
  project,
  dirs: ["./src/trigger/marketing"],
  ignorePatterns: ["**/*.test.ts", "**/*.spec.ts", ...NOT_YET_LIVE],
  runtime: "node",
  logLevel: "info",
  maxDuration: 300,
  retries: {
    enabledInDev: false,
    default: {
      maxAttempts: 3,
      minTimeoutInMs: 1_000,
      maxTimeoutInMs: 30_000,
      factor: 2,
      randomize: true,
    },
  },
});
