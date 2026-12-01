const express = require('express');
const router  = express.Router();
const db      = require('../db');

const STATIC_PROJECTS = [
  { id:1, title:'Agro Market Management System', description:'A web-based platform connecting farmers and buyers directly.', tech:['React','Tailwind CSS','Node.js','Express','MySQL'], github:'https://github.com/Fike4628/agro-market', live:'#', featured:1, color:'#22c55e', emoji:'🌾', image:'/projects/AgroMarketManagementSystem.png' },
  { id:2, title:'Rental House System', description:'Property listing and rental management platform.', tech:['React','Node.js','MySQL'], github:'https://github.com/Fike4628/Rental-house-system', live:'#', featured:0, color:'#f59e0b', emoji:'🏠', image:'/projects/RentalHouseSystem.png' },
  { id:3, title:'School Management System', description:'Full-featured school ERP with student enrollment and grade management.', tech:['React','Node.js','MySQL'], github:'https://github.com/Fike4628/sssms', live:'#', featured:0, color:'#3b82f6', emoji:'🎓', image:'/projects/SchoolManagementSystem.png' },
  { id:4, title:'Health Center Management System', description:'Digital health records and appointment scheduling.', tech:['React','Express','MySQL'], github:'https://github.com/Fike4628/Sagure-HCMS', live:'#', featured:0, color:'#ef4444', emoji:'🏥', image:'/projects/HealthCenterManagementSystem.png' },
  { id:5, title:'Ethiopia Orthodox Hymns', description:'Mobile-friendly app for Ethiopian Orthodox Church hymns.', tech:['JavaScript','PHP','MySQL'], github:'https://github.com/Fike4628/orthodox_hymns', live:'https://ethiopia-orthodox-hymns.infinityfree.me/', featured:0, color:'#a78bfa', emoji:'🎵', image:'/projects/EthiopiaOrthodoxHymns.png' },
  { id:6, title:'E-Learning Platform', description:'Online learning with course creation, quizzes and progress tracking.', tech:['React','Node.js','Express','PostgreSQL'], github:'https://github.com/Fike4628/FDTechnova', live:'#', featured:0, color:'#8b5cf6', emoji:'📚', image:'/projects/E-Learning.png' },
  { id:7, title:'Sport League Hub', description:'Sports league management with standings and match schedules.', tech:['React','Node.js','PostgreSQL'], github:'https://github.com/Fike4628/Sagure-Town-eague-Hub', live:'#', featured:0, color:'#06b6d4', emoji:'🏆', image:'/projects/SportLeagueHub.png' },
];

const parseTech = t => {
  if (Array.isArray(t)) return t;
  if (typeof t === 'string') { try { return JSON.parse(t); } catch { return t.split(',').map(x=>x.trim()); } }
  return [];
};

router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM projects ORDER BY featured DESC, created_at DESC');
    return res.json({ success:true, data: rows.map(r => ({ ...r, tech: parseTech(r.tech) })) });
  } catch (err) {
    console.warn('⚠️  projects fallback:', err.message);
    return res.json({ success:true, data: STATIC_PROJECTS });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM projects WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ success:false, message:'Not found' });
    const r = rows[0];
    return res.json({ success:true, data: { ...r, tech: parseTech(r.tech) } });
  } catch (err) {
    const found = STATIC_PROJECTS.find(p => p.id == req.params.id);
    if (found) return res.json({ success:true, data: found });
    return res.status(404).json({ success:false, message:'Not found' });
  }
});

module.exports = router;
