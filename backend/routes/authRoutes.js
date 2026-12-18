const express = require('express');
const router = express.Router();
const { loginUser } = require('../controllers/authController');
const { requireAuth, requireAdmin } = require('../middleware/auth');
const rateLimit = require('../middleware/rateLimit');
router.post('/login', rateLimit({ max: 8, message: 'Too many login attempts. Please wait 15 minutes.' }), loginUser);
router.get('/me', requireAuth, requireAdmin, (req, res) => res.status(200).json({ success: true, user: { id: req.user.id, role: req.user.role } }));
module.exports = router;
