---
name: "dev-setup"
description: "Set up or repair a developer machine to run and debug FFM locally: install the backend (uv) and frontend (npm) dependencies, fill deploy/.env and frontend/.env from the project's own config contract, start PostgreSQL and Mailpit in Docker, migrate, check the VS Code debug configs, and print how to run the backend and frontend in debug mode. Safe to rerun: it keeps existing values and only fills what is missing."
argument-hint: "[db_port=5432]"
user-invocable: true
disable-model-invocation: false
---

## User Input

```text
$ARGUMENTS
```

## Outline

Sets up the **FastAPI backend + React (Vite) frontend + PostgreSQL** stack of [`docs/debug-guide.md`](../../../docs/debug-guide.md) on this machine. All paths are relative to the repo root. Use bash (Git Bash on Windows). This skill never commits and never touches the home-LAN QC host (`RUNBOOK.md`).

**Hard rules — stop rather than break one:**
- **Never print a secret or a password.** That covers `deploy/.env` values, generated keys and database passwords, and any `DATABASE_URL`. When a command's output could contain one (for example a pydantic error with `input_value=`), mask it before showing it.
- **Never commit or stage** `deploy/.env` or `frontend/.env`. Both are git-ignored.
- **Never overwrite an existing value** in `deploy/.env` or `frontend/.env`. Fill only keys that are missing or empty. If an existing value is rejected by the config check, show the key and the reason, and ask before changing it.
- **Never set a provider credential** (`AI_API_KEY`, a real SMTP password). The user sets those themselves; until then the feature gates stay `false`.
- **Never run `scripts.create_admin` yourself.** It prints a password, which must not land in the conversation. The user runs it in their own terminal (step 7).
- **Never delete the database container or its volume.** The developer's data is in it.

Argument: `db_port` defaults to `5432`.

### 0. Check the scaffold

The FFM stack (constitution § Technology Stack) must be in place: `backend/pyproject.toml`, `backend/app/core/config.py`, `deploy/docker-compose.yml`, `deploy/.env.example` and `frontend/package.json` with a `vite` dependency.

If `backend/manage.py` exists or any of those files is missing → STOP: "This repository still holds the PFM Django/Next.js scaffold (constitution § Transition from the PFM Scaffold). The FFM backend and frontend are created by SS-US-01's Implement step; run `/dev-setup` again after that."

### 1. Check the tools

Run `docker info`, `uv --version`, `node --version` and `npm --version`.
- Docker is not running → STOP: "Start Docker Desktop, then run `/dev-setup` again."
- uv or Node is missing → STOP and name what to install (README § Prerequisites). Node must be 24 LTS or newer.
- Remind the user that VS Code needs the **Python** and **Python Debugger** extensions; the Chrome debugger is built in.

### 2. Install the dependencies

- `cd backend && uv sync`. uv installs Python 3.12 itself if it is missing.
- If uv fails with a TLS certificate error, rerun the same command with `--native-tls`.
- If `VIRTUAL_ENV` points at another project, run uv with `VIRTUAL_ENV` unset.
- On Windows, Python's `zoneinfo` has no time-zone database, so every IANA time zone (e.g. `Asia/Ho_Chi_Minh`) is rejected. If `tzdata` is not in `backend/pyproject.toml`, run `uv pip install tzdata` after **every** `uv sync` (which removes it again) and suggest adding it as a backend dependency.
- `cd frontend && npm ci`, only when `frontend/node_modules` is missing or older than `frontend/package-lock.json`.

### 3. Fill `deploy/.env`

Run the fill script. It prints key names only, grouped by where each value came from:

```bash
python -I .claude/skills/dev-setup/scripts/fill_env.py . <db_port>
```

The script copies `deploy/.env.example` when `deploy/.env` is missing. It then fills every empty key by the table below. A line such as `KEY=   # comment` counts as empty.
- **Existing file:** a value already set is never changed.
- **File created in this run:** the table's local values replace the example's Compose addresses (`SMTP_HOST=mailpit`, `@db:5432`). A backend on the host cannot reach them.

The script cannot know the keys nobody has decided yet. Run the config check below. For each key it still names, read the key's type and checks in `backend/app/core/config.py` (`Settings`) and the key's comment in `.env.example`, choose a local-only value, then rerun the script with it as a `KEY=VALUE` argument. Those lines get the `LOCAL ONLY` comment. Never write these values yourself with `echo` or `sed`, which can print them.

What the script fills:

| Keys | Value |
|---|---|
| `POSTGRES_DB`, `POSTGRES_USER`, `APP_DB_USER` | `ffm`, `ffm_owner` (owns the tables, runs migrations), `ffm_app` (the backend's role, without `BYPASSRLS` — constitution Technical Principle V) |
| `POSTGRES_PASSWORD`, `APP_DB_PASSWORD` | Generate `secrets.token_hex(16)`, one per role |
| `DATABASE_URL` | `postgresql+asyncpg://ffm_app:<APP_DB_PASSWORD>@localhost:<db_port>/ffm` |
| `MIGRATION_DATABASE_URL` | `postgresql+asyncpg://ffm_owner:<POSTGRES_PASSWORD>@localhost:<db_port>/ffm` |
| `POSTGRES_PORT` | `<db_port>` |
| Every signing or secret key: `*_SIGNING_KEY`, `*_SECRET_KEY` | Generate `secrets.token_hex(32)`, a different one per key. Never reuse a value from another environment |
| `SMTP_HOST`, `SMTP_PORT`, `EMAIL_FROM` | `localhost`, `1025` (Mailpit), `"FFM <no-reply@ffm.local>"` |
| `APP_PUBLIC_URL` | `http://localhost:5173` (links in emails) |
| `AUTH_COOKIE_SECURE` | `false` — `localhost` is plain HTTP; `true` everywhere else (SDS §9.1.4) |
| `ENVIRONMENT`, `LOG_LEVEL` | `local`, `DEBUG` |
| Every feature gate: `*_ENABLED` | `false` |
| `PLATFORM_FAMILY_NAME`, `PLATFORM_ADMIN_EMAIL` | `"FFM Platform"`, `admin@ffm.local` (synthetic; SRS BR-32) |
| Any key still empty that `Settings` requires | Not filled by the script. You pass a **local-only** value as `KEY=VALUE`, chosen to pass the checks in `config.py` and the key's comment. Its line gets ` # LOCAL ONLY — not a decision, never copy to the QC host or production` |

**Quote every value that contains a space**, or `. deploy/.env` stops on it.

**Check until clean.** The file is read three ways: by `pydantic-settings` (`env_file`), by bash (`. deploy/.env`) for terminal commands, and by the VS Code Python extension's `envFile` for the debugger. The extension does not strip a trailing `# comment`, and an apostrophe in a comment swallows the following lines. The script therefore moves every comment to its own line, and the check reads the file **literally, as the debugger does**. Repeat this, fixing every key it names, until it prints `CONFIG OK`:

```bash
cd backend && uv run --no-sync python -c "
import os, re, pathlib
for l in pathlib.Path('../deploy/.env').read_text(encoding='utf-8').splitlines():
    m = re.match(r'^([A-Z][A-Z0-9_]*)=(.*)$', l)
    if m:
        v = m.group(2).strip()
        os.environ[m.group(1)] = v[1:-1] if len(v) > 1 and v[0] == v[-1] == '\"' else v
from app.core.config import get_settings; get_settings(); print('CONFIG OK')"
```

Mask `input_value=` in any error before showing it.

### 4. Fill `frontend/.env`

If `frontend/.env` is missing, copy `frontend/.env.example` to it. Then fill only empty keys:
- `VITE_API_PROXY_TARGET=http://localhost:8000` — the Vite dev server forwards `/api` there, so the browser sees one origin (constitution FE-08, SDS §9.1.7).

### 5. Start PostgreSQL and Mailpit

```bash
docker compose -f deploy/docker-compose.yml --env-file deploy/.env up -d db mailpit
```

Then wait until `docker compose -f deploy/docker-compose.yml exec db pg_isready -U ffm_owner -d ffm` succeeds.

- The Compose init script (`deploy/db/init/`) creates the `APP_DB_USER` role on the **first** start of an empty volume. Check that it exists: `docker compose -f deploy/docker-compose.yml exec db psql -U ffm_owner -d ffm -tAc "SELECT rolbypassrls FROM pg_roles WHERE rolname = 'ffm_app'"` must print `f`. No row → the volume existed before the role was introduced: tell the user, and do not delete the volume; they decide whether to recreate it.
- Port already taken → STOP. Name the process holding it (`netstat -ano | findstr :<db_port>` on Windows) and tell the user to rerun with another `db_port`. Never kill it.
- The database already existed with another password → the URLs in `deploy/.env` no longer match it. Tell the user; do not change the database.

### 6. Migrate

```bash
cd backend && uv run --no-sync alembic upgrade head
```

Alembic connects with `MIGRATION_DATABASE_URL` (the owner role). A red migration is reported with its error, never edited or skipped. Then run `uv run --no-sync alembic check`; pending model changes are reported, not generated — generating migrations is the Implement step's job.

### 7. ADMIN account (the user runs this)

Check whether the Platform ADMIN already exists:

```bash
docker compose -f deploy/docker-compose.yml exec db psql -U ffm_owner -d ffm -tAc "SELECT count(*) FROM users WHERE email = '<PLATFORM_ADMIN_EMAIL>'"
```

If the count is `0`, tell the user to run the following in their own Git Bash, from the repo root, and keep the printed password private. It creates the Platform Family, its Member and the ADMIN User (SRS BR-32). Rerunning it later resets the password.

```bash
cd backend && uv run --no-sync python -m scripts.create_admin
```

### 8. VS Code debug configs

`.vscode/launch.json` and `.vscode/tasks.json` are committed to the repo. Create either only if it does not exist; otherwise check that it has the entries below and report any that are missing, without rewriting the file.

On Windows, `python` is `${workspaceFolder}/backend/.venv/Scripts/python.exe`. Elsewhere it is `${workspaceFolder}/backend/.venv/bin/python`.

`launch.json`:
- **BE: FastAPI (uvicorn :8000)** — `debugpy`, `"module": "uvicorn"`, `"args": ["app.main:app", "--port", "8000"]`, `cwd` `backend`, `envFile` `${workspaceFolder}/deploy/.env`, `"justMyCode": false`. No `--reload`: the reloader starts a child process, which the debugger does not follow.
- **FE: Chrome against localhost:5173** — `chrome`, `url` `http://localhost:5173/login`, `webRoot` `${workspaceFolder}/frontend`, `"preLaunchTask": "FE: vite dev server"`. Without the task, Chrome opens on a dead `localhost:5173`.
- The compound **Debug FE + BE together** with both configurations and `"preLaunchTask": "DB: start PostgreSQL and Mailpit"`.

`tasks.json`:
- **DB: start PostgreSQL and Mailpit** — `docker compose -f deploy/docker-compose.yml --env-file deploy/.env up -d db mailpit`.
- **FE: vite dev server** — `npm run dev` in `frontend/`, a background task. A VS Code problem matcher is valid only with `beginsPattern`/`endsPattern` and a pattern that has `file` and `message` groups; otherwise VS Code never knows Vite is ready. The patterns are plain text because Vite's banner is wrapped in colour codes: `VITE` and its version are split by an escape sequence.

```jsonc
"problemMatcher": {
  "owner": "vite",
  "pattern": { "regexp": "^__never_matches__(.*)$", "file": 1, "message": 1 },
  "background": { "activeBegins": true, "beginsPattern": "> vite", "endsPattern": "ready in" }
}
```

VS Code must use `backend/.venv` for the backend. If VS Code was started from a shell with another venv active, the debugger can start the backend with that venv's Python despite the `python` path in `launch.json`. Tell the user to run **Python: Select Interpreter** → `backend/.venv/Scripts/python.exe` (`bin/python` elsewhere), and to start VS Code from the Start menu or a shell with no venv active.

### 9. Report

Print a status table with one row per step (done, skipped or needs the user), then these commands:

```
Run in debug mode
  1. VS Code:   Run and Debug → "Debug FE + BE together" → ▶
                (starts PostgreSQL and Mailpit, the backend under the debugger,
                 the Vite dev server and a debuggable Chrome)
  2. Check:     curl http://localhost:8000/health
  Sign in as <PLATFORM_ADMIN_EMAIL> with the password from create_admin.

Run without the debugger
  docker compose -f deploy/docker-compose.yml --env-file deploy/.env up -d db mailpit
  cd backend && uv run uvicorn app.main:app --reload --port 8000
  cd frontend && npm run dev

Emails: http://localhost:8025 (Mailpit)
After a git pull with new migrations or packages: rerun /dev-setup (or steps 2 and 6).
```

List every key that got a **LOCAL ONLY** value, so the user knows which values are not decisions. Give the key names only, never their values.
