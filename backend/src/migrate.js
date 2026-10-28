/**
 * Run: node src/migrate.js
 * Adds the 'image' column to projects table if it doesn't exist.
 */
require('dotenv').config();
const mysql = require('mysql2/promise');

async function run() {
  const conn = await mysql.createConnection({
    host:     process.env.DB_HOST     || 'localhost',
    port:     parseInt(process.env.DB_PORT || '3306'),
    user:     process.env.DB_USER     || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME     || 'portfolio_db',
  });

  console.log('✅  Connected');

  // Add image column if missing
  try {
    await conn.query(`ALTER TABLE projects ADD COLUMN image VARCHAR(500) DEFAULT NULL`);
    console.log('✅  Added image column to projects table');
  } catch (err) {
    if (err.code === 'ER_DUP_FIELDNAME') {
      console.log('ℹ️   image column already exists — skipping');
    } else {
      throw err;
    }
  }

  // Add emoji column if missing (for legacy tables)
  try {
    await conn.query(`ALTER TABLE projects ADD COLUMN emoji VARCHAR(10) DEFAULT '🚀'`);
    console.log('✅  Added emoji column to projects table');
  } catch (err) {
    if (err.code === 'ER_DUP_FIELDNAME') {
      console.log('ℹ️   emoji column already exists — skipping');
    } else {
      throw err;
    }
  }

  await conn.end();
  console.log('🎉  Migration complete! Restart backend now.');
}

run().catch(err => {
  console.error('❌  Migration failed:', err.message);
  process.exit(1);
});
