# EngiTrail data challenge: A metrics layer that writes safe SQL

A practice challenge from the [EngiTrail](https://engitrail.com) data track. Level: **Intermediate**.
Interview type: **coding**.

## The problem

A small online shop has three dashboards, and each one writes its own SQL. They disagree: finance
says the average order is £58.38, marketing says £61.42. Marketing averaged each country's average
instead of dividing total revenue by total orders. Last week someone also pasted a country name from
a URL straight into a query.

Build a small **metrics layer**: metrics are defined once (`src/schema.ts` has the shop's), and
any dashboard asks for metrics by name, grouped by any columns, with optional filters. Your code
checks the definitions, writes one SQL query for the request, and runs it on the shop's
`orders` table (`data/orders.sql`, loaded into the built-in `node:sqlite`).

You build two modules:

- `src/registry.ts`: `defineMetrics(table, definitions)` checks every definition against the table
  and returns a `Registry`.
- `src/compile.ts`: `compileQuery(registry, request)` returns `{ sql, params }`, and
  `runMetrics(db, registry, request)` runs it and returns plain row objects.

### What each metric means

Each metric is worked out per group (or once, with no dimensions). Its filters pick the rows it
looks at, joined with AND; they don't remove rows from other metrics.

| `type`           | Value                                                                                                                                                                             |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sum`            | The sum of an **integer** column over the rows that pass its filters. `0` when no rows pass.                                                                                      |
| `count`          | The number of rows that pass its filters. `0` when none do.                                                                                                                       |
| `count_distinct` | The number of different non-NULL values of the column over the rows that pass its filters. `0` when none do.                                                                      |
| `ratio`          | `numerator` total divided by `denominator` total **for that group**, as a decimal (never integer division). `NULL` when the denominator is `0`. Both must name non-ratio metrics. |

A ratio is a **ratio of sums**: revenue per order for Germany is Germany's revenue divided by
Germany's orders, and the overall value is all revenue divided by all orders. It is never the
average of per-row or per-group ratios.

### Filters

`{ column, op, value }` with `op` one of `=`, `!=`, `<`, `<=`, `>`, `>=` (one string or finite
number) or `in` (a non-empty list of them). They follow SQL's rules: a row whose column is `NULL`
passes no filter, not even `!=`.

### The result

- Columns: the request's `dimensions` in order, named by their column, then its `metrics` in order,
  named by the metric.
- With dimensions: one row per combination of dimension values that has at least one row passing
  the request's `where` (a group where a metric's own filters match nothing still appears, with
  `0`). Sorted by the dimensions in the order given, ascending, `NULL` first.
- With no dimensions: exactly one row, even when no rows pass `where`.

### Safety

- **Values** (in metric filters and in `where`) are always bound parameters: the SQL text has a `?`
  and the value is in `params`. The SQL text never contains a value, not even a number.
- **Names** (columns, the table, metric aliases) only reach the SQL after they are checked against
  an allowlist: the table's own columns (`Object.hasOwn`, so `"constructor"` isn't a column) and the
  registry. Metric names must match `/^[a-z][a-z0-9_]*$/`.

### Errors

Throw an `Error` whose message contains the text below (`<x>` is the offending name or value).

| Where           | When                                                                                                | Message contains                       |
| --------------- | --------------------------------------------------------------------------------------------------- | -------------------------------------- |
| `defineMetrics` | a name that doesn't match `/^[a-z][a-z0-9_]*$/`                                                     | `invalid metric name "<x>"`            |
| `defineMetrics` | two definitions with the same name                                                                  | `duplicate metric "<x>"`               |
| `defineMetrics` | a type other than the four above                                                                    | `unknown metric type "<x>"`            |
| `defineMetrics` | a `sum` over a `text` column                                                                        | `can't sum text column "<x>"`          |
| `defineMetrics` | a ratio naming a metric that isn't in the list (before or after it)                                 | `unknown metric "<x>"`                 |
| `defineMetrics` | a ratio whose numerator or denominator is a ratio                                                   | `ratio "<name>" can't use ratio "<x>"` |
| `compileQuery`  | `metrics` is empty                                                                                  | `no metrics requested`                 |
| `compileQuery`  | a metric the registry doesn't have                                                                  | `unknown metric "<x>"`                 |
| `compileQuery`  | the same name twice across `dimensions` and `metrics`                                               | `"<x>" is listed twice`                |
| both            | a column (metric, filter, dimension or `where`) the table doesn't have                              | `unknown column "<x>"`                 |
| both            | a filter op that isn't in the list                                                                  | `unknown operator "<x>"`               |
| both            | a filter value of the wrong kind (a list for `=`, an empty list for `in`, `null`, `true`, `NaN`...) | `invalid value for "<column>"`         |

## Constraints

- Use only Node's built-in `node:sqlite`; no other packages. Don't change `src/schema.ts`,
  `src/shop-db.ts` or the data.
- One SQL query per request: no per-group queries, and no maths on the results in JavaScript.
- Never put a value into the SQL text, and never put a name into it that you haven't checked
  against the table's columns or the registry.
- Keep `defineMetrics` and `compileQuery` free of the database: they only build and check. Only
  `runMetrics` touches `db`.

## Done means

- `sum`, `count`, `count_distinct` and `ratio` give the values above, with each metric's own filters,
  for any dimensions and `where`.
- Ratios divide the group's totals, as decimals, and are `NULL` when the denominator is `0`.
- Rows, columns and their order are exactly as described, including `NULL` dimension values and the
  single row with no dimensions.
- Every bad definition or request fails with the message above, and injection attempts through
  values or names change nothing.
- The starter tests and the template's own tests pass, and `npm run typecheck` is clean.

## Getting started

New to this? You need [Node.js](https://nodejs.org) 22.18 or newer. Then:

```sh
npm ci
npm test            # the starter tests fail until you build the two modules
npm run typecheck
```

1. On GitHub, click **Use this template** to make your own copy of this repository.
2. In EngiTrail, open the challenge and connect your copy.
3. Plan your approach on the challenge's Plan board, then build it on the branch EngiTrail
   creates and open a pull request.

When you submit, EngiTrail runs these tests plus extra checks of the same rules on the commit you
submit. Their code isn't shown, so build to the rules above rather than to the tests.
