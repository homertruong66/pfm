---
name: "sdlc-deploy"
description: "Run Step 5 (Deployment, SE) of the PFM AIF-SDLC: run the regression checks, migrate, and (re)start the backend and frontend on the home-LAN host per RUNBOOK.md, then health-check them for QC."
argument-hint: "WM-US-01 [host_ip=192.168.1.20]"
user-invocable: true
disable-model-invocation: false
---

## User Input

```text
$ARGUMENTS
```

## Outline

Overview: `aif-sdlc.md` § Step 5. FFM's QC environment is a **single-machine home-LAN deployment** (`RUNBOOK.md`): the whole stack runs in Docker Compose on this host, behind Caddy on `https://<HOST_IP>`; no remote Test Environment, no SSH. "Deploying" means running the checks, rebuilding the images, migrating the database and restarting the stack. This skill never commits and never prints a value from `deploy/.env`.

1. **Parse args:** `US_ID`; optional `host_ip` override.

2. **Load context:** find the `specs/*/sdlc.yaml` whose `stories` map has `US_ID`; extract `FEATURE_FOLDER`, `TEST_ENV_URL`, `API_URL`, `HOST_IP` (the argument overrides `sdlc.yaml`; if both are empty, deploy for `localhost` and say the run is local, not LAN). None → STOP: "Run `/sdlc-init` first."

3. **Pre-flight** (the constitution is not auto-loaded: skim `.specify/memory/constitution.md` § Development Workflow and § Security Requirements for the deploy rules — tests/lint/build must pass, secrets only in the host's `deploy/.env`, HTTPS only):
   - `{FEATURE_FOLDER}/spec.md` and `plan.md` exist and mention `{US_ID}`.
   - The Implementation Step branch for `{US_ID}` is **merged into `develop`**: `git branch --merged develop --list "feature/{us-lower}-implementation-step"` (or the merge commit in `git log develop --merges --grep "{us-lower}-implementation-step"`). Not merged → STOP: "Merge the Implementation branch into `develop` first."
   - `git status --porcelain` is empty (never stash or discard for the user) and the working tree is on `develop`, up to date (`git pull --ff-only origin develop` if online; a failed fast-forward → STOP). Record the commit to deploy (`git rev-parse --short HEAD`) and confirm `git log` contains the Implementation merge; if `develop` moved since, say so — the deploy is of `develop` as it stands.
   - `cd backend && uv run alembic heads` shows exactly **one** head. More than one → STOP: two stories branched from the same revision and the later one must re-point its `down_revision`.
   - Every key in `deploy/.env.example` is present in the host's `deploy/.env` — compare **key names only**, never print values. A new required setting is missing → STOP and ask the user for its value (the product owner's decision); never add an invented default — the backend must fail fast rather than run on one.
   - `docker info` succeeds and `deploy/.env` exists on the host (RUNBOOK §4). Missing → STOP and point to RUNBOOK §4; never create it with secrets yourself.

4. **Run the regression checks** (all must pass before anything is restarted):
   ```
   cd backend && uv run ruff check . && uv run pytest
   cd backend && uv run alembic check          # no model change without a migration
   cd frontend && npm run lint && npm run typecheck && npm run build
   ```

5. **Build and migrate** — `docker compose -f deploy/docker-compose.yml --env-file deploy/.env --profile full build`. Then ask the user before migrating: it changes the QC database every tester uses (`RUNBOOK.md` §6). Suggest a backup first (RUNBOOK §10). If they agree: `docker compose -f deploy/docker-compose.yml --env-file deploy/.env --profile full run --rm backend alembic upgrade head`. If a User-facing story needs the Platform ADMIN and it does not exist yet, tell the user to run `docker compose -f deploy/docker-compose.yml --env-file deploy/.env --profile full run --rm backend python -m scripts.create_admin` **in their own terminal** — it prints a password (RUNBOOK §9); never run it yourself.

6. **Restart the stack** (`RUNBOOK.md` §7): `docker compose -f deploy/docker-compose.yml --env-file deploy/.env --profile full up -d`, then `docker compose -f deploy/docker-compose.yml ps` — every service must be running (not restarting). Testers are disconnected for a moment; if a test session is known to be in progress, ask first.
   `APP_PUBLIC_URL` and `SITE_ADDRESS` in the host's `deploy/.env` must match `HOST_IP` (`RUNBOOK.md` §4); check only the key names and whether they contain `HOST_IP` (e.g. `grep -c "{HOST_IP}" deploy/.env`), never print the file. If they do not match, say what to change — do not edit them silently.

7. **Health checks:**
   ```
   curl -sk https://{HOST}/health                                   # expect {"status": "OK"}
   curl -sk -o /dev/null -w "%{http_code}\n" https://{HOST}/        # expect 200 (the PWA shell)
   curl -sk -o /dev/null -w "%{http_code}\n" https://{HOST}/api/v1/auth/login -X POST -H "Content-Type: application/json" -d "{}"   # expect 422, not a connection error
   ```
   `{HOST}` = `HOST_IP` or `localhost`. Never run `docker compose down -v` (it deletes the QC database). If a check fails, show `docker compose -f deploy/docker-compose.yml logs --tail 50 <service>` (mask anything that looks like a secret) and STOP — the step is not complete.

7a. **Happy-case smoke check — this story's main flow only.** The point is to see that what was just deployed works at all, not to test the story (that is Step 6):
   - From `{FEATURE_FOLDER}/test_cases.md` take this story's `Severity: Critical` TCs that are automated in `{TESTING_FOLDER}/*.spec.ts` — the happy path of each main AC, usually one to three. No error paths, edge cases or permission matrices.
   - Run only those, once: `cd testing && BASE_URL=https://{HOST} npx playwright test {TESTING_FOLDER basename}/ --project=chromium -g "TC-NN:|TC-NN:"` (credentials from environment variables, never typed into a saved command).
   - A failing happy-case TC is a deploy or configuration problem until shown otherwise → STOP, report it with the log tail; do not edit the test.
   - Nothing runnable yet (e.g. the story has no UI) → say so, name the one request you checked instead, and leave the real check to Step 6. Never invent a TC to fill the gap.
   - Record the TC IDs and pass/fail count, and that the rest of the suite was deliberately not run.

8. **Review gate:** go through [`aif-review-checklist.md` § Step 5](../../../aif-review-checklist.md#step-5--deployment-step--se-reviews) item by item. Show the checked list, the test/lint/build results, the migration result, the health checks and the smoke-check result, and ask the user to review. If the run was local (no `HOST_IP`) say so plainly — Verification then records `localhost`, a deviation from the LAN requirement, in its report.

9. **Report:** deployment status, any failed check, the commit that is running (`git rev-parse --short HEAD`), the App URL for QC, and:
   ```
   /sdlc-verify {US_ID}
   ```
