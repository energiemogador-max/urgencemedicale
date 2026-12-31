import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

/**
 * Phone numbers on the Arabic pages. Runs after the build, on the HTML.
 *
 * WHY THIS EXISTS
 *
 * "06 04 22 77 30" written with plain spaces inside right-to-left text is
 * drawn "30 77 22 04 06": the browser places the groups one by one from the
 * right. Nothing looks broken, and whoever copies the number from the screen
 * dials a wrong one. On 2026-12-31 that was the case in 107 page titles, the
 * answers of every service page and the poison centre's number.
 *
 * A number is safe in two forms: alone in an element with dir="ltr", or
 * joined by no-break spaces or dots (phoneInArabic, src/lib/phone.ts). This
 * fails the build on any other.
 */
const ROOT = "out";
/** Three groups or more: 06 04 22 77 30, 0801 000 180. */
const GROUPED = /\d{2,4}(?: \d{2,3}){2,4}/;

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : e.name.endsWith(".html") ? [join(dir, e.name)] : []
  );
}

if (!existsSync(join(ROOT, "ar.html"))) {
  console.error("rtl numbers: FAILED — out/ar.html is missing, run the build first");
  process.exit(1);
}

const files = [join(ROOT, "ar.html"), ...walk(join(ROOT, "ar"))];
const problems: string[] = [];

for (const file of files) {
  const html = readFileSync(file, "utf8")
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/<style[\s\S]*?<\/style>/g, "");

  // Text sitting directly in a tag, <title> included.
  for (const m of html.matchAll(/<([a-z][a-z0-9]*)([^>]*)>([^<]+)/g)) {
    const [, tag = "", attributes = "", text = ""] = m;
    if (GROUPED.test(text) && !/\bdir="ltr"/.test(attributes)) problems.push(`${file} <${tag}> ${text.trim().slice(0, 80)}`);
  }
  // Text after a closing tag: "<strong>…</strong> 06 04 …".
  for (const m of html.matchAll(/<\/[a-z][a-z0-9]*>([^<]+)/g)) {
    if (GROUPED.test(m[1] ?? "")) problems.push(`${file} after a tag: ${(m[1] ?? "").trim().slice(0, 80)}`);
  }
  for (const m of html.matchAll(/<meta [^>]*content="([^"]*)"/g)) {
    if (GROUPED.test(m[1] ?? "")) problems.push(`${file} <meta> ${(m[1] ?? "").slice(0, 80)}`);
  }
}

if (problems.length > 0) {
  console.error(`rtl numbers: FAILED — ${problems.length} phone number(s) would read backwards in Arabic:\n`);
  for (const p of problems.slice(0, 20)) console.error(`  - ${p}`);
  if (problems.length > 20) console.error(`  … and ${problems.length - 20} more`);
  console.error(`\nWrap the number with phoneInArabic() (src/lib/phone.ts), or put it alone in an element with dir="ltr".`);
  process.exit(1);
}

console.log(`rtl numbers: OK — ${files.length} Arabic pages, every phone number reads left to right.`);
