# SQL + API validation example

This example shows how a small technical workflow can move from raw signal to decision-ready evidence.

## API contract

Validate that a response:

- returns the expected HTTP status;
- is valid JSON;
- includes an identifier, status, and timestamp;
- keeps numeric quality fields within their documented range;
- records a clear failure reason when validation fails.

## SQL workflow

A practical reporting query should make its assumptions visible:

```sql
SELECT
  signal_type,
  COUNT(*) AS signal_count,
  AVG(quality_score) AS average_quality
FROM signal_events
WHERE created_at >= :from_date
  AND created_at < :to_date
GROUP BY signal_type
ORDER BY signal_count DESC;
```

## Evidence checklist

- [ ] Fixture or sample payload is versioned.
- [ ] Happy path and failure path are covered.
- [ ] Boundary values are tested.
- [ ] Output is reproducible from documented inputs.
- [ ] The README or issue links the validation result.

This is documentation-only and does not change the game engine.