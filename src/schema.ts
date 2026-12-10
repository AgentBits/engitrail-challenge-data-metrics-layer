// The shapes the metrics layer works with, the orders table it reads, and the shop's metrics.
// You don't need to change this file: your work is src/registry.ts and src/compile.ts.

/** A column's type. Only integer columns can be summed. */
export type ColumnType = "integer" | "text";

/** The one table the metrics layer reads: its name and the columns it allows. */
export type TableSchema = {
  name: string;
  columns: Readonly<Record<string, ColumnType>>;
};

export type FilterValue = string | number;
export type FilterOp = "=" | "!=" | "<" | "<=" | ">" | ">=" | "in";

/**
 * A condition on one column. `value` is a single string or number for every op except "in",
 * which takes a non-empty list of them.
 */
export type Filter = {
  column: string;
  op: FilterOp;
  value: FilterValue | FilterValue[];
};

/** A metric, defined once and reused for any grouping. */
export type MetricDefinition =
  /** Adds up an integer column over the rows that pass the filters. */
  | { name: string; type: "sum"; column: string; filters?: Filter[] }
  /** Counts the rows that pass the filters. */
  | { name: string; type: "count"; filters?: Filter[] }
  /** Counts the different non-NULL values of a column over the rows that pass the filters. */
  | { name: string; type: "count_distinct"; column: string; filters?: Filter[] }
  /** One metric divided by another, worked out per group from the two totals. */
  | { name: string; type: "ratio"; numerator: string; denominator: string };

/** A checked set of metrics over one table, built by defineMetrics. */
export type Registry = {
  table: TableSchema;
  metrics: ReadonlyMap<string, MetricDefinition>;
};

/** What a dashboard asks for. */
export type MetricRequest = {
  /** Metric names, in the order their columns should appear. At least one. */
  metrics: string[];
  /** Columns to group by, in the order they appear and sort. Empty or missing: one total row. */
  dimensions?: string[];
  /** Conditions every row must pass before anything is counted (joined with AND). */
  where?: Filter[];
};

/** SQL text with "?" placeholders, and the values for them, in order. */
export type CompiledQuery = { sql: string; params: FilterValue[] };

export type Row = Record<string, string | number | null>;

/** The shop's orders table (data/orders.sql). */
export const ORDERS: TableSchema = {
  name: "orders",
  columns: {
    order_id: "integer",
    customer_id: "integer",
    order_month: "text",
    country: "text",
    channel: "text",
    status: "text",
    items: "integer",
    revenue_cents: "integer",
    discount_cents: "integer",
  },
};

const completed: Filter = { column: "status", op: "=", value: "completed" };

/** The metrics the shop's dashboards use. */
export const SHOP_METRICS: MetricDefinition[] = [
  { name: "revenue", type: "sum", column: "revenue_cents", filters: [completed] },
  { name: "orders", type: "count", filters: [completed] },
  { name: "all_orders", type: "count" },
  { name: "customers", type: "count_distinct", column: "customer_id", filters: [completed] },
  { name: "items_sold", type: "sum", column: "items", filters: [completed] },
  {
    name: "refunded_orders",
    type: "count",
    filters: [{ column: "status", op: "=", value: "refunded" }],
  },
  {
    name: "big_orders",
    type: "count",
    filters: [completed, { column: "revenue_cents", op: ">=", value: 10000 }],
  },
  { name: "refund_rate", type: "ratio", numerator: "refunded_orders", denominator: "all_orders" },
  { name: "average_order_value", type: "ratio", numerator: "revenue", denominator: "orders" },
  { name: "items_per_order", type: "ratio", numerator: "items_sold", denominator: "orders" },
];
