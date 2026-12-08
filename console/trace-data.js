window.TRACE = [
 {
  "id": 1,
  "at": "2026-12-08T17:21:53.402Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT COUNT(*) AS scheduled_flights, SUM(CASE WHEN cancelled = 0 AND diverted = 0 THEN 1 ELSE 0 END) AS completed_flights, SUM(CASE WHEN cancelled = 1 THEN 1 ELSE 0 END) AS cancelled_flights, ROUND(100.0 * SUM(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*), 2) AS on_time_rate, ROUND(100.0 * SUM(CASE WHEN cancelled = 1 THEN 1 ELSE 0 END) / COUNT(*), 2) AS cancellation_rate, ROUND(AVG(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay IS NOT NULL THEN MAX(arr_delay, 0) END), 2) AS avg_arr_delay_min FROM (SELECT DISTINCT * FROM flights)"
  },
  "ok": true,
  "ms": 204,
  "result": {
   "rows": 1,
   "preview": [
    {
     "scheduled_flights": 91956,
     "completed_flights": 89104,
     "cancelled_flights": 2665,
     "on_time_rate": 70.76,
     "cancellation_rate": 2.9,
     "avg_arr_delay_min": 23.12
    }
   ]
  }
 },
 {
  "id": 2,
  "at": "2026-12-08T17:21:53.844Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT a.airline_name, COUNT(*) AS scheduled_flights, SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 THEN 1 ELSE 0 END) AS completed_flights, SUM(CASE WHEN f.cancelled = 1 THEN 1 ELSE 0 END) AS cancelled_flights, ROUND(100.0 * SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*), 2) AS on_time_rate, ROUND(100.0 * SUM(CASE WHEN f.cancelled = 1 THEN 1 ELSE 0 END) / COUNT(*), 2) AS cancellation_rate, ROUND(AVG(CASE WHEN f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay IS NOT NULL THEN MAX(f.arr_delay, 0) END), 2) AS avg_arr_delay_min FROM (SELECT DISTINCT * FROM flights) f JOIN airlines a ON f.airline_code = a.airline_code GROUP BY a.airline_name ORDER BY on_time_rate ASC"
  },
  "ok": true,
  "ms": 325,
  "result": {
   "rows": 14,
   "preview": [
    {
     "airline_name": "Envoy Air",
     "scheduled_flights": 3807,
     "completed_flights": 3459,
     "cancelled_flights": 342,
     "on_time_rate": 62.91,
     "cancellation_rate": 8.98,
     "avg_arr_delay_min": 28.27
    },
    {
     "airline_name": "JetBlue Airways",
     "scheduled_flights": 3368,
     "completed_flights": 3182,
     "cancelled_flights": 180,
     "on_time_rate": 64.25,
     "cancellation_rate": 5.34,
     "avg_arr_delay_min": 26.8
    },
    {
     "airline_name": "Allegiant Air",
     "scheduled_flights": 2024,
     "completed_flights": 1983,
     "cancelled_flights": 34,
     "on_time_rate": 65.27,
     "cancellation_rate": 1.68,
     "avg_arr_delay_min": 29.05
    },
    {
     "airline_name": "American Airlines",
     "scheduled_flights": 12418,
     "completed_flights": 12132,
     "cancelled_flights": 262,
     "on_time_rate": 66.38,
     "cancellation_rate": 2.11,
     "avg_arr_delay_min": 29.25
    },
    {
     "airline_name": "SkyWest Airlines",
     "scheduled_flights": 10553,
     "completed_flights": 9803,
     "cancelled_flights": 716,
     "on_time_rate": 66.7,
     "cancellation_rate": 6.78,
     "avg_arr_delay_min": 33.6
    }
   ]
  }
 },
 {
  "id": 3,
  "at": "2026-12-08T17:22:06.077Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT f.origin AS airport, ap.city, COUNT(*) AS scheduled_departures, SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 THEN 1 ELSE 0 END) AS completed_flights, SUM(CASE WHEN f.cancelled = 1 THEN 1 ELSE 0 END) AS cancelled_flights, ROUND(100.0 * SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*), 2) AS on_time_rate, ROUND(100.0 * SUM(CASE WHEN f.cancelled = 1 THEN 1 ELSE 0 END) / COUNT(*), 2) AS cancellation_rate, ROUND(AVG(CASE WHEN f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay IS NOT NULL THEN MAX(f.arr_delay, 0) END), 2) AS avg_arr_delay_min FROM (SELECT DISTINCT * FROM flights) f LEFT JOIN airports ap ON f.origin = ap.code GROUP BY f.origin, ap.city HAVING SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 THEN 1 ELSE 0 END) >= 50 ORDER BY avg_arr_delay_min DESC LIMIT 10"
  },
  "ok": true,
  "ms": 372,
  "result": {
   "rows": 10,
   "preview": [
    {
     "airport": "SBN",
     "city": "South Bend, IN",
     "scheduled_departures": 102,
     "completed_flights": 81,
     "cancelled_flights": 20,
     "on_time_rate": 30.39,
     "cancellation_rate": 19.61,
     "avg_arr_delay_min": 99.91
    },
    {
     "airport": "DSM",
     "city": "Des Moines, IA",
     "scheduled_departures": 208,
     "completed_flights": 161,
     "cancelled_flights": 47,
     "on_time_rate": 42.31,
     "cancellation_rate": 22.6,
     "avg_arr_delay_min": 74.39
    },
    {
     "airport": "ORD",
     "city": "Chicago, IL",
     "scheduled_departures": 4492,
     "completed_flights": 3659,
     "cancelled_flights": 827,
     "on_time_rate": 34.22,
     "cancellation_rate": 18.41,
     "avg_arr_delay_min": 69.6
    },
    {
     "airport": "MSN",
     "city": "Madison, WI",
     "scheduled_departures": 174,
     "completed_flights": 154,
     "cancelled_flights": 20,
     "on_time_rate": 51.15,
     "cancellation_rate": 11.49,
     "avg_arr_delay_min": 69.49
    },
    {
     "airport": "ATW",
     "city": "Appleton, WI",
     "scheduled_departures": 102,
     "completed_flights": 92,
     "cancelled_flights": 10,
     "on_time_rate": 50,
     "cancellation_rate": 9.8,
     "avg_arr_delay_min": 61.99
    }
   ]
  }
 },
 {
  "id": 4,
  "at": "2026-12-08T17:22:06.532Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT f.origin AS airport, ap.city, COUNT(*) AS scheduled_departures, SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 THEN 1 ELSE 0 END) AS completed_flights, SUM(CASE WHEN f.cancelled = 1 THEN 1 ELSE 0 END) AS cancelled_flights, ROUND(100.0 * SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*), 2) AS on_time_rate, ROUND(100.0 * SUM(CASE WHEN f.cancelled = 1 THEN 1 ELSE 0 END) / COUNT(*), 2) AS cancellation_rate, ROUND(AVG(CASE WHEN f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay IS NOT NULL THEN MAX(f.arr_delay, 0) END), 2) AS avg_arr_delay_min FROM (SELECT DISTINCT * FROM flights) f LEFT JOIN airports ap ON f.origin = ap.code GROUP BY f.origin, ap.city HAVING SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 THEN 1 ELSE 0 END) >= 50 ORDER BY cancellation_rate DESC LIMIT 10"
  },
  "ok": true,
  "ms": 327,
  "result": {
   "rows": 10,
   "preview": [
    {
     "airport": "PIA",
     "city": "Peoria, IL",
     "scheduled_departures": 77,
     "completed_flights": 59,
     "cancelled_flights": 18,
     "on_time_rate": 45.45,
     "cancellation_rate": 23.38,
     "avg_arr_delay_min": 60.86
    },
    {
     "airport": "DSM",
     "city": "Des Moines, IA",
     "scheduled_departures": 208,
     "completed_flights": 161,
     "cancelled_flights": 47,
     "on_time_rate": 42.31,
     "cancellation_rate": 22.6,
     "avg_arr_delay_min": 74.39
    },
    {
     "airport": "GRB",
     "city": "Green Bay, WI",
     "scheduled_departures": 66,
     "completed_flights": 52,
     "cancelled_flights": 14,
     "on_time_rate": 40.91,
     "cancellation_rate": 21.21,
     "avg_arr_delay_min": 50.12
    },
    {
     "airport": "CID",
     "city": "Cedar Rapids/Iowa City, IA",
     "scheduled_departures": 106,
     "completed_flights": 84,
     "cancelled_flights": 22,
     "on_time_rate": 45.28,
     "cancellation_rate": 20.75,
     "avg_arr_delay_min": 59.83
    },
    {
     "airport": "MLI",
     "city": "Moline, IL",
     "scheduled_departures": 65,
     "completed_flights": 52,
     "cancelled_flights": 13,
     "on_time_rate": 33.85,
     "cancellation_rate": 20,
     "avg_arr_delay_min": 47.5
    }
   ]
  }
 },
 {
  "id": 5,
  "at": "2026-12-08T17:22:06.978Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT f.origin AS airport, ap.city, COUNT(*) AS scheduled_departures, SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 THEN 1 ELSE 0 END) AS completed_flights, SUM(CASE WHEN f.cancelled = 1 THEN 1 ELSE 0 END) AS cancelled_flights, ROUND(100.0 * SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*), 2) AS on_time_rate, ROUND(100.0 * SUM(CASE WHEN f.cancelled = 1 THEN 1 ELSE 0 END) / COUNT(*), 2) AS cancellation_rate, ROUND(AVG(CASE WHEN f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay IS NOT NULL THEN MAX(f.arr_delay, 0) END), 2) AS avg_arr_delay_min FROM (SELECT DISTINCT * FROM flights) f LEFT JOIN airports ap ON f.origin = ap.code GROUP BY f.origin, ap.city HAVING COUNT(*) >= 1000 ORDER BY on_time_rate ASC LIMIT 10"
  },
  "ok": true,
  "ms": 326,
  "result": {
   "rows": 10,
   "preview": [
    {
     "airport": "ORD",
     "city": "Chicago, IL",
     "scheduled_departures": 4492,
     "completed_flights": 3659,
     "cancelled_flights": 827,
     "on_time_rate": 34.22,
     "cancellation_rate": 18.41,
     "avg_arr_delay_min": 69.6
    },
    {
     "airport": "MSP",
     "city": "Minneapolis, MN",
     "scheduled_departures": 1362,
     "completed_flights": 1319,
     "cancelled_flights": 38,
     "on_time_rate": 51.69,
     "cancellation_rate": 2.79,
     "avg_arr_delay_min": 41.3
    },
    {
     "airport": "DTW",
     "city": "Detroit, MI",
     "scheduled_departures": 1538,
     "completed_flights": 1475,
     "cancelled_flights": 60,
     "on_time_rate": 58.52,
     "cancellation_rate": 3.9,
     "avg_arr_delay_min": 33.03
    },
    {
     "airport": "DFW",
     "city": "Dallas/Fort Worth, TX",
     "scheduled_departures": 3890,
     "completed_flights": 3823,
     "cancelled_flights": 57,
     "on_time_rate": 64.19,
     "cancellation_rate": 1.47,
     "avg_arr_delay_min": 30.17
    },
    {
     "airport": "DCA",
     "city": "Washington, DC",
     "scheduled_departures": 1726,
     "completed_flights": 1688,
     "cancelled_flights": 34,
     "on_time_rate": 64.48,
     "cancellation_rate": 1.97,
     "avg_arr_delay_min": 26.12
    }
   ]
  }
 },
 {
  "id": 6,
  "at": "2026-12-08T17:22:17.117Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT flight_date, COUNT(*) AS scheduled, SUM(CASE WHEN cancelled = 1 THEN 1 ELSE 0 END) AS cancelled, ROUND(100.0 * SUM(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*), 2) AS on_time_rate, ROUND(100.0 * SUM(CASE WHEN cancelled = 1 THEN 1 ELSE 0 END) / COUNT(*), 2) AS cancellation_rate, ROUND(AVG(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay IS NOT NULL THEN MAX(arr_delay, 0) END), 2) AS avg_arr_delay_min FROM (SELECT DISTINCT * FROM flights) GROUP BY flight_date ORDER BY flight_date"
  },
  "ok": true,
  "ms": 270,
  "result": {
   "rows": 5,
   "preview": [
    {
     "flight_date": "2025-11-26",
     "scheduled": 20783,
     "cancelled": 62,
     "on_time_rate": 77.55,
     "cancellation_rate": 0.3,
     "avg_arr_delay_min": 16.66
    },
    {
     "flight_date": "2025-11-27",
     "scheduled": 11001,
     "cancelled": 16,
     "on_time_rate": 92.31,
     "cancellation_rate": 0.15,
     "avg_arr_delay_min": 5.64
    },
    {
     "flight_date": "2025-11-28",
     "scheduled": 18380,
     "cancelled": 63,
     "on_time_rate": 84.05,
     "cancellation_rate": 0.34,
     "avg_arr_delay_min": 12.15
    },
    {
     "flight_date": "2025-11-29",
     "scheduled": 20216,
     "cancelled": 1693,
     "on_time_rate": 61.11,
     "cancellation_rate": 8.37,
     "avg_arr_delay_min": 31.11
    },
    {
     "flight_date": "2025-11-30",
     "scheduled": 21576,
     "cancelled": 831,
     "on_time_rate": 50.95,
     "cancellation_rate": 3.85,
     "avg_arr_delay_min": 41.41
    }
   ]
  }
 },
 {
  "id": 7,
  "at": "2026-12-08T17:22:43.046Z",
  "type": "report",
  "tool": "save_report",
  "ok": true,
  "title": "Which airlines and airports should we warn students about before winter break?",
  "body": "**62.91% on-time rate and 8.98% cancellation rate for Envoy Air, and 34.22% on-time rate (18.41% cancelled) at Chicago O'Hare (ORD)** — students booking through these carriers or connecting through Midwest hubs saw the highest risk of cancellations and multi-hour arrival delays during the November 26–30, 2025 Thanksgiving travel window.\n\n> **Sample scope note:** `data/flights.db` only covers **5 days** (`2025-11-26` to `2025-11-30`, 91,956 deduplicated scheduled flights; overall 70.76% on-time rate, 2.90% cancellation rate, 23.12 min average arrival delay). Disruption spiked heavily on November 29–30 (8.37% and 3.85% system-wide cancellation rates), so these warnings reflect performance during that specific 5-day holiday window rather than full-season winter reliability.\n\n---\n\n### Airlines to Flag\n\nUsing the playbook definitions (deduplicated via `SELECT DISTINCT * FROM flights`; **on-time rate** = completed flights with `arr_delay < 15` divided by all scheduled flights; **cancellation rate** = `cancelled = 1` divided by scheduled flights for airlines with at least 1,000 scheduled flights; **average arrival delay** = `AVG(MAX(arr_delay, 0))` over completed flights with early arrivals floored to 0):\n\n| Airline | Scheduled | Cancelled | Cancellation Rate | On-Time Rate | Avg Arrival Delay |\n| :--- | ---: | ---: | ---: | ---: | ---: |\n| **Envoy Air** | 3,807 | 342 | **8.98%** | **62.91%** | 28.27 min |\n| **SkyWest Airlines** | 10,553 | 716 | **6.78%** | 66.70% | **33.60 min** |\n| **JetBlue Airways** | 3,368 | 180 | **5.34%** | **64.25%** | 26.80 min |\n| **Republic Airways** | 4,375 | 221 | **5.05%** | 68.46% | 23.02 min |\n| **PSA Airlines** | 3,060 | 116 | 3.79% | 67.25% | **30.61 min** |\n| **Allegiant Air** | 2,024 | 34 | 1.68% | 65.27% | 29.05 min |\n| **American Airlines** | 12,418 | 262 | 2.11% | 66.38% | 29.25 min |\n| Spirit Airlines | 2,029 | 62 | 3.06% | 69.74% | 21.64 min |\n| United Airlines | 10,600 | 264 | 2.49% | 70.14% | 28.07 min |\n| Frontier Airlines | 3,324 | 72 | 2.17% | 71.51% | 22.26 min |\n| Southwest Airlines | 19,076 | 310 | 1.63% | 73.39% | 15.17 min |\n| Hawaiian Airlines | 1,079 | 2 | 0.19% | 77.29% | 12.33 min |\n| Delta Air Lines | 13,062 | 46 | 0.35% | 78.57% | 16.39 min |\n| Alaska Airlines | 3,181 | 38 | 1.19% | 79.57% | 11.15 min |\n\n- **Highest cancellation & lowest on-time risk:** **Envoy Air** (8.98% cancelled, 62.91% on-time) and **JetBlue Airways** (5.34% cancelled, 64.25% on-time).\n- **Highest delay & high cancellation risk:** **SkyWest Airlines** (33.60 min average arrival delay, 6.78% cancelled, 66.70% on-time), **PSA Airlines** (30.61 min average arrival delay), and **Republic Airways** (5.05% cancelled).\n- **Notable below-average reliability among larger carriers:** **American Airlines** (66.38% on-time, 29.25 min average arrival delay) and **Allegiant Air** (65.27% on-time, 29.05 min average arrival delay).\n\n---\n\n### Airports to Flag\n\nUsing the playbook definitions (scheduled departures including cancelled flights; airports ranked by delay/cancellation only with at least 50 completed flights, and also broken out for major hubs with at least 1,000 scheduled departures):\n\n**Major hubs (`>= 1,000` scheduled departures):**\n- **Chicago O'Hare (`ORD`, Chicago, IL)** — **34.22% on-time rate**, **18.41% cancellation rate** (827 of 4,492 scheduled departures), and **69.60 min** average arrival delay. As the busiest airport in the sample, ORD accounted for the largest hub disruption.\n- **Minneapolis (`MSP`, Minneapolis, MN)** — **51.69% on-time rate**, **2.79% cancellation rate** (38 of 1,362), and **41.30 min** average arrival delay.\n- **Detroit (`DTW`, Detroit, MI)** — **58.52% on-time rate**, **3.90% cancellation rate** (60 of 1,538), and **33.03 min** average arrival delay.\n\n**Smaller/regional Midwest airports (`>= 50` completed flights):**\n- **Worst average arrival delay:** **South Bend (`SBN`)** at **99.91 min** (30.39% on-time, 19.61% cancelled; 102 scheduled / 81 completed) and **Des Moines (`DSM`)** at **74.39 min** (42.31% on-time, 22.60% cancelled; 208 scheduled / 161 completed).\n- **Highest cancellation rates:** **Peoria (`PIA`)** at **23.38%** (18 of 77; 60.86 min delay), **Des Moines (`DSM`)** at **22.60%**, **Green Bay (`GRB`)** at **21.21%** (14 of 66), and **Cedar Rapids (`CID`)** at **20.75%** (22 of 106).\n- **Chicago Midway (`MDW`)** also saw a **13.98%** cancellation rate (132 of 944 scheduled departures) and **52.97%** on-time rate.\n\n---\n\n### SQL Queries Used\n\n**1. Overall 5-day benchmark & airline breakdown**\n```sql\nSELECT COUNT(*) AS scheduled_flights,\n       SUM(CASE WHEN cancelled = 0 AND diverted = 0 THEN 1 ELSE 0 END) AS completed_flights,\n       SUM(CASE WHEN cancelled = 1 THEN 1 ELSE 0 END) AS cancelled_flights,\n       ROUND(100.0 * SUM(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*), 2) AS on_time_rate,\n       ROUND(100.0 * SUM(CASE WHEN cancelled = 1 THEN 1 ELSE 0 END) / COUNT(*), 2) AS cancellation_rate,\n       ROUND(AVG(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay IS NOT NULL THEN MAX(arr_delay, 0) END), 2) AS avg_arr_delay_min\nFROM (SELECT DISTINCT * FROM flights);\n\nSELECT a.airline_name,\n       COUNT(*) AS scheduled_flights,\n       SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 THEN 1 ELSE 0 END) AS completed_flights,\n       SUM(CASE WHEN f.cancelled = 1 THEN 1 ELSE 0 END) AS cancelled_flights,\n       ROUND(100.0 * SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*), 2) AS on_time_rate,\n       ROUND(100.0 * SUM(CASE WHEN f.cancelled = 1 THEN 1 ELSE 0 END) / COUNT(*), 2) AS cancellation_rate,\n       ROUND(AVG(CASE WHEN f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay IS NOT NULL THEN MAX(arr_delay, 0) END), 2) AS avg_arr_delay_min\nFROM (SELECT DISTINCT * FROM flights) f\nJOIN airlines a ON f.airline_code = a.airline_code\nGROUP BY a.airline_name\nORDER BY on_time_rate ASC;\n```\n\n**2. Airport breakdown (`>= 50` completed flights & `>= 1,000` scheduled departures)**\n```sql\nSELECT f.origin AS airport,\n       ap.city,\n       COUNT(*) AS scheduled_departures,\n       SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 THEN 1 ELSE 0 END) AS completed_flights,\n       SUM(CASE WHEN f.cancelled = 1 THEN 1 ELSE 0 END) AS cancelled_flights,\n       ROUND(100.0 * SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*), 2) AS on_time_rate,\n       ROUND(100.0 * SUM(CASE WHEN f.cancelled = 1 THEN 1 ELSE 0 END) / COUNT(*), 2) AS cancellation_rate,\n       ROUND(AVG(CASE WHEN f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay IS NOT NULL THEN MAX(f.arr_delay, 0) END), 2) AS avg_arr_delay_min\nFROM (SELECT DISTINCT * FROM flights) f\nLEFT JOIN airports ap ON f.origin = ap.code\nGROUP BY f.origin, ap.city\nHAVING SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 THEN 1 ELSE 0 END) >= 50\nORDER BY avg_arr_delay_min DESC\nLIMIT 10;\n\nSELECT f.origin AS airport,\n       ap.city,\n       COUNT(*) AS scheduled_departures,\n       SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 THEN 1 ELSE 0 END) AS completed_flights,\n       SUM(CASE WHEN f.cancelled = 1 THEN 1 ELSE 0 END) AS cancelled_flights,\n       ROUND(100.0 * SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*), 2) AS on_time_rate,\n       ROUND(100.0 * SUM(CASE WHEN f.cancelled = 1 THEN 1 ELSE 0 END) / COUNT(*), 2) AS cancellation_rate,\n       ROUND(AVG(CASE WHEN f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay IS NOT NULL THEN MAX(f.arr_delay, 0) END), 2) AS avg_arr_delay_min\nFROM (SELECT DISTINCT * FROM flights) f\nLEFT JOIN airports ap ON f.origin = ap.code\nGROUP BY f.origin, ap.city\nHAVING COUNT(*) >= 1000\nORDER BY on_time_rate ASC\nLIMIT 10;\n```\n",
  "chart": {
   "title": "On-time rate by airline (Nov 26-30, 2025)",
   "unit": "%",
   "labels": [
    "Envoy Air",
    "JetBlue Airways",
    "Allegiant Air",
    "American Airlines",
    "SkyWest Airlines",
    "PSA Airlines",
    "Republic Airways",
    "Spirit Airlines",
    "United Airlines",
    "Frontier Airlines",
    "Southwest Airlines",
    "Hawaiian Airlines",
    "Delta Air Lines",
    "Alaska Airlines"
   ],
   "values": [
    62.91,
    64.25,
    65.27,
    66.38,
    66.7,
    67.25,
    68.46,
    69.74,
    70.14,
    71.51,
    73.39,
    77.29,
    78.57,
    79.57
   ]
  }
 }
];
