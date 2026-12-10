// The shop's database. You don't need to change this file.
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

/** A fresh in-memory copy of the orders table (data/orders.sql). Changes never touch the file. */
export function openShop(): DatabaseSync {
  const db = new DatabaseSync(":memory:");
  db.exec(readFileSync(new URL("../data/orders.sql", import.meta.url), "utf8"));
  return db;
}
