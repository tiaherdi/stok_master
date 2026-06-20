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
    await db.query(`ALTER TABLE products ADD COLUMN IF NOT EXISTS category VARCHAR(100) DEFAULT 'Umum'`);
    await db.query(`ALTER TABLE products ADD COLUMN IF NOT EXISTS price NUMERIC(12,2) DEFAULT 0`);
    await db.query(`ALTER TABLE products ADD COLUMN IF NOT EXISTS min_stock INTEGER DEFAULT 10`);
    console.log('DB columns ensured');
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
