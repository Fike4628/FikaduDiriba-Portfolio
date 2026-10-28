/**
 * run:  node src/seed.js
 * This script creates the database, tables and seeds all data.
 * No mysql CLI needed — uses mysql2 directly.
 */
require('dotenv').config();
const mysql = require('mysql2/promise');

async function run() {
  // Connect without specifying a database first
  const conn = await mysql.createConnection({
    host:     process.env.DB_HOST     || 'localhost',
    port:     parseInt(process.env.DB_PORT || '3306'),
    user:     process.env.DB_USER     || 'root',
    password: process.env.DB_PASSWORD || '',
  });

  console.log('✅  Connected to MySQL');

  const db = process.env.DB_NAME || 'portfolio_db';

  await conn.query(`CREATE DATABASE IF NOT EXISTS \`${db}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
  await conn.query(`USE \`${db}\``);
  console.log(`📦  Using database: ${db}`);

  // ── Create tables ────────────────────────────────────────
  await conn.query(`
    CREATE TABLE IF NOT EXISTS projects (
      id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      title       VARCHAR(200)  NOT NULL,
      description TEXT          NOT NULL,
      tech        JSON          NOT NULL,
      github      VARCHAR(500)  DEFAULT NULL,
      live        VARCHAR(500)  DEFAULT NULL,
      featured    TINYINT(1)    NOT NULL DEFAULT 0,
      color       VARCHAR(20)   DEFAULT '#00d4ff',
      emoji       VARCHAR(10)   DEFAULT '🚀',
      image       VARCHAR(500)  DEFAULT NULL,
      created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  `);

  await conn.query(`
    CREATE TABLE IF NOT EXISTS skills (
      id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      name        VARCHAR(100)  NOT NULL,
      category    ENUM('frontend','backend','database','devops','other') NOT NULL DEFAULT 'other',
      proficiency TINYINT       NOT NULL DEFAULT 80,
      color       VARCHAR(20)   DEFAULT '#00d4ff',
      created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  `);

  await conn.query(`
    CREATE TABLE IF NOT EXISTS contacts (
      id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      name       VARCHAR(100)  NOT NULL,
      email      VARCHAR(200)  NOT NULL,
      subject    VARCHAR(200)  NOT NULL,
      message    TEXT          NOT NULL,
      read_at    TIMESTAMP     NULL DEFAULT NULL,
      created_at TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  `);

  console.log('📋  Tables created');

  // ── Seed projects ────────────────────────────────────────
  const [existing] = await conn.query('SELECT COUNT(*) as cnt FROM projects');
  if (existing[0].cnt === 0) {
    await conn.query(`
      INSERT INTO projects (title, description, tech, github, live, featured, color, emoji) VALUES
      ('Agro Market Management System',
       'A web-based platform connecting farmers and buyers directly.',
       '["React","Tailwind CSS","Node.js","Express","MySQL"]',
       'https://github.com/fikadu-diriba/agro-market', '#', 1, '#22c55e', '🌾'),
      ('School Management System',
       'Full-featured school ERP with student enrollment and grade management.',
       '["React","Node.js","MySQL"]',
       'https://github.com/fikadu-diriba/school-ms', '#', 0, '#3b82f6', '🎓'),
      ('Health Center Management System',
       'Digital health records and appointment scheduling.',
       '["React","Express","MySQL"]',
       'https://github.com/fikadu-diriba/health-center', '#', 0, '#ef4444', '🏥'),
      ('Rental House System',
       'Property listing and rental management platform.',
       '["React","Node.js","MySQL"]',
       'https://github.com/fikadu-diriba/rental-house', '#', 0, '#f59e0b', '🏠'),
      ('Ethiopia Orthodox Hymns',
       'Mobile-friendly app for Ethiopian Orthodox Church hymns.',
       '["React","Node.js","MySQL"]',
       'https://github.com/fikadu-diriba/orthodox-hymns', '#', 0, '#a78bfa', '🎵'),
      ('E-Learning Platform',
       'Online learning with course creation, quizzes and progress tracking.',
       '["React","Node.js","Express","MySQL"]',
       'https://github.com/fikadu-diriba/elearning', '#', 0, '#8b5cf6', '📚'),
      ('Sport League Hub',
       'Sports league management with standings and match schedules.',
       '["React","Node.js","MySQL"]',
       'https://github.com/fikadu-diriba/sport-league', '#', 0, '#06b6d4', '🏆')
    `);
    console.log('🌱  Projects seeded');
  } else {
    console.log('ℹ️   Projects already exist — skipping seed');
  }

  // ── Seed skills ──────────────────────────────────────────
  const [existingSkills] = await conn.query('SELECT COUNT(*) as cnt FROM skills');
  if (existingSkills[0].cnt === 0) {
    await conn.query(`
      INSERT INTO skills (name, category, proficiency, color) VALUES
      ('React',        'frontend',  92, '#61DAFB'),
      ('JavaScript',   'frontend',  82, '#F7DF1E'),
      ('Tailwind CSS', 'frontend',  87, '#38BDF8'),
      ('HTML/CSS',     'frontend',  90, '#E34F26'),
      ('Node.js',      'backend',   88, '#68A063'),
      ('Express',      'backend',   85, '#ffffff'),
      ('Python',       'backend',   72, '#3776AB'),
      ('MySQL',        'database',  80, '#4479A1'),
      ('Git',          'devops',    85, '#F05032'),
      ('Docker',       'devops',    65, '#2496ED'),
      ('Linux',        'devops',    70, '#FCC624')
    `);
    console.log('🌱  Skills seeded');
  } else {
    console.log('ℹ️   Skills already exist — skipping seed');
  }

  await conn.end();
  console.log('🎉  Database setup complete!');
}

run().catch(err => {
  console.error('❌  Setup failed:', err.message);
  process.exit(1);
});
