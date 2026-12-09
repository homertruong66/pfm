# FFM Runbook — Home-LAN Development and QC Environment

FFM is an internet-hosted, multi-tenant service: many unrelated Families share one deployment, and each Family sees only its own data (SRS §1.3.1, BR-24). This runbook covers the **home-LAN environment** used for development and QC (SRS §8; `/sdlc-deploy`, `/sdlc-verify`): one machine on the local network runs the app, and testers reach it from their own phones and laptops over the Wi-Fi, signing in as the platform **ADMIN** or as **PARENT**/**CHILD** Members of test Families.

It is for the developer/QC person who sets up and runs that machine. The internet production deployment is not covered yet — see [§12](#12-production-deployment-pending).

---

## 1. Prerequisites

| Tool | Version | Install |
|------|---------|---------|
| Node.js | 18+ | [nodejs.org](https://nodejs.org) |
| Python | 3.12+ | [python.org](https://python.org) |
| npm | 9+ | Bundled with Node.js |

The host machine and every tester's device must be on the **same Wi-Fi/LAN**.

---

## 2. Deployment Model (LAN Overview)

The development/QC environment is a single-machine, home-LAN system — there is no internet-facing server, no domain name, and no cloud account. One machine on the local network hosts both the frontend and backend processes; every other device reaches it purely over the LAN using its private IP address.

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
│  Web Browser   │              │  Web Browser    │              │  Web Browser    │
└───────┬────────┘              └────────┬────────┘              └────────┬────────┘
        │                                │                                │
        │      HTTP  http://<HOST_IP>:3000/         (Next.js UI)          │
        │      HTTP  http://<HOST_IP>:8000/api/v1/  (Django REST API)     │
        └────────────────────────────────┼────────────────────────────────┘
                                         │
                                         ▼
                        ┌───────────────────────────────────┐
                        │   Host Machine — LAN IP: <HOST_IP>  │
                        │   (run by the developer/QC)          │
                        │                                       │
                        │   ┌───────────────────────────────┐  │
                        │   │ Frontend — Next.js              │  │
                        │   │ listens on 0.0.0.0:3000          │  │
                        │   └───────────────┬───────────────┘  │
                        │                   │ fetch() with        │
                        │                   │ JWT Bearer token     │
                        │   ┌───────────────▼───────────────┐  │
                        │   │ Backend — Django + DRF           │  │
                        │   │ listens on 0.0.0.0:8000           │  │
                        │   └───────────────┬───────────────┘  │
                        │                   │                      │
                        │   ┌───────────────▼───────────────┐  │
                        │   │ db.sqlite3 (single local file)    │  │
                        │   └───────────────────────────────┘  │
                        └───────────────────────────────────┘
```

Key teaching points this diagram illustrates:

- **LAN, not internet** — every arrow above stays inside the router/switch; no packet ever needs to leave the home network, so there's no domain name, no public IP, and no internet dependency. (Production FFM is internet-hosted — that is a different environment, §12.)
- **Private IP addressing** — `<HOST_IP>` is the host machine's address on the LAN's private range (e.g. `192.168.1.50`); each client device also has its own LAN IP assigned by the router (DHCP).
- **Client–server over HTTP** — every device's browser is a client; the host machine runs both server processes (frontend + backend) that clients talk to via plain HTTP on ports `3000` and `8000`.
- **Ports identify the service, not the machine** — one host, one IP, but two distinct listening ports route traffic to two different processes.
- **Binding to `0.0.0.0`** — the servers must bind to all network interfaces (`0.0.0.0`), not just `localhost` (`127.0.0.1`), or other LAN devices cannot reach them at all (see step 7).
- **Single point of failure** — because everything lives on one host machine, that machine sleeping, losing power, or closing its terminals takes the app down for every tester simultaneously (see step 7's note and the Troubleshooting table).

---

## 3. Find the host machine's LAN IP

On the machine that will run FFM (Windows):

```powershell
ipconfig
```

Note the **IPv4 Address** under your active adapter (e.g. `192.168.1.50`). This is the address testers will use to reach the app — it's referred to as `<HOST_IP>` below.

> The LAN IP can change if the router reassigns it (DHCP). If testers lose access after a router reboot, re-run `ipconfig` and check whether `<HOST_IP>` changed; for a more permanent setup, reserve a static IP for this machine in your router's DHCP settings.

---

## 4. Configure the backend for LAN access

By default the backend only trusts `localhost`. Edit `backend/config/settings.py`:

```python
ALLOWED_HOSTS = ['localhost', '127.0.0.1', '<HOST_IP>']
```

Add the same address to `CORS_ALLOWED_ORIGINS` in the same file so the frontend (served from `<HOST_IP>:3000`) is allowed to call the API:

```python
CORS_ALLOWED_ORIGINS = [
    # ...existing entries...
    'http://<HOST_IP>:3000',
]
```

---

## 5. Configure the frontend to call the LAN backend

Edit `frontend/.env.local`:

```
NEXT_PUBLIC_API_URL=http://<HOST_IP>:8000
```

This is what makes testers' browsers (on their own devices) call the backend on the host machine instead of their own `localhost`.

---

## 6. First-time setup

```bash
# Backend
cd backend
python -m venv .venv
.venv\Scripts\activate          # Windows
pip install -r requirements.txt
python manage.py migrate
```

```bash
# Frontend
cd frontend
npm install
```

---

## 7. Run the app, bound to the LAN

Open two terminals on the host machine.

**Backend** (bind to all interfaces, not just localhost):

```bash
cd backend
.venv\Scripts\activate
python manage.py runserver 0.0.0.0:8000
```

**Frontend**:

```bash
cd frontend
npm run dev -- -H 0.0.0.0
```

Testers can now open `http://<HOST_IP>:3000` from any device on the LAN.

> Leave both terminals running for as long as testers need access. Closing them (or letting the host machine sleep) takes the app down for everyone.

---

## 8. Windows Firewall

The first time each server starts, Windows may prompt to allow the connection — choose **Allow** for **Private networks**. If devices still can't connect, confirm inbound rules exist for ports `3000` and `8000` (Windows Defender Firewall → Advanced Settings → Inbound Rules).

---

## 9. First-time setup of the ADMIN and test accounts

FFM has exactly one **Platform Family**, whose single Member's User holds the **ADMIN** Role (SRS BR-32). Customer Families get their accounts by self-registration and invitation — the ADMIN never creates them (SRS §3.2–§3.4, BR-21).

1. **Create the ADMIN** once, after `python manage.py migrate`. Today `createsuperuser` creates this User and grants it the `ADMIN` role:

   ```bash
   cd backend
   python manage.py createsuperuser
   ```

   It asks for a username, email, **full name** and password. (Non-interactively: `--noinput --username … --email … --full_name …` with `DJANGO_SUPERUSER_PASSWORD` set.)

   > **Pending the FFM data model:** the `families` app does not exist yet, so this step does not create the Platform Family and its Member. When Family Management is built, first-time setup must create them together with the ADMIN (BR-32) — update this step then.

2. **Create test Family accounts** once Register an FFM Account (UM-US-01), Verify My Email Address (UM-US-06) and Accept an Invitation (MM-US-08) are built:
   - A tester registers with an email address and verifies it; the System creates a new customer Family whose single Member is a **PARENT** (BR-21).
   - That PARENT invites more testers as PARENT or CHILD; each accepts the invitation and verifies their email (BR-22).
   - Use a separate Family per test scenario when Tenant isolation matters (e.g. "Family A" and "Family B"), and one account per tester — never share logins.

   Registration and invitations send email, so the backend needs an email service configured (SRS §8); its settings will be added here when UM-US-01 is built.

The Django admin panel at `http://<HOST_IP>:8000/admin` remains available to superusers only.

The ADMIN Role is for platform administration only: the ADMIN sees a customer Family's operational information and its Users' account information, never its financial information (BR-24).

**Running the e2e tests** (`cd testing && npx playwright test`) needs an existing ADMIN account: set `E2E_ADMIN_EMAIL` and `E2E_ADMIN_PASSWORD` in the shell first. The existing suites were written for PFM and create their own throwaway `TestQC-` users through that ADMIN; under FFM, test Users come from registration and invitations, so the suites change as their stories are re-specified.

---

## 10. Backup and restore

All data — every test Family — lives in a single SQLite file: `backend/db.sqlite3`. (Production moves to PostgreSQL before internet deployment; see SDS §9.1.1.)

- **Backup:** stop the backend, copy `db.sqlite3` somewhere safe (e.g. a USB drive or cloud folder), restart the backend.
- **Restore:** stop the backend, replace `db.sqlite3` with the backup copy, restart the backend.

---

## 11. Troubleshooting

| Symptom | Likely cause | Fix |
|---------|-------------|-----|
| A tester's browser can't reach the app at all | Not on the same LAN, or `<HOST_IP>` changed | Confirm same Wi-Fi network; re-check `ipconfig` on the host |
| App loads but login/data requests fail | `ALLOWED_HOSTS` / `CORS_ALLOWED_ORIGINS` not updated, or frontend still points at `localhost` | Re-check steps 4 and 5 |
| "Port already in use" on `manage.py runserver` or `npm run dev` | A previous server instance is still running | Stop the earlier process, or use a different port consistently across steps 4–7 |
| Everyone loses access at the same time | Host machine went to sleep, or one of the two terminals was closed | Restart both servers (step 7); consider disabling sleep on the host machine |
| A tester sees another tester's personal data | Testers share one login | Give each tester their own account (step 9) — do not share logins |
| A User sees another Family's data, or the ADMIN sees a Family's financial data | Tenant isolation defect (BR-24) | Stop testing that build and log it as a defect — this must never happen |

---

## 12. Production deployment (pending)

The internet-hosted production environment — public domain, TLS certificate, PostgreSQL, the email and AI services (SRS §8), and backups — is not designed yet. It will be documented here once its SDS §9 decisions are made.

---

## 13. Stopping the app

In each terminal, press `Ctrl+C` to stop the backend and frontend servers.
