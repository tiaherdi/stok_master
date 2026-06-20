require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
const db = require("./db");
const geminiRoutes = require("./routes/gemini");
const authRoutes = require('./routes/auth');

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use("/api/gemini", geminiRoutes);
app.use('/api/auth', authRoutes);

app.get("/health", (req, res) => res.json({ ok: true }));

app.get("/api/products", async (req, res) => {
  try {
    const r = await db.query(
      "SELECT id, sku, variant, stock FROM products ORDER BY id",
    );
    res.json(r.rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "server error" });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend listening on ${PORT}`));
