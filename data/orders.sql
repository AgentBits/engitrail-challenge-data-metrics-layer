-- A small made-up shop's orders, one row per order. Money is in integer cents.
CREATE TABLE orders (
  order_id       INTEGER PRIMARY KEY,
  customer_id    INTEGER NOT NULL,
  order_month    TEXT NOT NULL,     -- 'YYYY-MM'
  country        TEXT NOT NULL,     -- ISO country code
  channel        TEXT,              -- 'web' or 'app'; NULL when the old checkout didn't record it
  status         TEXT NOT NULL,     -- 'completed', 'refunded' or 'cancelled'
  items          INTEGER NOT NULL,
  revenue_cents  INTEGER NOT NULL,
  discount_cents INTEGER NOT NULL
);

INSERT INTO orders VALUES
  (1,  101, '2026-01', 'GB', 'web', 'completed', 2,  4200,    0),
  (2,  102, '2026-01', 'GB', 'app', 'completed', 1,  1800,  200),
  (3,  101, '2026-01', 'GB', 'web', 'refunded',  1,  2500,    0),
  (4,  103, '2026-01', 'DE', 'web', 'completed', 5, 15000, 1500),
  (5,  104, '2026-01', 'FR', NULL,  'completed', 1,   900,    0),
  (6,  105, '2026-02', 'GB', 'app', 'completed', 3,  6300,    0),
  (7,  101, '2026-02', 'GB', 'web', 'completed', 1,  2100,  100),
  (8,  103, '2026-02', 'DE', 'app', 'cancelled', 2,  4000,    0),
  (9,  106, '2026-02', 'DE', 'web', 'completed', 4, 12000,    0),
  (10, 107, '2026-02', 'FR', 'web', 'completed', 2,  3000,  300),
  (11, 104, '2026-02', 'FR', 'app', 'refunded',  1,  1500,    0),
  (12, 102, '2026-03', 'GB', 'app', 'completed', 2,  3600,    0),
  (13, 108, '2026-03', 'GB', NULL,  'completed', 6, 18000, 2000),
  (14, 103, '2026-03', 'DE', 'web', 'completed', 1,  2400,    0),
  (15, 109, '2026-03', 'FR', 'web', 'completed', 1,  1200,    0),
  (16, 107, '2026-03', 'FR', 'web', 'completed', 3,  5400,  400),
  (17, 110, '2026-03', 'DE', 'app', 'refunded',  2,  5000,    0),
  (18, 105, '2026-03', 'GB', 'app', 'cancelled', 1,  1100,    0);
