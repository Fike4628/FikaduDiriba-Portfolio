const mysql = require('mysql2/promise');
require('dotenv').config();

let pool = null;

function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      host:     process.env.DB_HOST     || 'localhost',
      port:     parseInt(process.env.DB_PORT || '3306'),
      user:     process.env.DB_USER     || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME     || 'portfolio_db',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      connectTimeout: 5000,
    });
  }
  return pool;
}

// Wrap query so it never throws uncaught — callers must handle rejection
async function query(sql, params) {
  return getPool().query(sql, params);
}

// Test on startup (non-fatal)
(async () => {
  try {
    const conn = await getPool().getConnection();
    console.log('✅  MySQL connected successfully');
    conn.release();
  } catch (err) {
    console.warn('⚠️   MySQL not available:', err.message);
    console.warn('⚠️   API will use static fallback data until DB is reachable.');
    pool = null; // reset so next request retries
  }
})();

module.exports = { query, getPool };
