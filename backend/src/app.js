require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const db = require('./db');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const transactionsRoutes = require('./routes/transactions');
const chatRoutes = require('./routes/chat');

const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',')
  : ['http://localhost:5173'];
app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/transactions', transactionsRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/gemini', chatRoutes);

async function initDb() {
  try {
    await db.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        name TEXT,
        created_at TIMESTAMP DEFAULT now()
      )
    `);
    await db.query(`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        sku TEXT NOT NULL,
        variant TEXT,
        stock INTEGER DEFAULT 0,
        category VARCHAR(100) DEFAULT 'Umum',
        price NUMERIC(12,2) DEFAULT 0,
        min_stock INTEGER DEFAULT 10,
        created_at TIMESTAMP DEFAULT now()
      )
    `);
    await db.query(`
      CREATE TABLE IF NOT EXISTS transactions (
        id SERIAL PRIMARY KEY,
        product_id INTEGER REFERENCES products(id),
        sku TEXT,
        variant TEXT,
        qty INTEGER NOT NULL,
        type TEXT NOT NULL,
        note TEXT,
        date DATE,
        created_at TIMESTAMP DEFAULT now()
      )
    `);
    await db.query(`ALTER TABLE products ADD COLUMN IF NOT EXISTS category VARCHAR(100) DEFAULT 'Umum'`);
    await db.query(`ALTER TABLE products ADD COLUMN IF NOT EXISTS price NUMERIC(12,2) DEFAULT 0`);
    await db.query(`ALTER TABLE products ADD COLUMN IF NOT EXISTS min_stock INTEGER DEFAULT 10`);
    await db.query(`ALTER TABLE transactions ADD COLUMN IF NOT EXISTS sku TEXT`);
    await db.query(`ALTER TABLE transactions ADD COLUMN IF NOT EXISTS variant TEXT`);
    await db.query(`ALTER TABLE transactions ADD COLUMN IF NOT EXISTS date DATE`);
    console.log('DB init done');
  } catch (e) {
    console.error('DB init error:', e.message);
  }
}

process.on('uncaughtException', (err) => console.error('Uncaught exception:', err.message));
process.on('unhandledRejection', (err) => console.error('Unhandled rejection:', err?.message || err));

const http = require('http');
const PORT = process.env.PORT || 4000;
const server = http.createServer(app);
server.listen(PORT, async () => {
  console.log(`Backend listening on ${PORT}`);
  await initDb();
});
