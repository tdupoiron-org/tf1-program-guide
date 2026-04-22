---
name: tf1-scraper
description: "Scrape the real TF1 Group TV guide from programme-tv.net and replace mock data in src/lib/mockData.ts. Use when: refreshing program data, replacing mocks with real programs, updating the TV guide for the next N days, scraping TF1 channels (TF1, TMC, TFX, TF1 Séries Films, LCI, TV Breizh, Histoire TV, Ushuaïa TV, Serieclub)."
argument-hint: "Optional: number of days to scrape (default: 10)"
---

# TF1 Group TV Guide Scraper

Fetches real program schedules from [programme-tv.net](https://www.programme-tv.net) for all TF1 Group channels and replaces the generated mock data in `src/lib/mockData.ts`.

## Channels Covered

| Channel | Slug on programme-tv.net |
|---------|--------------------------|
| TF1 | `tf1` |
| TMC | `tmc` |
| TFX | `tfx` |
| TF1 Séries Films | `tf1-series-films` |
| LCI | `lci` |
| TV Breizh | `tv-breizh` |
| Histoire TV | `histoire-tv` |
| Ushuaïa TV | `ushuaia-tv` |
| Serieclub | `serie-club` |

## Output Shape

Each program matches `Program` from `src/lib/types.ts`:
- `id`: `<channel-slug>-<YYYY-MM-DD>-<index>`
- `startTime` / `endTime`: ISO 8601 UTC strings
- `duration`: minutes
- `category`: mapped to one of the 7 `Category` values
- `isLive`: true if the program is currently airing at scrape time
- `isFeatured`: true for primetime slots (18:00–22:00)

## Procedure

### Step 1 — Compute target dates

Scrape from **today** for the next N days (default 10):

```bash
TODAY=$(date +%Y-%m-%d)
# dates will be: TODAY, TODAY+1, ..., TODAY+9
```

### Step 2 — Run the scraper for each date

Run [scrape-tf1.ts](./scripts/scrape-tf1.ts) once per date. It outputs a `Program[]` JSON array to stdout:

```bash
for DATE in <date-list>; do
  npx tsx .github/skills/tf1-scraper/scripts/scrape-tf1.ts $DATE > /tmp/tf1-$DATE.json
done
```

Check each `/tmp/tf1-$DATE.json` for non-empty output (at least 20 lines). If a date fails, retry once. If it still fails, skip that date and note it.

### Step 3 — Merge and inject into mockData.ts

Run [inject-programs.ts](./scripts/inject-programs.ts) which:
1. Reads all `/tmp/tf1-<date>.json` files
2. Merges them into one sorted `Program[]`
3. Rewrites the `tf1Programs` export in `src/lib/mockData.ts`

```bash
npx tsx .github/skills/tf1-scraper/scripts/inject-programs.ts \
  --from TODAY --days 10
```

The export block it writes looks like:

```ts
// Real TF1 programs scraped from programme-tv.net — <N> days (<FROM> to <TO>)
// Re-generate: npx tsx .github/skills/tf1-scraper/scripts/scrape-tf1.ts <YYYY-MM-DD>
export const tf1Programs: Program[] = [
  ...
];
```

### Step 4 — Verify the app still builds

```bash
npm run build
```

If the build fails, check for:
- Syntax errors in the injected JSON (unescaped backticks, single quotes in titles)
- Missing `import { Program }` at the top of `mockData.ts`
- The `generatePrograms` function still exported (it must remain for tests)

### Step 5 — Update consumers

Grep for usages of `generatePrograms` or the old mock array name and confirm they now reference `tf1Programs`:

```bash
grep -r "generatePrograms\|tf1TodayPrograms" src/
```

Replace any stale references with `tf1Programs`.

## Completion Checklist

- [ ] All N date JSON files are non-empty
- [ ] `src/lib/mockData.ts` exports `tf1Programs`
- [ ] `npm run build` passes
- [ ] App shows real program titles in the UI
- [ ] `generatePrograms` function still present for unit tests

## Notes

- programme-tv.net rate-limits aggressive scrapers. Add a 1-second delay between channel requests.
- The site uses UTC+2 (CEST) in summer / UTC+1 (CET) in winter. Times are converted to UTC ISO strings.
- `isFeatured` is set to `true` for programs starting between 18:00–22:00 local time.
- Category mapping is best-effort; unknown genres fall back to `"Entertainment & Variety"`.
