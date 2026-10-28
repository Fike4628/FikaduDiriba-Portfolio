const express = require('express');
const router  = express.Router();
const db      = require('../db');

const STATIC_SKILLS = [
  { id:1,  name:'React',        category:'frontend',  proficiency:92, color:'#61DAFB' },
  { id:2,  name:'JavaScript',   category:'frontend',  proficiency:82, color:'#F7DF1E' },
  { id:3,  name:'Tailwind CSS', category:'frontend',  proficiency:87, color:'#38BDF8' },
  { id:4,  name:'HTML/CSS',     category:'frontend',  proficiency:90, color:'#E34F26' },
  { id:5,  name:'Node.js',      category:'backend',   proficiency:88, color:'#68A063' },
  { id:6,  name:'Express',      category:'backend',   proficiency:85, color:'#ffffff' },
  { id:7,  name:'Python',       category:'backend',   proficiency:72, color:'#3776AB' },
  { id:8,  name:'PHP',          category:'backend',   proficiency:75, color:'#777BB4' },
  { id:9,  name:'Java',         category:'backend',   proficiency:70, color:'#ED8B00' },
  { id:10, name:'MySQL',        category:'database',  proficiency:80, color:'#4479A1' },
  { id:11, name:'Git',          category:'devops',    proficiency:85, color:'#F05032' },
  { id:12, name:'Docker',       category:'devops',    proficiency:65, color:'#2496ED' },
  { id:13, name:'Linux',        category:'devops',    proficiency:70, color:'#FCC624' },
  { id:14, name:'Bootstrap',    category:'frontend',  proficiency:80, color:'#7952B3' },
  { id:15, name:'C++',          category:'other',     proficiency:65, color:'#00599C' },
];

// GET /api/skills
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM skills ORDER BY category, proficiency DESC');
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error('DB error, using static skills:', err.message);
    res.json({ success: true, data: STATIC_SKILLS });
  }
});

module.exports = router;
