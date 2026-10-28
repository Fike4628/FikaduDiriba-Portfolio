const express  = require('express');
const router   = express.Router();
const path     = require('path');
const fs       = require('fs');
const multer   = require('multer');
const db       = require('../db');
const auth     = require('../middleware/auth');

// ── Multer config – save to frontend/public/projects/ ────────
const UPLOAD_DIR = path.join(__dirname, '..', '..', '..', 'frontend', 'public', 'projects');
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename:    (_req, file, cb) => {
    const safe = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    cb(null, Date.now() + '_' + safe);
  },
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Only image files allowed'));
  },
});

// All routes require admin JWT
router.use(auth);

// ── GET /api/admin/stats ──────────────────────────────────────
router.get('/stats', async (req, res) => {
  try {
    const [[{ projects }]] = await db.query('SELECT COUNT(*) as projects FROM projects');
    const [[{ messages }]] = await db.query('SELECT COUNT(*) as messages FROM contacts');
    const [[{ unread }]]   = await db.query('SELECT COUNT(*) as unread FROM contacts WHERE read_at IS NULL');
    const [[{ skills }]]   = await db.query('SELECT COUNT(*) as skills FROM skills');
    res.json({ success: true, data: { projects, messages, unread, skills } });
  } catch {
    res.json({ success: true, data: { projects: 7, messages: 0, unread: 0, skills: 15 } });
  }
});

// ── Messages ─────────────────────────────────────────────────

router.get('/messages', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM contacts ORDER BY created_at DESC');
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: 'DB error' });
  }
});

router.patch('/messages/:id/read', async (req, res) => {
  try {
    await db.query('UPDATE contacts SET read_at = NOW() WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Marked as read' });
  } catch {
    res.status(500).json({ success: false, message: 'DB error' });
  }
});

router.delete('/messages/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM contacts WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Deleted' });
  } catch {
    res.status(500).json({ success: false, message: 'DB error' });
  }
});

// ── Projects ─────────────────────────────────────────────────

router.get('/projects', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM projects ORDER BY featured DESC, created_at DESC');
    const data = rows.map(r => ({
      ...r,
      tech: typeof r.tech === 'string' ? JSON.parse(r.tech) : r.tech,
    }));
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: 'DB error' });
  }
});

// POST /api/admin/projects  (with optional image upload)
router.post('/projects', upload.single('image'), async (req, res) => {
  try {
    const { title, description, tech, github, live, featured, color } = req.body;
    if (!title || !description) {
      return res.status(400).json({ success: false, message: 'Title and description are required' });
    }
    const techStr   = JSON.stringify(tech ? tech.split(',').map(t => t.trim()).filter(Boolean) : []);
    const imagePath = req.file ? `/projects/${req.file.filename}` : (req.body.image || null);

    const [result] = await db.query(
      'INSERT INTO projects (title, description, tech, github, live, featured, color, image) VALUES (?,?,?,?,?,?,?,?)',
      [title, description, techStr, github || null, live || null, featured === 'true' || featured === true ? 1 : 0, color || '#00d4ff', imagePath]
    );
    res.json({ success: true, message: 'Project created', id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'DB error: ' + err.message });
  }
});

// PUT /api/admin/projects/:id  (with optional image upload)
router.put('/projects/:id', upload.single('image'), async (req, res) => {
  try {
    const { title, description, tech, github, live, featured, color } = req.body;
    const techStr = JSON.stringify(tech ? tech.split(',').map(t => t.trim()).filter(Boolean) : []);

    // If new image uploaded use it, else keep existing or use URL from body
    let imagePath = req.body.image || null;
    if (req.file) imagePath = `/projects/${req.file.filename}`;

    await db.query(
      'UPDATE projects SET title=?, description=?, tech=?, github=?, live=?, featured=?, color=?, image=? WHERE id=?',
      [title, description, techStr, github || null, live || null, featured === 'true' || featured === true ? 1 : 0, color || '#00d4ff', imagePath, req.params.id]
    );
    res.json({ success: true, message: 'Project updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'DB error' });
  }
});

router.delete('/projects/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM projects WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Project deleted' });
  } catch {
    res.status(500).json({ success: false, message: 'DB error' });
  }
});

// ── Image upload only ─────────────────────────────────────────
router.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });
  res.json({ success: true, path: `/projects/${req.file.filename}` });
});

module.exports = router;
