const express = require("express");
const client = require("prom-client");

const app = express();
const PORT = 3000;

// Collect default Node.js metrics
client.collectDefaultMetrics();

app.get("/", (req, res) => {
  res.json({
    message: "Hello World"
  });
});

app.get("/products", (req, res) => {
  res.json([
    { id: 1, name: "Laptop" },
    { id: 2, name: "Phone" }
  ]);
});

// Prometheus metrics endpoint
app.get("/metrics", async (req, res) => {
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
});

app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});