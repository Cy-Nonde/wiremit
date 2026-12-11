const fs = require("fs");
const path = require("path");
const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./app.db");

const schema = fs.readFileSync(
  path.join(__dirname, "schema.sql"),
  "utf8"
);

db.exec(schema, (err) => {
  if (err) {
    console.error("Database initialization failed:", err.message);
  } else {
    console.log("Database initialized successfully.");
  }

  db.close();
});
