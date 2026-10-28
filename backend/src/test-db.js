/**
 * Run: node src/test-db.js
 * Tests multiple common passwords to find the right one.
 */
const mysql = require('mysql2/promise');

const PASSWORDS_TO_TRY = [
  '',
  'root',
  'password',
  'mysql',
  '1234',
  '12345',
  '123456',
  'admin',
  'toor',
  'Fike@4628',
  'fike4628',
  'Fike4628',
  'FIKE4628',
];

async function tryPassword(pwd) {
  try {
    const conn = await mysql.createConnection({
      host: 'localhost',
      port: 3306,
      user: 'root',
      password: pwd,
      connectTimeout: 3000,
    });
    await conn.end();
    return true;
  } catch {
    return false;
  }
}

(async () => {
  console.log('Testing MySQL passwords...\n');
  for (const pwd of PASSWORDS_TO_TRY) {
    const ok = await tryPassword(pwd);
    const label = pwd === '' ? '(empty)' : `"${pwd}"`;
    if (ok) {
      console.log(`✅  SUCCESS! Password is: ${label}`);
      console.log(`\nUpdate your .env:\n  DB_PASSWORD=${pwd}`);
      process.exit(0);
    } else {
      console.log(`❌  Failed: ${label}`);
    }
  }
  console.log('\n⚠️  None of the common passwords worked.');
  console.log('Please check MySQL Workbench or your MySQL installation notes for the correct password.');
})();
