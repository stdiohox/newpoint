import { describe, expect, it } from "vitest";
import { findPhiZoneVariables, llmEnv, loadMarketingEnv, supabaseProjectRef } from "../../src/lib/env.js";
import { ConfigError } from "../../src/lib/errors.js";

const serviceAccount = JSON.stringify({
  type: "service_account",
  client_email: "gsc-reader@newpoint-marketing.iam.gserviceaccount.com",
  private_key: "-----BEGIN PRIVATE KEY-----\nMIIfake\n-----END PRIVATE KEY-----\n",
});

const MARKETING_REF = "abcdefghijklmnopqrst";
const PHI_REF = "zyxwvutsrqponmlkjihg";

const valid = {
  MARKETING_DATABASE_URL: `postgresql://trigger_marketing.${MARKETING_REF}:secret@aws-0-us-east-1.pooler.supabase.com:5432/postgres`,
  MARKETING_DATABASE_CA_CERT: "-----BEGIN CERTIFICATE-----\nMIIfake\n-----END CERTIFICATE-----\n",
  SUPABASE_MARKETING_PROJECT_REF: MARKETING_REF,
  ANTHROPIC_API_KEY_PUBLIC: "sk-ant-api03-fake",
  GSC_SITE_URL: "sc-domain:newpointnp.com",
  GSC_SERVICE_ACCOUNT_JSON: serviceAccount,
};

/** `valid` with one variable unset, the way a real deployment misses one. */
function without(variable: keyof typeof valid): Record<string, string> {
  return Object.fromEntries(Object.entries(valid).filter(([name]) => name !== variable));
}

function configError(fn: () => unknown): ConfigError {
  try {
    fn();
  } catch (error) {
    if (error instanceof ConfigError) return error;
    throw error;
  }
  throw new Error("expected a ConfigError");
}

describe("loadMarketingEnv", () => {
  it("parses a valid environment", () => {
    const env = loadMarketingEnv(valid);
    expect(env.GSC_SITE_URL).toBe("sc-domain:newpointnp.com");
    expect(env.GSC_SERVICE_ACCOUNT_JSON.client_email).toBe(
      "gsc-reader@newpoint-marketing.iam.gserviceaccount.com",
    );
    expect(Object.isFrozen(env)).toBe(true);
  });

  it("accepts a URL-prefix Search Console property", () => {
    expect(loadMarketingEnv({ ...valid, GSC_SITE_URL: "https://newpointnp.com/" }).GSC_SITE_URL).toBe(
      "https://newpointnp.com/",
    );
  });

  it("reports invalid variables by NAME and never by value", () => {
    const error = configError(() =>
      loadMarketingEnv({ ...valid, MARKETING_DATABASE_URL: "mysql://secret-host", GSC_SERVICE_ACCOUNT_JSON: "{" }),
    );
    expect(error.code).toBe("invalid_marketing_env");
    expect(error.variables).toEqual(["GSC_SERVICE_ACCOUNT_JSON", "MARKETING_DATABASE_URL"]);
    expect(JSON.stringify(error)).not.toContain("secret-host");
    expect(error.message).not.toContain("secret-host");
  });

  it("reports missing variables", () => {
    /* ANTHROPIC_API_KEY_PUBLIC is deliberately NOT in this list. It became
       optional at load on 2026-12-21; `llmEnv()` demands it instead. See the
       two tests below. */
    expect(configError(() => loadMarketingEnv({})).variables).toEqual([
      "GSC_SERVICE_ACCOUNT_JSON",
      "GSC_SITE_URL",
      "MARKETING_DATABASE_CA_CERT",
      "MARKETING_DATABASE_URL",
      "SUPABASE_MARKETING_PROJECT_REF",
    ]);
  });

  /**
   * The regression this pair exists for: between 2026-11-10 and 2026-12-21 the
   * whole marketing zone produced nothing, because `init.ts` validates this
   * schema before every attempt and one unset key failed the lot — including
   * `seo.rank-tracker` and `ops.geo-retention`, which never call a model.
   */
  it("loads without the Anthropic key, so the tasks that never reason can run", () => {
    const env = loadMarketingEnv(without("ANTHROPIC_API_KEY_PUBLIC"));
    expect(env.ANTHROPIC_API_KEY_PUBLIC).toBeUndefined();
    expect(env.GSC_SITE_URL).toBe("sc-domain:newpointnp.com");
  });

  /**
   * A BLANK key must mean unset, not invalid. `.optional()` alone tolerates an
   * absent variable; an emptied field in the Trigger dashboard sends `""`,
   * which would fail `startsWith` and throw `invalid_marketing_env` in
   * `onStartAttempt` — killing the tasks that never reason all over again. One
   * keystroke, same six-week outage. The 2026-11-23 CRM_VOICE outage was this.
   */
  it.each([
    ["blank", ""],
    ["whitespace", "   "],
    ["a pasted tab", "\t"],
  ])("treats a %s Anthropic key as unset, not as an invalid environment", (_label, value) => {
    const env = loadMarketingEnv({ ...valid, ANTHROPIC_API_KEY_PUBLIC: value });
    expect(env.ANTHROPIC_API_KEY_PUBLIC).toBeUndefined();
    expect(configError(() => llmEnv(env)).code).toBe("llm_env_missing");
  });

  it("trims a key pasted with surrounding whitespace instead of failing in the HTTP layer", () => {
    expect(llmEnv(loadMarketingEnv({ ...valid, ANTHROPIC_API_KEY_PUBLIC: " sk-ant-api03-fake\n" }))).toBe(
      "sk-ant-api03-fake",
    );
  });

  it("still rejects a key that is set to something that is not an Anthropic key", () => {
    const error = configError(() => loadMarketingEnv({ ...valid, ANTHROPIC_API_KEY_PUBLIC: "sk-or-v1-gateway" }));
    expect(error.code).toBe("invalid_marketing_env");
    expect(error.variables).toEqual(["ANTHROPIC_API_KEY_PUBLIC"]);
    /* Never the value: an OpenRouter-shaped key is still a credential. */
    expect(JSON.stringify(error)).not.toContain("sk-or-v1");
  });

  it("llmEnv names the variable when a reasoning task asks for a key that is not set", () => {
    const error = configError(() => llmEnv(loadMarketingEnv(without("ANTHROPIC_API_KEY_PUBLIC"))));
    expect(error.code).toBe("llm_env_missing");
    expect(error.variables).toEqual(["ANTHROPIC_API_KEY_PUBLIC"]);
    expect(llmEnv(loadMarketingEnv(valid))).toBe("sk-ant-api03-fake");
  });

  it.each([
    ["the PHI project's pooler URL", `postgresql://trigger_marketing.${PHI_REF}:pw@aws-0-us-east-1.pooler.supabase.com:5432/postgres`],
    ["the PHI project's direct URL", `postgresql://postgres:pw@db.${PHI_REF}.supabase.co:5432/postgres`],
    ["a non-Supabase host", "postgresql://u:pw@db.example.com:5432/postgres"],
    ["a query string that pg would read as the host", `postgresql://trigger_marketing.${MARKETING_REF}:pw@aws-0-us-east-1.pooler.supabase.com:5432/postgres?host=db.${PHI_REF}.supabase.co`],
    ["a query string that turns off TLS verification", `postgresql://trigger_marketing.${MARKETING_REF}:pw@aws-0-us-east-1.pooler.supabase.com:5432/postgres?sslmode=no-verify`],
    ["a malformed username encoding", "postgresql://trigger_marketing.%zz:pw@aws-0-us-east-1.pooler.supabase.com:5432/postgres"],
    ["a pooler URL with no project in the user", "postgresql://postgres:pw@aws-0-us-east-1.pooler.supabase.com:5432/postgres"],
  ])("refuses a database URL for %s", (_label, url) => {
    const error = configError(() => loadMarketingEnv({ ...valid, MARKETING_DATABASE_URL: url }));
    expect(error.code).toBe("marketing_db_host_mismatch");
    expect(JSON.stringify(error)).not.toContain("pw");
  });

  it("accepts the marketing project's direct URL", () => {
    const url = `postgresql://postgres:pw@db.${MARKETING_REF}.supabase.co:5432/postgres`;
    expect(loadMarketingEnv({ ...valid, MARKETING_DATABASE_URL: url }).MARKETING_DATABASE_URL).toBe(url);
  });

  it.each([
    "ANTHROPIC_API_KEY_PHI",
    "PHI_DATABASE_URL",
    "SUPABASE_PHI_URL",
    "TRIGGER_PROJECT_REF_PHI",
    "TWILIO_AUTH_TOKEN",
    "VAPI_API_KEY",
    "SUPABASE_SERVICE_ROLE_KEY",
    "ANTHROPIC_API_KEY",
    "ANTHROPIC_AUTH_TOKEN",
    "SUPABASE_SERVICE_KEY",
    "SUPABASE_SECRET_KEY",
    "HIPAA_DATABASE_URL",
    "twilio_auth_token",
    "newpoint_phi_db_url",
  ])("refuses to start when %s is present", (name) => {
    const error = configError(() => loadMarketingEnv({ ...valid, [name]: "x" }));
    expect(error.code).toBe("phi_zone_variable_in_public_runtime");
    expect(error.variables).toEqual([name]);
  });

  it("checks for PHI-zone variables before validating anything else", () => {
    expect(configError(() => loadMarketingEnv({ TWILIO_ACCOUNT_SID: "AC1" })).code).toBe(
      "phi_zone_variable_in_public_runtime",
    );
  });
});

describe("GEO_SITE_URL", () => {
  it("defaults to the practice's site and accepts only its domain", () => {
    expect(loadMarketingEnv(valid).GEO_SITE_URL).toBe("https://www.newpointnp.com/");
    expect(loadMarketingEnv({ ...valid, GEO_SITE_URL: "https://staging.newpointnp.com/" }).GEO_SITE_URL).toBe(
      "https://staging.newpointnp.com/",
    );
    for (const url of ["https://169.254.169.254/", "https://localhost/", "https://newpointnp.com.evil.example/", "http://newpointnp.com/"]) {
      expect(configError(() => loadMarketingEnv({ ...valid, GEO_SITE_URL: url })).variables).toEqual(["GEO_SITE_URL"]);
    }
  });
});

describe("supabaseProjectRef", () => {
  it("reads the ref from both URL shapes and nothing else", () => {
    expect(supabaseProjectRef(valid.MARKETING_DATABASE_URL)).toBe(MARKETING_REF);
    expect(supabaseProjectRef(`postgres://postgres:x@db.${PHI_REF}.supabase.co:6543/postgres`)).toBe(PHI_REF);
    expect(supabaseProjectRef("postgres://u:x@localhost:5432/postgres")).toBeUndefined();
    expect(supabaseProjectRef("not a url")).toBeUndefined();
  });
});

describe("findPhiZoneVariables", () => {
  it("ignores public-zone names that merely contain the letters", () => {
    expect(
      findPhiZoneVariables({
        ANTHROPIC_API_KEY_PUBLIC: "x",
        GRAPHITE_TOKEN: "x",
        DELPHI_MODE: "x",
        TRIGGER_SECRET_KEY: "x",
      }),
    ).toEqual([]);
  });

  it("ignores empty and unset values", () => {
    expect(findPhiZoneVariables({ TWILIO_AUTH_TOKEN: "", VAPI_API_KEY: undefined })).toEqual([]);
  });
});

describe("GBP and webhook env (Phase 4)", async () => {
  const { gbpEnv } = await import("../../src/lib/env.js");

  it("names exactly what each GBP task is missing", () => {
    const env = loadMarketingEnv(valid);
    expect(configError(() => gbpEnv(env)).variables).toEqual([
      "GBP_OAUTH_CLIENT_ID",
      "GBP_OAUTH_CLIENT_SECRET",
      "GBP_OAUTH_REFRESH_TOKEN",
      "GBP_ACCOUNT_ID",
      "GBP_LOCATION_ID",
    ]);
  });

  it("keeps the NAP audit off unless the flag is exactly true", () => {
    expect(loadMarketingEnv(valid).GBP_NAP_AUDIT_ENABLED).toBeUndefined();
    expect(configError(() => loadMarketingEnv({ ...valid, GBP_NAP_AUDIT_ENABLED: "yes" })).variables).toEqual(["GBP_NAP_AUDIT_ENABLED"]);
  });
});
