const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const router = express.Router();

const calculateFee = require("./calculateFee");

const db = new sqlite3.Database("./app.db", (err) => {
  if (err) {
    console.error("Database Error:", err.message);
  } else {
    console.log("Connected to app database.");
  }
});

router.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok"
  });
});

router.post("/transfers", (req, res) => {
  const { customerId, recipientId, amount } = req.body;

  if (
    !customerId ||
    !recipientId ||
    amount === undefined ||
    amount < 10 ||
    amount > 1000
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid input"
    });
  }

  db.get(
    "SELECT id FROM customers WHERE id = ?",
    [customerId],
    (customerErr, customer) => {
      if (customerErr) {
        return res.status(500).json({
          error: customerErr.message
        });
      }

      if (!customer) {
        return res.status(404).json({
          error: "Customer not found"
        });
      }

      db.get(
        "SELECT id FROM recipients WHERE id = ?",
        [recipientId],
        (recipientErr, recipient) => {
          if (recipientErr) {
            return res.status(500).json({
              error: recipientErr.message
            });
          }

          if (!recipient) {
            return res.status(404).json({
              error: "Recipient not found"
            });
          }

          const fee = calculateFee(amount);
          const total = amount + fee;

          db.run(
            `
            INSERT INTO transfers (
              customer_id,
              recipient_id,
              amount,
              fee,
              total,
              status
            )
            VALUES (?, ?, ?, ?, ?, ?)
            `,
            [
              customerId,
              recipientId,
              amount,
              fee,
              total,
              "PENDING"
            ],
            function (err) {
              if (err) {
                return res.status(500).json({
                  error: err.message
                });
              }

              return res.status(201).json({
                id: this.lastID,
                amount,
                fee,
                total,
                status: "PENDING"
              });
            }
          );
        }
      );
    }
  );
});

router.get("/transfers/:id", (req, res) => {
  db.get(
    `
    SELECT
      t.*,
      c.name AS customer,
      r.name AS recipient
    FROM transfers t
    JOIN customers c
      ON c.id = t.customer_id
    JOIN recipients r
      ON r.id = t.recipient_id
    WHERE t.id = ?
    `,
    [req.params.id],
    (err, row) => {
      if (err) {
        return res.status(500).json({
          error: err.message
        });
      }

      if (!row) {
        return res.status(404).json({
          error: "Transfer not found"
        });
      }

      res.json(row);
    }
  );
});

router.patch("/transfers/:id/cancel", (req, res) => {
  db.run(
    `
    UPDATE transfers
    SET status = 'CANCELLED'
    WHERE id = ?
    AND status = 'PENDING'
    `,
    [req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json({
          error: err.message
        });
      }

      if (this.changes === 0) {
        return res.status(409).json({
          error: "Transfer is not pending"
        });
      }

      res.json({
        success: true,
        status: "CANCELLED"
      });
    }
  );
});

router.get("/customers/:id/transfers", (req, res) => {
  let sql = `
    SELECT
      t.*,
      r.name AS recipient
    FROM transfers t
    JOIN recipients r
      ON r.id = t.recipient_id
    WHERE t.customer_id = ?
  `;

  const params = [req.params.id];

  if (req.query.status) {
    sql += " AND t.status = ?";
    params.push(req.query.status.toUpperCase());
  }

  sql += " ORDER BY t.created_at DESC";

  db.all(sql, params, (err, rows) => {
    if (err) {
      return res.status(500).json({
        error: err.message
      });
    }

    res.json(rows);
  });
});

module.exports = router;