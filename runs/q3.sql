SELECT a.airline_name,
       ROUND(100.0 * SUM(CASE WHEN f.cancelled = 1 THEN 1 ELSE 0 END) / COUNT(*), 2) AS cancellation_rate
FROM (SELECT DISTINCT * FROM flights) f
JOIN airlines a ON f.airline_code = a.airline_code
WHERE f.flight_date BETWEEN '2025-11-26' AND '2025-11-30'
GROUP BY a.airline_name
HAVING COUNT(*) >= 1000
ORDER BY cancellation_rate DESC
LIMIT 1;
