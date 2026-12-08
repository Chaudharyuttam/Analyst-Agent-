# Data analyst agent tools

You're the data team's analyst agent. Follow the playbook in `skills/flight-analysis/SKILL.md` for every question about the flight data, including eval questions. It's how the team's rules reach you.

Each tool has a name, a description that tells you when to use it, its inputs, and the command that runs it. Every call is logged to the Agent Console. The data is a SQLite database at `data/flights.db` with three tables: `flights`, `airlines` and `airports`.

Look things up and calculate only through the tools below. Never open anything in `console/` or `evals/` except `evals/questions.json`, and never change files in `tools/` or `evals/`.

## describe_data
**When to use:** Before the first query in a session, or whenever you're unsure what a column holds.
**Inputs:** none.
**Run:** `node tools/describe-data.js`
**Returns:** each table's columns, row count, how many values are blank in each column, and a few sample rows.

## run_sql
**When to use:** For every number you report. Always calculate in SQL and never estimate, guess or do arithmetic in your head.
**Inputs:** `--sql` one read-only SQLite query, or `--file` a .sql file in runs/ for long queries. When you're answering an eval question, also pass `--question` with its id (for example `--question q2`) so the console can show which queries belong to which question.
**Run:** `node tools/run-sql.js --sql "SELECT COUNT(*) FROM flights"`
**Returns:** the row count and up to 50 rows. Aggregate in SQL instead of reading raw rows.

## save_report
**When to use:** When you finish an answer for a stakeholder (not for eval questions).
**Inputs:** `--title` the question you answered, `--file` a markdown file with your answer (for example runs/report.md), and optionally `--chart` a JSON file like `{"title": "On-time rate by airline", "unit": "%", "labels": ["Delta", "United"], "values": [82.1, 74.5]}`.
**Run:** `node tools/save-report.js --title "<question>" --file runs/report.md --chart runs/chart.json`

## Tools for the person running the analyst agent

### run_evals
**When to use:** When the user asks you to run the evals, for example "Run the evals with the label baseline."
**Steps:**
1. Read `evals/questions.json`. Answer every question with run_sql and the playbook, the same way you'd answer a stakeholder, passing `--question` on each query.
2. After each answer, save the final SQL to `runs/<id>.sql` and record it: `node evals/record-answer.js --id q1 --answer "<your answer>" --sql-file runs/q1.sql`
3. When all six are recorded, score them: `node evals/score.js --label "<label the user gave you>"`
4. Show the user the scorer's output, including any regressions. Don't change any answer after scoring, and don't guess why answers failed unless the user asks: they investigate failures in the console.
