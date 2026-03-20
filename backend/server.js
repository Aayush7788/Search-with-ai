const express = require("express");
const cors = require("cors");
const { parseQuery } = require("./geminiService");
const products = require("./products");

const app = express();

app.use(cors());
app.use(express.json());

// Route 1: POST /api/parse-filter
app.post("/api/parse-filter", async (req, res) => {
  const { query } = req.body;
  
  if (!query || typeof query !== "string") {
    return res.status(400).json({ error: "Invalid query" });
  }

  const filter = await parseQuery(query);
  res.json({ filter });
});

// Route 2: GET /api/products
app.get("/api/products", (req, res) => {
  res.json({ products });
});

const PORT = process.env.PORT || 5000;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
