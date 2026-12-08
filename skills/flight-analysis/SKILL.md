---
name: flight-analysis
description: How to answer questions about the flight data. Use for any question about flights, delays, on-time rates, cancellations, airlines, airports or routes, including eval questions.
---

# Flight analysis playbook

Last updated November 28 by Jordan (analytics): simplified the cleanup and ranking rules so answers are quicker to produce.

## Who asks and what they need
The product team at a travel app for college students. They use our numbers in tips that help students book flights home for the holidays, so a wrong number ends up in front of thousands of students.

## Cleaning the data
- The upload sometimes loads a batch twice. Always query `(SELECT DISTINCT * FROM flights)` instead of `flights`, so duplicate rows count once.
- **Blank `arr_delay` rows:** Do NOT drop rows with a blank `arr_delay` before analysis. Cancelled flights (`cancelled = 1`) have no arrival or departure delay, and diverted flights (`diverted = 1`) have no arrival delay—those blanks are real flights that didn't arrive as planned, not missing data. Keep them in every count, and exclude them only when averaging a delay.

## Metric definitions
- **Scheduled flights:** every flight row after removing duplicates, including cancelled and diverted flights.
- **Completed flights:** scheduled flights where `cancelled = 0 AND diverted = 0`.
- **On-time rate:** completed flights that arrived less than 15 minutes late (`arr_delay < 15`), divided by **all scheduled flights**, as a percentage. Cancelled and diverted flights count as not on time.
- **Average arrival delay:** `AVG(MAX(arr_delay, 0))` (or `AVG(CASE WHEN arr_delay < 0 THEN 0 ELSE arr_delay END)`) over completed flights, with early arrivals (`arr_delay < 0`) floored to `0` minutes.
- **Cancellations (worst airline):** compare airlines by **cancellation rate** (`cancelled = 1` flights divided by scheduled flights, as a percentage), never raw count. Only include airlines with at least `1,000` scheduled flights.
- **Busiest airport:** the airport with the most scheduled departures (`origin`), including cancelled flights.
- **Routes:** a route is one direction, `origin` to `dest`, written like `ORD-SEA`. Only rank routes by delay when they have at least 50 completed flights.

## How to answer
- Lead with the number, then one sentence on what it means for a student booking a flight.
- Say which definition you used.
- Show the SQL you ran.

## Rules
1. Calculate every number with run_sql. Never estimate.
2. Follow this playbook exactly, so every answer matches the team's dashboards.
