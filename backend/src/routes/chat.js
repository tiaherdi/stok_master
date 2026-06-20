const express = require('express');
const router = express.Router();
const db = require('../db');

function formatResp(text) { return { reply: text }; }

router.post('/', async (req, res) => {
  try {
    const msg = (req.body.message || '').toLowerCase().trim();
    if (!msg) return res.json(formatResp('Silakan kirim pertanyaan tentang stok atau produk.'));

    const has = (...terms) => terms.some(t => msg.includes(t));

    // --- Stok kritis / perlu restock ---
    if (has('kritis', 'restock', 'perlu distok', 'perlu stok', 'butuh stok',
            'kurang stok', 'stok kurang', 'stok rendah', 'hampir habis',
            'habis', 'menipis', 'low stock', 'perlu di-restock', 'harus restock',
            'barang apa', 'produk apa yang')) {
      const r = await db.query(
        'SELECT sku, variant, stock, min_stock FROM products WHERE stock <= 1 OR (min_stock > 0 AND stock < min_stock) ORDER BY stock ASC'
      );
      if (r.rows.length === 0) return res.json(formatResp('Tidak ada produk kritis saat ini. Semua stok aman.'));
      const list = r.rows.map(p => `• ${p.sku} (${p.variant}): ${p.stock} pcs`).join('\n');
      return res.json(formatResp(`Produk yang perlu di-restock (${r.rows.length} item):\n${list}`));
    }

    // --- Total stok semua produk ---
    if (has('sisa stok semua', 'berapa sisa stok', 'total stok', 'stok semua',
            'semua stok', 'stok total', 'berapa total stok')) {
      const r = await db.query('SELECT COALESCE(SUM(stock),0) AS total, COUNT(*) AS produk FROM products');
      return res.json(formatResp(`Total sisa stok: ${r.rows[0].total} pcs dari ${r.rows[0].produk} produk.`));
    }

    // --- Penjualan hari ini ---
    if (has('penjualan hari ini', 'total penjualan hari', 'terjual hari ini',
            'keluar hari ini', 'transaksi hari ini', 'berapa penjualan')) {
      const r = await db.query(
        "SELECT COALESCE(SUM(qty),0) AS total, COUNT(*) AS trx FROM transactions WHERE type='OUT' AND date_trunc('day', created_at) = CURRENT_DATE"
      );
      return res.json(formatResp(`Penjualan hari ini: ${r.rows[0].total} unit dari ${r.rows[0].trx} transaksi.`));
    }

    // --- Penjualan minggu ini ---
    if (has('penjualan minggu', 'terjual minggu', 'keluar minggu')) {
      const r = await db.query(
        "SELECT COALESCE(SUM(qty),0) AS total FROM transactions WHERE type='OUT' AND created_at >= date_trunc('week', CURRENT_DATE)"
      );
      return res.json(formatResp(`Total penjualan minggu ini: ${r.rows[0].total} unit.`));
    }

    // --- Penjualan bulan ini ---
    if (has('penjualan bulan', 'terjual bulan', 'keluar bulan')) {
      const r = await db.query(
        "SELECT COALESCE(SUM(qty),0) AS total FROM transactions WHERE type='OUT' AND created_at >= date_trunc('month', CURRENT_DATE)"
      );
      return res.json(formatResp(`Total penjualan bulan ini: ${r.rows[0].total} unit.`));
    }

    // --- Qty masuk minggu ini ---
    if (has('qty masuk minggu', 'masuk minggu', 'pemasukan minggu', 'stok masuk minggu')) {
      const r = await db.query(
        "SELECT COALESCE(SUM(qty),0) AS total FROM transactions WHERE type='IN' AND created_at >= date_trunc('week', CURRENT_DATE)"
      );
      return res.json(formatResp(`Total stok masuk minggu ini: ${r.rows[0].total} unit.`));
    }

    // --- Qty masuk hari ini ---
    if (has('masuk hari ini', 'pemasukan hari ini', 'stok masuk hari')) {
      const r = await db.query(
        "SELECT COALESCE(SUM(qty),0) AS total FROM transactions WHERE type='IN' AND date_trunc('day', created_at) = CURRENT_DATE"
      );
      return res.json(formatResp(`Total stok masuk hari ini: ${r.rows[0].total} unit.`));
    }

    // --- Stok terbanyak ---
    if (has('stok terbanyak', 'terbanyak', 'stok tertinggi', 'stok paling banyak', 'paling banyak')) {
      const r = await db.query('SELECT sku, variant, stock FROM products ORDER BY stock DESC LIMIT 5');
      const list = r.rows.map((p, i) => `${i + 1}. ${p.sku} (${p.variant}): ${p.stock} pcs`).join('\n');
      return res.json(formatResp(`Produk dengan stok terbanyak:\n${list}`));
    }

    // --- Jumlah produk ---
    if (has('berapa produk', 'total produk', 'jumlah produk', 'berapa sku', 'berapa jenis')) {
      const r = await db.query("SELECT COUNT(*) AS total, COUNT(DISTINCT sku) AS sku FROM products");
      return res.json(formatResp(`Total: ${r.rows[0].total} variant dari ${r.rows[0].sku} SKU produk.`));
    }

    // --- Cari produk by SKU code (SKU-001 style) ---
    const skuCodeMatch = msg.match(/(sku[- ]?\d+)/i);
    if (skuCodeMatch) {
      const sku = skuCodeMatch[1].replace(/\s/, '-').toUpperCase();
      const r = await db.query('SELECT sku, variant, stock FROM products WHERE upper(sku)=$1', [sku]);
      if (!r.rows[0]) return res.json(formatResp(`Produk ${sku} tidak ditemukan.`));
      const p = r.rows[0];
      return res.json(formatResp(`${p.sku} — ${p.variant}: sisa stok ${p.stock} pcs.`));
    }

    // --- Cari produk by nama (fuzzy search di DB) ---
    const words = msg.replace(/[?.,!]/g, '').split(/\s+/).filter(w => w.length > 3);
    if (words.length > 0) {
      const conditions = words.map((_, i) => `(lower(sku) LIKE $${i + 1} OR lower(variant) LIKE $${i + 1})`).join(' OR ');
      const params = words.map(w => `%${w}%`);
      const r = await db.query(`SELECT sku, variant, stock FROM products WHERE ${conditions} ORDER BY stock DESC LIMIT 5`, params);
      if (r.rows.length > 0) {
        const list = r.rows.map(p => `• ${p.sku} (${p.variant}): ${p.stock} pcs`).join('\n');
        return res.json(formatResp(`Hasil pencarian:\n${list}`));
      }
    }

    // --- Fallback ---
    res.json(formatResp(
      'Saya belum mengerti pertanyaan itu. Coba tanya:\n' +
      '• "Produk apa yang perlu di-restock?"\n' +
      '• "Berapa total stok semua produk?"\n' +
      '• "Berapa penjualan hari ini?"\n' +
      '• "Produk dengan stok terbanyak"\n' +
      '• "Berapa stok bantal pelindung?"\n' +
      '• "Total pemasukan minggu ini?"'
    ));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'server error' });
  }
});

module.exports = router;
