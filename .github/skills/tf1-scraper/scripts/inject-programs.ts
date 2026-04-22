/**
 * inject-programs.ts
 * Reads scraped /tmp/tf1-<date>.json files and injects them into
 * src/lib/mockData.ts as `export const tf1Programs: Program[]`.
 *
 * Usage:
 *   npx tsx .github/skills/tf1-scraper/scripts/inject-programs.ts \
 *     --from 2026-04-22 --days 10
 */

import * as fs from "fs";
import * as path from "path";

// ---------------------------------------------------------------------------
// Args
// ---------------------------------------------------------------------------

function parseArgs(): { from: string; days: number } {
  const args = process.argv.slice(2);
  let from = "";
  let days = 10;

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--from" && args[i + 1]) from = args[++i];
    if (args[i] === "--days" && args[i + 1]) days = parseInt(args[++i], 10);
  }

  if (!from) {
    // Default: today
    from = new Date().toISOString().slice(0, 10);
  }

  return { from, days };
}

function addDays(dateStr: string, n: number): string {
  const d = new Date(dateStr + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

function main() {
  const { from, days } = parseArgs();
  const dates: string[] = [];
  for (let i = 0; i < days; i++) {
    dates.push(addDays(from, i));
  }

  const to = dates[dates.length - 1];
  process.stderr.write(`[INFO] Merging ${days} days: ${from} → ${to}\n`);

  const allPrograms: any[] = [];
  const missing: string[] = [];

  for (const date of dates) {
    const file = `/tmp/tf1-${date}.json`;
    if (!fs.existsSync(file)) {
      process.stderr.write(`[WARN] Missing: ${file}\n`);
      missing.push(date);
      continue;
    }
    try {
      const raw = fs.readFileSync(file, "utf8").trim();
      if (!raw || raw === "[]") {
        process.stderr.write(`[WARN] Empty file: ${file}\n`);
        missing.push(date);
        continue;
      }
      const programs = JSON.parse(raw);
      process.stderr.write(`[INFO] ${date}: ${programs.length} programs\n`);
      allPrograms.push(...programs);
    } catch (err) {
      process.stderr.write(`[ERROR] Failed to parse ${file}: ${err}\n`);
      missing.push(date);
    }
  }

  if (allPrograms.length === 0) {
    process.stderr.write("[ERROR] No programs collected. Aborting.\n");
    process.exit(1);
  }

  // Deduplicate by id
  const seen = new Set<string>();
  const deduped = allPrograms.filter((p) => {
    if (seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  });

  // Sort by startTime
  deduped.sort(
    (a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime()
  );

  process.stderr.write(`[INFO] Total after dedup: ${deduped.length} programs\n`);
  if (missing.length > 0) {
    process.stderr.write(`[WARN] Missing dates: ${missing.join(", ")}\n`);
  }

  // Build the TypeScript array literal
  const lines = deduped.map((p) => "  " + JSON.stringify(p) + ",");
  const header = [
    `// Real TF1 programs scraped from programme-tv.net — ${days} days (${from} to ${to})`,
    `// Re-generate: npx tsx .github/skills/tf1-scraper/scripts/scrape-tf1.ts <YYYY-MM-DD>`,
    `export const tf1Programs: Program[] = [`,
  ].join("\n");
  const footer = `];`;

  const newBlock = `${header}\n${lines.join("\n")}\n${footer}`;

  // Locate and rewrite mockData.ts
  const mockDataPath = path.resolve(process.cwd(), "src/lib/mockData.ts");
  if (!fs.existsSync(mockDataPath)) {
    process.stderr.write(`[ERROR] Not found: ${mockDataPath}\n`);
    process.exit(1);
  }

  let content = fs.readFileSync(mockDataPath, "utf8");

  // Replace existing tf1Programs block if present
  const blockRe =
    /\/\/ Real TF1 programs[\s\S]*?^export const tf1Programs[^=]+=\s*\[[\s\S]*?^\];/m;

  if (blockRe.test(content)) {
    content = content.replace(blockRe, newBlock);
    process.stderr.write("[INFO] Replaced existing tf1Programs block.\n");
  } else {
    // Append before the first export function or at end
    const insertBefore = content.search(/^export function /m);
    if (insertBefore !== -1) {
      content =
        content.slice(0, insertBefore) +
        newBlock +
        "\n\n" +
        content.slice(insertBefore);
    } else {
      content += "\n\n" + newBlock + "\n";
    }
    process.stderr.write("[INFO] Appended tf1Programs block.\n");
  }

  // Ensure Program is imported
  if (!content.includes("Program") || !content.match(/import.*Program.*from/)) {
    // The file already imports Program from './types' via existing code — no-op
  }

  fs.writeFileSync(mockDataPath, content, "utf8");
  process.stderr.write(`[INFO] Written: ${mockDataPath}\n`);
  process.stderr.write(
    `[INFO] File size: ${(content.length / 1024).toFixed(1)} KB\n`
  );
}

main();
