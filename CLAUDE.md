# PFM — Claude Code Instructions

> Auto-loaded by Claude Code each session. Not for human navigation — see [README.md](README.md).

---

## Part 1: Common Instructions

<!-- Principles that apply to any spec-driven project; shape how Claude approaches all tasks here -->

### Spec-Driven Development

Before writing any code, confirm a user story exists in the governing spec. If a task conflicts with the spec, amend the spec first — code does not lead, specs do.

### Git: never commit

Never run `git commit` (any form, including `--amend`) — `.claude/settings.json` denies it. Make the changes, show what changed, and stop: the user reviews and commits. `git push` and `git merge` run only when the user asks for them in that message (they prompt for confirmation).

### On-Demand Spec Reading

Governing documents are too large to auto-load in full. Read only the relevant section when triggered by the type of change being made. See the project-specific trigger table in Part 2.

---

## Part 2: Project-specific Instructions

<!-- PFM operational details: governing docs, file paths, ports, credentials, and common shortcuts -->

### Governing Documents

<!-- Constitution/SRS/SDS are the ground truth for all decisions, in priority order -->
Before any code or design decision, these documents take precedence in order:
1. **[constitution.md](.specify/memory/constitution.md)** — Non-negotiable Principles, Development Workflow, Tech Stack Constraints. **Not auto-loaded** (it is long): read the section the trigger table below names before acting; the spec-kit and `/sdlc-*` skills read what they need themselves
2. **[SRS.md](SRS.md)** — what the system does and why (CDM, Business Flows, Features/User Stories...)
3. **[SDS.md](SDS.md)** — how the system is designed (TDM, Architecture, DDT, API Specs...)

<!-- The constitution, SRS and SDS are too large to auto-load; this table prevents both skipping them and wasteful full reads -->
| Trigger | Read |
|---------|------|
| Adding/renaming domain entities, actors, or business flows | [SRS.md](SRS.md) §2–§6 |
| Writing or reviewing user stories or acceptance criteria | [SRS.md](SRS.md) §7 (relevant feature section only) |
| Business Rule changes | [SRS.md](SRS.md) §2.4 |
| API design, sequence diagrams, or architecture decisions | [SDS.md](SDS.md) (relevant section); a decision is recorded in SDS §9 only if cross-cutting (more than one feature, a reusable pattern, a technology/integration choice, or a constitution deviation), otherwise in the story's `plan.md` |
| New routes, DTOs, or Pydantic schema changes | [SDS.md](SDS.md) §6 (API Design) |
| Domain object / DB schema changes | [SDS.md](SDS.md) §2, §4.3.3 |
| Tech stack constraints | [constitution.md](.specify/memory/constitution.md) § Technology Stack |
| Backend code (routers, schemas, services, models, migrations) | [constitution.md](.specify/memory/constitution.md) § Layered Architecture (AR-01–06), Technical Principles (I–IX, esp. V Tenant Isolation and VI Money), Access Control (AC-01–05), API Design Standards (API-01–08), Naming Conventions (NC-01–03, 05), Validation Rules, Logging & Audit |
| Frontend code (pages, forms, API calls, translations) | [constitution.md](.specify/memory/constitution.md) § Frontend Conventions (FE-01–11), Naming Conventions NC-04, Technical Principles IV, VI, VII |
| Writing or reviewing tests | [constitution.md](.specify/memory/constitution.md) § Testing Against Real Dependencies (TS-01–05), Definition of Done (DOD-01–05) |
| User story IDs, ToCs, new Feature or story | [constitution.md](.specify/memory/constitution.md) § User Story Conventions, Feature Derivation Method, Cross-Document Consistency |
| Secrets, config, deployment target | [constitution.md](.specify/memory/constitution.md) § Security Requirements, Development Workflow |

### Project Structure

<!-- Instant map of repo layout; avoids repeated filesystem exploration at the start of tasks -->
```
pfm/
├── frontend/             # React 19 · TypeScript · Vite PWA · TanStack Query · Tailwind CSS v4 (dev port 5173)
│   └── src/                #   api/ (generated client), components/, locales/{vi,en}/, pages/
├── backend/              # Python 3.12 · FastAPI · Pydantic v2 · SQLAlchemy 2 (async) · Alembic · uv (port 8000)
│   ├── app/                #   core/ (config, db session, security, Family scoping, errors, email), ai/ (AI adapter),
│   │                       #   one package per Aggregate Root (SDS §2.1): models.py, schemas.py, service.py, router.py
│   ├── migrations/         #   Alembic revisions, incl. Row-Level Security policies
│   ├── scripts/            #   operator commands (create_admin)
│   └── tests/              #   pytest, one folder per package, against a real PostgreSQL
├── deploy/               # docker-compose.yml (PostgreSQL 16, Mailpit; full stack + Caddy on QC/prod), .env.example
│                         # NOTE: backend/ and frontend/ still hold the PFM Django/Next.js scaffold until SS-US-01 replaces
│                         #   them (constitution § Transition from the PFM Scaffold) — add no code to it
├── ui/                   # Wireframe screenshots referenced from SDS §3.2
├── docs/                 # Supporting docs (debug guide, harness engineering, onboarding, …)
├── specs/                # spec-kit feature folders: specs/[feature-id]-[slug]/spec.md, plan.md, test_cases.md, tasks.md
├── testing/              # Playwright UI (e2e) + API-level test code and verification evidence, mirrors specs/: testing/[feature-id]-[slug]/test_[abbr].spec.ts, [xx-us-nn-keyword]/verification-report.md
├── .claude/skills/       # /sdlc-* step skills (init, spec, design, quality, implement, deploy, verify, status) + speckit-* skills
├── aif-sdlc.md           # AI-First SDLC (+ aif-review-checklist.md, aif-artifact-audit.md)
├── SRS.md                # Software Requirements Specification
├── SDS.md                # Software Design Specification
├── .specify/             # spec-kit: memory/constitution.md (project constitution), templates/, scripts/, workflows/
├── RUNBOOK.md            # Operational reference (home-LAN setup/deploy/troubleshoot)
└── README.md
```
`specs/` holds every document the spec-kit commands read for a feature — `spec.md`, `plan.md`, `test_cases.md`, `tasks.md` — so `/speckit-tasks` and `/speckit-implement` find spec, plan and test cases in one folder; `testing/` holds the Playwright code — UI (e2e) and API-level checks — (`test_[abbr].spec.ts`, `[abbr]` = lowercase story prefix) and the per-story verification evidence (`[xx-us-nn-keyword]/verification-report.md` + HTML report) for the same `[feature-id]-[slug]` — kept separate so generated test code doesn't mix with design documents.

### Dev Commands

<!-- Quick reference for the most common operations; avoids opening RUNBOOK.md for routine tasks -->
> Full first-time setup in [RUNBOOK.md](RUNBOOK.md).

```bash
docker compose -f deploy/docker-compose.yml up -d db mailpit          # PostgreSQL :5432 + Mailpit :8025
cd backend && uv run uvicorn app.main:app --reload --port 8000           # backend dev server → :8000
cd backend && uv run pytest                                            # backend tests (real PostgreSQL)
cd backend && uv run ruff check . && uv run ruff format --check .      # backend lint
cd backend && uv run alembic revision --autogenerate -m "…"            # new migration (review it; add RLS by hand)
cd backend && uv run alembic upgrade head                              # apply migrations
cd frontend && npm run dev                                             # frontend dev server → :5173 (proxies /api → :8000)
cd frontend && npm run api:generate                                    # regenerate the API client after a schema change
cd frontend && npm run lint && npm run typecheck && npm run build      # frontend checks
cd testing && npx playwright test                                      # e2e tests (needs both dev servers running)
```

### Service URLs

<!-- Ports and credentials needed for verification tasks; not derivable from code or constitution -->
- Frontend (dev): http://localhost:5173 — the same origin serves the API under `/api` via the Vite proxy
- Backend API: http://localhost:8000/api/v1 · Health: http://localhost:8000/health · OpenAPI UI (dev only): http://localhost:8000/docs
- Mailpit (dev emails): http://localhost:8025 · PostgreSQL: localhost:5432, database `ffm`
- Auth (SDS §9.1.4, arrives with SS-US-01): `POST /api/v1/auth/login` returns a short-lived access token — send `Authorization: Bearer <access_token>`; the refresh token is an `HttpOnly` cookie used by `POST /api/v1/auth/refresh`
- No seeded default credentials — the user creates the Platform Family and its ADMIN with `cd backend && uv run python -m scripts.create_admin` in their own terminal (it prints a password; never run it for them; RUNBOOK §9); family accounts come from self-registration (UM-US-01) and invitations (MM-US-01) once built

### Key Conventions

<!-- High-frequency rules that affect almost every task but aren't prominent enough in the constitution -->
- One backend package per Aggregate Root under `backend/app/` (SDS §2.1) — a new Aggregate Root gets a new package; every Family-owned table gets `family_id` and an RLS policy (constitution Technical Principle V)
- Money is `Decimal` / `NUMERIC(19,4)` / decimal strings in JSON — never `float`, in the backend or the frontend (Technical Principle VI)
- Every user-visible string exists in both `vi` and `en` (Technical Principle VII)
- Feature/User Story IDs use the `{ABBR}-US-{NN}` convention (e.g. `WM-US-01`) — see constitution.md § User Story Conventions
- Backend tests live in `backend/tests/<package>/` (pytest, real PostgreSQL, a Family-isolation test per endpoint); Playwright coverage (e2e and API-level) lives under `testing/[feature-id]-[slug]/test_[abbr].spec.ts` (`[abbr]` = lowercase story prefix, e.g. `test_ss.spec.ts`; Quality Step), run via the Playwright runner at `testing/playwright.config.ts` (`cd testing && npm install && npx playwright test`) — requires the frontend/backend dev servers already running (`BASE_URL` defaults to http://localhost:5173)
- AIF-SDLC step skills (`.claude/skills/`): `/sdlc-init` once per feature, then `/sdlc-spec`, `/sdlc-design`, `/sdlc-quality`, `/sdlc-implement`, `/sdlc-deploy`, `/sdlc-verify` per story (`/sdlc` picks the next step, `/sdlc-status` shows progress); each runs on its own `feature/<us>-<step>-step` branch and never commits or merges
