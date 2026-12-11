CREATE TABLE IF NOT EXISTS customers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    balance REAL NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS recipients (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS transfers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    customer_id INTEGER NOT NULL,
    recipient_id INTEGER NOT NULL,

    amount REAL NOT NULL CHECK(amount BETWEEN 10 AND 1000),

    fee REAL NOT NULL,

    total REAL NOT NULL,

    status TEXT NOT NULL
    CHECK(status IN ('PENDING','PAID','FAILED','CANCELLED')),

    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (customer_id) REFERENCES customers(id),

    FOREIGN KEY (recipient_id) REFERENCES recipients(id)
);

INSERT OR IGNORE INTO customers (id, name, balance)
VALUES
(1, 'Chris Dupher', 1000.00),
(2, 'Jane Smith', 500.00),
(3, 'Bob Johnson', 250.00);

INSERT OR IGNORE INTO recipients (id, name, email)
VALUES
(1, 'Joe Schmoe', 'joe.schmoe@gmail.com'),
(2, 'Jay Moe', 'jay.moe@gmail.com'),
(3, 'Holl Loe', 'holl.loe@gmail.com'),
(4, 'Neil Rushmore', 'neil.rushmore@gmail.com');

INSERT OR IGNORE INTO transfers (
    id,
    customer_id,
    recipient_id,
    amount,
    fee,
    total,
    status,
    created_at
)
VALUES
(1, 1, 1, 100.00, 3.00, 103.00, 'PAID', datetime('now','-10 days')),
(2, 1, 2, 50.00, 1.50, 51.50, 'PENDING', datetime('now','-9 days')),
(3, 1, 3, 25.00, 0.75, 25.75, 'FAILED', datetime('now','-8 days')),
(4, 1, 4, 10.00, 0.30, 10.30, 'CANCELLED', datetime('now','-7 days')),
(5, 2, 1, 200.00, 6.00, 206.00, 'PAID', datetime('now','-6 days')),
(6, 2, 2, 150.00, 4.50, 154.50, 'PENDING', datetime('now','-5 days')),
(7, 2, 3, 75.00, 2.25, 77.25, 'FAILED', datetime('now','-4 days')),
(8, 3, 4, 25.00, 0.75, 25.75, 'PAID', datetime('now','-3 days')),
(9, 3, 2, 50.00, 1.50, 51.50, 'PENDING', datetime('now','-2 days')),
(10, 3, 1, 100.00, 3.00, 103.00, 'PAID', datetime('now','-1 day'));