const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", async (req, res) => {
  try {
    const r = await db.query(
      "SELECT id, sku, variant, stock FROM products ORDER BY id"
    );
    res.json(r.rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/summary", async (req, res) => {
  try {
    const r = await db.query(`
      SELECT
        p.id, p.sku, p.variant, p.stock, p.min_stock,
        COALESCE(SUM(CASE WHEN t.type='IN' THEN t.qty END), 0) AS qty_in,
        COALESCE(SUM(CASE WHEN t.type='OUT' THEN t.qty END), 0) AS qty_out
      FROM products p
      LEFT JOIN transactions t ON t.product_id = p.id
      GROUP BY p.id ORDER BY p.id
    `);
    res.json(r.rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const r = await db.query(
      "SELECT id, sku, variant, stock FROM products WHERE id=$1",
      [req.params.id]
    );
    if (!r.rows.length) return res.status(404).json({ error: "Product not found" });
    res.json(r.rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { sku, variant, stock } = req.body;
    const r = await db.query(
      "INSERT INTO products (sku, variant, stock) VALUES ($1,$2,$3) RETURNING *",
      [sku, variant, stock || 0]
    );
    res.json(r.rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { sku, variant, stock } = req.body;
    const r = await db.query(
      "UPDATE products SET sku=$1, variant=$2, stock=$3 WHERE id=$4 RETURNING *",
      [sku, variant, stock, req.params.id]
    );
    res.json(r.rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM products WHERE id=$1", [req.params.id]);
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
