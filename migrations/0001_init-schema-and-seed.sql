-- Migration number: 0001 	 2026-05-29T10:33:39.868Z
CREATE TABLE IF NOT EXISTS todos (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  name     TEXT NOT NULL,
  deadline DATE NOT NULL
);

INSERT INTO todos (name, deadline) VALUES
('EGP', datetime('now')),
('OSPF', datetime('now')),
('RIPv1', datetime('now')),
('RIPv2', datetime('now'));

