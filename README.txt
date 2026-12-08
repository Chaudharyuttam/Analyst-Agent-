Data Analyst Agent: a starter for the agent evals mission.

Your AI coding agent (Claude Code, Codex, Cursor or similar) is the analyst agent. This folder gives it real
flight data, tools to query it, the team's analysis playbook, six eval questions with known answers, and a
console that shows its scores and everything it does.

Files:
- data/flights.db                   Every scheduled US domestic flight from Wednesday, November 26 to Sunday,
                                    November 30, 2025 (Thanksgiving travel), in three tables: flights, airlines
                                    and airports
- skills/flight-analysis/SKILL.md   The team's analysis playbook, which the agent follows
- tools/describe-data.js            Tool: shows the tables, their columns, blanks and sample rows
- tools/run-sql.js                  Tool: runs a read-only SQL query
- tools/save-report.js              Tool: saves an answer (and an optional chart) to the console
- tools/TOOLS.md                    The description of each tool, which you register with your agent
- evals/questions.json              Six questions with known correct answers
- evals/record-answer.js, score.js  Record the agent's answers, then score them
- evals/answer-key.dat              The answers, encoded so the agent doesn't read them by accident
- console/                          Open these in Chrome. They update every two seconds.
    index.html                      The Agent Console: eval scores, regressions and the queries behind each answer
    data.html                       The Data Tour: a map of the five days of flights
    definitions.html                The Metric Definitions: how the data team defines each number

Requirements: Node.js 22.13 or newer, which has SQLite built in (your coding agent can install it).
No API keys and nothing else to install.

To check the tools work, run this in the folder:
  node tools/describe-data.js

To share your console, drag only the console folder onto Netlify Drop (https://app.netlify.com/drop).

About the data
Source: US Department of Transportation, Bureau of Transportation Statistics, Airline On-Time
Performance data (Reporting Carrier On-Time Performance, 1987 to present), November 2025 release,
https://www.transtats.bts.gov/ . This is a work of the US federal government and is in the public
domain in the United States, so it can be shared and changed freely.

Airport names and locations come from OurAirports (https://ourairports.com/data/), which is in the
public domain. The map outline comes from us-atlas (https://github.com/topojson/us-atlas), made from
the US Census Bureau's cartographic boundary files.

What we changed:
- Kept only flights dated November 26 to 30, 2025 (91,956 flights) and 16 columns, renamed in plain
  English, with cancellation codes written out as reasons. Times are scheduled local times.
- Added an airlines table with each airline's name, and an airports table with each airport's name,
  city and location.
- Added 600 exact copies of randomly chosen rows (92,556 rows in all), to simulate a batch that was
  loaded twice. Real BTS files don't contain these duplicates. They're here so the mission can teach
  you to check for them.
Everything else (cancellations, diversions, blank delays on cancelled flights, very long delays) is
exactly as the airlines reported it.
