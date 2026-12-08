// server/server.js
const express = require("express");
const path = require("path");
const helmet = require("helmet");
const cors = require("cors");

const errorHandler = require("./middleware/errorHandler");

// Transaction routes
const { router: transactionRoutes } = require("./routes/transactionRoutes.js");

const app = express();

// Middleware
app.use(express.json());
app.use(helmet());
app.use(cors());
app.use(express.static(path.join(__dirname, "../public")));

// Transaction routes
app.use("/api", transactionRoutes);

// Health Check Endpoint
app.get("/api/health", async (req, res, next) => {
  try {
    await Promise.resolve().then(() => {
      res.json({
        success: true,
        message: "Server is running",
        timestamp: new Date(),
      });
    });
  } catch (err) {
    next(err);
  }
});

// Global Error Handler
app.use(errorHandler);

// Server Start
const PORT = process.env.PORT || 8080;

app.listen(PORT, async () => {
  await Promise.resolve().then(() => {
    console.log(`
======================================================
    wiremit server
    Server Running at http://localhost:${PORT}
======================================================
    `);
  });
});
