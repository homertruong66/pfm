---
name: "sdlc-implement"
description: "Run Step 4 (Implementation, SE) of the PFM AIF-SDLC: tasks, code via TDD against the test cases, analyze gates, document sync, and a review gate. The user commits and merges."
argument-hint: "WM-US-01"
user-invocable: true
disable-model-invocation: false
---

## User Input

```text
$ARGUMENTS
```

## Outline

Overview: `aif-sdlc.md` § Step 4. This skill never commits, pushes or merges.

1. **Parse args:** `US_ID` from `$ARGUMENTS`.

2. **Load context:** find the `specs/*/sdlc.yaml` whose `stories` map has `US_ID`; extract `FEATURE_FOLDER`, `TESTING_FOLDER`, `FEATURE_ID`, `SLUG`, story `TITLE`. None → STOP: "Run `/sdlc-init` first."

3. **Pre-flight (all on the latest `develop`):** `{FEATURE_FOLDER}/spec.md` and `plan.md` contain `{US_ID}`, and `{FEATURE_FOLDER}/test_cases.md` contains a `## {US_ID}:` section (TDD needs the test cases). Missing → STOP, name the step to run first and remind the user to merge its branch into `develop`.

4. **Branch:** `git status --porcelain` not empty → STOP (never stash or discard for the user). `git checkout develop`, `git pull --ff-only origin develop` (skip offline; a failed fast-forward → STOP), `git checkout -b feature/{us-lower}-implementation-step` (switch if it exists).

5. **Implementation work** (follow `aif-sdlc.md` § Step 4):
   - Prefix every `.specify/scripts/bash/*.sh` command the speckit skills run with `SPECIFY_FEATURE={FEATURE_ID}-{SLUG} SPECIFY_FEATURE_DIRECTORY={FEATURE_FOLDER}` (PFM branches are `feature/…`, which spec-kit's branch check rejects; without the directory variable the scripts follow `.specify/feature.json`, which may point at another feature). Prefix every call.
   - The governing constitution is `.specify/memory/constitution.md`, which `CLAUDE.md` does **not** auto-load. Read, before coding: Layered Architecture (AR-01–06), Technical Principles (I–IX), Access Control, API Design Standards, Naming Conventions, Frontend Conventions, Validation Rules, Logging & Audit, Integration Testing Over Mocking and Definition of Done. Tell `/speckit-analyze` and `/speckit-implement` to use it.
   - **Analyze inventory (both `/speckit-analyze` runs):** PFM specs have no `FR-###` / `SC-###` IDs and no Functional Requirements or Success Criteria sections. Tell the analysis to build its requirements inventory from `spec.md`'s `AC-NN` / `EC-NN` items for `{US_ID}` (and the story statement), then check that each one maps to at least one test task and one implementation task, and that every task maps back to an AC/EC.
   - **Snapshot** `{FEATURE_FOLDER}/tasks.md` (if present) to the scratchpad.
   - `/speckit-tasks` for `{US_ID}` only: add a phase for this story to the existing `tasks.md` (create it if missing), leave every existing task unchanged, generate the test tasks first (from `test_cases.md`; TDD), continue numbering after the highest `T` ID, and name the exact files (plan.md's Open tasks are the source). **Verify against the snapshot** that earlier task lines are unchanged and IDs do not collide; restore and redo otherwise.
   - `/speckit-analyze` (pre-implementation) — resolve every Critical and High finding before coding, and **save the report** as `{FEATURE_FOLDER}/analysis-{us-lower}-pre.md` so the gate can be audited later (`aif-review-checklist.md` § Step 4).
   - `/speckit-implement` for the `{US_ID}` tasks only — tests first, then code. Pass this checklist-gate rule: in `checklists/*.md`, `- [~]` means **Deferred** (counted, reported in its own column, never blocking); only `- [ ]` is incomplete.
   - Code rules (constitution): one backend package per Aggregate Root; thin routers, one `service.py` function per use case, Pydantic schemas with `response_model`, no `commit()` in services, no AI/email call inside a write transaction (AR-01..06); Family scoping through the `app/core/` helpers plus an RLS policy in the migration for every Family-owned table (`401` / `403` / `404`, Technical Principle V); money as `Decimal` (VI); catalogued SDS §6.6 error codes; new Alembic migrations only, reviewed by hand (never edit a merged one); after a schema or endpoint change run `npm run api:generate`; frontend in strict TypeScript with native forms, NC-04 element IDs from `plan.md`, the generated client through TanStack Query, every string in `vi` and `en`, amounts through the shared formatters; no new dependency without an SDS §9 decision; logging per Logging & Audit (auth events and state changes, never passwords, tokens, financial data or AI content).
   - **Required-field marker (every new or changed form):** derive the required fields from the blank-field ACs/ECs **and** the backend request schema, and go field by field — text, select, date, file, checkbox. Each gets the visual `*` on its label and `required` / `aria-required="true"` on the control; the Playwright test for the form asserts both. A missed field is the most common Verification bug.
   - **Long values (every new or changed list, table, picker or card):** a user-entered text value (name, note, description) is cut with an ellipsis (`truncate` with `min-w-0` on every flex/grid ancestor) and carries `title` with the full value; amounts are never truncated. Test it with a value at the schema's maximum length without spaces.
   - A Step 3 test that turns out to be wrong is **not** edited here — report it; it is fixed in the Quality artifacts (or in Step 6 triage). Code that has to diverge from `plan.md` → update `plan.md` first, never silently afterwards.
   - Tests: pytest tests in `backend/tests/<package>/` for the integration TCs (happy path, `401`/`403`, `404` for another Family's resource, validation, state transitions) through `httpx.AsyncClient` against the real PostgreSQL test database — no mocking of the session or models; only the AI and email adapters are faked; name each test after its TC (`test_tc05_…`).
   - `/speckit-analyze` again (post-implementation) — save `{FEATURE_FOLDER}/analysis-{us-lower}-post.md`; no new Critical/High findings.
   - Run `cd backend && uv run ruff check . && uv run pytest && uv run alembic check` (clean after the migration was generated) and `cd frontend && npm run api:generate && npm run lint && npm run typecheck && npm run build` (the generated client must not change after regeneration).
   - **Document sync (Definition of Done):** SRS §7 ACs refined if edge cases appeared; `plan.md` records every decision made while implementing, and a cross-cutting one (more than one Feature, a reusable pattern, a technology or integration choice, or a constitution deviation) goes to SDS §9 with a one-line link from the plan; SDS §5.x.N finalised; SDS §2.1 traceability row(s) with the actual package/model/table; SDS §4.3.3 columns and RLS policies; SDS §6.2 DTO registry, §6.3 API index, §6.4 specification, §6.5 traceability, §6.6 error codes; "Last synced" dates; `RUNBOOK.md` / `CLAUDE.md` / `README.md` if ports, env vars, setup steps or the endpoint list changed. A story with stale documents is not done.

6. **Review gate:** go through [`aif-review-checklist.md` § Step 4](../../../aif-review-checklist.md#step-4--implementation-step--se-reviews) item by item. Show the checked list, a summary of changes (backend, frontend, migrations, tests, docs), both analyze reports and the test results, and ask the user to review. Apply changes and repeat.
   - **No weakened test:** show `git diff develop -- backend/tests testing | grep -E '^-.*(assert|expect)|skip|xfail|\.only|toBeTruthy'` as is, and explain every line it prints by the AC that changed it.
   - **The new tests can fail:** for one or two key ACs, break the implementing line, rerun that test and show it red, restore the line and show that `git diff` no longer contains the break. Name the ACs you checked so the user can repeat one — confirming this item is the user's call, not yours.

7. **Report:** the branch, files changed, and the next actions: commit the branch, merge it into `develop` (`git merge --no-ff`; a PR is optional — the repo has an `origin` remote), then:
   ```
   /sdlc-deploy {US_ID}
   ```
