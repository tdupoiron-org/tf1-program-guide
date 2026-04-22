/**
 * scrape-tf1.ts
 * Scrapes one day of TF1 Group programs from programme-tv.net.
 *
 * Usage:
 *   npx tsx .github/skills/tf1-scraper/scripts/scrape-tf1.ts 2026-04-22
 *
 * Output: JSON array of Program[] to stdout (import type from src/lib/types.ts)
 */

import * as https from "https";
import * as http from "http";

function stripHtmlTagsSafely(input: string): string {
  let previous: string;
  let current = input;
  do {
    previous = current;
    current = current.replace(/<[^>]+>/g, "");
  } while (current !== previous);
  return current.trim();
}

// ---------------------------------------------------------------------------
// Types (mirrors src/lib/types.ts — kept inline to avoid cross-package import)
// ---------------------------------------------------------------------------

type Category =
  | "News & Current Affairs"
  | "Movies"
  | "Series & Drama"
  | "Entertainment & Variety"
  | "Sports"
  | "Documentary"
  | "Kids & Family";

interface Program {
  id: string;
  title: string;
  subtitle?: string;
  channel: string;
  category: Category;
  startTime: string;
  endTime: string;
  duration: number;
  description: string;
  imageUrl: string;
  rating?: string;
  hosts?: string[];
  cast?: string[];
  isLive: boolean;
  isFeatured: boolean;
}

// ---------------------------------------------------------------------------
// Channel map: display name → programme-tv.net page slug (slug-id format)
// URL: https://www.programme-tv.net/programme/chaine/programme-{pageSlug}.html?date={date}
// Channel IDs discovered by scraping the site's HTML data-channelId attributes.
// ---------------------------------------------------------------------------

const CHANNELS: Record<string, string> = {
  TF1: "tf1-19",
  TMC: "tmc-21",
  TFX: "tfx-14",
  "TF1 Séries Films": "tf1-series-films-201",
  LCI: "lci-la-chaine-info-78",
  "TV Breizh": "tvbreizh-129",
  "Histoire TV": "histoire-tv-72",
  "Ushuaïa TV": "ushuaia-tv-132",
};

// ---------------------------------------------------------------------------
// Genre → Category mapping (best-effort)
// ---------------------------------------------------------------------------

const GENRE_MAP: Record<string, Category> = {
  Divertissement: "Entertainment & Variety",
  "Jeu TV": "Entertainment & Variety",
  Variétés: "Entertainment & Variety",
  Téléfilm: "Movies",
  Film: "Movies",
  "Film policier": "Movies",
  "Film d'action": "Movies",
  Série: "Series & Drama",
  "Série policière": "Series & Drama",
  "Série dramatique": "Series & Drama",
  "Série fantastique": "Series & Drama",
  "Série comique": "Series & Drama",
  Journal: "News & Current Affairs",
  Actualité: "News & Current Affairs",
  Magazine: "News & Current Affairs",
  Documentaire: "Documentary",
  "Documentaire sportif": "Sports",
  Sport: "Sports",
  Football: "Sports",
  Tennis: "Sports",
  Jeunesse: "Kids & Family",
  Animation: "Kids & Family",
};

function mapGenre(genre: string): Category {
  if (!genre) return "Entertainment & Variety";
  for (const [key, cat] of Object.entries(GENRE_MAP)) {
    if (genre.toLowerCase().includes(key.toLowerCase())) return cat;
  }
  return "Entertainment & Variety";
}

// ---------------------------------------------------------------------------
// HTTP helper
// ---------------------------------------------------------------------------

function get(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const lib = url.startsWith("https") ? https : http;
    const req = lib.get(
      url,
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (compatible; TF1ProgramGuide/1.0; +https://github.com/tdupoiron-org/tf1-program-guide)",
          Accept: "text/html,application/xhtml+xml",
          "Accept-Language": "fr-FR,fr;q=0.9",
        },
      },
      (res) => {
        if (res.statusCode === 301 || res.statusCode === 302) {
          const location = res.headers.location!;
          // Handle relative redirects by prepending the base URL
          const redirectUrl = location.startsWith("http")
            ? location
            : new URL(location, url).href;
          resolve(get(redirectUrl));
          return;
        }
        const chunks: Buffer[] = [];
        res.on("data", (c: Buffer) => chunks.push(c));
        res.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
      }
    );
    req.on("error", reject);
  });
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

// ---------------------------------------------------------------------------
// HTML parsing helpers (no external dep — pure regex on structured markup)
// ---------------------------------------------------------------------------

/**
 * Extract the JSON-LD structured data blocks from the page.
 * programme-tv.net embeds schedule data as application/ld+json.
 */
function extractJsonLd(html: string): any[] {
  const results: any[] = [];
  const re = /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    try {
      results.push(JSON.parse(m[1].trim()));
    } catch {
      // ignore malformed blocks
    }
  }
  return results;
}

/**
 * Parse the visible program listing from HTML.
 * programme-tv.net renders cards with class="mainBroadcastCard" containing:
 *   - data-broadcast-id attribute (unique program ID)
 *   - mainBroadcastCard-startingHour (text like "00h45")
 *   - mainBroadcastCard-title > a (program title)
 *   - mainBroadcastCard-subtitle (optional)
 *   - mainBroadcastCard-format (genre text, e.g. "Série")
 *   - mainBroadcastCard-duration > span (text like "1h10min")
 *   - img src (image URL)
 */
function parseHtmlFallback(
  html: string,
  channelName: string,
  dateStr: string,
  indexOffset: number
): Program[] {
  const programs: Program[] = [];

  // Split on card boundaries
  const cardSplitRe = /<div[^>]+data-broadcast-id="([^"]+)"[^>]*>/g;
  const cardStarts: { id: string; pos: number }[] = [];
  let m: RegExpExecArray | null;
  while ((m = cardSplitRe.exec(html)) !== null) {
    cardStarts.push({ id: m[1], pos: m.index });
  }

  const [year, month, day] = dateStr.split("-").map(Number);
  const parisOffset = 2; // CEST (UTC+2); adjust to 1 for CET in winter if needed
  const now = new Date();
  let idx = indexOffset;

  for (let i = 0; i < cardStarts.length; i++) {
    const cardHtml = html.slice(
      cardStarts[i].pos,
      i + 1 < cardStarts.length ? cardStarts[i + 1].pos : html.length
    );

    // Starting hour: "00h45" or "10h00"
    const hourMatch = /mainBroadcastCard-startingHour[^>]*data-startinghour="(\d+)"[^>]*>\s*([\d]+h\d{2})/.exec(cardHtml);
    if (!hourMatch) continue;
    const startHHMM = hourMatch[2]; // e.g. "00h45"
    const [startH, startM] = startHHMM.replace("h", ":").split(":").map(Number);

    // Duration: "1h10min" or "45min" or "1h30"
    const durMatch = /mainBroadcastCard-durationContent[^>]*>\s*([^<]+?)\s*</.exec(cardHtml);
    let durationMin = 60; // fallback
    if (durMatch) {
      const durStr = durMatch[1].trim();
      const hm = /(?:(\d+)h)?(?:(\d+)min)?/.exec(durStr);
      if (hm) {
        durationMin = (parseInt(hm[1] || "0") * 60) + parseInt(hm[2] || "0");
        if (durationMin === 0) durationMin = 60;
      }
    }

    // Title
    const titleMatch = /mainBroadcastCard-title[\s\S]*?title="([^"]+)"/.exec(cardHtml);
    if (!titleMatch) continue;
    const title = titleMatch[1].trim();

    // Subtitle
    const subMatch = /mainBroadcastCard-subtitle[^>]*>\s*([\s\S]*?)\s*<\/p>/.exec(cardHtml);
    const subtitle = subMatch ? stripHtmlTagsSafely(subMatch[1]) : undefined;

    // Genre/format
    const genreMatch = /mainBroadcastCard-format[^>]*>\s*([\s\S]*?)\s*<\/p>/.exec(cardHtml);
    const genre = genreMatch ? stripHtmlTagsSafely(genreMatch[1]) : "";

    // Image
    const imgMatch = /<img[^>]+src="([^"]+)"/.exec(cardHtml);
    const imageUrl = imgMatch ? imgMatch[1] : "";

    // Compute times
    const startLocal = new Date(year, month - 1, day, startH, startM);
    const startUtc = new Date(startLocal.getTime() - parisOffset * 3600 * 1000);
    const endUtc = new Date(startUtc.getTime() + durationMin * 60 * 1000);

    const isLive = now >= startUtc && now <= endUtc;
    const isFeatured = startH >= 18 && startH < 22;

    programs.push({
      id: `${channelName.toLowerCase().replace(/[^a-z0-9]/g, "-")}-${dateStr}-${idx++}`,
      title,
      subtitle: subtitle || undefined,
      channel: channelName,
      category: mapGenre(genre),
      startTime: startUtc.toISOString(),
      endTime: endUtc.toISOString(),
      duration: durationMin,
      description: subtitle || `${title} sur ${channelName}`,
      imageUrl,
      isLive,
      isFeatured,
    });
  }

  return programs;
}

// ---------------------------------------------------------------------------
// JSON-LD → Program[]
// ---------------------------------------------------------------------------

function jsonLdToPrograms(
  blocks: any[],
  channelName: string,
  dateStr: string,
  indexOffset: number
): Program[] {
  const programs: Program[] = [];
  let idx = indexOffset;
  const now = new Date();
  const parisOffset = 2; // CEST

  for (const block of blocks) {
    // BroadcastEvent or array thereof
    const events: any[] = Array.isArray(block)
      ? block
      : block["@type"] === "BroadcastEvent"
      ? [block]
      : block.broadcastOfEvent
      ? [block]
      : [];

    // Also handle Schedule with programSchedule
    if (block["@type"] === "BroadcastService" && block.programSchedule) {
      const schedule = block.programSchedule;
      if (schedule.programScheduleTimezone) {
        // ignore, use offset
      }
    }

    for (const ev of events) {
      const startRaw: string = ev.startDate || ev.broadcastOfEvent?.startDate;
      const endRaw: string = ev.endDate || ev.broadcastOfEvent?.endDate;
      if (!startRaw) continue;

      const startUtc = new Date(startRaw);
      const endUtc = endRaw ? new Date(endRaw) : new Date(startUtc.getTime() + 30 * 60 * 1000);
      const duration = Math.round((endUtc.getTime() - startUtc.getTime()) / 60000);

      // Local Paris hour for isFeatured
      const startLocalH = (startUtc.getUTCHours() + parisOffset) % 24;

      const program = ev.broadcastOfEvent || ev;
      const title: string = program.name || program.headline || "Programme";
      const subtitle: string | undefined =
        program.description !== title ? program.description : undefined;
      const genre: string = program.genre || "";
      const imageUrl: string =
        (Array.isArray(program.image) ? program.image[0]?.url : program.image?.url) || "";

      const isLive = now >= startUtc && now <= endUtc;
      const isFeatured = startLocalH >= 18 && startLocalH < 22;

      programs.push({
        id: `${channelName.toLowerCase().replace(/[^a-z0-9]/g, "-")}-${dateStr}-${idx++}`,
        title,
        subtitle: subtitle || undefined,
        channel: channelName,
        category: mapGenre(genre),
        startTime: startUtc.toISOString(),
        endTime: endUtc.toISOString(),
        duration,
        description: subtitle || `${title} sur ${channelName}`,
        imageUrl,
        isLive,
        isFeatured,
      });
    }
  }

  return programs;
}

// ---------------------------------------------------------------------------
// Scrape one channel for one date
// ---------------------------------------------------------------------------

async function scrapeChannel(
  channelName: string,
  pageSlug: string,
  dateStr: string,
  indexOffset: number
): Promise<Program[]> {
  // programme-tv.net uses date in the path, not as a query parameter.
  // Today's URL: /programme/chaine/programme-{slug}.html
  // Future dates: /programme/chaine/{YYYY-MM-DD}/programme-{slug}.html
  const today = new Date().toISOString().slice(0, 10);
  const url = dateStr === today
    ? `https://www.programme-tv.net/programme/chaine/programme-${pageSlug}.html`
    : `https://www.programme-tv.net/programme/chaine/${dateStr}/programme-${pageSlug}.html`;
  let html: string;

  try {
    html = await get(url);
  } catch (err) {
    process.stderr.write(`[WARN] Failed to fetch ${url}: ${err}\n`);
    return [];
  }

  // Try JSON-LD first (preferred — structured, stable)
  const blocks = extractJsonLd(html);
  if (blocks.length > 0) {
    const programs = jsonLdToPrograms(blocks, channelName, dateStr, indexOffset);
    if (programs.length > 0) return programs;
  }

  // Fallback: parse HTML grid
  process.stderr.write(`[INFO] Falling back to HTML parsing for ${channelName} ${dateStr}\n`);
  return parseHtmlFallback(html, channelName, dateStr, indexOffset);
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  const dateStr = process.argv[2];
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    process.stderr.write("Usage: npx tsx scrape-tf1.ts YYYY-MM-DD\n");
    process.exit(1);
  }

  const allPrograms: Program[] = [];
  let globalIdx = 0;

  for (const [channelName, pageSlug] of Object.entries(CHANNELS)) {
    process.stderr.write(`[INFO] Scraping ${channelName} for ${dateStr}...\n`);
    const programs = await scrapeChannel(channelName, pageSlug, dateStr, globalIdx);
    globalIdx += programs.length;
    allPrograms.push(...programs);
    // Polite delay between requests
    await sleep(1000);
  }

  allPrograms.sort(
    (a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime()
  );

  process.stdout.write(JSON.stringify(allPrograms, null, 2) + "\n");
  process.stderr.write(`[INFO] Done: ${allPrograms.length} programs for ${dateStr}\n`);
}

main().catch((err) => {
  process.stderr.write(`[ERROR] ${err}\n`);
  process.exit(1);
});
