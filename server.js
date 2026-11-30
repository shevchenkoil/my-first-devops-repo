const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = process.env.APP_PORT || 4000;

const pool = new Pool({
  host: process.env.DB_HOST || 'postgres-db',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'app_db',
  user: process.env.DB_USER || 'dev_user',
  password: process.env.DB_PASSWORD || 'strong_pass_123',
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/api/data', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({ db: 'connected' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/items/count', async (req, res) => {
  try {
    const result = await pool.query('SELECT COUNT(*) FROM items');
    res.status(200).send(String(result.rows[0].count));
  } catch (err) {
    res.status(500).send('0');
  }
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Server started on port ${port}`);
});
