# Test Report Output Format

Always respond using this exact structure:

---

### Test Report

**Scope**: `<file or component analyzed>`

#### Unit Tests
| File | Tests | Status |
|------|-------|--------|
| `src/...` | `describe > it` | ✅ Pass / ❌ Fail / ⚠️ Skipped |

#### Coverage Summary
| Category | Statements | Branches | Functions | Lines |
|----------|-----------|----------|-----------|-------|
| Overall  | x%        | x%       | x%        | x%    |
| `src/lib/filters.ts` | x% | x% | x% | x% |
| `src/components/...` | x% | x% | x% | x% |

> Coverage data sourced from `coverage/coverage-summary.json`. Run `npm run test:coverage` to refresh.

#### E2E Tests
| Scenario | Status |
|----------|--------|
| Page loads with header and cards | ✅ / ❌ |
| Search filtering narrows results | ✅ / ❌ |

#### Gaps & Recommendations
- List untested functions, branches, or user flows
- Note any components with 0% coverage

---
