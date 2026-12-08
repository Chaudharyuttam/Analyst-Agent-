#!/usr/bin/env node
// TOOL: run_sql
// Runs one read-only SQL query (SQLite) against data/flights.db and returns up to 50 rows.
// Usage: node tools/run-sql.js --sql "SELECT COUNT(*) FROM flights" [--question q2]
//        node tools/run-sql.js --file runs/query.sql [--question q2]     (for long queries)
const fs = require("fs");
const path = require("path");
const { ROOT, args, openDb, logEvent, print } = require("./lib/common");

const a = args();
const started = Date.now();
let sql = a.sql;
if (a.file) {
  try { sql = fs.readFileSync(path.resolve(ROOT, a.file), "utf8"); } catch { sql = null; }
}
const question = a.question && a.question !== true ? String(a.question).toLowerCase() : undefined;
const event = { type: "tool_call", tool: "run_sql", args: { sql: sql || null, question } };

if (!sql || sql === true) {
  logEvent({ ...event, ok: false, error: "No SQL given." });
  print({ ok: false, error: "Pass --sql \"SELECT ...\" or --file path/to/query.sql" });
  process.exit(1);
}

try {
  const db = openDb();
  const rows = db.prepare(sql).all();
  const shown = rows.slice(0, 50);
  logEvent({
    ...event,
    ok: true,
    ms: Date.now() - started,
    result: { rows: rows.length, preview: rows.slice(0, 5) },
  });
  print({ ok: true, rowCount: rows.length, rows: shown, note: rows.length > 50 ? "Only the first 50 rows are shown. Aggregate in SQL instead of reading raw rows." : undefined });
} catch (err) {
  logEvent({ ...event, ok: false, ms: Date.now() - started, error: err.message });
  print({ ok: false, error: err.message, hint: "The tables are flights, airlines and airports. Run node tools/describe-data.js to see their columns." });
  process.exit(1);
}
