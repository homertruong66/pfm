<!--
Sync Impact Report
- Version change: none → 1.0.0 (initial ratification of the FFM Constitution, written from scratch
  for the FFM requirements in SRS 1.0; it replaces a constitution cloned from an earlier project)
- Stack: Python 3.12 · FastAPI · Pydantic v2 · SQLAlchemy 2 (async) · Alembic · PostgreSQL 16 with
  Row-Level Security; React 19 · TypeScript · Vite PWA · TanStack Query · Tailwind v4; Docker Compose
  (SDS §9 DDT 9.1.1)
- Kept from the earlier constitution (process rules, stack-independent): Spec-Driven Development,
  Simplicity, Cross-Document Consistency, Governance, AIF-SDLC Workflow, Feature Derivation Method,
  User Story Conventions, Business Terminology, Business Rules ownership
- Rewritten for the new stack: Layered Architecture (AR-01..06), Testing (TS-01..05), Technical
  Principles (I..IX), Access Control (AC-01..05), API Design Standards (API-01..08), Naming
  Conventions (NC-01..05), Frontend Conventions (FE-01..11), Validation Rules, Logging & Audit,
  Performance Standards, Definition of Done, Technology Stack, Development Workflow, Security
- Removed: the PFM "Known open drift" list (replaced by § Transition from the PFM Scaffold)
- Templates and documents requiring updates:
  - ✅ SDS.md §9 DDT — rewritten for the new stack; §4.3 stack rows updated
  - ⚠ CLAUDE.md — project structure, dev commands, service URLs (Django/Next.js → FastAPI/Vite)
  - ⚠ RUNBOOK.md — setup, run, backup (venv/SQLite → uv/Docker Compose/PostgreSQL)
  - ⚠ .claude/skills/dev-setup, sdlc-design, sdlc-implement, sdlc-deploy, sdlc-verify — Django commands
  - ⚠ .specify/templates/plan-template.md — Django checklist items (apps, migrations, db_index)
  - ⚠ aif-sdlc.md, aif-review-checklist.md, docs/debug-guide.md — Django/DRF/SimpleJWT references
  - ⚠ backend/, frontend/ — PFM scaffold to be replaced (§ Transition from the PFM Scaffold)
- Deferred TODOs: none in this file; open SDS §9 decisions are marked Proposed there
-->
# FFM Constitution

## Table of Contents

- [Part 1: Common Engineering Principles](#part-1-common-engineering-principles)
  - [Spec-Driven Development (SDD)](#spec-driven-development-sdd)
  - [Simplicity Over Premature Scale](#simplicity-over-premature-scale)
  - [Cross-Document Consistency](#cross-document-consistency)
  - [Governance](#governance)
  - [AIF-SDLC Workflow](#aif-sdlc-workflow)
  - [Feature Derivation Method](#feature-derivation-method)
  - [User Story Conventions](#user-story-conventions)
  - [Layered Architecture](#layered-architecture)
  - [Testing Against Real Dependencies](#testing-against-real-dependencies)
- [Part 2: Project-Specific Rules](#part-2-project-specific-rules)
  - [Business Terminology](#business-terminology)
  - [Business Rules](#business-rules)
  - [Technical Principles](#technical-principles)
  - [Access Control](#access-control)
  - [API Design Standards](#api-design-standards)
  - [Naming Conventions](#naming-conventions)
  - [Frontend Conventions](#frontend-conventions)
  - [Validation Rules](#validation-rules)
  - [Logging & Audit](#logging--audit)
  - [Performance Standards](#performance-standards)
  - [Definition of Done](#definition-of-done)
  - [Technology Stack](#technology-stack)
  - [Development Workflow](#development-workflow)
  - [Security Requirements](#security-requirements)
  - [Transition from the PFM Scaffold](#transition-from-the-pfm-scaffold)

---

## Part 1: Common Engineering Principles

### Spec-Driven Development (SDD)

Every functionality MUST have a corresponding user story in `SRS.md` before any code is written.
- The **SRS** is the single source of truth for **what** the system does and **why**.
- The **SDS** is the single source of truth for **how** it is designed.
- Implementation that diverges from either document MUST amend the spec first — **code does not lead, specs do**.

Each speckit feature folder (`specs/{feature-id}-{name}/`) maps 1:1 to a Feature in SRS §7 / SDS §5.
- All User Stories belonging to the same Feature share one `spec.md` and one `plan.md`.
- Spec files (`spec.md`, `plan.md`) must be committed before implementation begins.

### Simplicity Over Premature Scale

Do not add abstractions, patterns, or dependencies beyond what the current task requires. No speculative generality.

Three similar lines are better than a premature abstraction. If a library can be replaced with a few lines of standard library code, prefer the standard library. Every new dependency must be justified, and a new core dependency is a cross-cutting decision recorded in SDS §9.

### Cross-Document Consistency

SRS, SDS, and code are three views of the same system. Any change to one that affects the others is incomplete until all three are updated.
**Inconsistency between documents is treated as a defect, not a backlog item**.

**SRS is the source of truth for domain language.** Any entity, relationship, or term defined in SRS §2 MUST be used verbatim in SDS §2.1, user stories, acceptance criteria, and code identifiers. Synonyms are forbidden — if SRS says `FinancialGoal`, the SDS, tests, and code say `FinancialGoal` (or its direct technical mapping documented in SDS §2.1).

**SRS §2 amendments require same-PR SDS §2.1 updates.** Adding, renaming, or removing a domain entity in SRS §2.2 or §2.3 MUST be accompanied by a corresponding update to the SDS §2.1 Domain Layer Traceability table in the same pull request. No entity may exist in SRS without a traceability row in SDS §2.1.

**SRS must not contain design decisions.** The SRS describes WHAT the system does and WHY; the SDS describes HOW. Technology names (frameworks, protocols, database engines, provider class names, API endpoint paths), implementation mechanisms (retry algorithms, caching strategies, memory tiers), and schema-level detail (field names, table names, token formats) belong exclusively in the SDS. Any such detail found in the SRS is a spec violation and must be removed in the same PR that introduces it.

**Design decisions are recorded where their scope is.** A decision is *cross-cutting*, and MUST be recorded in SDS §9 (Design Decisions and Tradeoffs), when it does at least one of the following:
1. affects more than one Feature;
2. sets a pattern that other stories are expected to reuse;
3. chooses a technology, library, external service, or integration;
4. accepts a deviation from this constitution (the plan's Complexity Tracking then links to the §9 entry).

Every other decision is recorded in the `plan.md` of the story that needs it — its **Decisions & Rationale** subsection, or the optional **Design Decisions** block when real alternatives were compared. Both places use the same layout: Question → Options → Decision → Rationale → Mitigation. When an SDS §9 entry turns out to concern only one story or one Feature, it moves to that plan, and its §9 number stays as a one-line stub — `#### 9.x.y [Title] — (moved to [specs/[feature]/plan.md](specs/[feature]/plan.md#[anchor]))` — so existing references keep working; numbers are never reused. When a plan decision becomes cross-cutting (e.g. a second Feature reuses it), it moves to SDS §9 and the plan keeps a one-line link in its place.

**Heading renames cascade to all references.** Renaming a section heading in any spec document (SRS, SDS) requires updating every cross-reference to that heading in the same document (ToC, internal links) and in sibling documents in the same PR.

**Sync obligation dates must be kept current.** The "Last synced" timestamps in SRS §2 and SDS §2 MUST be updated whenever those sections change. A stale sync date is a signal that the obligation was not met.

**SRS sections are internally consistent.** §2 (CDM), §6 (Business Flows), §7 (Features/USs), and the SRS ToC are four views of the same domain. A change to any one that affects another is incomplete until all affected sections are updated in the same PR:
- Adding or renaming a domain entity in §2 requires reviewing §6 flow steps and §7 acceptance criteria for stale references.
- Adding, changing, or removing a flow step in §6 requires reviewing §7 for a story that covers it. The §6 Main Business Flow MUST reach every supporting flow, and §6 flows MUST NOT cite story IDs — §6 is written before §7, and traceability runs from §7 back to §2/§6 (Feature Derivation Method).
- Adding, renaming, or removing a feature or story in §7 requires updating the SRS ToC in the same edit.

### Governance

This constitution supersedes all other practices, preferences, and ad-hoc decisions. Any amendment requires:
1. A documented reason for the change
2. Team review and approval
3. An update to this file with a new version and amendment date

All code reviews must verify compliance with this constitution. Complexity and exceptions must be justified in the PR description, not in code comments.

**Versioning:** semantic versioning — MAJOR for removed or redefined principles/rules, MINOR for new or materially expanded rules, PATCH for clarifications. The version line at the end of this file and the Sync Impact Report at its top are updated with every amendment.

### AIF-SDLC Workflow

1. **AIF-SDLC steps**: see [aif-sdlc.md](../../aif-sdlc.md)
   - **1. Spec Step** — Spec Prompt: writes US in SRS → `/speckit-specify` → `spec.md` → spec link on SRS feature header
   - **2. Design Step** — Design Prompt: reviews spec → `/speckit-plan` → `plan.md` → plan link on SDS feature header
   - **3. Quality Step** — Quality Prompt: generates `test_cases.md` + automation code (covers all USs in feature)
   - **4. Implementation Step** — Implementation Prompt: `/speckit-implement` → code
   - **5. Deployment Step** — Deployment Prompt: deploys US to the home-LAN host (the development/QC environment) for QC verification
   - **6. Verification Step** — Verification Prompt: runs automated tests + manual E2E/integration → mark the User Story Done per Definition of Done
2. **Constitution compliance check** is required on every pull request before merge.
3. **Spec-kit feature folders** live under `specs/{feature-id}-{name}/` and are
   committed alongside the implementation PR.
4. **AIF-SDLC completion requires full document sync.** A User Story is not done until all documents affected by that US are updated in the same PR as the implementation:
   - SRS §7 — acceptance criteria refined if implementation revealed edge cases
   - SDS §5 — design notes finalised with actual implementation decisions
   - SDS §2.1 traceability table — "Columns TBD" and "to be added" placeholders replaced with actual module, model, and table names
   - SDS §4.3.3 DB schema — table columns, constraints, and Row-Level Security policies finalised
   - SDS §6 — DTOs, API index, specification, and error codes match the generated OpenAPI document
   - SRS §2 / SDS §2 sync dates — updated if any domain entity or relationship changed

### Feature Derivation Method

When designing or reviewing Features and User Stories in SRS.md §7, apply this method in order:

1. **Start with §2 CDM.** For every Domain Entity, consider whether CRUD operations are required by an actor. If yes, write one User Story per operation that makes sense (Create, List, Search, View, Update, Delete). Not every entity needs all six — derive only what the system and its actors genuinely need.

2. **Enrich from §6 Business Flows.** After CDM-derived stories are written, trace each step in each named flow in §6. If a step that requires a user action or a system decision has no corresponding User Story yet, add one (business stories). Flow steps already covered by a CDM-derived story do not need a duplicate; purely internal steps need no story. Flows never cite story IDs.
   The §6 Main Business Flow is the backbone: it MUST touch every supporting flow at least once (naming it by section, e.g. `(§6.9)`), and every supporting flow MUST elaborate at least one main-flow step. A supporting flow — and therefore a Feature — that the main flow never reaches is a spec gap: extend the main flow first.

3. **Traceability is mandatory.** Every Feature MUST trace to a CDM entity (§2.2) or a Business Flow step (§6). Features that cannot be traced to either are spec violations — update §2 or §6 first.

4. **One story, one actor, one outcome.** A User Story describes what a single role wants to do and why, follows the format: **As a/an** [actor], **I want to** [goal] **so that** [reason]. If two roles want to do the same thing for different reasons, write two stories.

### User Story Conventions

These rules apply every time a Feature or User Story is created, renamed, renumbered, or removed in SRS §7 or SDS §5. Violations are treated as spec defects.

**1. Prefix derivation.**
Every story prefix (the code before `-US-`) is the uppercase initials of the Feature name's significant words, in order. Examples:

| Feature name | Prefix |
|---|---|
| System Security | `SS` |
| Notification Handling | `NH` |
| Investment Management | `IM` |
| AI Financial Assistant | `AFA` |

When a Feature is renamed, its prefix follows the new name. All story IDs must be updated in SRS §7 (including acceptance criteria and Feature intros), SDS §5, §4.6 Key Scenarios, §9 Design Decisions, and the SDS §6.5 API traceability table — with a version bump to both documents. (SRS §6 flows cite no story IDs, so they are unaffected.)

**2. Sequential numbering, no gaps.**
Story numbers within a Feature start at `01` and increment with no gaps: `{PREFIX}-US-01`, `{PREFIX}-US-02`, etc. When a story is removed, all higher-numbered stories in the same Feature are renumbered to close the gap. Renumbering requires updating every reference in SRS §7, SDS §5, §4.6, §9, and SDS §6.5.

**3. ToC synchronisation is mandatory and immediate.**
Whenever a Feature or story is added, renamed, renumbered, or removed:
- The SRS §7 ToC entry must be updated in the same edit.
- The SDS §5 ToC entry must be updated in the same edit.
- The two ToCs must remain identical in feature names/prefixes, story IDs, and story names.

A spec change that touches §7 or §5 body without updating both ToCs is incomplete.

**4. SRS §7 ↔ SDS §5 are always 1:1.**
Feature names, story IDs, and story names must match exactly across both documents at all times, including `[MVP]` tags. The "Last synced" date at the top of SDS §5 (or §2, whichever governs) must be updated whenever the section changes.

**5. Feature names are plain-English activity names.**
A Feature (and the SRS §3 Functional Requirement it covers, e.g. `Goal Tracking`) is named for the business activity it supports (e.g. `Wallet Management`, `Investment Management`, `Goal Management`, `Financial Insights`), never as a bare Domain Entity name (not `InvestmentPortfolio`, not `FinancialGoal`). Entity names keep their one-word form wherever they appear inside story titles and prose (Business Terminology).

**6. Story order within a Feature.**
Stories are ordered CRUD first — Create, List, Search, View, Update, Delete (the order of the AC-EC template, `.specify/templates/spec-ac-ec-template.md`), grouped per entity when a Feature covers more than one — then business stories (state transitions, workflows, analysis). Numbering follows this order (rule 2).

### Layered Architecture

The backend is a FastAPI application organised as **router → service → SQLAlchemy**, with Pydantic schemas as the boundary to the outside world.

**AR-01: Thin Routers**
A router function binds HTTP to a use case: it declares the request and response schemas, resolves dependencies (the database session, the authenticated User and their Family context), calls **one** service function, and returns its result. Routers contain no SQL, no business rules, and no calls to external services.

**AR-02: Services Own Every Use Case**
Every use case — including plain CRUD — is a plain `async` function in its module's `service.py`, taking the session and the request context as arguments. Business rules (SRS BR-xx), multi-entity writes, and side effects (Notifications, AI calls, emails) live here. One uniform rule is easier to follow than deciding per story whether logic is "non-trivial".

**AR-03: The SQLAlchemy Session Is the Repository**
Services query through the SQLAlchemy `AsyncSession` directly. Do not add repository or DAO classes on top of it. Reusable query pieces — above all Family scoping (AC-03) — live as functions in `app/core/`, not as a class hierarchy.

**AR-04: Pydantic Schemas Are the DTO Layer**
ORM objects never cross the router boundary. Every route declares a `response_model`; request bodies are `…Create` / `…Update` schemas and responses `…Read` schemas (NC-01), kept in each module's `schemas.py` and aligned with the SDS §6.2 DTO Registry. A field is exposed only by listing it in a schema.

**AR-05: One Transaction per Use Case**
The request's session dependency opens one transaction and commits it when the router returns, or rolls it back on any error. Services never call `commit()` themselves, so a use case that writes several entities (e.g. a Transaction, its ExpenseShares, and a Budget Notification) is all-or-nothing. Background jobs open their own transaction per job.

**AR-06: No Slow External Calls Inside a Write Transaction**
Calls to the AI service or the email service are made outside any transaction that holds row locks, always with a timeout. Emails are sent by a background job after the commit. AI work that can take more than a few seconds (e.g. receipt extraction) runs as a background job and reports its result as a TransactionDraft (SDS §9.2).

### Testing Against Real Dependencies

**TS-01: Real PostgreSQL, No ORM Mocks**
Backend tests run with `pytest` against a real PostgreSQL test database (the local Docker container), migrated with Alembic at session start. Never mock the session, models, or queries. Each test runs isolated (rolled back or truncated), so tests do not depend on each other.

**TS-02: Fakes Only at External Service Boundaries**
The AI service and the email service are replaced in tests by fakes behind their adapters (Technical Principle IX). These are the only permitted test doubles for I/O; they make tests deterministic and free of cost.

**TS-03: Endpoint Tests Through the HTTP Interface**
API tests call the ASGI app through `httpx.AsyncClient`, exactly as a client would. Every new endpoint has at least: the happy path, `401` without a token, and a **Tenant isolation test** showing that a User of another Family gets `404` (AC-03).

**TS-04: Unit Tests for Pure Logic**
Pure calculations with no I/O — splitting an expense, balances between Members, currency conversion, XIRR, Budget progress — get plain unit tests, including boundary values.

**TS-05: End-to-End Tests**
Playwright tests (UI and API level) live under `testing/[feature-id]-[slug]/` and run against the running application (aif-sdlc.md Quality and Verification Steps).

---

## Part 2: Project-Specific Rules

<!-- FFM business domain rules, technical choices, naming, and operational standards -->

### Business Terminology

Use these terms consistently across code, API contracts, database, and UI — they are the SRS §2.2 Domain Entity names verbatim:

| Term | Not |
|---|---|
| Family | Household, Group, Tenant (in UI copy — "Tenant" is fine in design/technical text) |
| Member | User (a Member is a person's participation in a Family and survives removal for history; the User is that Member's sign-in account) |
| User | Account, Member |
| Role | Permission, Group |
| Invitation | Invite (as a noun in identifiers) |
| Wallet | Account (ambiguous with the User's own account) |
| Category | Tag, Label |
| Budget | Limit, Cap |
| Transaction | Entry, Record |
| ExpenseShare | Split, Share alone, "Expense Share" (two words) |
| RecurringTransaction | Schedule, Subscription, "Recurring Transaction" (two words) |
| Asset | Holding, Possession, Property alone |
| Liability | Debt, Loan alone (a loan is one Liability type) |
| InvestmentPortfolio | Portfolio alone, or "Investment Portfolio" (two words) |
| Investment | Holding, Position |
| FinancialGoal | Goal alone, or "Financial Goal" (two words) |
| FinancialPlan | Plan alone, or "Financial Plan" (two words) |
| Notification | Alert, Message (in code/API identifiers — "alert" is fine in casual UI copy) |
| DataImport | Import alone, Upload |
| TransactionDraft | Draft alone, Suggestion |
| FinancialInsight | Insight alone, Tip, or "Financial Insight" (two words) |
| AssistantConversation | Chat, Session, Thread |

Multi-word entity names are written as one PascalCase word everywhere they appear (headings, story titles, prose, class names); API URLs use kebab-case (NC-02) and database tables snake_case (NC-03). Feature names are activity names, not entity names (User Story Conventions rule 5), so e.g. the `Goal Management` Feature and the `Goal Tracking` FR are not a terminology violation.

**Field naming:** fields are `snake_case` end to end — Python attributes, database columns, JSON, and the TypeScript types generated from the OpenAPI document. There is no camelCase mapping layer.

---

### Business Rules

Business Rules (BR-01 through BR-40) are owned by **SRS §2.4** — this constitution does not duplicate them, to avoid the two documents drifting apart. Their enforcement mapping (database constraint, Row-Level Security policy, or service rule) is documented in **SDS §4.3.3 Data Integrity Rules**. When a PR touches a Business Rule, update SRS §2.4 and, if enforcement changes, SDS §4.3.3 in the same PR.

---

### Technical Principles

**I. Monorepo Boundaries**
One repository with top-level `backend/` (FastAPI), `frontend/` (React PWA), `testing/` (Playwright), and `deploy/` (Docker Compose files, `.env.example`). Code never crosses these boundaries; each owns its dependencies (`pyproject.toml` + `uv.lock`, `package.json` + `package-lock.json`) and tooling.

**II. Backend Package-by-Feature Structure**
Backend code lives in `backend/app/`, one package per Aggregate Root as listed in SDS §2.1 (e.g. `families` with Member and Invitation, `wallets`, `transactions` with ExpenseShare), never package-by-layer. Each package has `models.py`, `schemas.py`, `service.py`, `router.py`, and its tests in `backend/tests/<package>/`. Cross-cutting code lives in `app/core/` (configuration, database session, security, Family scoping, errors) and the AI adapter in `app/ai/` — never duplicated per package.

**III. Alembic Migrations Are the Schema Source of Truth**
Every schema change — tables, constraints, indexes, Row-Level Security policies, seed rows — is an Alembic migration, generated with `--autogenerate` and then reviewed by hand (autogenerate does not see RLS policies). Never change the database by hand. A merged migration is immutable; amend with a new one.

**IV. Strict Typing (NON-NEGOTIABLE)**
The frontend is TypeScript with `strict: true`; no `.js`/`.jsx` in `frontend/src/` and no `any` without a comment justifying it. The backend uses type hints on every function signature, and every API body is a Pydantic model. API types in the frontend are generated from the OpenAPI document, never written by hand (API-08).

**V. Tenant Isolation in Two Layers (NON-NEGOTIABLE)**
Every Family-owned table has `family_id UUID NOT NULL`. Isolation (SRS BR-24) is enforced twice:
1. **Application:** every query on a Family-owned table goes through the scoping functions in `app/core/` that filter by the request's Family (AC-03).
2. **Database:** PostgreSQL Row-Level Security policies on every Family-owned table restrict rows to the Family set for the transaction (`SET LOCAL app.family_id`). The application connects as a role that does not own the tables and has no `BYPASSRLS`.

ADMIN platform operations, which read Family operational data across Families, use a separate, explicitly named code path and database role, reviewed as a cross-cutting decision (SDS §9.1.3).

**VI. Money, Quantities, and Time**
- Monetary amounts are `Decimal` in Python, `NUMERIC(19,4)` in PostgreSQL, and decimal **strings** in JSON, always with an ISO 4217 currency code. Never use `float` for money, in the backend or the frontend.
- Gold and other quantities follow their own unit (e.g. chỉ, lượng) and are stored as `NUMERIC` with the unit, never converted silently.
- Timestamps are `timestamptz` and UTC in storage and in the API; the frontend shows them in the User's time zone. A Transaction's business date is a `date`, not a timestamp.

**VII. Bilingual from the First Screen**
All user-visible text — UI, emails, Notifications, error messages, AI answers — is available in Vietnamese and English (SRS §5.4). The backend returns error **codes** (API-03); the frontend translates them. No user-visible string is hard-coded outside the translation files.

**VIII. Observability**
Use Python's standard `logging`, one line per event, with the request ID. Log state-changing operations at `INFO` (success) / `WARNING` (failure) and unexpected errors at `ERROR`. Never log passwords, tokens, or personal financial data at any level — including content sent to or returned by the AI service. `GET /health` stays available without authentication. No metrics or tracing stack is adopted yet; adding one is a §9 decision.

**IX. External Services Behind Adapters**
The AI service and the email service are each used through one adapter in the backend (`app/ai/`, `app/core/email.py`) with a small interface that the rest of the code depends on. Provider SDKs are imported only inside the adapter. This keeps the provider replaceable (SRS §4.5 data residency), lets tests use fakes (TS-02), and gives one place for timeouts, retries, and data minimisation (AC-05).

---

### Access Control

**AC-01: Role-Based Feature Access**
FFM has exactly three Roles (SRS §1.5, §3.1), and **each User holds exactly one** (SRS BR-18):

| Role | Scope |
|---|---|
| `ADMIN` | Exists only in the Platform Family (SRS BR-32). Manages the platform: lists, searches, views, suspends, reactivates, and closes customer Families (FM) and lists/searches Users (UM). Sees only Family operational information and User account information — never any customer Family's financial information (SRS BR-24) |
| `PARENT` | Manages their Family: settings and exchange rates, Members (including managed Members), Roles, and Invitations (FM, MM). Manages their own personal resources and the Family's shared resources; may view (not manage) a CHILD's personal resources; sees consolidated Family reports, dashboard, and insights (SRS BR-25) |
| `CHILD` | Manages their own personal resources; views the Family's shared resources and records Transactions against shared Wallets; no Family or Member management (SRS BR-25) |

**AC-02: Backend Enforces All Authorization**
Authorization is enforced in the backend by FastAPI dependencies (authenticated User, Role check) and service-level rules — never only in the frontend, whose controls are for usability. Unauthenticated requests get `401`; authenticated but disallowed actions get `403` (e.g. a `PARENT` calling an `ADMIN`-only endpoint, or a `CHILD` calling a `PARENT`-only one).

**AC-03: Family and Access Scoping**
Every read and write is scoped first to the authenticated User's Family (Technical Principle V) and then by the personal/shared access rules for the User's Role (SRS BR-25). A resource of another Family is indistinguishable from one that does not exist — both return `404` — so IDs cannot be probed across Families. Within the Family, a resource the User may view but not manage returns `403` on write.

**AC-04: Field-Level Response Filtering**
Sensitive fields (password hashes, tokens, any future credential) never appear in a `…Read` schema, whatever the Role. Because responses are built only from schemas (AR-04), a field is never exposed by accident.

**AC-05: AI Guardrails**
AI capabilities (SRS §3.16–§3.18) are subject to the same access control as Users and add four rules:
- AI features read data only through service functions scoped as the requesting User (AC-03, SRS BR-35); a prompt never contains another Family's data.
- Anything AI-generated that would create, modify, or delete a financial record becomes a draft and is written only through the normal service functions after the User's explicit confirmation (SRS BR-34) — no AI-only write path. AI tool definitions call read-only services or produce drafts.
- AI answers and insights carry their explanation, supporting data, and fact vs estimate labels (SRS BR-36).
- Feedback and learned preferences are stored and applied per Family only (SRS BR-37); data sent to the AI provider is limited to the request and not retained or used for training (SRS §4.5).

---

### API Design Standards

**API-01: Base Path and Versioning**
All business endpoints are under `/api/v1/`. Resource paths are plural, lower-case, kebab-case for multiple words (e.g. `/api/v1/wallets`, `/api/v1/financial-goals`). Do not bump the version without an explicit decision to break the contract.

**API-02: Response Shape**
- Detail, create, and update endpoints return the `…Read` object directly, without a wrapper.
- List endpoints return `{"items": [...], "total": n, "page": p, "page_size": s}` (API-06).
- Errors return `{"error": {"code": "…", "message": "…", "details": [...]}}` — `code` is stable and machine-readable, `message` is for developers (the frontend shows its own translated text, Technical Principle VII), and `details` lists field errors where relevant.

**API-03: Error Codes Come from SDS §6.6**
Business-rule failures raise an application exception carrying a code from the SDS §6.6 catalogue (e.g. `WALLET_NOT_FOUND`, `FAMILY_SUSPENDED`), which one exception handler turns into the API-02 error shape. Do not invent a code without adding it to SDS §6.6 in the same PR.

**API-04: HTTP Status Mapping**

| Code | Meaning |
|---|---|
| 200 | Successful read / update / action |
| 201 | Successful creation |
| 204 | Successful deletion |
| 400 | Malformed request or a business rule rejected the input |
| 401 | Unauthenticated (missing, expired, or invalid token) |
| 403 | Authenticated but forbidden (wrong Role, or view-only access per AC-03) |
| 404 | Not found, including another Family's resource (AC-03) |
| 409 | Business conflict (e.g. duplicate email at registration or Invitation) |
| 422 | Validation error on fields (FastAPI's default, in the API-02 error shape with code `VALIDATION_ERROR`) |
| 429 | Too many requests (rate-limited endpoints such as login and AI capture) |
| 500 | Unexpected server error |

**API-05: Explicit Action Endpoints for State Transitions**
Never change a lifecycle state through a generic `PATCH`. Use one `POST` action endpoint per transition, e.g. `POST /api/v1/families/{id}/suspend` (SRS BR-16), `POST /api/v1/transaction-drafts/{id}/confirm` (BR-34), `POST /api/v1/notifications/{id}/read`.

**API-06: Pagination on Every List**
List and search endpoints take `page` (from 1) and `page_size` (default 20, maximum 100) and never return an unbounded result.

**API-07: Authentication**
Per SDS §9.1.4: the client sends `Authorization: Bearer <access_token>` on every authenticated request; the access token is short-lived, and it is renewed through `POST /api/v1/auth/refresh` with a refresh token held in an `HttpOnly`, `Secure`, `SameSite=Strict` cookie. Public endpoints are only: login, refresh, logout, `GET /health`, and the Visitor flows — registration and email verification (UM-US-01, UM-US-06), account recovery (SS-US-03), and invitation acceptance (MM-US-08). Adding a public endpoint needs a documented reason. Public Visitor endpoints never reveal whether an email is registered beyond what the SRS acceptance criteria require.

**API-08: The OpenAPI Document Is the Contract**
FastAPI generates the OpenAPI document from the routers and schemas. The frontend's API types and client are generated from it (`npm run api:generate`), and the build fails if the committed client is out of date. SDS §6 describes the contract for humans and must match the generated document.

---

### Naming Conventions

**NC-01: Python Naming**
- SQLAlchemy models: PascalCase singular, matching SRS §2.2 exactly (`Family`, `Member`, `User`, `Role`, `Invitation`, `Wallet`, `Transaction`, `ExpenseShare`, `RecurringTransaction`, `Category`, `Budget`, `Asset`, `Liability`, `InvestmentPortfolio`, `Investment`, `FinancialGoal`, `FinancialPlan`, `Notification`, `DataImport`, `TransactionDraft`, `FinancialInsight`, `AssistantConversation`).
- Pydantic schemas: entity name + purpose — `WalletCreate`, `WalletUpdate`, `WalletRead`; add others only when a shape genuinely differs (e.g. `WalletSummaryRead`).
- Service functions: verb first, snake_case — `create_wallet`, `list_wallets`, `confirm_transaction_draft`.
- Packages, modules, functions, and fields: `snake_case`.

**NC-02: API Path Naming**
- Resource paths: plural, lower-case, kebab-case (`/api/v1/wallets`, `/api/v1/financial-goals`), no trailing slash.
- Action endpoints: `POST` with a verb segment (`/api/v1/financial-goals/{id}/close`).

**NC-03: Database Naming**
- Tables: `snake_case` plural (`families`, `wallets`, `expense_shares`), set explicitly with `__tablename__`.
- Columns: `snake_case`. Foreign keys: `<entity>_id` (`wallet_id`, `family_id`).
- Primary keys: `id UUID`, generated by the application (SDS §9.2.2).
- Constraint and index names follow one naming convention set on the SQLAlchemy `MetaData`, so migrations stay stable.

**NC-04: Frontend Element ID Naming**
Name interactive elements for Playwright:

| Element | Pattern | Example |
|---|---|---|
| Form field | `[entity]-[field-name]` | `wallet-name`, `transaction-amount` |
| Submit button | `btn-submit-[entity]` | `btn-submit-wallet` |
| Open create form button | `btn-add-[entity]` | `btn-add-wallet` |
| Edit row button | `btn-edit-[entity]-{id}` | `btn-edit-wallet-3` |
| Delete row button | `btn-delete-[entity]-{id}` | `btn-delete-wallet-3` |
| Table or list container | `table-[entity]` | `table-wallets` |
| Success / error message | `message-success` / `message-error` | — |

**NC-05: Enum Values**
Enums are Python `StrEnum`s whose values are UPPER_SNAKE_CASE strings (`INCOME`, `EXPENSE`, `CASH`, `E_WALLET`), stored as `VARCHAR` with a `CHECK` constraint (not a PostgreSQL enum type, which is harder to migrate) and sent unchanged in JSON. The frontend translates them for display.

---

### Frontend Conventions

The frontend is a React single-page application built with Vite and installable as a Progressive Web App. Add a library only when a real need appears (Simplicity); the approved set is in Technology Stack.

**FE-01: Element IDs**
Interactive elements carry a stable `id` per NC-04.

**FE-02: Forms**
Use controlled React state and HTML5 validation. Adding a form library is a §9 decision, taken when a form's complexity warrants it. Backend validation stays authoritative (VL-01).

**FE-03: Role-Aware Navigation**
Navigation and actions reflect the User's single Role (AC-01) and whether a resource is personal or shared (SRS BR-25, §5.1). Hide what the User cannot do; the backend enforces it regardless (AC-02).

**FE-04: No Component Library Mandated**
Build with Tailwind CSS utility classes and the project's own components in `frontend/src/components/`. Adopting a component library is a §9 decision.

**FE-05: No Icon Library Mandated**
Use inline SVGs or a small hand-picked set.

**FE-06: Form Feedback**
Every form shows inline field errors, a loading state while submitting, and a success or error message when done (SDS §3.1).

**FE-07: Lists**
Lists that grow (Transactions, Notifications) are paginated to match API-06, with the filters the SDS §3.2 wireframes require.

**FE-08: All API Calls Through the Generated Client and TanStack Query**
Components never call `fetch` directly. They use the client generated from the OpenAPI document (API-08) through TanStack Query hooks, which own caching, loading, and error states. The API is called on the same origin under `/api` — through the Vite proxy in development and the reverse proxy in other environments (SDS §9.1.7) — so no CORS configuration is needed.

**FE-09: Mobile First, Installable**
Screens are designed for a phone first and then widened. The app is installable as a PWA; on Android it registers as a share target so the text of a bank notification can be shared into quick capture (SRS §3.16).

**FE-10: Translations**
Every user-visible string comes from the `vi` and `en` translation files through the i18n library; the initial language follows the browser, and the User's preferred language is applied after login (SRS §5.4). Missing keys fail the build.

**FE-11: Money and Dates Through One Formatter**
Amounts arrive as decimal strings with a currency (Technical Principle VI) and are formatted only through the shared `Intl.NumberFormat`-based helpers for the current language. The frontend never does arithmetic on amounts with JavaScript numbers; totals come from the backend.

---

### Validation Rules

**VL-01: The Backend Is the Source of Truth**
Pydantic validates shape and field constraints; service functions validate Business Rules. Frontend validation is for user feedback only, never a security or integrity gate.

**VL-02: Uniqueness**
Unique fields (e.g. `User.email`, stored lower-case) have a database unique constraint, and the service turns a violation into a clear `409` with an API-03 code, never a `500`.

**VL-03: Referential Integrity Within the Family**
A referenced entity (e.g. a Transaction's `category_id`) must exist, belong to the same Family (SRS BR-04, BR-06), and be accessible to the User under BR-25; otherwise the request fails with `404` per AC-03.

**VL-04: Date Ranges**
A start date must not be after its end date (e.g. a Budget period), checked in the schema.

**VL-05: Numeric Constraints**
Amounts that the Business Rules require to be positive (e.g. `Transaction.amount > 0`, SRS BR-03) are checked in the schema and by a database `CHECK` constraint.

---

### Logging & Audit

- Log authentication events (login success and failure, logout, refresh rejected) and state-changing operations at `INFO` on success and `WARNING` on failure, with the acting User ID, Family ID, and request ID.
- Log `401` and `403` responses at `WARNING` with the endpoint and, when known, the User ID.
- Never log passwords, tokens, or the contents of financial records or AI prompts and answers.
- A persistent audit trail (who changed what, when) is specified in SDS §7 Security Design when a story requires it; do not invent one ahead of that.

---

### Performance Standards

**PF-01: Indexed Queries**
Every Family-owned table has an index that starts with `family_id`, usually composite with the column most often filtered or sorted (e.g. `(family_id, transaction_date)`). Add indexes in the migration that introduces the query pattern.

**PF-02: No N+1 Queries**
Load related data deliberately (`selectinload`, joins); a list endpoint issues a fixed number of queries whatever the page size.

**PF-03: NFR Targets Come from SRS §4**
Do not invent latency, availability, or concurrency targets here. SRS §4 is the source of truth; fill its placeholders there first if a concrete target is needed.

**PF-04: Bounded Results**
Every list is paginated (API-06); every AI call and external request has a timeout (AR-06).

---

### Definition of Done

A User Story is not done until all of the following are true:

**DOD-01: Traceability**
The implementation traces to its SRS `{ABBR}-US-{NN}` story, its SDS §5 entry, and its endpoints in SDS §6.

**DOD-02: API Contract Documented**
Each endpoint is in the SDS API Index (§6.3) and Specification (§6.4) with success and error responses, the DTO Registry (§6.2) matches the schemas, and the generated frontend client is current (API-08).

**DOD-03: Authorization and Isolation Verified**
Each protected endpoint has tests for `401` without a token, `403` for a disallowed Role where relevant, and `404` for another Family's resource (TS-03).

**DOD-04: Validation Implemented**
Required fields, Business Rules (SRS §2.4), uniqueness, and references within the Family are validated (VL-01..05), with tests for the key error cases.

**DOD-05: Tests Green and Bilingual**
`pytest`, the frontend lint, type check, and build, and the story's Playwright tests pass; every new user-visible string exists in both `vi` and `en`.

---

### Technology Stack

Approved stack (SDS §9.1.1). Exact versions are pinned in `backend/uv.lock` and `frontend/package-lock.json`. Do not upgrade a major version or add a core dependency without a recorded §9 decision.

**Backend**
- Python 3.12, managed with `uv`
- FastAPI, with Uvicorn as the ASGI server
- Pydantic v2 and `pydantic-settings` (configuration from environment variables)
- SQLAlchemy 2 (async) with the `asyncpg` driver
- Alembic (migrations)
- Password hashing with Argon2id (`argon2-cffi`); tokens per SDS §9.1.4
- Ruff (lint and format); pytest, pytest-asyncio, httpx (tests)

**Database**
- PostgreSQL 16, with Row-Level Security (Technical Principle V)

**Frontend**
- Node.js 24 LTS
- React 19, TypeScript 5 (`strict`), Vite
- TanStack Query (server state), React Router (routing)
- Tailwind CSS v4
- i18n library and PWA plugin as decided in SDS §9.3
- OpenAPI client generation as decided in SDS §9.2.3
- ESLint

**External services** (SRS §8.1)
- Email delivery: Mailpit locally; the production provider is an open §9 decision.
- AI service: one provider behind the adapter (Technical Principle IX); approach and provider per SDS §9.1.5. A provider SDK is a core dependency.

**Infrastructure**
- Docker and Docker Compose for PostgreSQL and Mailpit in development, and for the whole stack on the home-LAN QC host and in production (SDS §9.1.7).
- Production: internet-hosted with a public domain and TLS; the hosting provider is chosen with the data-residency review (SRS §4.5).

---

### Development Workflow

- Development runs PostgreSQL and Mailpit in Docker Compose, and the backend (`uv run uvicorn app.main:app --reload`, port 8000) and the frontend (`npm run dev`, port 5173, proxying `/api` to the backend) on the host — see RUNBOOK.md.
- Schema changes: `uv run alembic revision --autogenerate -m "…"`, review and complete the file (RLS policies, data steps), then `uv run alembic upgrade head`; commit the migration.
- After changing an endpoint or schema: `npm run api:generate` in `frontend/` and commit the result.
- Branching: see [aif-sdlc.md](../../aif-sdlc.md).
- PRs do not merge unless `uv run ruff check`, `uv run pytest`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- RUNBOOK.md is the operational reference (setup, deployment, backup and restore, troubleshooting); keep it in step with any change to ports, environment variables, or setup steps.

---

### Security Requirements

- No secrets, credentials, or tokens in source files or committed `.env` files; configuration comes from environment variables through `pydantic-settings`, with `deploy/.env.example` listing every key without values.
- Passwords are hashed with Argon2id; the login check takes the same time whether or not the email exists (SRS SS-US-01 AC-05).
- Tokens follow SDS §9.1.4; their lifetimes are configuration, not code, and are not lengthened without a recorded reason.
- Login, registration, account recovery, and AI capture endpoints are rate-limited (API-04 `429`).
- Outside a developer machine, the service runs over HTTPS only, with debug features and the OpenAPI UI turned off in production.
- The application's database role cannot bypass Row-Level Security (Technical Principle V).
- Email and AI service credentials are secrets; data sent to the AI service follows AC-05 and SRS §4.5.
- The first-time setup that creates the Platform Family and its ADMIN (SRS BR-32) is a command run by the operator, which never prints or stores a password in the repository (RUNBOOK).

---

### Transition from the PFM Scaffold

The `backend/` (Django) and `frontend/` (Next.js) folders hold a scaffold from the earlier PFM product. It is **replaced, not migrated**: no new code is added to it, and each folder is replaced by the stack above when the first FFM story is implemented (SS-US-01). SDS §2, §4, and §6 still describe the PFM-era design and are redesigned as FFM stories reach the Design step; until then the SRS and this constitution are authoritative.

---

**Version**: 1.0.0 | **Ratified**: 2026-12-11 | **Last Amended**: 2026-12-11
