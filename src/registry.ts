// Checks metric definitions once, so the SQL compiler can trust them.
import type { MetricDefinition, Registry, TableSchema } from "./schema.ts";

/**
 * Checks every definition against the table and returns a Registry (metrics keyed by name).
 *
 * Throws an Error whose message contains:
 * - `invalid metric name "<name>"` unless the name matches /^[a-z][a-z0-9_]*$/;
 * - `duplicate metric "<name>"` when two definitions share a name;
 * - `unknown metric type "<type>"` for a type other than sum, count, count_distinct or ratio;
 * - `unknown column "<column>"` for a column (or a filter's column) the table doesn't have;
 * - `can't sum text column "<column>"` for a sum over a text column;
 * - `unknown operator "<op>"` and `invalid value for "<column>"` for a bad filter (see README);
 * - `unknown metric "<name>"` when a ratio names a metric that isn't defined (anywhere in the
 *   list, before or after it);
 * - `ratio "<name>" can't use ratio "<other>"` when a ratio's numerator or denominator is a ratio.
 */
export function defineMetrics(table: TableSchema, definitions: MetricDefinition[]): Registry {
  void table;
  void definitions;
  throw new Error("defineMetrics isn't built yet");
}
