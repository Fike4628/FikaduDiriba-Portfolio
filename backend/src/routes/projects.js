const express = require('express');
const router  = express.Router();
const db      = require('../db');

const STATIC_PROJECTS = [
  {
    id: 1, title: 'Agro Market Management System',
    description: 'A web-based platform connecting farmers and buyers directly.',
    tech: JSON.stringify(['React','Tailwind CSS','Node.js','Express','MySQL']),
    github: 'https://github.com/Fike4628/agro-market', live: '#', featured: 1,
    color: '#22c55e', emoji: '🌾',
  },
  {
    id: 2, title: 'Rental House System',
    description: 'Property listing and rental management platform.',
    tech: JSON.stringify(['React','Node.js','MySQL']),
    github: 'https://github.com/Fike4628/Rental-house-system', live: '#', featured: 0,
    color: '#f59e0b', emoji: '🏠',
  },
  {
    id: 3, title: 'School Management System',
    description: 'Full-featured school ERP with student enrollment and grade management.',
    tech: JSON.stringify(['React','Node.js','MySQL']),
    github: 'https://github.com/Fike4628/sssms', live: '#', featured: 0,
    color: '#3b82f6', emoji: '🎓',
  },
  {
    id: 4, title: 'Health Center Management System',
    description: 'Digital health records and appointment scheduling.',
    tech: JSON.stringify(['React','Express','MySQL']),
    github: 'https://github.com/Fike4628/Sagure-HCMS', live: '#', featured: 0,
    color: '#ef4444', emoji: '🏥',
  },
  {
    id: 5, title: 'Ethiopia Orthodox Hymns',
    description: 'Mobile-friendly app for Ethiopian Orthodox Church hymns.',
    tech: JSON.stringify(['JavaScript','PHP','MySQL']),
    github: 'https://github.com/Fike4628/orthodox_hymns',
    live: 'https://ethiopia-orthodox-hymns.infinityfree.me/', featured: 0,
    color: '#a78bfa', emoji: '🎵',
  },
  {
    id: 6, title: 'E-Learning Platform',
    description: 'Online learning with course creation, quizzes and progress tracking.',
    tech: JSON.stringify(['React','Node.js','Express','PostgreSQL']),
    github: 'https://github.com/Fike4628/FDTechnova', live: '#', featured: 0,
    color: '#8b5cf6', emoji: '📚',
  },
  {
    id: 7, title: 'Sport League Hub',
    description: 'Sports league management with standings and match schedules.',
    tech: JSON.stringify(['React','Node.js','PostgreSQL']),
    github: 'https://github.com/Fike4628/Sagure-Town-eague-Hub', live: '#', featured: 0,
    color: '#06b6d4', emoji: '🏆',
  },
];

// GET /api/projects
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM projects ORDER BY featured DESC, created_at DESC'
    );
    // Parse tech JSON if stored as string
    const data = rows.map(r => ({
      ...r,
      tech: typeof r.tech === 'string' ? JSON.parse(r.tech) : r.tech,
    }));
    res.json({ success: true, data });
  } catch (err) {
    console.error('DB error, using static data:', err.message);
    res.json({ success: true, data: STATIC_PROJECTS });
  }
});

// GET /api/projects/:id
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM projects WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, message: 'Not found' });
    const r = rows[0];
    res.json({ success: true, data: { ...r, tech: typeof r.tech === 'string' ? JSON.parse(r.tech) : r.tech } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
