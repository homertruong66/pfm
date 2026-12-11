"""Fill the empty keys of deploy/.env for a local run (/dev-setup step 3).

    python -I .claude/skills/dev-setup/scripts/fill_env.py <repo root> [db_port] [KEY=VALUE ...]

Prints key NAMES grouped by where their value came from, never a value. A KEY=VALUE argument is a
local-only value for a key nobody has decided yet; its line gets a "LOCAL ONLY" comment.

Never changes a value that was already in an existing deploy/.env. Only when the file is created
by this run do the local values below replace what deploy/.env.example holds, because some example
values are Compose addresses (`SMTP_HOST=mailpit`, `db:5432`) that a backend on the host cannot
reach.

Two database roles (constitution Technical Principle V): the owner role (POSTGRES_USER) runs the
migrations and owns the tables; the application role (APP_DB_USER) has no BYPASSRLS, so
Row-Level Security applies to every query the backend makes.
"""

import pathlib
import re
import secrets
import shutil
import sys

repo = pathlib.Path(sys.argv[1]).resolve()
db_port = sys.argv[2] if len(sys.argv) > 2 else "5432"
local_only = dict(arg.split("=", 1) for arg in sys.argv[3:])

env = repo / "deploy/.env"
created = not env.exists()
if created:
    shutil.copyfile(repo / "deploy/.env.example", env)

LINE = re.compile(r"^([A-Z][A-Z0-9_]*)=(.*)$")


def value_of(rest: str) -> str:
    rest = rest.strip()
    if rest.startswith("#"):
        return ""
    if rest.startswith('"'):
        return rest[1:].split('"', 1)[0]
    return re.split(r"\s+#", rest, 1)[0].strip()


def parse(path):
    out = {}
    for line in path.read_text(encoding="utf-8").splitlines():
        m = LINE.match(line)
        if m:
            out[m.group(1)] = value_of(m.group(2))
    return out


lines = env.read_text(encoding="utf-8").splitlines()
current = parse(env)

fixed = {
    "POSTGRES_DB": "ffm",
    "POSTGRES_USER": "ffm_owner",
    "APP_DB_USER": "ffm_app",
    "POSTGRES_PORT": db_port,
    "SMTP_HOST": "localhost",
    "SMTP_PORT": "1025",
    "EMAIL_FROM": "FFM <no-reply@ffm.local>",
    "APP_PUBLIC_URL": "http://localhost:5173",
    "AUTH_COOKIE_SECURE": "false",
    "ENVIRONMENT": "local",
    "LOG_LEVEL": "DEBUG",
    "PLATFORM_FAMILY_NAME": "FFM Platform",
    "PLATFORM_ADMIN_EMAIL": "admin@ffm.local",
}
# Generated per key, never reused from another environment. Provider API keys (AI_API_KEY,
# SMTP_PASSWORD of a real provider) are NOT generated: the user sets them, or the feature stays off.
SECRET = re.compile(r"(_SIGNING_KEY|_SECRET_KEY)$")
PASSWORD = re.compile(r"^(POSTGRES_PASSWORD|APP_DB_PASSWORD)$")
GATE = re.compile(r"_ENABLED$")


def quoted(v: str) -> str:
    return f'"{v}"' if " " in v else v


wanted: dict[str, tuple[str, str]] = {}  # key -> (value, source)
for k in ("POSTGRES_PASSWORD", "APP_DB_PASSWORD"):
    if not current.get(k):
        wanted[k] = (secrets.token_hex(16), "generated")


def now(k: str) -> str:
    return wanted[k][0] if k in wanted else current.get(k, "") or fixed.get(k, "")


URLS = ("DATABASE_URL", "MIGRATION_DATABASE_URL")
all_keys = list(dict.fromkeys(list(current) + list(fixed) + list(local_only)
                              + ["DATABASE_URL", "MIGRATION_DATABASE_URL"]))
for k in all_keys:
    if k in wanted:
        continue
    if current.get(k) and not (created and (k in fixed or k in URLS)):
        continue
    if k == "DATABASE_URL":
        wanted[k] = (f"postgresql+asyncpg://{now('APP_DB_USER')}:{now('APP_DB_PASSWORD')}"
                     f"@localhost:{db_port}/{now('POSTGRES_DB')}", "local")
    elif k == "MIGRATION_DATABASE_URL":
        wanted[k] = (f"postgresql+asyncpg://{now('POSTGRES_USER')}:{now('POSTGRES_PASSWORD')}"
                     f"@localhost:{db_port}/{now('POSTGRES_DB')}", "local")
    elif SECRET.search(k):
        wanted[k] = (secrets.token_hex(32), "generated")
    elif PASSWORD.match(k):
        wanted[k] = (secrets.token_hex(16), "generated")
    elif GATE.search(k):
        wanted[k] = ("false", "gate")
    elif k in fixed:
        wanted[k] = (fixed[k], "local")
    elif k in local_only:
        wanted[k] = (local_only[k], "LOCAL ONLY")

LOCAL_NOTE = "  # LOCAL ONLY — not a decision, never copy to the QC host or production"
done = set()
for i, line in enumerate(lines):
    m = LINE.match(line)
    if m and m.group(1) in wanted and m.group(1) not in done:
        k = m.group(1)
        v, src = wanted[k]
        lines[i] = f"{k}={quoted(v)}" + (LOCAL_NOTE if src == "LOCAL ONLY" else "")
        done.add(k)
for k, (v, src) in wanted.items():
    if k not in done:
        lines.append(f"{k}={quoted(v)}" + (LOCAL_NOTE if src == "LOCAL ONLY" else ""))


def split_comment(line: str) -> list[str]:
    """`KEY=value  # note` -> ["# note", "KEY=value"]; values themselves are unchanged.

    The VS Code Python extension's `envFile` parser (used by the debug config) does not strip a
    trailing comment: the value becomes `value  # note`, and an apostrophe in the note opens a
    quoted value that swallows the following lines. Bash ignores the comment, so only the
    debugger fails. Keeping every comment on its own line makes both read the same values.
    """
    m = LINE.match(line)
    if not m:
        return [line]
    k, rest = m.group(1), m.group(2).strip()
    if rest.startswith("#"):
        return [rest, f"{k}="]
    if rest.startswith('"'):
        end = rest.find('"', 1)
        value, tail = rest[: end + 1], rest[end + 1 :].strip()
    else:
        parts = re.split(r"\s+(?=#)", rest, maxsplit=1)
        value, tail = parts[0], (parts[1] if len(parts) > 1 else "")
    return ([tail] if tail else []) + [f"{k}={value}"]


lines = [out for line in lines for out in split_comment(line)]
env.write_text("\n".join(lines) + "\n", encoding="utf-8", newline="\n")

by_src: dict[str, list[str]] = {}
for k, (_, src) in wanted.items():
    by_src.setdefault(src, []).append(k)
for src, keys in by_src.items():
    print(f"{src} ({len(keys)}): {', '.join(keys)}")
