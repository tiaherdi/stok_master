const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/stats', async (req, res) => {
  try {
    const [totals, critical, chart] = await Promise.all([
      db.query(`
        SELECT
          (SELECT COUNT(*) FROM products) AS total_products,
          COALESCE(SUM(CASE WHEN type='IN' THEN qty ELSE 0 END), 0) AS total_qty_in,
          COALESCE(SUM(CASE WHEN type='OUT' THEN qty ELSE 0 END), 0) AS total_qty_out
        FROM transactions
      `),
      db.query(`SELECT COUNT(*) AS critical_count FROM products WHERE stock < 10`),
      db.query(`
        WITH dates AS (
          SELECT generate_series(
            CURRENT_DATE - INTERVAL '6 days',
            CURRENT_DATE,
            '1 day'
          )::date AS date
        ),
        daily AS (
          SELECT
            date_trunc('day', created_at)::date AS date,
            COALESCE(SUM(CASE WHEN type='IN' THEN qty ELSE 0 END), 0) AS qty_in,
            COALESCE(SUM(CASE WHEN type='OUT' THEN qty ELSE 0 END), 0) AS qty_out
          FROM transactions
          WHERE created_at >= CURRENT_DATE - INTERVAL '6 days'
          GROUP BY 1
        )
        SELECT d.date, COALESCE(t.qty_in, 0) AS qty_in, COALESCE(t.qty_out, 0) AS qty_out
        FROM dates d
        LEFT JOIN daily t ON d.date = t.date
        ORDER BY d.date
      `)
    ]);

    res.json({
      total_products: Number(totals.rows[0].total_products),
      total_qty_in: Number(totals.rows[0].total_qty_in),
      total_qty_out: Number(totals.rows[0].total_qty_out),
      critical_count: Number(critical.rows[0].critical_count),
      chart_data: chart.rows.map(r => ({
        date: r.date,
        qty_in: Number(r.qty_in),
        qty_out: Number(r.qty_out)
      }))
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'server error' });
  }
});

router.post('/', async (req, res) => {
  const { date, items } = req.body;
  if (!items || !Array.isArray(items) || items.length === 0)
    return res.status(400).json({ error: 'items required' });
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    const created = [];
    for (const it of items) {
      const { sku, qty, note, type } = it;
      const txType = (type === 'IN') ? 'IN' : 'OUT';
      if (!sku || !qty) throw new Error('sku and qty required for each item');
      const p = await client.query('SELECT id, stock FROM products WHERE sku=$1', [sku]);
      if (!p.rows[0]) throw new Error(`product ${sku} not found`);
      const prod = p.rows[0];
      const newStock = txType === 'IN'
        ? prod.stock + Number(qty)
        : prod.stock - Number(qty);
      await client.query('UPDATE products SET stock=$1 WHERE id=$2', [newStock, prod.id]);
      const insert = await client.query(
        'INSERT INTO transactions (product_id, qty, type, note, created_at) VALUES ($1,$2,$3,$4,$5::date) RETURNING id, product_id, qty, type, note, created_at',
        [prod.id, qty, txType, note || null, date || new Date().toISOString().slice(0, 10)]
      );
      created.push(insert.rows[0]);
    }
    await client.query('COMMIT');
    res.json({ created });
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    console.error(err);
    res.status(500).json({ error: err.message || 'server error' });
  } finally {
    client.release();
  }
});

router.get('/', async (req, res) => {
  try {
    if (req.query.all === 'true') {
      const q = `
        SELECT t.id, t.qty, t.type, t.note, t.created_at,
               p.sku, p.variant
        FROM transactions t
        JOIN products p ON p.id = t.product_id
        ORDER BY t.id DESC
        LIMIT 200
      `;
      const r = await db.query(q);
      return res.json(r.rows);
    }
    const date = req.query.date || new Date().toISOString().slice(0, 10);
    const q = `
      SELECT t.id, t.qty, t.type, t.note, t.created_at,
             p.sku, p.variant
      FROM transactions t
      JOIN products p ON p.id = t.product_id
      WHERE date_trunc('day', t.created_at) = $1::date
      ORDER BY t.id
    `;
    const r = await db.query(q, [date]);
    res.json(r.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'server error' });
  }
});

module.exports = router;
