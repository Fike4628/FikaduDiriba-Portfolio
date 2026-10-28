const express = require('express');
const router  = express.Router();
const jwt     = require('jsonwebtoken');
const auth    = require('../middleware/auth');

// In-memory admin (no DB needed — credentials from .env)
// POST /api/admin/login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username and password required' });
    }

    const validUser = username === process.env.ADMIN_USERNAME;
    const validPass = password === process.env.ADMIN_PASSWORD;

    if (!validUser || !validPass) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ success: false, message: 'JWT_SECRET not configured in .env' });
    }

    const token = jwt.sign(
      { username, role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.json({
      success: true,
      message: 'Login successful',
      token,
      admin: { username, role: 'admin' },
    });
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ success: false, message: 'Login failed: ' + err.message });
  }
});

// POST /api/admin/logout
router.post('/logout', (req, res) => {
  res.json({ success: true, message: 'Logged out' });
});

// GET /api/admin/verify
router.get('/verify', auth, (req, res) => {
  res.json({ success: true, admin: req.admin });
});

// POST /api/admin/change-credentials
router.post('/change-credentials', auth, async (req, res) => {
  const { currentPassword, newUsername, newPassword } = req.body;

  if (!currentPassword) {
    return res.status(400).json({ success: false, message: 'Current password is required' });
  }

  // Verify current password
  if (currentPassword !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ success: false, message: 'Current password is incorrect' });
  }

  if (!newUsername && !newPassword) {
    return res.status(400).json({ success: false, message: 'Provide a new username or password' });
  }

  if (newPassword && newPassword.length < 6) {
    return res.status(400).json({ success: false, message: 'New password must be at least 6 characters' });
  }

  try {
    const fs   = require('fs');
    const path = require('path');
    const envPath = path.join(__dirname, '..', '..', '.env');
    let envContent = fs.readFileSync(envPath, 'utf8');

    if (newUsername && newUsername.trim()) {
      envContent = envContent.replace(
        /^ADMIN_USERNAME=.*/m,
        `ADMIN_USERNAME=${newUsername.trim()}`
      );
      process.env.ADMIN_USERNAME = newUsername.trim();
    }
    if (newPassword && newPassword.trim()) {
      envContent = envContent.replace(
        /^ADMIN_PASSWORD=.*/m,
        `ADMIN_PASSWORD=${newPassword.trim()}`
      );
      process.env.ADMIN_PASSWORD = newPassword.trim();
    }

    fs.writeFileSync(envPath, envContent, 'utf8');

    res.json({
      success: true,
      message: 'Credentials updated successfully. Please log in again.',
      newUsername: newUsername?.trim() || process.env.ADMIN_USERNAME,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to update credentials' });
  }
});

module.exports = router;
