/**
 * Zone-scoped environment (docs/automation-architecture.md §0.1, §6 layer 2).
 *
 * One schema per zone. Phase 0 is public-zone only, so only the marketing
 * schema exists; the PHI schema arrives in Phase 5 with its own loader.
 *
 * `loadMarketingEnv` does two things:
 *   1. validates the variables the marketing project needs;
 *   2. REFUSES TO START if any PHI-zone credential is present at all. "A
 *      marketing deploy has no PHI credential in its environment" is enforced
 *      here, not just written down.
 *
 * Errors carry variable NAMES only. Values are never echoed.
 */
import { z } from "zod";
import { ConfigError } from "./errors.js";

const postgresUrl = z
  .string()
  .regex(/^postgres(ql)?:\/\/[^\s]+$/, "must be a postgres:// or postgresql:// URL");

const googleServiceAccount = z
  .string()
  .transform((raw, ctx) => {
    try {
      return JSON.parse(raw) as unknown;
    } catch {
      ctx.addIssue({ code: "custom", message: "must be the service-account key file as JSON" });
      return z.NEVER;
    }
  })
  .pipe(
    z.object({
      type: z.literal("service_account"),
      client_email: z.email(),
      private_key: z.string().startsWith("-----BEGIN PRIVATE KEY-----"),
    }),
  );

export const marketingEnvSchema = z.object({
  /** Session-pooler URL for the `trigger_marketing` login (member of `marketing_rw`). */
  MARKETING_DATABASE_URL: postgresUrl,
  /** Supabase's root CA (PEM), so TLS to the database is verified, not just encrypted. */
  MARKETING_DATABASE_CA_CERT: z.string().startsWith("-----BEGIN CERTIFICATE-----"),
  /** The newpoint-marketing project ref (Supabase → Project settings). The DB URL must point at it. */
  SUPABASE_MARKETING_PROJECT_REF: z.string().regex(/^[a-z]{20}$/, "must be a 20-letter Supabase project ref"),
  /**
   * Key for the STANDARD (public) Anthropic org. Never the HIPAA org's key (§2).
   *
   * OPTIONAL AT LOAD, DEMANDED BY THE TASKS THAT REASON, exactly as the GBP
   * block below is. It used to be required here, and that was the single reason
   * the whole marketing zone produced nothing between 2026-11-10 and 2026-12-21:
   * `init.ts` validates this schema in `onStartAttempt`, so one unset variable
   * killed every task before it ran a line — including `seo.rank-tracker` and
   * `ops.geo-retention`, which never call a model at all. A missing credential
   * should stop the work that needs it, not the work that does not.
   *
   * `llmEnv()` is how a task asks for it, and the failure it throws names the
   * variable instead of reporting a generic environment error.
   *
   * `blankIsUnset`, not a bare `.optional()`: optional tolerates an UNSET
   * variable, and a blank one is a value. An emptied field in the Trigger
   * dashboard, or a pasted tab, would fail `startsWith` and throw
   * `invalid_marketing_env` in `onStartAttempt` — the same zone-wide outage
   * this change exists to end, reached by one keystroke. It also trims, so a
   * key pasted with a trailing newline works instead of failing later in the
   * HTTP layer. The CRM_VOICE_* keys got this after the 2026-11-23 outage
   * recorded below; this one needs it for the same reason.
   */
  ANTHROPIC_API_KEY_PUBLIC: blankIsUnset(z.string().startsWith("sk-ant-")),
  /**
   * The public site geo.recommendations reads for schema.org coverage (§5.6).
   * Pinned to the practice's own domain: the task fetches whatever this names.
   */
  GEO_SITE_URL: z
    .string()
    .regex(/^https:\/\/([a-z0-9-]+\.)*newpointnp\.com\/$/, "must be https://www.newpointnp.com/ or another newpointnp.com host, ending in /")
    .default("https://www.newpointnp.com/"),
  // --- Phase 3, social (§5.7). Optional here so SEO and GEO run before Meta is set up;
  // each social task demands what it needs through socialEnv() / approvalEnv().
  // --- Phase 4, GBP (§5.2). Optional at load, demanded by the GBP tasks.
  /** OAuth client and a refresh token of a user who manages the listing (GBP has no service accounts). */
  GBP_OAUTH_CLIENT_ID: z.string().regex(/\.apps\.googleusercontent\.com$/).optional(),
  GBP_OAUTH_CLIENT_SECRET: z.string().min(10).optional(),
  GBP_OAUTH_REFRESH_TOKEN: z.string().min(20).optional(),
  /** accounts/{GBP_ACCOUNT_ID}/locations/{GBP_LOCATION_ID}: numeric ids from the GBP API. */
  GBP_ACCOUNT_ID: z.string().regex(/^\d{5,30}$/).optional(),
  GBP_LOCATION_ID: z.string().regex(/^\d{5,30}$/).optional(),
  /**
   * gbp.nap-audit runs only when this is exactly "true". Leave unset until D11 is
   * confirmed (legal name, street address, storefront vs service area); the task
   * also refuses unless those facts are confirmed in public.practice_facts.
   */
  GBP_NAP_AUDIT_ENABLED: z.enum(["true", "false"]).optional(),
  /** Search Console property: `sc-domain:newpointnp.com` or `https://www.newpointnp.com/`. */
  GSC_SITE_URL: z.string().regex(/^(sc-domain:[a-z0-9.-]+|https:\/\/[^\s]+\/)$/),
  /** Service-account key JSON; the account is added as a restricted user on the property. */
  GSC_SERVICE_ACCOUNT_JSON: googleServiceAccount,
});

export type MarketingEnv = Readonly<z.output<typeof marketingEnvSchema>>;

/**
 * Names that must never exist in a public-zone runtime. Matching is by NAME, so
 * a PHI credential cannot sneak in under a value check.
 *
 * `ANTHROPIC_API_KEY` (unqualified) is forbidden too: in this codebase the two
 * Anthropic orgs are always named `_PUBLIC` / `_PHI`, and an unqualified key is
 * exactly how the HIPAA-org key would end up in the wrong project.
 */
export const PHI_ZONE_VARIABLE_PATTERNS: readonly RegExp[] = [
  /(^|_)PHI($|_)/i,
  /(^|_)HIPAA($|_)/i,
  /^TWILIO_/i,
  /^VAPI_/i,
  // Supabase secret keys under every name they ship with: legacy service_role,
  // and the newer `sb_secret_` keys. Neither belongs in a runtime (§4).
  /^SUPABASE_SERVICE_(ROLE|KEY)/i,
  /^SUPABASE_SECRET/i,
  /^ANTHROPIC_(API_KEY|AUTH_TOKEN)$/i,
];

export function findPhiZoneVariables(source: Readonly<Record<string, string | undefined>>): string[] {
  return Object.keys(source)
    .filter((name) => source[name] !== undefined && source[name] !== "")
    .filter((name) => PHI_ZONE_VARIABLE_PATTERNS.some((pattern) => pattern.test(name)))
    .sort();
}

export function loadMarketingEnv(
  source: Readonly<Record<string, string | undefined>> = process.env,
): MarketingEnv {
  const forbidden = findPhiZoneVariables(source);
  if (forbidden.length > 0) {
    throw new ConfigError("phi_zone_variable_in_public_runtime", forbidden);
  }

  const result = marketingEnvSchema.safeParse(source);
  if (!result.success) {
    const names = [...new Set(result.error.issues.map((issue) => String(issue.path[0] ?? "(root)")))].sort();
    throw new ConfigError("invalid_marketing_env", names);
  }
  if (supabaseProjectRef(result.data.MARKETING_DATABASE_URL) !== result.data.SUPABASE_MARKETING_PROJECT_REF) {
    throw new ConfigError("marketing_db_host_mismatch", [
      "MARKETING_DATABASE_URL",
      "SUPABASE_MARKETING_PROJECT_REF",
    ]);
  }
  return Object.freeze(result.data);
}

/** Trims (a pasted tab or newline is not an error) and treats blank as unset. */
function blankIsUnset<T extends z.ZodType>(schema: T) {
  return z.preprocess(
    (value) => (typeof value === "string" ? (value.trim() === "" ? undefined : value.trim()) : value),
    schema.optional(),
  );
}

/**
 * The lead CRM's alert tasks (`crm.*`, docs/lead-crm.md) need only the database
 * and an email sender, so they load this instead of the whole marketing schema:
 * an alert must not wait on the Anthropic or Search Console keys.
 */
export const crmEnvSchema = z.object({
  MARKETING_DATABASE_URL: marketingEnvSchema.shape.MARKETING_DATABASE_URL,
  MARKETING_DATABASE_CA_CERT: marketingEnvSchema.shape.MARKETING_DATABASE_CA_CERT,
  SUPABASE_MARKETING_PROJECT_REF: marketingEnvSchema.shape.SUPABASE_MARKETING_PROJECT_REF,
  /** Resend API key (resend.com → API Keys, "Sending access" only). */
  RESEND_API_KEY: z.string().regex(/^re_[A-Za-z0-9_]{10,}$/, "must be a Resend API key (re_…)"),
  /** Sender on the verified domain, e.g. `Newpoint CRM <crm@newpointnp.com>`. */
  CRM_ALERT_FROM: z.string().regex(/^[^<>\r\n]*<[^@\s<>]+@newpointnp\.com>$|^[^@\s<>]+@newpointnp\.com$/, "must be an @newpointnp.com sender"),
  /** Sender of the confirmation email to the lead. */
  CRM_CONFIRM_FROM: z
    .string()
    .regex(/^[^<>\r\n]*<[^@\s<>]+@newpointnp\.com>$|^[^@\s<>]+@newpointnp\.com$/, "must be an @newpointnp.com sender")
    .default("Newpoint Healthcare <frontdesk@newpointnp.com>"),
  /**
   * Where a lead's reply to the confirmation goes: an inbox someone reads.
   * Unset = confirmations are not sent (the staff alert still is).
   */
  CRM_CONFIRM_REPLY_TO: z.string().regex(/^[^@\s<>]+@[^@\s<>]+\.[a-z]{2,}$/i, "must be an email address").optional(),
  /** Where the alert links to. Pinned to the practice's own domain. */
  CRM_BASE_URL: z
    .string()
    .regex(/^https:\/\/([a-z0-9-]+\.)*newpointnp\.com\/crm$/, "must be https://…newpointnp.com/crm")
    .default("https://www.newpointnp.com/crm"),
});

/**
 * Joyce's outbound call to new leads with a phone (docs/lead-crm.md "Lead calls").
 * All three or none: unset = no calls. Cartesia, not Vapi/Twilio, so the PHI-zone
 * name guard does not apply; see adapters/calls/cartesia.ts.
 *
 * Checked apart from crmEnvSchema on purpose: a wrong or partial CRM_VOICE_* turns
 * calls off (crmVoiceProblem says which) and never stops the alerts and
 * confirmations (outage 2026-11-23: a mistyped name and a pasted tab stopped every crm.* task).
 */
export const crmVoiceEnvSchema = z
  .object({
    CRM_VOICE_API_KEY: blankIsUnset(z.string().regex(/^sk_car_[A-Za-z0-9_-]{10,}$/, "must be a Cartesia API key (sk_car_…)")),
    CRM_VOICE_AGENT_ID: blankIsUnset(z.string().regex(/^agent_[A-Za-z0-9]{6,64}$/, "must be a Cartesia agent id (agent_…)")),
    CRM_VOICE_FROM_NUMBER_ID: blankIsUnset(z.string().regex(/^[A-Za-z0-9_-]{6,80}$/, "must be a Cartesia phone number id")),
  })
  .refine(
    (env) => {
      const set = [env.CRM_VOICE_API_KEY, env.CRM_VOICE_AGENT_ID, env.CRM_VOICE_FROM_NUMBER_ID].filter(Boolean).length;
      return set === 0 || set === 3;
    },
    { path: ["CRM_VOICE_API_KEY"], message: "set CRM_VOICE_API_KEY, CRM_VOICE_AGENT_ID and CRM_VOICE_FROM_NUMBER_ID together" },
  );

export type CrmEnv = Readonly<
  z.output<typeof crmEnvSchema> &
    Partial<z.output<typeof crmVoiceEnvSchema>> & {
      /** Set when CRM_VOICE_* is wrong or partial: calls are off, everything else runs. */
      readonly crmVoiceProblem?: {
        readonly apiKeyOk: boolean;
        readonly agentIdOk: boolean;
        readonly fromNumberIdOk: boolean;
      };
    }
>;

export function loadCrmEnv(source: Readonly<Record<string, string | undefined>> = process.env): CrmEnv {
  const forbidden = findPhiZoneVariables(source);
  if (forbidden.length > 0) {
    throw new ConfigError("phi_zone_variable_in_public_runtime", forbidden);
  }
  const result = crmEnvSchema.safeParse(source);
  if (!result.success) {
    const names = [...new Set(result.error.issues.map((issue) => String(issue.path[0] ?? "(root)")))].sort();
    throw new ConfigError("invalid_crm_env", names);
  }
  if (supabaseProjectRef(result.data.MARKETING_DATABASE_URL) !== result.data.SUPABASE_MARKETING_PROJECT_REF) {
    throw new ConfigError("marketing_db_host_mismatch", ["MARKETING_DATABASE_URL", "SUPABASE_MARKETING_PROJECT_REF"]);
  }
  const voice = crmVoiceEnvSchema.safeParse(source);
  if (voice.success) return Object.freeze({ ...result.data, ...voice.data });
  // Which variable is wrong, by name only (never a value). A missing one in a partial set counts as wrong.
  const ok = (name: keyof typeof crmVoiceEnvSchema.shape) =>
    crmVoiceEnvSchema.shape[name].safeParse(source[name]).data !== undefined;
  return Object.freeze({
    ...result.data,
    crmVoiceProblem: {
      apiKeyOk: ok("CRM_VOICE_API_KEY"),
      agentIdOk: ok("CRM_VOICE_AGENT_ID"),
      fromNumberIdOk: ok("CRM_VOICE_FROM_NUMBER_ID"),
    },
  });
}

/**
 * The Supabase project a connection string points at, or undefined when it is
 * not a Supabase URL at all. Two shapes exist:
 *   - session/transaction pooler: user `<role>.<ref>` at `*.pooler.supabase.com`;
 *   - direct: host `db.<ref>.supabase.co`.
 * The check is the runtime half of "a marketing deploy has no PHI credential":
 * a newpoint-phi URL pasted into MARKETING_DATABASE_URL names another project.
 */
export function supabaseProjectRef(databaseUrl: string): string | undefined {
  let url: URL;
  let username: string;
  try {
    url = new URL(databaseUrl);
    username = decodeURIComponent(url.username);
  } catch {
    return undefined;
  }
  // pg reads connection options from the query string (`?host=`, `?sslmode=`), and
  // they win over everything else. A URL with one is refused outright, so the host
  // checked here is the host connected to (createMarketingPool never passes the URL).
  if (url.search !== "" || url.hash !== "") return undefined;
  const host = url.hostname.toLowerCase();
  const direct = /^db\.([a-z]{20})\.supabase\.co$/.exec(host);
  if (direct) return direct[1];
  if (host.endsWith(".pooler.supabase.com")) {
    return /^[^.]+\.([a-z]{20})$/.exec(username)?.[1];
  }
  return undefined;
}


export interface GbpEnv {
  readonly clientId: string;
  readonly clientSecret: string;
  readonly refreshToken: string;
  readonly accountId: string;
  readonly locationId: string;
}

/**
 * The public Anthropic key, for the tasks that actually reason.
 *
 * WHY THIS IS ANTHROPIC AND NOT A CHEAPER GATEWAY. Tested against SwitchRouter
 * (an OpenAI-shaped gateway, upstream OpenRouter) on 2026-12-21, because it is
 * already funded for other Koret work:
 *
 *   - It serves `anthropic/claude-sonnet-5.5` and `anthropic/claude-opus-5.5`,
 *     and `response_format: json_schema` with `strict: true` is genuinely
 *     enforced, so the structured-output half would port.
 *   - `output_config` is rejected (400). Dropping `effort` does not preserve
 *     behaviour, it inverts it: Sonnet 5.5 defaults to `high` where §5 sets
 *     `medium`, Opus 5.5 to `medium` where §5 sets `high`.
 *   - `betas` is rejected (400), so no server-side fallback on a decline.
 *   - There is no `stop_reason: "refusal"` in the OpenAI shape, so a refusal
 *     arrives as unparseable text and is reported as `invalid_output`. This is
 *     a DIAGNOSTIC loss, not a safety one: `gbp.reply-drafter` fails closed on
 *     either (`if (!answer.ok) continue`, then `reply_failed_validator` and a
 *     human writes it), and what actually prevents a disclosure there is
 *     deterministic — `mentionsCrisis`, `replyViolations`, the `crm.is_staff`
 *     approval gate and the poster's re-check. The cost is that a policy
 *     decline would look like a parsing bug.
 *   - It HAS web search, but the wrong kind for this task. The `:online`
 *     suffix and the `web` plugin both work and return `url_citation`
 *     annotations — but the gateway runs the search and pastes the snippets
 *     into the prompt. Asked directly, the model confirms it made no tool call.
 *     Anthropic's own `web_search_20260209` server tool is refused ("tools[0]
 *     must be a function tool definition"). That distinction is the whole
 *     measurement: `geo.probe` asks whether CLAUDE'S OWN grounded answer names
 *     this practice, because that is what a person using Claude would see.
 *     Pointed at `:online` it would instead be measuring whether the gateway's
 *     retriever surfaces the practice — a different question, and not one
 *     anybody asked. So geo.probe stays on Anthropic and the key is needed
 *     whatever else is decided.
 *
 * And the saving would be pennies: `seo.keyword-research` and
 * `geo.recommendations` are monthly, `gbp.reply-drafter` is gated. Two LLM
 * calls a month is not worth losing refusal detection on the review path.
 * Revisit only if the gateway gains refusals, effort, and the vendors' own
 * server-side search tools rather than its own injected snippets.
 */
export function llmEnv(env: MarketingEnv): string {
  const key = env.ANTHROPIC_API_KEY_PUBLIC;
  if (!key) throw new ConfigError("llm_env_missing", ["ANTHROPIC_API_KEY_PUBLIC"]);
  return key;
}

/** The GBP OAuth client and listing ids, or a ConfigError naming what is missing. */
export function gbpEnv(env: MarketingEnv): GbpEnv {
  const names = ["GBP_OAUTH_CLIENT_ID", "GBP_OAUTH_CLIENT_SECRET", "GBP_OAUTH_REFRESH_TOKEN", "GBP_ACCOUNT_ID", "GBP_LOCATION_ID"] as const;
  const missing = names.filter((name) => env[name] === undefined);
  const { GBP_OAUTH_CLIENT_ID, GBP_OAUTH_CLIENT_SECRET, GBP_OAUTH_REFRESH_TOKEN, GBP_ACCOUNT_ID, GBP_LOCATION_ID } = env;
  if (!GBP_OAUTH_CLIENT_ID || !GBP_OAUTH_CLIENT_SECRET || !GBP_OAUTH_REFRESH_TOKEN || !GBP_ACCOUNT_ID || !GBP_LOCATION_ID) {
    throw new ConfigError("gbp_env_missing", missing);
  }
  return {
    clientId: GBP_OAUTH_CLIENT_ID,
    clientSecret: GBP_OAUTH_CLIENT_SECRET,
    refreshToken: GBP_OAUTH_REFRESH_TOKEN,
    accountId: GBP_ACCOUNT_ID,
    locationId: GBP_LOCATION_ID,
  };
}
