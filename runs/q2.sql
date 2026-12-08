SELECT ROUND(100.0 * SUM(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*), 2) AS on_time_rate
FROM (SELECT DISTINCT * FROM flights)
WHERE flight_date BETWEEN '2025-11-26' AND '2025-11-30';
