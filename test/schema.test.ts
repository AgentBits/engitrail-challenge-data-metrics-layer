import { expect, it } from "vitest";
import { ORDERS, SHOP_METRICS } from "../src/schema";
import { openShop } from "../src/shop-db";

it("ORDERS lists exactly the columns of the orders table", () => {
  const info = openShop().prepare("PRAGMA table_info(orders)").all() as {
    name: string;
    type: string;
  }[];
  expect(info.map((c) => [c.name, c.type === "INTEGER" ? "integer" : "text"])).toEqual(
    Object.entries(ORDERS.columns),
  );
});

it("the shop's metrics have different names", () => {
  const names = SHOP_METRICS.map((m) => m.name);
  expect(new Set(names).size).toBe(names.length);
});

it("loads 18 made-up orders", () => {
  expect(openShop().prepare("SELECT COUNT(*) AS n FROM orders").get()).toEqual({ n: 18 });
});
