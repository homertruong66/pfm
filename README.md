# Family Finance Management (FFM)

A multi-tenant web app for families — each Family is a Tenant, and an Individual is a one-Member Family — built with a **FastAPI** backend, **PostgreSQL**, and a **React** frontend installable on phones as a PWA. Vietnamese and English.

> **Transition:** `backend/` and `frontend/` still hold the scaffold of the earlier PFM product (Django, Next.js). It is replaced by the stack below when SS-US-01 (Login) is implemented ([constitution § Transition from the PFM Scaffold](.specify/memory/constitution.md#transition-from-the-pfm-scaffold)). The commands below describe the target stack.

---

## Prerequisites

| Tool | Version | Install |
|------|---------|---------|
| Docker Desktop | current | [docker.com](https://www.docker.com/products/docker-desktop) — runs PostgreSQL and Mailpit |
| uv | current | [docs.astral.sh/uv](https://docs.astral.sh/uv/) — installs Python 3.12 and the backend packages |
| Node.js | 24 LTS | [nodejs.org](https://nodejs.org) |
| VS Code | current | with the **Python** and **Python Debugger** extensions, for debugging |

On Windows, use **Git Bash** for the commands below.

---

## Project Structure

```
ffm/
├── backend/    # FastAPI · Pydantic · SQLAlchemy 2 (async) · Alembic — app/<package> per Aggregate Root
├── frontend/   # React · TypeScript · Vite PWA · TanStack Query · Tailwind CSS
├── deploy/     # docker-compose.yml (PostgreSQL, Mailpit; full stack + Caddy on QC/production), .env.example
├── specs/      # per-feature spec.md, plan.md, test_cases.md, tasks.md, checklists/
├── testing/    # Playwright UI (e2e) and API-level tests + per-story verification reports
├── docs/       # supporting docs (debug guide, onboarding, …)
├── ui/         # wireframes
└── .specify/   # spec-kit templates and the project constitution (memory/constitution.md)
```

**How the project is built:** spec-driven, in six AIF-SDLC steps (Spec → Design → Quality → Implementation → Deployment → Verification) — see [aif-sdlc.md](aif-sdlc.md) and the `/sdlc-*` skills in `.claude/skills/`. The rules live in [`.specify/memory/constitution.md`](.specify/memory/constitution.md), the requirements in [SRS.md](SRS.md) and the design in [SDS.md](SDS.md) (technology decisions in SDS §9); [CLAUDE.md](CLAUDE.md) tells Claude Code which to read when. [RUNBOOK.md](RUNBOOK.md) covers setup, the home-LAN QC host, and deployment.

---

## Quick Start

The fastest way is the Claude Code skill, which installs everything, fills the configuration, starts the database, migrates, and sets up the VS Code debugger:

```
/dev-setup
```

Then see [docs/debug-guide.md](docs/debug-guide.md). By hand:

```bash
# 1. Configuration: copy the example and fill the empty values (secrets, database passwords)
cp deploy/.env.example deploy/.env

# 2. PostgreSQL (:5432) and Mailpit (:8025)
docker compose -f deploy/docker-compose.yml up -d db mailpit

# 3. Backend → http://localhost:8000
cd backend
uv sync
uv run alembic upgrade head
uv run uvicorn app.main:app --reload --port 8000

# 4. Frontend → http://localhost:5173 (in a second terminal; proxies /api to the backend)
cd frontend
npm ci
npm run dev
```

> **No default login exists.** Create the Platform Family and its ADMIN yourself — the command prints a password, so run it in your own terminal and keep the password private:
> ```bash
> cd backend && uv run python -m scripts.create_admin
> ```
> Family accounts come from self-registration (UM-US-01) and invitations (MM-US-01) once they are built.

---

## Troubleshooting First-Time Setup

| Symptom | Likely cause | Fix |
|---------|-------------|-----|
| `docker compose` fails with "cannot connect to the Docker daemon" | Docker Desktop is not running | Start Docker Desktop and retry |
| Port 5432 is already in use | A local PostgreSQL is installed | Stop it, or change the published port in `deploy/.env` and `DATABASE_URL` |
| `uv sync` fails with a certificate error | A proxy or antivirus intercepts TLS | Rerun with `uv sync --native-tls` |
| The backend stops at start with a settings error | A key in `deploy/.env` is missing or invalid | The error names the key; compare with `deploy/.env.example` |
| Frontend loads but API calls fail | The backend isn't running on port 8000 | Start it; the Vite proxy forwards `/api` to `localhost:8000` |

---

## API

All business endpoints are under `/api/v1/`, documented by FastAPI's generated OpenAPI document (dev only: http://localhost:8000/docs) and in SDS §6. The frontend's API client is generated from it (`npm run api:generate`).

Authenticated requests send the short-lived access token from login:
```
Authorization: Bearer <access_token>
```
The refresh token is an `HttpOnly` cookie used by `POST /api/v1/auth/refresh` (SDS §9.1.4).

---

## Useful Commands

### Backend

```bash
cd backend
uv run pytest                                   # tests, against a real PostgreSQL test database
uv run ruff check . && uv run ruff format .     # lint and format
uv run alembic revision --autogenerate -m "…"   # new migration — review it and add RLS policies by hand
uv run alembic upgrade head                     # apply migrations
```

### Frontend

```bash
cd frontend
npm run api:generate    # regenerate the typed API client from the backend's OpenAPI document
npm run typecheck       # TypeScript
npm run lint            # ESLint
npm run build           # production build (PWA)
```

### End-to-end tests (Playwright)

```bash
# needs both dev servers running and an existing ADMIN account
cd testing && npm install && npx playwright install chromium
E2E_ADMIN_EMAIL=<admin email> E2E_ADMIN_PASSWORD=<admin password> npx playwright test
```
