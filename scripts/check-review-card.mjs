#!/usr/bin/env node
/**
 * Three checks on the front-desk Google review card (docs/print/).
 *
 * IT RUNS BEFORE check-widths.mjs IN `npm run lint`, AND THE ORDER IS LOAD
 * BEARING. The scripts are chained with `&&`, and check-widths has been failing
 * on app/providers/page.tsx since before this check existed. Appended after it,
 * this check would never execute — a check that cannot run is worse than no
 * check, because the repo reads as if it is covered. If the width violation is
 * ever fixed, the order stops mattering; until then, leave it alone.
 *
 * ---------------------------------------------------------------------------
 * 1. THE REVIEW LINK IS THE SAME IN ALL THREE PLACES IT IS WRITTEN DOWN.
 *
 *   lib/content.ts               BUSINESS.listing.reviewHref — what the site knows
 *   next.config.ts               the /review redirect — config runs before the app
 *   docs/print/review-card.html  the QR code's payload, recorded beside it
 *
 * None of the three can import the others. A site link that drifts is noticed
 * the first time someone clicks it; a printed card is noticed by nobody. It
 * keeps scanning, it keeps going somewhere, and the somewhere is wrong for as
 * long as the stack of cards lasts.
 *
 * This checks the payload as RECORDED IN TEXT in the HTML comment. It does not
 * decode the SVG, so it cannot prove the code encodes what the comment claims.
 * That is what check 3 and a physical scan are for.
 *
 * 2. EVERY CARD ON THE SHEET IS IDENTICAL.
 *
 * The sheet carries the same card twice, and the copy on it is compliance copy:
 * that a review is public, that it carries the reviewer's account name, that
 * declining changes nothing about their care. Editing one card and not the
 * other ships a sheet where one patient in two gets a different disclosure —
 * and nothing about the printed page would look wrong.
 *
 * 3. THE COMMITTED PDFS WERE MADE FROM THE HTML AS IT STANDS NOW.
 *
 * public/print/*.pdf is what actually prints, and what the practice downloads
 * from newpointnp.com/print/. Nothing links it to the HTML: edit the source,
 * forget to re-render, and the repo looks right while the cards on the counter
 * say something else. docs/print/printed.json records the SHA-256 of each HTML
 * at the moment its PDF was produced; this compares them.
 *
 * TO RE-RENDER after changing either HTML: open it in a browser, print to
 * Letter at 100% with background graphics on and headers/footers off, save over
 * the PDF in public/print/, then update that file's hash in printed.json.
 *
 * IF THIS FAILS, do not just make the strings match. Decide which one is right,
 * fix the others, and if the QR payload changed, regenerate the code, re-render
 * the PDF, and scan the printed proof with a real phone before any volume run.
 */
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

/** The link Google generates in the profile's "Get more reviews" panel. */
const EXPECTED = 'https://g.page/r/CQWT0kc358ckEBM/review';

const CARD = 'docs/print/review-card.html';
const STAMPS = 'docs/print/printed.json';

const LINK_SOURCES = [
  ['lib/content.ts', /reviewHref:\s*'([^']+)'/],
  ['next.config.ts', /destination:\s*'(https:\/\/g\.page\/[^']+)'/],
  [CARD, /THE QR PAYLOAD IS (\S+?),/],
];

const problems = [];

for (const [file, pattern] of LINK_SOURCES) {
  const match = readFileSync(file, 'utf8').match(pattern);
  if (!match) problems.push(`no review link found in ${file}`);
  else if (match[1] !== EXPECTED) problems.push(`${file} has ${match[1]}, expected ${EXPECTED}`);
}

const cards = readFileSync(CARD, 'utf8').match(/<section class="card">[\s\S]*?<\/section>/g);
if (!cards || cards.length < 2) {
  problems.push(`${CARD}: expected at least two cards on the sheet, found ${cards?.length ?? 0}`);
} else {
  const differs = cards.findIndex((card) => card !== cards[0]);
  if (differs > 0)
    problems.push(`${CARD}: card ${differs + 1} of ${cards.length} is not identical to card 1`);
}

const { sources } = JSON.parse(readFileSync(STAMPS, 'utf8'));
for (const [file, expected] of Object.entries(sources)) {
  const actual = createHash('sha256').update(readFileSync(file)).digest('hex');
  if (actual !== expected)
    problems.push(
      `${file} has changed since its PDF was made. Re-render it to public/print/ and update ${STAMPS}.`
    );
}

if (problems.length) {
  console.error(`check-review-card: ${problems.length} problem(s)\n`);
  for (const p of problems) console.error(`  ${p}`);
  console.error(
    `\nSee the note at the top of scripts/check-review-card.mjs before changing anything.`
  );
  process.exit(1);
}
console.log(
  `check-review-card: link agrees in ${LINK_SOURCES.length} sources, ${cards.length} cards identical, ${Object.keys(sources).length} PDFs current`
);
