**62.91% on-time rate and 8.98% cancellation rate for Envoy Air, and 34.22% on-time rate (18.41% cancelled) at Chicago O'Hare (ORD)** — students booking through these carriers or connecting through Midwest hubs saw the highest risk of cancellations and multi-hour arrival delays during the November 26–30, 2025 Thanksgiving travel window.

> **Sample scope note:** `data/flights.db` only covers **5 days** (`2025-11-26` to `2025-11-30`, 91,956 deduplicated scheduled flights; overall 70.76% on-time rate, 2.90% cancellation rate, 23.12 min average arrival delay). Disruption spiked heavily on November 29–30 (8.37% and 3.85% system-wide cancellation rates), so these warnings reflect performance during that specific 5-day holiday window rather than full-season winter reliability.

---

### Airlines to Flag

Using the playbook definitions (deduplicated via `SELECT DISTINCT * FROM flights`; **on-time rate** = completed flights with `arr_delay < 15` divided by all scheduled flights; **cancellation rate** = `cancelled = 1` divided by scheduled flights for airlines with at least 1,000 scheduled flights; **average arrival delay** = `AVG(MAX(arr_delay, 0))` over completed flights with early arrivals floored to 0):

| Airline | Scheduled | Cancelled | Cancellation Rate | On-Time Rate | Avg Arrival Delay |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **Envoy Air** | 3,807 | 342 | **8.98%** | **62.91%** | 28.27 min |
| **SkyWest Airlines** | 10,553 | 716 | **6.78%** | 66.70% | **33.60 min** |
| **JetBlue Airways** | 3,368 | 180 | **5.34%** | **64.25%** | 26.80 min |
| **Republic Airways** | 4,375 | 221 | **5.05%** | 68.46% | 23.02 min |
| **PSA Airlines** | 3,060 | 116 | 3.79% | 67.25% | **30.61 min** |
| **Allegiant Air** | 2,024 | 34 | 1.68% | 65.27% | 29.05 min |
| **American Airlines** | 12,418 | 262 | 2.11% | 66.38% | 29.25 min |
| Spirit Airlines | 2,029 | 62 | 3.06% | 69.74% | 21.64 min |
| United Airlines | 10,600 | 264 | 2.49% | 70.14% | 28.07 min |
| Frontier Airlines | 3,324 | 72 | 2.17% | 71.51% | 22.26 min |
| Southwest Airlines | 19,076 | 310 | 1.63% | 73.39% | 15.17 min |
| Hawaiian Airlines | 1,079 | 2 | 0.19% | 77.29% | 12.33 min |
| Delta Air Lines | 13,062 | 46 | 0.35% | 78.57% | 16.39 min |
| Alaska Airlines | 3,181 | 38 | 1.19% | 79.57% | 11.15 min |

- **Highest cancellation & lowest on-time risk:** **Envoy Air** (8.98% cancelled, 62.91% on-time) and **JetBlue Airways** (5.34% cancelled, 64.25% on-time).
- **Highest delay & high cancellation risk:** **SkyWest Airlines** (33.60 min average arrival delay, 6.78% cancelled, 66.70% on-time), **PSA Airlines** (30.61 min average arrival delay), and **Republic Airways** (5.05% cancelled).
- **Notable below-average reliability among larger carriers:** **American Airlines** (66.38% on-time, 29.25 min average arrival delay) and **Allegiant Air** (65.27% on-time, 29.05 min average arrival delay).

---

### Airports to Flag

Using the playbook definitions (scheduled departures including cancelled flights; airports ranked by delay/cancellation only with at least 50 completed flights, and also broken out for major hubs with at least 1,000 scheduled departures):

**Major hubs (`>= 1,000` scheduled departures):**
- **Chicago O'Hare (`ORD`, Chicago, IL)** — **34.22% on-time rate**, **18.41% cancellation rate** (827 of 4,492 scheduled departures), and **69.60 min** average arrival delay. As the busiest airport in the sample, ORD accounted for the largest hub disruption.
- **Minneapolis (`MSP`, Minneapolis, MN)** — **51.69% on-time rate**, **2.79% cancellation rate** (38 of 1,362), and **41.30 min** average arrival delay.
- **Detroit (`DTW`, Detroit, MI)** — **58.52% on-time rate**, **3.90% cancellation rate** (60 of 1,538), and **33.03 min** average arrival delay.

**Smaller/regional Midwest airports (`>= 50` completed flights):**
- **Worst average arrival delay:** **South Bend (`SBN`)** at **99.91 min** (30.39% on-time, 19.61% cancelled; 102 scheduled / 81 completed) and **Des Moines (`DSM`)** at **74.39 min** (42.31% on-time, 22.60% cancelled; 208 scheduled / 161 completed).
- **Highest cancellation rates:** **Peoria (`PIA`)** at **23.38%** (18 of 77; 60.86 min delay), **Des Moines (`DSM`)** at **22.60%**, **Green Bay (`GRB`)** at **21.21%** (14 of 66), and **Cedar Rapids (`CID`)** at **20.75%** (22 of 106).
- **Chicago Midway (`MDW`)** also saw a **13.98%** cancellation rate (132 of 944 scheduled departures) and **52.97%** on-time rate.

---

### SQL Queries Used

**1. Overall 5-day benchmark & airline breakdown**
```sql
SELECT COUNT(*) AS scheduled_flights,
       SUM(CASE WHEN cancelled = 0 AND diverted = 0 THEN 1 ELSE 0 END) AS completed_flights,
       SUM(CASE WHEN cancelled = 1 THEN 1 ELSE 0 END) AS cancelled_flights,
       ROUND(100.0 * SUM(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*), 2) AS on_time_rate,
       ROUND(100.0 * SUM(CASE WHEN cancelled = 1 THEN 1 ELSE 0 END) / COUNT(*), 2) AS cancellation_rate,
       ROUND(AVG(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay IS NOT NULL THEN MAX(arr_delay, 0) END), 2) AS avg_arr_delay_min
FROM (SELECT DISTINCT * FROM flights);

SELECT a.airline_name,
       COUNT(*) AS scheduled_flights,
       SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 THEN 1 ELSE 0 END) AS completed_flights,
       SUM(CASE WHEN f.cancelled = 1 THEN 1 ELSE 0 END) AS cancelled_flights,
       ROUND(100.0 * SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*), 2) AS on_time_rate,
       ROUND(100.0 * SUM(CASE WHEN f.cancelled = 1 THEN 1 ELSE 0 END) / COUNT(*), 2) AS cancellation_rate,
       ROUND(AVG(CASE WHEN f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay IS NOT NULL THEN MAX(arr_delay, 0) END), 2) AS avg_arr_delay_min
FROM (SELECT DISTINCT * FROM flights) f
JOIN airlines a ON f.airline_code = a.airline_code
GROUP BY a.airline_name
ORDER BY on_time_rate ASC;
```

**2. Airport breakdown (`>= 50` completed flights & `>= 1,000` scheduled departures)**
```sql
SELECT f.origin AS airport,
       ap.city,
       COUNT(*) AS scheduled_departures,
       SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 THEN 1 ELSE 0 END) AS completed_flights,
       SUM(CASE WHEN f.cancelled = 1 THEN 1 ELSE 0 END) AS cancelled_flights,
       ROUND(100.0 * SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*), 2) AS on_time_rate,
       ROUND(100.0 * SUM(CASE WHEN f.cancelled = 1 THEN 1 ELSE 0 END) / COUNT(*), 2) AS cancellation_rate,
       ROUND(AVG(CASE WHEN f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay IS NOT NULL THEN MAX(f.arr_delay, 0) END), 2) AS avg_arr_delay_min
FROM (SELECT DISTINCT * FROM flights) f
LEFT JOIN airports ap ON f.origin = ap.code
GROUP BY f.origin, ap.city
HAVING SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 THEN 1 ELSE 0 END) >= 50
ORDER BY avg_arr_delay_min DESC
LIMIT 10;

SELECT f.origin AS airport,
       ap.city,
       COUNT(*) AS scheduled_departures,
       SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 THEN 1 ELSE 0 END) AS completed_flights,
       SUM(CASE WHEN f.cancelled = 1 THEN 1 ELSE 0 END) AS cancelled_flights,
       ROUND(100.0 * SUM(CASE WHEN f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*), 2) AS on_time_rate,
       ROUND(100.0 * SUM(CASE WHEN f.cancelled = 1 THEN 1 ELSE 0 END) / COUNT(*), 2) AS cancellation_rate,
       ROUND(AVG(CASE WHEN f.cancelled = 0 AND f.diverted = 0 AND f.arr_delay IS NOT NULL THEN MAX(f.arr_delay, 0) END), 2) AS avg_arr_delay_min
FROM (SELECT DISTINCT * FROM flights) f
LEFT JOIN airports ap ON f.origin = ap.code
GROUP BY f.origin, ap.city
HAVING COUNT(*) >= 1000
ORDER BY on_time_rate ASC
LIMIT 10;
```
