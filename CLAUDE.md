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
3. **[SDS.md](SDS.md)** — how the system is designed (TDM, Architecture, ADRs, API Specs...)

<!-- The constitution, SRS and SDS are too large to auto-load; this table prevents both skipping them and wasteful full reads -->
| Trigger | Read |
|---------|------|
| Adding/renaming domain entities, actors, or business flows | [SRS.md](SRS.md) §2–§6 |
| Writing or reviewing user stories or acceptance criteria | [SRS.md](SRS.md) §7 (relevant feature section only) |
| Business Rule changes | [SRS.md](SRS.md) §2.4 |
| API design, sequence diagrams, or architecture decisions | [SDS.md](SDS.md) (relevant section) |
| New routes, DTOs, or serializer changes | [SDS.md](SDS.md) §6 (API Design) |
| Domain object / DB schema changes | [SDS.md](SDS.md) §2, §4.3.3 |
| Tech stack constraints | [constitution.md](.specify/memory/constitution.md) § Technology Stack |
| Backend code (views, serializers, services, models, migrations) | [constitution.md](.specify/memory/constitution.md) § Layered Architecture (AR-01–05), Technical Principles, Access Control (AC-01–04), API Design Standards (API-01–07), Naming Conventions (NC-01–03, 05), Validation Rules, Logging & Audit |
| Frontend code (pages, forms, API calls) | [constitution.md](.specify/memory/constitution.md) § Frontend Conventions (FE-01–08), Naming Conventions NC-04, Technical Principles IV |
| Writing or reviewing tests | [constitution.md](.specify/memory/constitution.md) § Integration Testing Over Mocking, Definition of Done (DOD-01–05) |
| User story IDs, ToCs, new Feature or story | [constitution.md](.specify/memory/constitution.md) § User Story Conventions, Feature Derivation Method, Cross-Document Consistency |
| Secrets, config, deployment target | [constitution.md](.specify/memory/constitution.md) § Security Requirements, Development Workflow |

### Project Structure

<!-- Instant map of repo layout; avoids repeated filesystem exploration at the start of tasks -->
```
pfm/
├── frontend/            # Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 (port 3000)
├── backend/              # Django 6 · DRF · SimpleJWT (JWT) · SQLite (port 8000)
│   ├── config/            # settings.py, urls.py, api_router.py — all routes under /api/v1/
│   ├── users/              # AUTH_USER_MODEL (User ↔ Role); login is SS-US-01, self-registration is UM-US-01
│   ├── roles/               # Role seeded by migration; SRS: ADMIN | PARENT | CHILD, one per User (code still has PFM ADMIN | USER — constitution drift)
│   ├── wallets/             # one Django app per Aggregate Root / entity (SDS §2.1)
│   ├── categories/
│   ├── budgets/
│   ├── transactions/
│   └── notifications/        # families, assets, liabilities, investment_portfolios, financial_goals, financial_plans
│                              #   and the AI entities are in SRS §2 but not yet scaffolded as apps
│                              #   (SDS §2 FFM redesign pending; constitution § Technical Principles II)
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
cd backend && .venv\Scripts\activate && python manage.py runserver     # backend dev server → :8000
cd backend && python manage.py test                                   # backend tests
cd backend && python manage.py makemigrations && python manage.py migrate   # schema changes
cd frontend && npm run dev                                             # frontend dev server → :3000
cd frontend && npm run build                                           # frontend type-check + build
cd frontend && npm run lint                                            # frontend lint
cd testing && npx playwright test                                        # e2e tests (needs both dev servers running)
```

### Service URLs

<!-- Ports and credentials needed for verification tasks; not derivable from code or constitution -->
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000/api/v1/ · Health: http://localhost:8000/health/ · Admin: http://localhost:8000/admin/
- Auth: JWT Bearer (SimpleJWT is configured; the `/api/v1/auth/` login and refresh routes arrive with SS-US-01); send `Authorization: Bearer <access_token>`
- No seeded default credentials — create the first ADMIN via `python manage.py createsuperuser` (RUNBOOK §9); family accounts come from self-registration (UM-US-01) and invitations (MM-US-01) once built

### Key Conventions

<!-- High-frequency rules that affect almost every task but aren't prominent enough in the constitution -->
- One Django app per domain entity under `backend/` (SDS §2.1) — a new entity gets a new app, not a new module inside an existing one
- Feature/User Story IDs use the `{ABBR}-US-{NN}` convention (e.g. `WM-US-01`) — see constitution.md § User Story Conventions
- Backend integration tests live in each app's `tests.py`; Playwright coverage (e2e and API-level) lives under `testing/[feature-id]-[slug]/test_[abbr].spec.ts` (`[abbr]` = lowercase story prefix, e.g. `test_ss.spec.ts`; Quality Step), run via the Playwright runner at `testing/playwright.config.ts` (`cd testing && npm install && npx playwright test`) — requires the frontend/backend dev servers already running
- AIF-SDLC step skills (`.claude/skills/`): `/sdlc-init` once per feature, then `/sdlc-spec`, `/sdlc-design`, `/sdlc-quality`, `/sdlc-implement`, `/sdlc-deploy`, `/sdlc-verify` per story (`/sdlc` picks the next step, `/sdlc-status` shows progress); each runs on its own `feature/<us>-<step>-step` branch and never commits or merges
