/**
 * The marketing runtime exposes `claude` and `engines` as lazy getters, so a
 * task that never calls a model runs with no Anthropic key (see
 * `src/trigger/marketing/runtime.ts`). A spread defeats that: `{ ...runtime }`
 * reads every property, getters included, and would demand the key in
 * `gbp.sync`, `gbp.nap-audit` and `gbp.reply-poster` — the exact failure that
 * silenced the whole zone from 2026-11-10 to 2026-12-21.
 *
 * TypeScript cannot catch this: spreading an object with a getter is legal and
 * the resulting type is identical. So it is checked here, against the source.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const TRIGGER_DIR = join(import.meta.dirname, "..", "..", "src", "trigger");

function tsFilesUnder(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return tsFilesUnder(path);
    return entry.isFile() && entry.name.endsWith(".ts") ? [path] : [];
  });
}

/** `const foo = marketingRuntime();` → "foo". Both runtimes carry the getter. */
const BINDING = String.raw`\bconst\s+(\w+)\s*=\s*(?:marketingRuntime|gbpRuntime)\(\)`;

/* A fresh instance per use: a shared /g regex carries `lastIndex` between
   `.test()` calls and would skip files. */
const bindings = (source: string): string[] =>
  [...source.matchAll(new RegExp(BINDING, "g"))].map((match) => match[1] ?? "");

describe("the lazily built runtime", () => {
  it("is never spread, which would read its getters and demand the Anthropic key", () => {
    const offenders = tsFilesUnder(TRIGGER_DIR).flatMap((path) => {
      const source = readFileSync(path, "utf8");
      const spreads = bindings(source)
        .filter((name) => new RegExp(String.raw`\.\.\.\s*${name}\b`).test(source))
        .map((name) => `${path}: ...${name}`);
      /* And the same thing spread without being named first. */
      const inline = /\.\.\.\s*(?:marketingRuntime|gbpRuntime)\(\)/.test(source)
        ? [`${path}: ...marketingRuntime()`]
        : [];
      return [...spreads, ...inline];
    });
    /* Name the fields the task actually needs instead, as gbp/sync.ts does. */
    expect(offenders).toEqual([]);
  });

  it("finds the bindings it is meant to be checking", () => {
    const bound = tsFilesUnder(TRIGGER_DIR).filter((path) => bindings(readFileSync(path, "utf8")).length > 0);
    /* gbp/runtime.ts, gbp/sync.ts, gbp/nap-audit.ts. The tasks that pass a
       runtime straight through call it inline and bind nothing, which is safe. */
    expect(bound.length).toBeGreaterThanOrEqual(3);
  });
});
