const jwt = require('jsonwebtoken');
const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) throw new Error('JWT_SECRET must be configured with at least 32 characters.');
  return secret;
};
const requireAuth = (req, res, next) => {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  if (scheme !== 'Bearer' || !token) return res.status(401).json({ success: false, message: 'Authentication required.' });
  try {
    req.user = jwt.verify(token, getJwtSecret(), { issuer: 'ittcab-api', audience: 'ittcab-admin' });
    return next();
  } catch (_error) {
    return res.status(401).json({ success: false, message: 'Invalid or expired session. Please sign in again.' });
  }
};
const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Administrator access required.' });
  return next();
};
module.exports = { getJwtSecret, requireAuth, requireAdmin };
