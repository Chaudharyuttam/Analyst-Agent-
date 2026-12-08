SELECT ROUND(AVG(MAX(arr_delay, 0)), 2) AS avg_arr_delay
FROM (SELECT DISTINCT * FROM flights)
WHERE cancelled = 0
  AND diverted = 0
  AND arr_delay IS NOT NULL
  AND flight_date BETWEEN '2025-11-26' AND '2025-11-30';
