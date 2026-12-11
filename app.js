require("./server/routes/initDb");

const express = require("express");

const transactionRoutes = require("./server/routes/transactionRoutes");

const app = express();

app.use(express.json());

app.use("/api", transactionRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
