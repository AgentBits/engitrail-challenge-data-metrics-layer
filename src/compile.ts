// Turns a request (metrics, dimensions, filters) into one SQL query, and runs it.
import type { DatabaseSync } from "node:sqlite";
import type { CompiledQuery, MetricRequest, Registry, Row } from "./schema.ts";

/**
 * Builds one SELECT over registry.table for the request. See the README for the columns, the rows
 * and their order, and how each metric type is worked out.
 *
 * Every filter value goes in `params` behind a "?" placeholder: the SQL text never contains a
 * value. Column and metric names go into the SQL only after they are checked against the table's
 * columns and the registry.
 *
 * Throws an Error whose message contains:
 * - `no metrics requested` when request.metrics is empty;
 * - `unknown metric "<name>"` for a metric the registry doesn't have;
 * - `unknown column "<column>"` for a dimension or a where column the table doesn't have;
 * - `"<name>" is listed twice` when a name appears twice across the dimensions and metrics;
 * - `unknown operator "<op>"` and `invalid value for "<column>"` for a bad where filter.
 */
export function compileQuery(registry: Registry, request: MetricRequest): CompiledQuery {
  void registry;
  void request;
  throw new Error("compileQuery isn't built yet");
}

/** Compiles the request and runs it on the database, returning plain row objects. */
export function runMetrics(db: DatabaseSync, registry: Registry, request: MetricRequest): Row[] {
  void db;
  void registry;
  void request;
  throw new Error("runMetrics isn't built yet");
}
