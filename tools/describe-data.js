#!/usr/bin/env node
// TOOL: describe_data
// Shows each table, its columns, how many rows it has, how many values are blank, and a few sample rows.
// Usage: node tools/describe-data.js
const { args, openDb, logEvent, print } = require("./lib/common");
args();
const started = Date.now();
const db = openDb();

const tables = {};
for (const { name } of db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name DESC").all()) {
  const columns = db.prepare(`PRAGMA table_info(${name})`).all().map((c) => ({ name: c.name, type: c.type }));
  const rows = db.prepare(`SELECT COUNT(*) AS n FROM ${name}`).get().n;
  const blankValues = {};
  for (const c of columns) {
    const n = db.prepare(`SELECT COUNT(*) AS n FROM ${name} WHERE ${c.name} IS NULL OR ${c.name} = ''`).get().n;
    if (n) blankValues[c.name] = n;
  }
  const sample = db.prepare(`SELECT * FROM ${name} ORDER BY RANDOM() LIMIT ${name === "flights" ? 5 : 3}`).all();
  tables[name] = { rows, columns, blankValues, sample };
}
const range = db.prepare("SELECT MIN(flight_date) AS first, MAX(flight_date) AS last FROM flights").get();

const result = {
  ok: true,
  about: "One row per scheduled US domestic flight over Thanksgiving 2025, from the US Department of Transportation's on-time reports. Delays are in minutes, and negative delays mean the flight was early. The airlines table gives each airline_code its name, and the airports table gives each airport code its name, city and location.",
  dates: range,
  tables,
  next: "Query it with: node tools/run-sql.js --sql \"SELECT ...\"",
};
logEvent({
  type: "tool_call", tool: "describe_data", ok: true, ms: Date.now() - started,
  result: { flights: tables.flights.rows, dates: `${range.first} to ${range.last}`, blankArrivalDelays: tables.flights.blankValues.arr_delay || 0 },
});
print(result);
