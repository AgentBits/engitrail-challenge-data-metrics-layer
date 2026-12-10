import { expect, it } from "vitest";
import { compileQuery, runMetrics } from "../../../src/compile";
import { defineMetrics } from "../../../src/registry";
import { ORDERS, SHOP_METRICS } from "../../../src/schema";
import { openShop } from "../../../src/shop-db";

it("groups revenue, orders and customers by country", () => {
  const registry = defineMetrics(ORDERS, SHOP_METRICS);
  expect(
    runMetrics(openShop(), registry, {
      metrics: ["revenue", "orders", "customers"],
      dimensions: ["country"],
    }),
  ).toEqual([
    { country: "DE", revenue: 29400, orders: 3, customers: 2 },
    { country: "FR", revenue: 10500, orders: 4, customers: 3 },
    { country: "GB", revenue: 36000, orders: 6, customers: 4 },
  ]);
});

it("works out a ratio from the totals, not as an average of ratios", () => {
  const registry = defineMetrics(ORDERS, SHOP_METRICS);
  const [total] = runMetrics(openShop(), registry, { metrics: ["average_order_value"] });
  // 75900 cents of completed revenue over 13 completed orders. The average of the three
  // countries' own values (9800, 2625 and 6000) would be 6141.67: wrong.
  expect(total?.average_order_value).toBeCloseTo(75900 / 13, 6);
});

it("rejects a metric or a column it doesn't know", () => {
  const registry = defineMetrics(ORDERS, SHOP_METRICS);
  expect(() => compileQuery(registry, { metrics: ["profit"] })).toThrow('unknown metric "profit"');
  expect(() => compileQuery(registry, { metrics: ["revenue"], dimensions: ["city"] })).toThrow(
    'unknown column "city"',
  );
});
