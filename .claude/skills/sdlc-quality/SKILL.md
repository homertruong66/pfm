---
name: "sdlc-quality"
description: "Run Step 3 (Quality, QC) of the PFM AIF-SDLC: test_cases.md (in specs/<feature>/) and the Playwright suite (in testing/<feature>/) for a User Story."
argument-hint: "WM-US-01"
user-invocable: true
disable-model-invocation: false
---

## User Input

```text
$ARGUMENTS
```

## Outline

Overview: `aif-sdlc.md` § Step 3. This skill never commits or merges.

1. **Parse args:** `US_ID` from `$ARGUMENTS`.

2. **Load context:** find the `specs/*/sdlc.yaml` whose `stories` map has `US_ID`; extract `FEATURE_FOLDER`, `TESTING_FOLDER`, `FEATURE_ID`, `SLUG`, `TEST_ABBR`. None → STOP: "Run `/sdlc-init` first."

3. **Pre-flight (on `develop`):** `{FEATURE_FOLDER}/spec.md` contains a `## {US_ID}:` section and `{FEATURE_FOLDER}/plan.md` contains a `## {US_ID}:` section. Missing → STOP, name the step to run (`/sdlc-spec` / `/sdlc-design`) and remind the user to merge its branch into `develop`.

4. **Branch:** `git status --porcelain` not empty → STOP (never stash or discard for the user). `git checkout develop`, `git pull --ff-only origin develop` (skip offline; a failed fast-forward → STOP), `git checkout -b feature/{us-lower}-quality-step` (switch if it exists).

5. **Quality work** (follow `aif-sdlc.md` § Step 3 and its Testing-Code-Rule in full). First read `.specify/memory/constitution.md` § Integration Testing Over Mocking, § Definition of Done (DOD-03, DOD-05) and Naming Conventions NC-04 — it is not auto-loaded:
   - Read `spec.md` and `plan.md` (its Element IDs table is the selector contract; its API Contracts give the status/body assertions).
   - Classify every AC/EC `[API]`, `[UI]` or `[BOTH]`.
   - Write the test cases per `.specify/templates/testcase-template.md` **Part 1** — the single source of truth for the TC structure (US / Given / When / Then / AC / Type / Severity / Note), the AC Classification table, the Coverage Matrix and its defect rule (a `[BOTH]`/`[UI]` AC with an empty E2E column, or an e2e that does not match its integration TC's facets, is a defect — say "e2e N/A: reason" instead), Negative-scenario applicability and the coverage checklist. Do not diverge from it.
     - **Form required marker:** for every form the US adds or changes, a UI TC checks that **each** required field (file and checkbox fields included) shows the `*` and has `aria-required="true"` before submit. If the AC/EC does not state the marker, record the gap on the spec rather than skipping the TC.
     - **Long values:** for every screen the US adds or changes that shows a user-entered text value (name, note, description), a UI TC creates it at the schema's maximum length with no spaces and checks that it is cut with an ellipsis, shows the full value in `title`, and adds no sideways scroll.
   - **`{FEATURE_FOLDER}/test_cases.md`** (next to `spec.md`/`plan.md`): create it with the file header if missing, otherwise append this US's `## {US_ID}: {title} ({ACTOR})` block, continuing TC numbering and leaving other stories' blocks untouched. Links to `spec.md`/`plan.md` are same-folder links.
   - **`{TESTING_FOLDER}/test_{TEST_ABBR}.spec.ts`:** create it if missing (reuse the helpers in `testing/support/api.ts` — never duplicate one in a spec file), otherwise append to it; never modify existing tests. Name every describe block `'{US_ID}: {title} — {group}'` (`e2e`, `api`, …) and start every test title with `TC-NN: ` so `/sdlc-verify` selects them with `-g "{US_ID}(?![.0-9])"` and `/sdlc-test-report` matches each test to its TC; inside a block, order the tests as in `test_cases.md`. Integration TCs are **backend pytest tests** (`backend/tests/<package>/`, written in Step 4), not Playwright — only `[UI]`/`[BOTH]` e2e TCs and the API-level checks that need a live server go here.
   - Playwright rules: ID selectors first (`#id`), error assertions check text (`toContainText`), fill every required field before testing an invalid one, `waitFor({state:'visible'})` for inline messages, screenshots via `testInfo.attach()` labelled `TC-XX [before/after/step N] — description`, test data prefixed `TestQC-[entity]-${Date.now()}`, seed users the way the product creates them — self-registration with email verification (UM-US-01: the verification link is read from Mailpit's API) for a new Family's PARENT, or an Invitation (MM-US-01) for another Member of the same Family — through a shared helper in `testing/support/api.ts`, never by writing to the database. ADMIN does not create family accounts (SRS BR-21), so `createUserAsAdmin` (a PFM leftover calling `POST /users/`) is not a seeding path in FFM: until UM-US-01 is built, a TC that needs a family User is written but marked as depending on UM-US-01.
   - More Playwright rules: hosts, accounts and passwords come only from environment variables (`testing/support/api.ts`) — never written in a test file; take an ID from the POST response, never by searching a list; seed missing reference data (a Wallet, a Category, …) through the API at test start — never skip for missing data; assert the status **and** the error `code` from `plan.md`, with `401` (no/invalid token), `403` (wrong Role) and `404` (another Family's resource) as separate tests; one `test.step('<action> — Expected: <result>', …)` per action or API call, scrolling the asserted element into view before its screenshot; guard checks via `test.skip(cond, reason)` inside the step, never a bare `return`; after creating data, filter or search for it before clicking a row action (it may be on another page) and scope text locators to their table; pin the UI language the test expects (`vi` or `en`) and match the exact label text from the translation files. Data goes in only through the API — never SQL or `psql` against the app's database.
   - Self-verify against the coverage checklist and Testing-Code-Rule; confirm each item or state N/A.
   - **Semantic pass** (structure alone is not enough): for each AC/EC, compare every clause in `spec.md` with the TC's Then and the actual `expect` in the `.spec.ts`; compare status codes, error codes and response fields with `plan.md`'s API Contracts (`422` validation, `409` business-rule conflict, `401`/`403`/`404` kept apart). Fix any clause with no assertion and any wrong code or field.
   - **Load check** without a server: `cd testing && npx playwright test --list {TESTING_FOLDER basename}/` must load the file and list this US's tests (they are expected to fail until Step 4 — do not run them here).

6. **Review gate:** go through [`aif-review-checklist.md` § Step 3](../../../aif-review-checklist.md#step-3--quality-step--qc-reviews) item by item. Show the checked list, the new TCs, the Coverage Matrix and the Playwright changes, and ask the user to review. Apply changes and repeat.

7. **Report:** the branch, `test_cases.md` and `.spec.ts` paths, a reminder to commit and merge into `develop`, and:
   ```
   /sdlc-implement {US_ID}
   ```
