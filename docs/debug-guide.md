# Debug Guide: Run and Debug FFM Locally

How to run the backend and frontend on your machine and pause one request on both sides of the network boundary: browser (Vite + React) → Vite dev proxy `/api` → FastAPI → PostgreSQL.

> Updated 2026-12-11 for the FFM stack (constitution § Technology Stack). Setup is the `/dev-setup` Claude Code skill; this guide keeps the one-click run and the login walkthrough. When something fails, ask Claude Code.

## 1. Set up (once per machine)

**Before you start:**
- Start **Docker Desktop**.
- Install **uv**, **Node.js** (24 LTS) and **VS Code** with the **Python** and **Python Debugger** extensions.
- On Windows, use **Git Bash** for the commands.

Then, in Claude Code at the repo root, run:

```
/dev-setup
```

It does the following ([`.claude/skills/dev-setup/SKILL.md`](../.claude/skills/dev-setup/SKILL.md)):
1. Installs the backend (`uv sync`) and frontend (`npm ci`) dependencies.
2. Fills `deploy/.env` from the project's own config contract (`backend/app/core/config.py`). It generates fresh passwords and keys, points every address at `localhost`, turns every feature gate off (AI features included), and repeats the backend's config check until it passes.
3. Fills `frontend/.env` (the Vite proxy target).
4. Starts PostgreSQL and Mailpit in Docker, checks the application database role, then runs the migrations.
5. Checks the VS Code debug configs in `.vscode/`.

It never prints a secret, never commits and never overwrites a value you already set. Rerun it any time: after a `git pull` that brings migrations, packages or new config keys.

**Then create the ADMIN yourself.** The command prints a password, so run it in your own terminal, not through Claude:

```bash
cd backend && uv run --no-sync python -m scripts.create_admin
```

Keep the printed password private. Running the command again resets it. You sign in with `PLATFORM_ADMIN_EMAIL` (`admin@ffm.local` unless you changed it). It also creates the Platform Family the ADMIN belongs to (SRS BR-32).

**Without Claude Code**, follow the steps in the skill file by hand. They are written as plain instructions.

**Local-only values.** Some keys may have no decided value yet; the skill gives them a value marked `# LOCAL ONLY` in `deploy/.env`. Those values are not decisions: never copy them to the QC host or into the repository.

**Two database roles.** The backend connects as `ffm_app`, which cannot bypass Row-Level Security; migrations run as the owner `ffm_owner` (constitution Technical Principle V). If you query the database as `ffm_owner` you see every Family's rows — the application never does.

## 2. Run

VS Code → **Run and Debug** → **Debug FE + BE together** → ▶ (or `F5`).

That one action starts PostgreSQL and Mailpit, the backend under the debugger, the Vite dev server and a debuggable Chrome on http://localhost:5173/login. After changing backend code, restart with `Ctrl+Shift+F5`: the debug run has no auto-reload (the reloader's child process is not followed by the debugger). Frontend changes reload by themselves. Emails land in Mailpit at http://localhost:8025.

Read the backend's output in the **TERMINAL** panel, in the terminal named after **BE: FastAPI (uvicorn :8000)** — the DEBUG CONSOLE shows only the selected session, usually Chrome's.

## 3. Walkthrough: one sign-in, paused on both sides

Login is **SS-US-01** ([spec](../specs/001-system-security/spec.md#ss-us-01-login-admin-parent-child)); the mechanism is SDS §9.1.4.

> **Status:** SS-US-01 has finished the Spec step; it is not built yet. The table shows where each layer goes under the constitution (AR-01..06, FE-08). When the Design step writes `specs/001-system-security/plan.md`, replace "expected" with the real names and link the plan here.

| Layer | File — function (expected) |
|---|---|
| Login screen | `frontend/src/pages/LoginPage.tsx` — the submit handler and its TanStack Query mutation |
| API client | `frontend/src/api/` — the generated client (`openapi-fetch`), `POST /api/v1/auth/login` |
| Token in the browser | the access token in memory (an auth context); the refresh token is an `HttpOnly` cookie that scripts cannot read (SDS §9.1.4) |
| Router (HTTP only) | `backend/app/auth/router.py` — `login()` |
| Sign-in rules | `backend/app/auth/service.py` — `login()`: verified email (AC-06), suspended Family (AC-07), password check |
| Password hashing | `backend/app/core/security.py` — Argon2id verify, with a dummy hash for an unknown email |
| Sessions and tokens | `backend/app/auth/service.py` — the session row per device and the refresh-token rotation (EC-04) |
| Family scope on later requests | `backend/app/core/` — the current-User dependency that decodes the access token and runs `SET LOCAL app.family_id` (SDS §9.1.3) |
| Tables | `users`, `members`, `families`, the session table |

**Set the breakpoints:**
1. **Frontend**, in the login submit handler, on the line that calls the login mutation. An empty field never gets there: the form stops it first, so no sign-in is attempted (EC-01).
2. **Backend**, in the auth service's `login()`, at:
   - the email normalisation (trim + lower-case; EC-02 — the password is **not** trimmed, EC-03);
   - the password check: exactly one Argon2id check on every path, against a dummy hash for an unknown email, so the response time doesn't reveal which emails exist (AC-05);
   - each rejection: unverified email (AC-06), suspended Family (AC-07), wrong password or unknown email (AC-04, AC-05 — the same error for both);
   - the session row insert, whose ID goes into the access token.

**Then sign in once:**
1. VS Code stops in the **frontend** first, before anything is sent. Step into the generated client: it posts `/api/v1/auth/login` to the **same origin** — no `Authorization` header yet.
2. **Continue.** Vite proxies the request to `:8000`, and VS Code stops in the **backend**. The browser is still waiting, blocked on that very line.
3. **Continue.** In DevTools → Network, the `login` response body holds the access token, and its `Set-Cookie` header the refresh cookie (`HttpOnly`; `Secure` is off on `localhost` only — `AUTH_COOKIE_SECURE=false`). DevTools → Application → Cookies shows the cookie, but page scripts cannot read it.
4. **The next request** carries `Authorization: Bearer <access>`. A breakpoint in the current-User dependency shows the token being checked and the Family being set for Row-Level Security.

**What the database recorded:**

```bash
docker compose -f deploy/docker-compose.yml exec db psql -U ffm_owner -d ffm -c \
  "SELECT id, email, email_verified_at FROM users ORDER BY created_at DESC LIMIT 5;"
```

Use the session table's name from the plan to see the session row per device: sign in from a second browser and you get a second row (EC-04).

**The failure paths:**
- Keep the breakpoint on the password check and submit a wrong password: the check returns `False`, and the response is `401` with the same error code as an unknown email (AC-04, AC-05).
- `  ADMIN@FFM.local  ` signs in (EC-02); ` Secret123 ` with spaces does not (EC-03); a password with Vietnamese diacritics works (EC-07).
- Repeated failures don't lock the account in this release (EC-08), but the endpoint is rate-limited (`429`).

**See Row-Level Security work:** in `psql` as the application role, rows of other Families are invisible even without a `WHERE`:

```bash
docker compose -f deploy/docker-compose.yml exec db psql -U ffm_app -d ffm -c \
  "SET app.family_id = '00000000-0000-0000-0000-000000000000'; SELECT count(*) FROM wallets;"
```

(`0` rows for a Family that doesn't exist; available once a Family-owned table such as `wallets` exists.)

## 4. Troubleshooting

| Symptom | Cause and fix |
|---|---|
| Chrome opens on "This site can't be reached" | The Vite task didn't start or isn't ready. Check the **FE: vite dev server** terminal. Port 5173 in use → `netstat -ano \| findstr :5173` |
| The backend stops at start with a settings error | A key in `deploy/.env` is missing or invalid. Rerun `/dev-setup`; it names the key without printing values |
| Breakpoints in backend code are grey (unbound) | VS Code is using another Python. Run **Python: Select Interpreter** → `backend\.venv\Scripts\python.exe`, and start VS Code from a shell with no venv active |
| `connection refused` to PostgreSQL | The `db` container isn't running: `docker compose -f deploy/docker-compose.yml ps`; start Docker Desktop |
| `password authentication failed` | The database volume was created with other passwords than `deploy/.env` holds. Ask before recreating the volume — it deletes your local data |
| A query returns no rows that you know exist | Row-Level Security: the request's Family isn't set, or you are looking with the application role. That is the isolation working — check the current-User dependency |
| Login succeeds but the next refresh fails | The refresh cookie wasn't stored: `AUTH_COOKIE_SECURE` must be `false` on `localhost`, and the app must be opened on `localhost:5173`, not `127.0.0.1` |
