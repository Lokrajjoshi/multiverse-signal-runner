# SQL and API validation examples

These examples show one small evidence-first workflow around the Signal Runner domain:

1. A JSON response represents one signal observation.
2. The existing validator checks the response contract before it enters a data pipeline.
3. The SQL example aggregates stored observations into a decision-ready quality view.

## API contract

The documented fixture in [`examples/signal-response.json`](../examples/signal-response.json) contains:

- `signal`: a non-empty signal name
- `score`: an integer from 0 through 100
- `latency_ms`: a non-negative integer

Run the automated contract check with:

~~~bash
npm test
~~~

## SQL reporting

[`examples/signal-quality.sql`](../examples/signal-quality.sql) demonstrates how validated observations can be summarized by signal. The query is intentionally portable SQL; adapt the table name to the system being analyzed.

The query reports observation volume, average quality score, peak latency, and the count of observations that meet the example trust rule. It is a reporting illustration, not a claim about live Bengaluru or production data.
