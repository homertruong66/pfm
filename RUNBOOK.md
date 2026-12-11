# FFM Runbook — Home-LAN Development and QC Environment

FFM is an internet-hosted, multi-tenant service: many unrelated Families share one deployment, and each Family sees only its own data (SRS §1.3.1, BR-24). This runbook covers the **home-LAN environment** used for development and QC (SRS §8; `/sdlc-deploy`, `/sdlc-verify`): one machine on the local network runs the whole stack in Docker Compose, and testers reach it from their own phones and laptops over the Wi-Fi, signing in as the platform **ADMIN** or as **PARENT**/**CHILD** Members of test Families.

It is for the developer/QC person who sets up and runs that machine. A developer's own machine is set up with `/dev-setup` instead ([docs/debug-guide.md](docs/debug-guide.md)). The internet production deployment is not covered yet — see [§12](#12-production-deployment-pending).

> **Transition:** the files this runbook relies on — `deploy/docker-compose.yml`, `deploy/.env.example`, `deploy/Caddyfile`, the backend image, and `backend/scripts/create_admin.py` — are created with SS-US-01 (constitution § Transition from the PFM Scaffold). Until then the repository holds the PFM Django/Next.js scaffold, which this runbook no longer describes.

---

## 1. Prerequisites

| Tool | Version | Install |
|------|---------|---------|
| Docker Desktop (or Docker Engine + Compose plugin) | current | [docker.com](https://www.docker.com/products/docker-desktop) |
| Git | current | to pull the repository |

Python, uv and Node.js are **not** needed on the QC host: the images build everything.

The host machine and every tester's device must be on the **same Wi-Fi/LAN**.

---

## 2. Deployment Model (LAN Overview)

The development/QC environment is a single-machine, home-LAN system — there is no internet-facing server, no public domain name, and no cloud account. One machine on the local network runs every container; every other device reaches it over the LAN by its private IP address, through **one HTTPS origin**.

```
                     ┌─────────────────────────────────────────┐
                     │         Home Wi-Fi Router / Switch        │
                     │  (Local Area Network, e.g. 192.168.1.0/24)│
                     └───────────────────┬─────────────────────┘
                                         │  Wi-Fi / Ethernet — LAN only,
                                         │  no internet connection required
        ┌────────────────────────────────┼────────────────────────────────┐
        │                                │                                │
┌───────▼────────┐              ┌────────▼────────┐              ┌────────▼────────┐
│ Tester Phone   │              │  Tester Laptop  │              │  QC PC          │
│ PARENT, Fam A  │              │  CHILD, Fam A   │              │  ADMIN          │
│  Browser / PWA │              │  Web Browser    │              │  Web Browser    │
└───────┬────────┘              └────────┬────────┘              └────────┬────────┘
        │                                │                                │
        │        HTTPS  https://<HOST_IP>/          (app + /api on one origin)
        │        HTTP   http://<HOST_IP>:8025/      (Mailpit — test emails)
        └────────────────────────────────┼────────────────────────────────┘
                                         │
                                         ▼
                ┌───────────────────────────────────────────────┐
                │   Host Machine — LAN IP: <HOST_IP> — Docker     │
                │                                                   │
                │   ┌───────────────────────────────────────────┐  │
                │   │ web — Caddy :443 (internal CA certificate)   │  │
                │   │  /        → frontend build (React PWA)       │  │
                │   │  /api/*, /health → backend:8000              │  │
                │   └──────────────────────┬────────────────────┘  │
                │   ┌──────────────────────▼────────────────────┐  │
                │   │ backend — FastAPI (uvicorn)                 │  │
                │   └───────┬───────────────────────────┬───────┘  │
                │   ┌───────▼─────────────┐   ┌─────────▼────────┐  │
                │   │ db — PostgreSQL 16   │   │ mailpit — SMTP    │  │
                │   │ (RLS; volume ffm-db) │   │ + web UI :8025    │  │
                │   └─────────────────────┘   └──────────────────┘  │
                └───────────────────────────────────────────────┘
```

Key teaching points this diagram illustrates:

- **LAN, not internet** — every arrow stays inside the router/switch; there's no public domain, no public IP, and no internet dependency. (Production FFM is internet-hosted — a different environment, §12.)
- **Private IP addressing** — `<HOST_IP>` is the host machine's address on the LAN's private range (e.g. `192.168.1.50`); each client device also has its own LAN IP assigned by the router (DHCP).
- **One origin, a reverse proxy** — browsers talk only to Caddy on `https://<HOST_IP>`. Caddy serves the frontend files and forwards `/api` and `/health` to the backend container, so there is no cross-origin traffic and no CORS configuration (SDS §9.1.7).
- **Why HTTPS even on a LAN** — the refresh token is a `Secure` cookie (SDS §9.1.4) and the PWA's service worker needs a secure origin; browsers refuse both over plain `http://<HOST_IP>`. Caddy signs the certificate with its own local certificate authority, which each test device trusts once (§5).
- **Containers, not processes** — each service runs in its own container; only Caddy (443) and Mailpit's web UI (8025) are published to the LAN. PostgreSQL and the backend are reachable only inside Docker's network.
- **Single point of failure** — everything lives on one machine: if it sleeps or loses power, the app goes down for every tester at once (see Troubleshooting).

---

## 3. Find the host machine's LAN IP

On the machine that will run FFM (Windows):

```powershell
ipconfig
```

Note the **IPv4 Address** under your active adapter (e.g. `192.168.1.50`). This is the address testers will use to reach the app — it's referred to as `<HOST_IP>` below.

> The LAN IP can change if the router reassigns it (DHCP). If testers lose access after a router reboot, re-run `ipconfig` and check whether `<HOST_IP>` changed; for a more permanent setup, reserve a static IP for this machine in your router's DHCP settings.

---

## 4. Configure `deploy/.env` for the LAN

```bash
cp deploy/.env.example deploy/.env
```

Fill every empty key; `deploy/.env.example` documents each one. On the QC host in particular:
- **Passwords and keys** (`POSTGRES_PASSWORD`, `APP_DB_PASSWORD`, `*_SIGNING_KEY`): generate fresh values, e.g. `python -c "import secrets; print(secrets.token_hex(32))"`. Never reuse a developer machine's values.
- **Addresses:** keep the Compose service names from the example (`@db:5432` in the database URLs, `SMTP_HOST=mailpit`).
- `APP_PUBLIC_URL=https://<HOST_IP>` — used in links inside emails (verification, invitations).
- `SITE_ADDRESS=<HOST_IP>` — the address Caddy issues its certificate for.
- `AUTH_COOKIE_SECURE=true`, `ENVIRONMENT=qc`, `LOG_LEVEL=INFO`.
- AI features stay off (`*_ENABLED=false`) unless an AI provider key is set (SDS §9.1.5).

`deploy/.env` holds secrets: it is git-ignored and never leaves the host.

---

## 5. HTTPS on the LAN: trust Caddy's local certificate authority

Caddy creates a local certificate authority the first time the stack starts (§7). Each test device must trust its root certificate **once**, or browsers show a certificate warning, refuse the `Secure` cookie, and cannot install the PWA.

1. After the first start, copy the root certificate out of the container:
   ```bash
   docker compose -f deploy/docker-compose.yml cp web:/data/caddy/pki/authorities/local/root.crt ./ffm-lan-root.crt
   ```
2. Install `ffm-lan-root.crt` as a trusted root on each test device:
   - **Windows:** double-click → Install Certificate → Local Machine → *Trusted Root Certification Authorities*.
   - **Android:** Settings → Security → Encryption & credentials → Install a certificate → CA certificate.
   - **iOS:** open the file (AirDrop/email) → install the profile → Settings → General → About → Certificate Trust Settings → enable full trust.
3. Open `https://<HOST_IP>` — it should load without a warning.

The root certificate stays valid while the `web` container's data volume is kept. It only proves identity on this LAN; never install it on devices outside the test group.

---

## 6. First-time setup

```bash
git pull
docker compose -f deploy/docker-compose.yml --env-file deploy/.env --profile full build
docker compose -f deploy/docker-compose.yml --env-file deploy/.env up -d db
docker compose -f deploy/docker-compose.yml --env-file deploy/.env --profile full run --rm backend alembic upgrade head
```

The database's init script creates the application role (`APP_DB_USER`, no `BYPASSRLS`) on the first start of an empty volume; the migrations create the tables and their Row-Level Security policies with the owner role (constitution Technical Principle V).

---

## 7. Run the stack

```bash
docker compose -f deploy/docker-compose.yml --env-file deploy/.env --profile full up -d
docker compose -f deploy/docker-compose.yml ps
curl -k https://<HOST_IP>/health      # backend health, through Caddy
```

Testers can now open `https://<HOST_IP>` from any device on the LAN, and install the app from the browser menu (*Add to Home screen* / *Install app*). Test emails arrive in Mailpit at `http://<HOST_IP>:8025`.

**Deploying a new build** (what `/sdlc-deploy` does): `git pull`, rebuild with `--profile full build`, run the migrations (§6, last command), then `--profile full up -d`. Containers restart with the new images; the database volume is kept.

> The containers keep running after you close the terminal, and restart with Docker after a reboot. Letting the host machine sleep still takes the app down for everyone.

---

## 8. Windows Firewall

Docker Desktop asks for network access on first start — choose **Allow** for **Private networks**. If devices still can't connect, confirm inbound rules exist for ports `443` and `8025` (Windows Defender Firewall → Advanced Settings → Inbound Rules).

---

## 9. First-time setup of the ADMIN and test accounts

FFM has exactly one **Platform Family**, whose single Member's User holds the **ADMIN** Role (SRS BR-32). Customer Families get their accounts by self-registration and invitation — the ADMIN never creates them (SRS §3.2–§3.4, BR-21).

1. **Create the Platform Family and its ADMIN** once, after the migrations. The command prints a generated password — run it yourself, keep the password private, and never paste it into a chat or a file in the repository. Rerunning it resets the password.

   ```bash
   docker compose -f deploy/docker-compose.yml --env-file deploy/.env --profile full run --rm backend python -m scripts.create_admin
   ```

   It uses `PLATFORM_FAMILY_NAME` and `PLATFORM_ADMIN_EMAIL` from `deploy/.env`.

2. **Create test Family accounts** once Register an FFM Account (UM-US-01), Verify My Email Address (UM-US-06) and Accept an Invitation (MM-US-08) are built:
   - A tester registers with an email address and opens the verification email in Mailpit (`http://<HOST_IP>:8025`); the System creates a new customer Family whose single Member is a **PARENT** (BR-21).
   - That PARENT invites more testers as PARENT or CHILD; each opens the invitation email in Mailpit, accepts it, and verifies their email (BR-22).
   - Use a separate Family per test scenario when Tenant isolation matters (e.g. "Family A" and "Family B"), and one account per tester — never share logins.

   On the QC host every email goes to Mailpit, never to a real inbox, so testers can use made-up addresses.

The ADMIN Role is for platform administration only: the ADMIN sees a customer Family's operational information and its Users' account information, never its financial information (BR-24).

**Running the e2e tests** against the QC host: `cd testing && BASE_URL=https://<HOST_IP> npx playwright test`, with `E2E_ADMIN_EMAIL` and `E2E_ADMIN_PASSWORD` set in the shell first (the machine running Playwright must trust the root certificate of §5, or set `ignoreHTTPSErrors` for that run).

---

## 10. Backup and restore

All data — every test Family — lives in the PostgreSQL volume.

- **Backup** (the app can keep running):
  ```bash
  mkdir -p backups
  docker compose -f deploy/docker-compose.yml exec -T db pg_dump -U ffm_owner -d ffm -Fc > backups/ffm-$(date +%Y%m%d-%H%M).dump
  ```
  Copy the file somewhere off the host (a USB drive or a cloud folder). `backups/` is git-ignored — a dump holds personal data.
- **Restore** (stops the app for testers):
  ```bash
  docker compose -f deploy/docker-compose.yml --profile full stop backend web
  docker compose -f deploy/docker-compose.yml exec -T db pg_restore -U ffm_owner -d ffm --clean --if-exists < backups/<file>.dump
  docker compose -f deploy/docker-compose.yml --env-file deploy/.env --profile full up -d
  ```

---

## 11. Troubleshooting

| Symptom | Likely cause | Fix |
|---------|-------------|-----|
| A tester's browser can't reach the app at all | Not on the same LAN, or `<HOST_IP>` changed | Confirm same Wi-Fi network; re-check `ipconfig`; if the IP changed, update `APP_PUBLIC_URL` and `SITE_ADDRESS` and restart (§7) |
| Certificate warning, or login works then the session drops at once | The device doesn't trust Caddy's root certificate, so the `Secure` refresh cookie is refused | Install the root certificate (§5) |
| "Install app" is missing | The page isn't trusted HTTPS | Same as above |
| The backend container keeps restarting | A key in `deploy/.env` is missing or invalid | `docker compose -f deploy/docker-compose.yml logs backend` names the key (no secret values are logged) |
| `port is already allocated` on start | Another program uses 443 or 8025 | Stop it, or change the published port in `deploy/.env` |
| Verification or invitation emails never arrive | Expected — the QC host sends every email to Mailpit | Open `http://<HOST_IP>:8025` |
| Everyone loses access at the same time | The host machine went to sleep or Docker stopped | Wake it, check `docker compose ps`; consider disabling sleep on the host machine |
| A tester sees another tester's personal data | Testers share one login | Give each tester their own account (§9) — do not share logins |
| A User sees another Family's data, or the ADMIN sees a Family's financial data | Tenant isolation defect (BR-24) | Stop testing that build and log it as a defect — this must never happen |

---

## 12. Production deployment (pending)

Production runs the same Compose stack on an internet-facing server with a public domain, a publicly trusted certificate (Caddy obtains one automatically for a real domain), real email and AI providers (SRS §8), and scheduled off-host backups (SDS §9.1.7). The hosting provider waits on the data-residency review (SRS §4.5); this section is written when it is chosen.

---

## 13. Stopping the app

```bash
docker compose -f deploy/docker-compose.yml --profile full down
```

`down` keeps the database volume. Never add `-v` unless you mean to delete every test Family.
