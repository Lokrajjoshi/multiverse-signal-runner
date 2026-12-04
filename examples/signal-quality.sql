-- Evidence-first reporting example.
-- Adapt the table and column names to the SQL system used by your project.
SELECT
  signal,
  COUNT(*) AS observations,
  ROUND(AVG(score), 2) AS average_score,
  MAX(latency_ms) AS peak_latency_ms,
  SUM(CASE WHEN score >= 80 AND latency_ms < 250 THEN 1 ELSE 0 END) AS trusted_observations
FROM signal_observations
GROUP BY signal
ORDER BY trusted_observations DESC, average_score DESC;
