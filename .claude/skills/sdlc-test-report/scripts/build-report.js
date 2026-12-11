#!/usr/bin/env node
/**
 * Generic builder for the custom single-file Playwright execution report.
 *
 * Usage:
 *   node build-report.js --run <run.json> --meta <meta.json> --out <index.html> [--title "Page Title"]
 *
 * See .claude/skills/sdlc-test-report/SKILL.md for the full workflow this script is one step of.
 *
 * run.json  — output of `playwright test --reporter=json`
 * meta.json — authored by hand from test_cases.md / spec.md, shape:
 *   {
 *     "reportMeta": { "project": "...", "environment": "...", "browser": "..." },
 *     "tests": {
 *       "TC-001": {
 *         "type": "E2E" | "Integration",
 *         "module": "...",
 *         "precondition": ["...", "..."],   // omit or [] => "No pre-condition"
 *         "descriptionLong": "...",
 *         "statusOverride": "Blocked",       // optional: force a status Playwright can't express natively
 *         "reason": "..."                    // required when statusOverride is Skipped/Blocked
 *       },
 *       "TC-002": {                          // a TC with no Playwright test (pytest, manual, blocked)
 *         "type": "Integration", "module": "...", "description": "...", "descriptionLong": "...",
 *         "status": "Passed" | "Failed" | "Blocked" | "Skipped",
 *         "reason": "...", "actualResult": "...", "executedAt": "08-Oct-2026 09:50:00"
 *       }
 *     }
 *   }
 */
const fs = require("fs");
const path = require("path");

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith("--")) {
      const key = argv[i].slice(2);
      const val = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[++i] : true;
      out[key] = val;
    }
  }
  return out;
}

const args = parseArgs(process.argv.slice(2));
if (!args.run || !args.meta || !args.out) {
  console.error("Usage: node build-report.js --run <run.json> --meta <meta.json> --out <index.html> [--title \"Page Title\"]");
  process.exit(1);
}

const run = JSON.parse(fs.readFileSync(args.run, "utf8"));
const metaFile = JSON.parse(fs.readFileSync(args.meta, "utf8"));
const TESTS_META = metaFile.tests || {};
const REPORT_META_INPUT = metaFile.reportMeta || {};

function walkSpecs(suite, cb) {
  for (const spec of suite.specs || []) cb(spec);
  for (const s of suite.suites || []) walkSpecs(s, cb);
}

function fmtDuration(ms) {
  if (ms < 1000) return `${Math.round(ms)}ms`;
  return `${(ms / 1000).toFixed(1)}s`;
}

function fmtExecutedAt(iso, tzOffsetHours) {
  const d = new Date(iso);
  const local = new Date(d.getTime() + tzOffsetHours * 3600 * 1000);
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const dd = String(local.getUTCDate()).padStart(2, "0");
  const mon = months[local.getUTCMonth()];
  const yyyy = local.getUTCFullYear();
  const hh = String(local.getUTCHours()).padStart(2, "0");
  const mi = String(local.getUTCMinutes()).padStart(2, "0");
  const ss = String(local.getUTCSeconds()).padStart(2, "0");
  return `${dd}-${mon}-${yyyy} ${hh}:${mi}:${ss}`;
}

// Playwright error.message carries ANSI SGR color codes (e.g. from `expect()` diffs) that
// render as mojibake in HTML — strip them before display.
function stripAnsi(str) {
  return str.replace(/\x1b\[[0-9;]*m/g, "");
}

function splitStepTitle(title) {
  const marker = "— Expected:";
  const idx = title.indexOf(marker);
  if (idx === -1) return { step: title, expected: "" };
  return { step: title.slice(0, idx).trim(), expected: title.slice(idx + marker.length).trim() };
}

// Prefix used consistently across this repo's *.spec.ts files, e.g. "TC-042: Login succeeds".
function tcIdFromTitle(title) {
  const m = title.match(/^(TC-\d+)\s*:/);
  return m ? m[1] : null;
}

// Playwright's JSON reporter inlines `body` (base64) only for in-memory attachments
// (testInfo.attach(name, { body: buffer })). File-based attachments — including the automatic
// "only-on-failure" screenshot — come with a `path` on disk instead; read that file so they are
// not silently dropped.
function readAttachmentAsDataUri(attachment) {
  if (attachment.body) return `data:${attachment.contentType};base64,${attachment.body}`;
  if (attachment.path && fs.existsSync(attachment.path)) {
    return `data:${attachment.contentType};base64,${fs.readFileSync(attachment.path).toString("base64")}`;
  }
  return null;
}

const tzOffsetHours = Number(metaFile.timezoneOffsetHours ?? 7); // default: Asia/Saigon (UTC+7)

const testData = [];
let firstStart = null;
let lastEnd = null;

const untagged = [];

// One top-level suite per spec file — walk all of them so a run over several files is fully reported.
(run.suites || []).forEach((root) => walkSpecs(root, (spec) => {
  const id = tcIdFromTitle(spec.title);
  if (!id) { untagged.push(spec.title); return; } // not a TC-tagged test — reported as a warning below
  const meta = TESTS_META[id];
  if (!meta) {
    console.warn(`WARN: no meta.json entry for ${id} ("${spec.title}") — skipping from report`);
    return;
  }

  const test = spec.tests[0];
  const results = test.results || [];
  const lastResult = results[results.length - 1];
  const start = new Date(lastResult.startTime);
  const end = new Date(start.getTime() + lastResult.duration);
  if (!firstStart || new Date(results[0].startTime) < firstStart) firstStart = new Date(results[0].startTime);
  if (!lastEnd || end > lastEnd) lastEnd = end;

  // Map Playwright's native test.status to the report's 5-state model.
  // "Blocked" has no Playwright equivalent — it is always an explicit meta.json override.
  let status;
  let reason = null;
  let actualResult = null;
  let failureScreenshot = null;

  if (meta.statusOverride) {
    status = meta.statusOverride;
    reason = meta.reason || null;
  } else if (test.status === "skipped") {
    status = "Skipped";
    reason = meta.reason || "No reason recorded — add `reason` in meta.json for this test.";
  } else if (test.status === "flaky") {
    status = "Flaky";
    const attempts = results.map((r, i) => `Attempt ${i + 1}: ${r.status}${r.error ? ` — ${stripAnsi(r.error.message || "").split("\n")[0]}` : ""}`);
    reason = `Passed after retry.\n${attempts.join("\n")}`;
  } else if (test.status === "unexpected") {
    status = "Failed";
    const err = lastResult.error || (lastResult.errors && lastResult.errors[0]);
    actualResult = err ? stripAnsi(err.message || "").split("\n").slice(0, 4).join("\n") : "See attached failure screenshot.";
    const shot = (lastResult.attachments || []).find((a) => a.name === "screenshot" && a.contentType === "image/png");
    if (shot) failureScreenshot = readAttachmentAsDataUri(shot);
  } else {
    status = "Passed";
  }

  const attachmentEntries = (lastResult.attachments || [])
    .filter((a) => a.contentType === "image/png" && a.name !== "screenshot") // "screenshot" = auto failure capture, handled above
    .map((a) => ({ name: a.name, uri: readAttachmentAsDataUri(a) }))
    .filter((e) => e.uri);
  const attachmentValues = attachmentEntries.map((e) => e.uri);

  // An E2E test usually starts with setup steps that never touch the browser (API sign-in, seeding
  // data) and so attach no screenshot. Screenshots therefore belong to the LAST steps: when there are
  // fewer screenshots than steps, skip that many leading steps.
  const rawSteps = lastResult.steps || [];
  const leadingSteps = meta.type === "E2E" ? Math.max(0, rawSteps.length - attachmentValues.length) : 0;

  let shotIdx = 0;
  const steps = rawSteps.map((s, i) => {
    const { step, expected } = splitStepTitle(s.title);
    const screenshot = meta.type === "E2E" && i >= leadingSteps && shotIdx < attachmentValues.length ? attachmentValues[shotIdx++] : null;
    return { step, expected, screenshot };
  });

  // A screenshot attached outside any test.step() has no step entry — show it as its own step,
  // titled from the attachment name, rather than dropping it.
  while (meta.type === "E2E" && shotIdx < attachmentValues.length) {
    steps.push({ step: attachmentEntries[shotIdx].name, expected: "", screenshot: attachmentValues[shotIdx] });
    shotIdx++;
  }

  testData.push({
    id,
    description: spec.title.replace(`${id}: `, ""),
    type: meta.type,
    module: meta.module,
    status,
    duration: fmtDuration(lastResult.duration),
    executedAt: fmtExecutedAt(lastResult.startTime, tzOffsetHours),
    precondition: meta.precondition || [],
    descriptionLong: meta.descriptionLong || "",
    steps,
    actualResult,
    failureScreenshot,
    reason,
  });
}));

if (untagged.length) {
  console.warn(`WARN: ${untagged.length} test(s) without a "TC-NN: " title prefix were left out of the report:`);
  untagged.forEach((t) => console.warn(`  - ${t}`));
}

// TCs with no Playwright test (backend pytest, manual check, blocked by design) still belong in
// the report so it lists every TC of the US. meta.json gives their result directly: "status"
// (Passed | Failed | Blocked | Skipped), plus "reason" (Blocked/Skipped), "actualResult" (Failed)
// and an optional "executedAt" / "duration" — descriptionLong says how a Passed one was verified.
const seen = new Set(testData.map((t) => t.id));
for (const [id, meta] of Object.entries(TESTS_META)) {
  if (seen.has(id)) continue;
  if (!meta.status) {
    console.warn(`WARN: ${id} is in meta.json but not in run.json, and has no "status" — skipping from report`);
    continue;
  }
  testData.push({
    id,
    description: meta.description || id,
    type: meta.type,
    module: meta.module,
    status: meta.status,
    duration: meta.duration || "—",
    executedAt: meta.executedAt || "—",
    precondition: meta.precondition || [],
    descriptionLong: meta.descriptionLong || "",
    steps: [],
    actualResult: meta.actualResult || null,
    failureScreenshot: null,
    reason: meta.reason || null,
  });
}

if (!testData.length) {
  console.error("No matching TC-* tests found between run.json and meta.json. Nothing to render.");
  process.exit(1);
}

const totalDurationMs = lastEnd - firstStart;
const reportMeta = {
  project: REPORT_META_INPUT.project || "Unknown Project",
  environment: REPORT_META_INPUT.environment || "Unknown Environment",
  browser: REPORT_META_INPUT.browser || "Unknown Browser",
  executionTime: fmtExecutedAt(firstStart.toISOString(), tzOffsetHours),
  // A report merged from several runs (a re-run of some TCs) spans the gap between them;
  // meta.json's reportMeta.duration lets the author state the real run times instead.
  duration: REPORT_META_INPUT.duration || fmtDuration(totalDurationMs),
};

const templatePath = path.join(__dirname, "..", "assets", "report-template.html");
const template = fs.readFileSync(templatePath, "utf8");

const pageTitle = args.title || `${reportMeta.project} — Test Report`;

const finalHtml = template
  .replace("__PAGE_TITLE__", pageTitle)
  .replace("__REPORT_META__", JSON.stringify(reportMeta))
  .replace("__TEST_DATA__", JSON.stringify(testData));

fs.mkdirSync(path.dirname(args.out), { recursive: true });
fs.writeFileSync(args.out, finalHtml, "utf8");

console.log("Written:", args.out);
console.log("Tests included:", testData.length);
console.log("Size:", (finalHtml.length / 1024 / 1024).toFixed(2), "MB");
