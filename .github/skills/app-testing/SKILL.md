---
name: testing-guide
description: "Run unit tests (Vitest) or E2E UI tests (Playwright) for the TF1 Program Guide. Use when: running tests, checking coverage, debugging test failures, setting up Playwright browsers, understanding what is tested, or running tests in watch mode."
argument-hint: "Specify 'unit', 'e2e', 'coverage', or 'watch' to target a specific mode"
---

# Testing Guide — TF1 Program Guide

This project uses **Vitest** for unit/component tests and **Playwright** for end-to-end UI tests.

## Unit Tests (Vitest)

Unit tests live alongside source files using the `*.test.ts` / `*.test.tsx` naming convention.

### Run all unit tests
```bash
npm test
```

### Run in watch mode (re-runs on file changes)
```bash
npm run test:watch
```

### Run with coverage report
```bash
npm run test:coverage
```

Coverage output is generated in the `./coverage` directory in multiple formats (text, JSON, LCOV).

### What's tested
- **src/lib/filters.test.ts** — `filterPrograms`, `formatTime`, `formatDate`, `formatDuration`, `getCategoryColor`
- **src/lib/utils.test.ts** — `cn` utility (tailwind-merge + clsx)
- **src/components/EmptyState.test.tsx** — rendering, button click handler
- **src/components/ProgramCard.test.tsx** — rendering, badges (live, featured), channel, category display
- **src/components/ProgramDetail.test.tsx** — dialog rendering, program details, hosts, cast

### Configuration
- Config: `vitest.config.ts`
- Setup file: `src/__tests__/setup.ts` (loads `@testing-library/jest-dom` matchers)
- Environment: jsdom

## E2E / UI Tests (Playwright)

E2E tests live in the `e2e/` directory and run against a production build.

### Install browsers (first time only)
```bash
npx playwright install chromium
```

### Run all E2E tests
```bash
npm run test:e2e
```

### Run with interactive UI
```bash
npm run test:e2e:ui
```

### View the HTML report after a test run
```bash
npx playwright show-report
```

### What's tested
- Page loads with header and program cards
- Search filtering narrows results
- Channel filter dropdown works
- Clicking a program card opens the detail dialog
- Detail dialog can be closed
- Date timeline is visible
- Empty state appears when no results match
- Reset filters button restores all programs

### Configuration
- Config: `playwright.config.ts`
- Base URL: `http://localhost:4173` (Vite preview server)
- The web server is started automatically (`npm run build && npm run preview`)
- Browser: Chromium
- CI: retries 2x, single worker, GitHub reporter

## CI/CD

The GitHub Actions workflow `.github/workflows/tests.yml` runs both test suites on every pull request:
1. **Unit Tests & Coverage** — runs `npm run test:coverage` and posts a coverage summary comment on the PR
2. **Playwright E2E Tests** — builds the app, runs Playwright, uploads the report as an artifact

## Output Format

All test analysis responses must follow the standard report structure defined in [references/output-format.md](./references/output-format.md).
