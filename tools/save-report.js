#!/usr/bin/env node
// TOOL: save_report
// Saves a finished answer for a stakeholder so the Agent Console can show it, with an optional bar chart.
// Usage: node tools/save-report.js --title "Which airlines should students avoid?" --file runs/report.md [--chart runs/chart.json]
// The chart file is JSON: {"title": "...", "unit": "%", "labels": ["A","B"], "values": [10, 20]}
const fs = require("fs");
const path = require("path");
const { ROOT, args, logEvent, readReports, writeReports, print } = require("./lib/common");

const a = args();
const read = (p) => fs.readFileSync(path.resolve(ROOT, p), "utf8");
let body, chart = null;
try {
  body = read(a.file);
} catch {
  logEvent({ type: "report", tool: "save_report", ok: false, error: `Could not read ${a.file}` });
  print({ ok: false, error: "Pass --file with the path to the report you wrote." });
  process.exit(1);
}
if (a.chart) {
  try {
    chart = JSON.parse(read(a.chart));
    if (!Array.isArray(chart.labels) || !Array.isArray(chart.values)) throw new Error("labels and values must be lists");
  } catch (err) {
    print({ ok: false, error: `Chart file problem: ${err.message}` });
    process.exit(1);
  }
}
logEvent({ type: "report", tool: "save_report", ok: true, title: a.title || "Report", body, chart });
writeReports([...readReports(), { title: a.title || "Report", at: new Date().toISOString(), body, chart }]);
print({ ok: true, saved: true });
