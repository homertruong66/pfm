# Plan: [Feature Name] ([CODE])

> **Feature:** 7.x [Feature Name]
> **Spec:** [spec.md](spec.md)
> **SDS §5.x:** [SDS.md §5.x](../../SDS.md#5x-feature-name-code)

**Note**: This file is generated and extended by the `/speckit-plan` command — one `## [CODE]-US-NN` section
per user story, appended in the order stories are designed. When `plan.md` already exists for this feature,
**append** the new US section below the existing ones — never delete, rewrite, or renumber a previously
completed US section.

**No sibling design files.** Unlike a generic spec-kit scaffold, this project does not generate `research.md`,
`data-model.md`, `contracts/`, or `quickstart.md` as separate files. Those four concerns are folded directly
into each `## [CODE]-US-NN` section below — see **Decisions & Rationale**, **Domain Objects**, **API Contracts**,
and **Quickstart Validation**. This keeps one feature's whole design (why, what, and how to verify it) in one
file instead of scattered across five. (A small number of features designed before this convention — e.g.
`001-system-security` — still carry standalone `research.md`/`data-model.md`/`contracts/`/`quickstart.md` files
alongside their `plan.md`; those are left as historical record, not retrofitted.)

---

## [CODE]-US-NN: [Story Title]

### Pre-flight: Spec Review Findings

Reviewed `spec.md` and existing implementation before design. The following gaps and ambiguities were identified.

| ID | Type | AC | Finding | Resolution |
|----|------|----|---------|------------|
| G1 | **Gap** | AC-NN | [description of gap] | [how it's resolved — a decision below, or "Open task T1 — what to do"] |
| A1 | Ambiguity | AC-NN | [ambiguity description] | [resolution decision, with the reasoning if not obvious] |

> Repeat this section per user story if the feature's stories were reviewed separately. Every AC-referencing gap or ambiguity found during design belongs here — do not resolve it silently in the Architecture section below. If no gaps or ambiguities were found, state that explicitly rather than deleting the section.

*Pre-flight Gaps checklist*
- [ ] Zero spec gaps flagged — or flagged gaps were resolved before this `plan.md` was reviewed
- [ ] If significant gaps or ambiguity remain after review, the work goes back to the Spec step rather than being patched forward here
- [ ] Design scope matches the US being designed — no scope creep into unrelated stories

---

### Decisions & Rationale

*(Folds what a generic spec-kit scaffold would put in a separate `research.md` — Phase 0 output.)*

One entry per technical decision this story required (framework/library choice, whether a new service module is
needed per AR-01, how an edge case is enforced, etc.). Skip this section only if the story introduces literally
no new decision beyond "follow the existing pattern."

**Where a decision goes** (constitution § Cross-Document Consistency): a decision that affects more than one
Feature, sets a pattern other stories are expected to reuse, chooses a technology, library, external service or
integration, or accepts a constitution deviation is *cross-cutting* — record it in SDS §9 and put only a one-line
link here (`See SDS §9.x.y [Title]`). Everything else is recorded here.

- **Question**: [what had to be decided]
- **Decision**: [what was chosen]
- **Rationale**: [why chosen — tie back to constitution.md principles or an SRS/SDS constraint where relevant]
- **Alternatives considered**: [what else was evaluated, and why it was rejected]

#### Design Decisions *(optional)*

Use this block instead of a bullet entry above when a story-level decision compared real alternatives with
trade-offs worth keeping. It uses the same layout as SDS §9, so a decision that later becomes cross-cutting can move
there unchanged (leaving a one-line link here). Delete this block if the story has no such decision.

##### D1: [Decision title]

**Question:** [what must be decided, and why this story needs it]

**Options**

| Option | Pros | Cons |
|--------|------|------|
| **A. [chosen option]** | [pros] | [cons] |
| B. [alternative] | [pros] | [cons] |

**Decision:** [what was chosen]

**Rationale:**
- [why — tie back to the spec's ACs, constitution principles, or SRS/SDS constraints]

**Mitigation:**

| Risk | Mitigation |
|------|------------|
| [risk the decision accepts] | [how it is reduced or monitored] |

---

### Domain Objects

*(Folds what a generic spec-kit scaffold would put in a separate `data-model.md` — Phase 1 output.)*

| Domain Entity (SRS §2) | Model / Table | Key Fields | Notes |
|--------|-------|------------|-------|
| `[Entity]` | `app.[package].models.[Model]` / `[table_name]` | `id`, `family_id`, [field1, field2] | [uniqueness, nullability, validation, or lifecycle notes worth calling out; state explicitly if no schema change is needed] |

*Data Modeling checklist*
- [ ] Entity/field names match SRS §2 domain language verbatim (NC-01) — no synonyms
- [ ] If a new Domain Entity is introduced: SDS §2.1 Domain Layer Traceability table is updated in the same PR
- [ ] `id UUID` primary key (NC-03), UPPER_SNAKE enum values stored as `VARCHAR` + `CHECK` (NC-05)
- [ ] Family-owned table → `family_id NOT NULL`, an index starting with `family_id` (PF-01), and an RLS policy in the migration (Technical Principle V)
- [ ] Money as `NUMERIC(19,4)` with a currency column; timestamps `timestamptz`; business dates `date` (Technical Principle VI)

---

### API Contracts

*(Folds what a generic spec-kit scaffold would put in a separate `contracts/*.md` — Phase 1 output. Skip this
section entirely if the story adds no new/changed endpoint.)*

**`[METHOD] /api/v1/[resource]`**

| Field | Type | Notes |
|---|---|---|
| [request field] | [type] | [required/optional, validation rule] |

| Status | Body | Maps to |
|---|---|---|
| 200/201 | [response shape] | AC-NN |
| 4xx | `{"error": {"code": "...", "message": "...", "details": [...]}}` per API-02/API-03 (`422` `VALIDATION_ERROR` for field errors) | AC-NN / EC-NN |

*API Design checklist*
- [ ] Endpoint is versioned under `/api/v1/`, plural lowercase (kebab-case if multi-word) resource name (API-01, NC-02)
- [ ] Response shape follows API-02 — the object itself; lists as `{items, total, page, page_size}` (API-06); errors in the `error` shape
- [ ] Status codes follow the API-04 mapping table
- [ ] A state transition uses its own explicit action endpoint (API-05) — never a generic `PATCH` for a lifecycle change
- [ ] A semantic business-rule error already catalogued in SDS §6.6 raises the application exception with that code (API-03); a new code is added to SDS §6.6 in the same PR, not invented ad hoc
- [ ] Request and response schemas (`…Create` / `…Update` / `…Read`) match the SDS §6.2 DTO Registry and the route declares `response_model` (AR-04) — no password hash or token ever exposed (AC-04)

---

### Sequence Diagram — [Workflow Name]

One Mermaid `sequenceDiagram` per workflow, following every rule in
[aif-sdlc.md § Sequence Diagram Conventions](../../aif-sdlc.md#sequence-diagram-conventions). Start from
its template; repeat this subsection for each further workflow of the story.

```mermaid
sequenceDiagram
    participant U as [Role] (Browser)
    participant FE as Frontend
    participant BE as Backend
    participant DB as Database

    U->>FE: 1. open the app (once per visit)
    FE-->>U: 2. app bundle ([Page] included)
    U->>U: 3. open [Page], fill the form, submit
    U->>U: 4. check every field, disable the form, show saving
    U->>BE: 5. POST /api/v1/[resource]
    BE->>BE: 6. check session and Role, validate input
    BE->>DB: 7. set the Family scope, [business read, in words]
    DB-->>BE: 8. [what came back]
    BE->>DB: 9. insert [what], queue [job], then commit
    DB-->>BE: 10. committed
    BE-->>U: 11. 201 · [what the answer carries]
    U->>U: 12. close the form, show [result] [AC-NN]

    alt [Error case in plain words]
        BE-->>U: [status] [ERROR_CODE] [EC-NN]
        U->>U: [what the user then sees]
    end
```

**Coverage:** [AC/EC → step number or alt title; list any AC/EC drawn nowhere, with the reason]

*Sequence Diagrams checklist* (the self-check of the conventions)
- [ ] One workflow, cleanly cut at both ends
- [ ] Main path numbered 1..N in real order; every request has a return
- [ ] Participants are real components; layering is never skipped
- [ ] Labels are intent, not code; API calls carry method + path; returns say what they carry
- [ ] The user gets feedback as early as possible; deferrable work is queued
- [ ] One unnumbered `alt` per error/edge case, each with status, code and requirement tag
- [ ] Every AC/EC is covered (list any that are missing, with the reason)
- [ ] No `;` in any label; no label line over 75 characters; at most 3 lines per label
- [ ] It renders in Mermaid
---

### Business Rules Enforced

| Code | Rule | Source | Enforcement |
|------|------|--------|-------------|
| BR-NN | [rule description] | SRS §2.4 BR-NN / AC-NN | [schema validator / service function / DB constraint / RLS policy] → [HTTP code] |

*Naming & Layered Architecture checklist* (self-check against constitution.md's Layered Architecture, AR-01..06)
- [ ] Routers stay thin — HTTP binding, dependencies (session, current User, Family), one service call (AR-01)
- [ ] Each use case is a function in `app/[package]/service.py` (AR-02); no repository classes (AR-03)
- [ ] Pydantic schemas are the DTOs; every route declares `response_model` (AR-04)
- [ ] One transaction per use case; services never `commit()` (AR-05); no AI or email call inside a write transaction (AR-06)
- [ ] Every query is scoped to the User's Family through the `app/core/` helpers, then by personal/shared access (AC-03); the RLS policy covers any new table (Technical Principle V)
- [ ] New user-visible text has `vi` and `en` translation keys (Technical Principle VII)

---

### Element IDs

| Element | ID | Status | File |
|---------|----|--------|------|
| [button/input/message] | `[entity-field]` / `btn-submit-[entity]` per NC-04 | Done / **Missing** | `[component.tsx:line]` |

---

### Quickstart Validation

*(Folds what a generic spec-kit scaffold would put in a separate `quickstart.md` — Phase 1 output.)* One runnable
check per AC/EC — `curl` for API-only cases, a short browser-step list for UI cases. Do not include full
implementation code or migrations here; that belongs in `tasks.md` and the implementation itself.

- **AC-NN**: `curl -X [METHOD] http://localhost:8000/api/v1/[resource] -H "Authorization: Bearer <token>" -d '{...}'` → expect [status/body]
- **EC-NN**: [browser step] → expect [observable UI behavior]

---

### Open tasks

Number tasks `T1, T2, ...` in implementation order (model/migration → schemas → service → router → `npm run api:generate` → frontend → translations). Use a lettered suffix (`T4b`, `T4c`) to insert a task discovered mid-planning without renumbering everything after it. Each row must name the concrete file(s) touched — a task without a file path is not planning-complete.

| ID | Task | File |
|----|------|------|
| T1 | [what to implement, including key delegations/collaborators] | `backend/app/[package]/[file].py` |
| T2 | [what to implement] | `frontend/src/pages/[Page].tsx` |

---

<!--
  Repeat the "## [CODE]-US-NN: [Story Title]" block above for each additional user story
  designed in this feature. Do not merge stories into one section, and do not delete a
  prior US section when adding a new one.
-->

## Technical Context

**Language/Version**: Python 3.12 (FastAPI, Pydantic v2, SQLAlchemy 2 async) for backend; TypeScript 5 (React 19, Vite) for frontend — exact versions in `uv.lock` / `package-lock.json`

**Primary Dependencies**: [approved constitution.md stack pieces this story uses, e.g. TanStack Query, Argon2; a new dependency needs an SDS §9 decision — call out explicitly if none are new]

**Storage**: PostgreSQL 16 with Row-Level Security — [note whether a migration and RLS policy are required]

**Testing**: `uv run pytest` (httpx `AsyncClient`, real PostgreSQL test database, AI/email adapters faked — Testing Against Real Dependencies); Playwright e2e under `testing/[feature-id]-[slug]/` for UI-facing behavior, if applicable

**Target Platform**: Developer machine (backend :8000, Vite :5173) and the home-LAN QC host in Docker Compose behind Caddy, `https://<HOST_IP>` (RUNBOOK.md); phone-first PWA; production target is an internet-hosted multi-tenant service (constitution § Technology Stack)

**Constraints**: [any fixed value this story must not change, e.g. token lifetimes from SDS §9.1.4]

**Scale/Scope**: [per SRS §1.4/§4 — do not invent a stricter number than SRS states]

## Constitution Check

*GATE: Must pass before Decisions & Rationale. Re-check after Domain Objects/API Contracts design.*

| Principle | Status | Notes |
|---|---|---|
| [relevant AR-0x / API-0x / NC-0x / VL-0x / DOD-0x] | PASS / OPEN | [why] |

No unjustified violations — Complexity Tracking table below is empty unless one is documented.

## Project Structure

```text
backend/app/[package]/
├── models.py       # [new/modify — what]
├── schemas.py      # [new/modify — what]
├── service.py      # [new/modify — what]
└── router.py       # [new/modify — what]
backend/migrations/versions/
└── [rev]_[slug].py # [new — tables, constraints, RLS policy]
backend/tests/[package]/
└── test_[...].py   # [new/modify — what]

frontend/src/
├── pages/[Page].tsx        # [new/modify — what]
├── api/schema.d.ts         # regenerated (npm run api:generate)
└── locales/{vi,en}/*.json  # [new keys]
```

**Structure Decision**: [one line — does this story need a new backend package (constitution Technical Principle II: one per Aggregate Root), or does it extend an existing one?]

## Complexity Tracking

> Fill ONLY if a US design above required a Constitution Check violation (see constitution.md
> § "Simplicity Over Premature Scale"). One row per violation. Append new rows as later US
> sections introduce them — never delete a row belonging to a previously completed US. An accepted
> deviation is a cross-cutting decision: record it in SDS §9 and link it in the last column.

| Violation | US | Why Needed | Simpler Alternative Rejected Because | SDS §9 entry |
|-----------|----|-----------|-----------------------------------|--------------|
| [e.g., a new service module for straightforward CRUD] | [CODE]-US-NN | [current need] | [why the simpler alternative was insufficient] | [§9.x.y Title](../../SDS.md#9xy-title) |
</content>
