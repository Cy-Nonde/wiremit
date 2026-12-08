const express = require("express");

const sqlite3 = require("sqlite3").verbose;

const router = express.Router;

const calculate_fee = require ("./calculateFee.js");

const customers = new sqlite3.Database("./customers.db", (err) => {
  
  if (err) {
    console.error("Customers Database Error:", err.message);
  } else {
    console.log("Connected to Customers database.");

    customers.run(`
      
      CREATE TABLE IF NOT EXISTS customers (
      
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        
        name TEXT NOT NULL,
        
        balance DOUBLE NOT NULL DEFAULT 0

        )
      `);

    customers.run(`  
      INSERT INTO customers (
      name, 
      balance
      ) 
      VALUES 
      ('Chris Dupher', 1000.00)
      `);

    customers.run(`
      INSERT INTO customers (
      name, 
      balance
      ) 
      VALUES 
      ('Jane Smith', 500.00)
      `);

    customers.run(`
      INSERT INTO customers (
      name, 
      balance
      ) 
      VALUES 
      ('Bob Johnson', 250.00)
    `);

  };

});

const recipients = new sqlite3.Database("./recipients.db", (err) => {
  
  if (err) {
    console.error("Recipients Database Error:", err.message);
  } else {
    console.log("Connected to Recipients database.");

    recipients.run(`

      CREATE TABLE IF NOT EXISTS recipients (

        id INTEGER PRIMARY KEY AUTOINCREMENT,
        
        name TEXT NOT NULL,
        
        email TEXT NOT NULL

      )

    `);

    recipients.run(`
      INSERT INTO recipients (
      name, 
      email
      ) 
      VALUES 
      ('Joe Schmoe', 'joe.schmoe@gmail.com')
      `);

    recipients.run(`
      INSERT INTO recipients (
      name, 
      email
      ) 
      VALUES 
      ('Jay Moe', 'jay.moe@gmail.com')
      `);

    recipients.run(`
      INSERT INTO recipients (
      name, 
      email
      ) 
      VALUES 
      ('Holl Loe', 'holl.loe@gmail.com')
    `);

    recipients.run(`
      INSERT INTO recipients (
      name, 
      email
      ) 
      VALUES 
      ('Neil Rushmore', 'neil.rushmore@gmail.com')

    `);

  };

});

const transfers = new sqlite3.Database("./transfers.db", (err) => {
  
  if (err) {
    console.error("Transfers Database Error:", err.message);
  } else {
    console.log("Connected to Transfers database.");

    transfers.run(`

      CREATE TABLE IF NOT EXISTS transfers (

        id INTEGER PRIMARY KEY AUTOINCREMENT,
        
        customer TEXT NOT NULL,
  CHECK(TRIM(customer) <> ''),

        recipient TEXT NOT NULL
	CHECK(TRIM(recipient) <> ''),
        
        amount DOUBLE NOT NULL,
  CHECK(amount BETWEEN 10 AND 1000),
        
        fee DOUBLE,
        
        total DOUBLE NOT NULL,

        status NOT NULL
  CHECK(TRIM(status) IN ('PENDING', 'PAID', 'FAILED', 'CANCELLED')),
        
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP

      )
    `);

    transfers.run(`
    INSERT INTO transfers (
      customer, 
      recipient,
      amount,
      fee,
      total,
      status,
      created_at
      ) 
      VALUES 
      ('Chris Dupher', 'Joe Schmoe', 100.00, 3.00, 103.00, 'PAID', CURRENT_TIMESTAMP("now", -3 days))
      `);

    transfers.run(`
    INSERT INTO transfers (
      customer, 
      recipient,
      amount,
      fee,
      total,
      status,
      created_at
      ) 
      VALUES 
      ('Chris Dupher', 'Jay Moe', 50.00, 1.50, 51.50, 'PENDING', CURRENT_TIMESTAMP("now", -2 days))
    `);

    transfers.run(`
    INSERT INTO transfers (
      customer, 
      recipient,
      amount,
      fee,
      total,
      status,
      created_at
      ) 
      VALUES 
      ('Chris Dupher', 'Holl Loe', 25.00, 0.75, 25.75, 'FAILED', CURRENT_TIMESTAMP("now", -1 days))
    `);

    transfers.run(`
    INSERT INTO transfers (
      customer, 
      recipient,
      amount,
      fee,
      total,
      status,
      created_at
      ) 
      VALUES 
      ('Chris Dupher', 'Neil Rushmore', 10.00, 0.30, 10.30, 'CANCELLED', CURRENT_TIMESTAMP("now"))
    `);

    transfers.run(`
    INSERT INTO transfers (
      customer, 
      recipient,
      amount,
      fee,
      total,
      status,
      created_at
      ) 
      VALUES 
      ('Jane Smith', 'Joe Schmoe', 1000.00, 30.00, 1030.00, 'PAID', CURRENT_TIMESTAMP("now", -5 days))
      `);

    transfers.run(`
    INSERT INTO transfers (
      customer, 
      recipient,
      amount,
      fee,
      total,
      status,
      created_at
      ) 
      VALUES 
      ('Jane Smith', 'Jay Moe', 500.00, 15.00, 515.00, 'PENDING', CURRENT_TIMESTAMP("now", -4 days))
      `);

      transfers.run(`
    INSERT INTO transfers (
      customer, 
      recipient,
      amount,
      fee,
      total,
      status,
      created_at
      ) 
      VALUES 
      ('Jane Smith', 'Jay Moe', 500.00, 15.00, 515.00, 'PAID', CURRENT_TIMESTAMP("now", -3 days))
        `);

    transfers.run(`
    INSERT INTO transfers (
      customer, 
      recipient,
      amount,
      fee,
      total,
      status,
      created_at
      ) 
      VALUES 
      ('Jane Smith', 'Holl Loe', 25.00, 0.75, 25.75, 'FAILED', CURRENT_TIMESTAMP("now", -2 days))
    `);

    transfers.run(` 
    INSERT INTO transfers (
      customer, 
      recipient,
      amount,
      fee,
      total,
      status,
      created_at
      ) 
      VALUES 
      ('Jane Smith', 'Neil Rushmore', 10.00, 0.30, 10.30, 'CANCELLED', CURRENT_TIMESTAMP("now"))
    `);

    transfers.run(`
    INSERT INTO transfers (
      customer, 
      recipient,
      amount,
      fee,
      total,
      status,
      created_at
      ) 
      VALUES 
      ('Bob Johnson', 'Neil Rushmore', 10.00, 0.30, 10.30, 'PAID', CURRENT_TIMESTAMP("now"))
    `);

    transfers.run(`
    INSERT INTO transfers (
      customer, 
      recipient,
      amount,
      fee,
      total,
      status,
      created_at
      ) 
      VALUES 
      ('Bob Johnson', 'Holl Loe', 25.00, 0.75, 25.75, 'PENDING', CURRENT_TIMESTAMP("now", -1 days))
      
    `, (err) => {
      if (err) {
        console.error("Error creating table:", err.message);
      } else {
        console.log("transfers table ready.");
      }
    }); //closes transfer.run
  } //closes first else
}); //closes database connector

router.get("/health", (req, res) => {
  
    const { customers, recipients, transfers } = require("./transactionRoutes");

    const { customers, recipients, transfers } = req.body;
  
      if (!req.body) {
  
        return res.status(500).json({ status: "error", message: "Database connection failed" });
  
     } else {
  
      return res.status(200).json({ status: "ok" });
  
    }

  });

router.post("/transfers", (req, res) => {
  
  const { customerId, recipientId, amount } = req.body;
  if ( customerId || recipientId || !amount < 10 || !amount > 1000 ) { 
      
    const fee = calculate_fee(amount);
      
      const total = amount + fee;
      
      transfers.status = "PENDING";

      return res.status(201).json({ fee, total });

} else {

    return res.status(400).json({

      success: false,

      message: "invalid input",

    });

  }

});

router.get("/transfers/:id", (req, res) => {

  if (req.url.match("/transfers/:id")) {
    return fetch(`/transfers/${req.params.id}`)
      .then((response) => response.json())
      .then((data) => {
        res.json(data);
      })
    } else {
      res.status(404).json({ error: "Invalid endpoint" });
    }

});

router.patch("/transfers/:id/cancel", (req, res) => {

  if (req.url.match("/transfers/:id/cancel")) {
      
    res.body = JSON.stringify({ status: "CANCELLED" })

  } else {
    res.status(409).json({ error: "Transfer is not pending" });
  }

});

router.get("/customers/:id/transfers", (req, res) => {

  if (req.url.match("/customers/:id/transfers")) {

    const { status } = req.query;

    return fetch(`/customers/${req.params.id}/transfers`)
      .then((response) => response.json())
      .then((data) => {
        res.json(data);
      })
  
    } else if (req.query.status) {
      return fetch(`/customers/${req.params.id}/transfers?status=${req.query.status}`)
        .then((response) => response.json()) 
        .then((data) => {
          res.json(data);
        })
    }
    
});
      
//router.get("/transfer", (req, res) => {
  //transfers.all(
    //"SELECT * FROM transfer ORDER BY updated_at DESC, id DESC",
    //[],
    //(err, rows) => {
      //if (err) {
        //return res.status(500).json(err);
      //}

      //res.json(rows);
    //}
  //);
//});

module.exports = router;