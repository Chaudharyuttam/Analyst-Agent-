// Shared helpers for the data analyst agent tools.
// Every tool call is appended to console/trace-data.js so the Agent Console can show it live.
process.removeAllListeners("warning"); // hides Node's "SQLite is experimental" notice
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..", "..");
const P = (...p) => path.join(ROOT, ...p);
const DB_FILE = P("data", "flights.db");

// Console data files are small scripts (window.X = ...) so the console works straight from the folder.
function readJs(file, prefix, fallback) {
  try {
    const text = fs.readFileSync(file, "utf8").trim().split("\n").filter((l) => !l.startsWith("//")).join("\n");
    return JSON.parse(text.slice(prefix.length).replace(/;\s*$/, ""));
  } catch {
    return fallback;
  }
}
function writeJs(file, prefix, value, comment) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, (comment ? `// ${comment}\n` : "") + prefix + JSON.stringify(value, null, 1) + ";\n");
}

const TRACE = P("console", "trace-data.js");
const readTrace = () => readJs(TRACE, "window.TRACE = ", []);
const writeTrace = (events) => writeJs(TRACE, "window.TRACE = ", events);
function logEvent(event) {
  const events = readTrace();
  events.push({ id: events.length + 1, at: new Date().toISOString(), ...event });
  writeTrace(events);
}

// Scored runs hold the expected answers, so they're encoded like the answer key.
const SCORES = P("console", "score-data.js");
function readScores() {
  const b64 = readJs(SCORES, "window.SCORES = ", "");
  try { return JSON.parse(Buffer.from(b64, "base64").toString("utf8")); } catch { return []; }
}
function writeScores(runs) {
  writeJs(SCORES, "window.SCORES = ", Buffer.from(JSON.stringify(runs)).toString("base64"),
    "Scored eval runs, encoded so the agent doesn't read the expected answers by accident.");
}

const REPORTS = P("console", "reports-data.js");
const readReports = () => readJs(REPORTS, "window.REPORTS = ", []);
const writeReports = (r) => writeJs(REPORTS, "window.REPORTS = ", r);

function args() {
  const out = {};
  const a = process.argv.slice(2);
  for (let i = 0; i < a.length; i++) {
    if (a[i].startsWith("--")) {
      const key = a[i].slice(2);
      const next = a[i + 1];
      if (next === undefined || next.startsWith("--")) out[key] = true;
      else { out[key] = next; i++; }
    }
  }
  return out;
}

function openDb() {
  let DatabaseSync;
  try {
    ({ DatabaseSync } = require("node:sqlite"));
  } catch {
    console.log(JSON.stringify({ ok: false, error: "This Node.js version has no built-in SQLite. Install Node.js 22.13 or newer." }));
    process.exit(1);
  }
  return new DatabaseSync(DB_FILE, { readOnly: true });
}

function print(obj) {
  console.log(JSON.stringify(obj, null, 2));
}

module.exports = { ROOT, P, logEvent, readTrace, writeTrace, readScores, writeScores, readReports, writeReports, args, openDb, print };
