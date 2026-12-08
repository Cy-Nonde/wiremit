CREATE TABLE IF NOT EXISTS customers (
      
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        
        name TEXT NOT NULL,
        
        balance DOUBLE NOT NULL DEFAULT 0

      )

      INSERT INTO customers (
      name, 
      balance
      ) 
      VALUES 
      ('Chris Dupher', 1000.00)

      INSERT INTO customers (
      name, 
      balance
      ) 
      VALUES 
      ('Jane Smith', 500.00)

      INSERT INTO customers (
      name, 
      balance
      ) 
      VALUES 
      ('Bob Johnson', 250.00)

CREATE TABLE IF NOT EXISTS recipients (

        c.id WITH customers AS c INTEGER FOREIGN KEY REFERENCES customers(id) ON DELETE CASCADE,
        
        r.name WITH recipients AS r TEXT NOT NULL,
        
        r.email WITH recipients AS r TEXT NOT NULL

      )

      INSERT INTO recipients (
      r.name, 
      r.email
      ) 
      VALUES 
      ('Joe Schmoe', 'joe.schmoe@gmail.com')

      INSERT INTO recipients (
      r.name, 
      r.email
      ) 
      VALUES 
      ('Jay Moe', 'jay.moe@gmail.com')

      INSERT INTO recipients (
      r.name, 
      r.email
      ) 
      VALUES 
      ('Holl Loe', 'holl.loe@gmail.com')

      INSERT INTO recipients (
      r.name, 
      r.email
      ) 
      VALUES 
      ('Neil Rushmore', 'neil.rushmore@gmail.com')

CREATE TABLE IF NOT EXISTS transfers (

        c.id WITH customers AS c INTEGER FOREIGN KEY REFERENCES customers(id) ON DELETE CASCADE,
        
        t.customer WITH transfers AS t FOREIGN KEY REFERENCES customers(name) ON DELETE CASCADE,
  CHECK(TRIM(customer) <> ''),

        t.recipient WITH transfers AS t FOREIGN KEY REFERENCES recipients(name) ON DELETE CASCADE,
	CHECK(TRIM(recipient) <> ''),
        
        t.amount WITH transfers AS t DOUBLE NOT NULL,
  CHECK(TRIM(amount) BETWEEN 10 AND 1000),
        
        t.fee WITH transfers AS t DOUBLE,
        
        t.total WITH transfers AS t DOUBLE NOT NULL,

        t.status WITH transfers AS t NOT NULL
  CHECK(TRIM(status) IN ('PENDING', 'PAID', 'FAILED', 'CANCELLED')),
        
        t.created_at WITH transfers AS t DATETIME DEFAULT CURRENT_TIMESTAMP

      )

    INSERT INTO transfers (
      t.customer, 
      t.recipient,
      t.amount,
      t.fee,
      t.total,
      t.status,
      t.created_at
      ) 
      VALUES 
      ('Chris Dupher', 'Joe Schmoe', 100.00, 3.00, 103.00, 'PAID', CURRENT_TIMESTAMP("now", -3 days))

    INSERT INTO transfers (
      t.customer, 
      t.recipient,
      t.amount,
      t.fee,
      t.total,
      t.status,
      t.created_at
      ) 
      VALUES 
      ('Chris Dupher', 'Jay Moe', 50.00, 1.50, 51.50, 'PENDING', CURRENT_TIMESTAMP("now", -2 days))

    INSERT INTO transfers (
      t.customer, 
      t.recipient,
      t.amount,
      t.fee,
      t.total,
      t.status,
      t.created_at
      ) 
      VALUES 
      ('Chris Dupher', 'Holl Loe', 25.00, 0.75, 25.75, 'FAILED', CURRENT_TIMESTAMP("now", -1 days))

    INSERT INTO transfers (
      t.customer, 
      t.recipient,
      t.amount,
      t.fee,
      t.total,
      t.status,
      t.created_at
      ) 
      VALUES 
      ('Chris Dupher', 'Neil Rushmore', 10.00, 0.30, 10.30, 'CANCELLED', CURRENT_TIMESTAMP("now"))

    INSERT INTO transfers (
      t.customer, 
      t.recipient,
      t.amount,
      t.fee,
      t.total,
      t.status,
      t.created_at
      ) 
      VALUES 
      ('Jane Smith', 'Joe Schmoe', 1000.00, 30.00, 1030.00, 'PAID', CURRENT_TIMESTAMP("now", -5 days))

    INSERT INTO transfers (
      t.customer, 
      t.recipient,
      t.amount,
      t.fee,
      t.total,
      t.status,
      t.created_at
      ) 
      VALUES 
      ('Jane Smith', 'Jay Moe', 500.00, 15.00, 515.00, 'PENDING', CURRENT_TIMESTAMP("now", -4 days))

    INSERT INTO transfers (
      t.customer, 
      t.recipient,
      t.amount,
      t.fee,
      t.total,
      t.status,
      t.created_at
      ) 
      VALUES 
      ('Jane Smith', 'Jay Moe', 500.00, 15.00, 515.00, 'PAID', CURRENT_TIMESTAMP("now", -3 days))

    INSERT INTO transfers (
      t.customer, 
      t.recipient,
      t.amount,
      t.fee,
      t.total,
      t.status,
      t.created_at
      ) 
      VALUES 
      ('Jane Smith', 'Holl Loe', 25.00, 0.75, 25.75, 'FAILED', CURRENT_TIMESTAMP("now", -2 days))

    INSERT INTO transfers (
      t.customer, 
      t.recipient,
      t.amount,
      t.fee,
      t.total,
      t.status,
      t.created_at
      ) 
      VALUES 
      ('Jane Smith', 'Neil Rushmore', 10.00, 0.30, 10.30, 'CANCELLED', CURRENT_TIMESTAMP("now"))

    INSERT INTO transfers (
      t.customer, 
      t.recipient,
      t.amount,
      t.fee,
      t.total,
      t.status,
      t.created_at
      ) 
      VALUES 
      ('Bob Johnson', 'Neil Rushmore', 10.00, 0.30, 10.30, 'PAID', CURRENT_TIMESTAMP("now"))

    INSERT INTO transfers (
      t.customer, 
      t.recipient,
      t.amount,
      t.fee,
      t.total,
      t.status,
      t.created_at
      ) 
      VALUES 
      ('Bob Johnson', 'Holl Loe', 25.00, 0.75, 25.75, 'PENDING', CURRENT_TIMESTAMP("now", -1 days))

     module.exports = {
        customers,
        recipients,
        transfers
      };