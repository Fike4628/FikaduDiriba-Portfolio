-- ============================================================
-- Portfolio Database Schema
-- Run: mysql -u root -p < src/schema.sql
-- ============================================================

CREATE DATABASE IF NOT EXISTS portfolio_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE portfolio_db;

-- ── Projects ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS projects (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title       VARCHAR(200)  NOT NULL,
  description TEXT          NOT NULL,
  tech        JSON          NOT NULL COMMENT 'Array of technology strings',
  github      VARCHAR(500)  DEFAULT NULL,
  live        VARCHAR(500)  DEFAULT NULL,
  featured    TINYINT(1)    NOT NULL DEFAULT 0,
  color       VARCHAR(20)   DEFAULT '#00d4ff',
  emoji       VARCHAR(10)   DEFAULT '🚀',
  created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── Skills ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS skills (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100)  NOT NULL,
  category    ENUM('frontend','backend','database','devops','other') NOT NULL DEFAULT 'other',
  proficiency TINYINT       NOT NULL DEFAULT 80 COMMENT '0-100',
  color       VARCHAR(20)   DEFAULT '#00d4ff',
  created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── Contact messages ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS contacts (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100)  NOT NULL,
  email      VARCHAR(200)  NOT NULL,
  subject    VARCHAR(200)  NOT NULL,
  message    TEXT          NOT NULL,
  read_at    TIMESTAMP     NULL DEFAULT NULL,
  created_at TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
-- Seed Data
-- ============================================================

-- Projects
INSERT INTO projects (title, description, tech, github, live, featured, color, emoji) VALUES
(
  'Agro Market Management System',
  'A web-based platform that connects farmers and buyers directly, allowing farmers to list products and customers to browse and purchase them efficiently.',
  '["React","Tailwind CSS","Node.js","Express","MySQL"]',
  'https://github.com/Fike4628/agro-market',
  '#',
  1, '#22c55e', '🌾'
),
(
  'School Management System',
  'Full-featured school ERP with student enrollment, grade management, attendance tracking and teacher dashboards.',
  '["React","Node.js","MySQL"]',
  'https://github.com/Fike4628/sssms',
  '#',
  0, '#3b82f6', '🎓'
),
(
  'Health Center Management System',
  'Digital health records, appointment scheduling and patient management for local health centers.',
  '["React","Express","MySQL"]',
  'https://github.com/Fike4628/Sagure-HCMS',
  '#',
  0, '#ef4444', '🏥'
),
(
  'Rental House System',
  'Property listing and rental management platform with search, filter and booking functionality.',
  '["React","Node.js","MySQL"]',
  'https://github.com/Rental-house-system',
  '#',
  0, '#f59e0b', '🏠'
),
(
  'Ethiopia Orthodox Hymns',
  'Mobile-friendly app for browsing, searching and playing Ethiopian Orthodox Church hymns.',
  '["React","Node.js","MySQL"]',
  'https://github.com/Fike4628/orthodox_hymns',
  '#',
  0, '#a78bfa', '🎵'
),
(
  'E-Learning Platform',
  'Online learning platform with course creation, video lessons, quizzes and student progress tracking.',
  '["React","Node.js","Express","MySQL"]',
  'https://github.com/Fike4628/FDTechnova',
  '#',
  0, '#8b5cf6', '📚'
),
(
  'Sport League Hub',
  'Sports league management with team standings, match schedules and live score updates.',
  '["React","Node.js","MySQL"]',
  'https:/Fike4628/Sagure-Town-eague-Hub',
  '#',
  0, '#06b6d4', '🏆'
);

-- Skills
INSERT INTO skills (name, category, proficiency, color) VALUES
('React',       'frontend',  92, '#61DAFB'),
('JavaScript',  'frontend',  82, '#F7DF1E'),
('Tailwind CSS','frontend',  87, '#38BDF8'),
('HTML/CSS',    'frontend',  90, '#E34F26'),
('Node.js',     'backend',   88, '#68A063'),
('Express',     'backend',   85, '#ffffff'),
('Python',      'backend',   72, '#3776AB'),
('MySQL',       'database',  80, '#4479A1'),
('Git',         'devops',    85, '#F05032'),
('Docker',      'devops',    65, '#2496ED'),
('Linux',       'devops',    70, '#FCC624');
