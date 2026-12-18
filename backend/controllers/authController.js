const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getJwtSecret } = require('../middleware/auth');

exports.loginUser = async (req, res) => {
  try {
    const email = typeof req.body.email === 'string' ? req.body.email.toLowerCase().trim() : '';
    const password = typeof req.body.password === 'string' ? req.body.password : '';
    if (!email || !password || email.length > 254 || password.length > 128) return res.status(400).json({ success: false, message: 'Please enter a valid email and password.' });
    const user = await User.findOne({ email });
    const validPassword = user ? await bcrypt.compare(password, user.password) : false;
    if (!user || !validPassword || user.role !== 'admin') return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    const token = jwt.sign({ id: user._id.toString(), role: user.role }, getJwtSecret(), { expiresIn: '8h', issuer: 'ittcab-api', audience: 'ittcab-admin' });
    return res.status(200).json({ success: true, token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    console.error('Admin login error:', error.message);
    return res.status(500).json({ success: false, message: 'Unable to sign in right now.' });
  }
};
