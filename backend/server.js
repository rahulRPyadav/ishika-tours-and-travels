const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const reviewRoutes = require('./routes/reviewRoutes');
const sitemapRoutes = require('./routes/sitemapRoutes');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

const configuredOrigins = (process.env.CORS_ORIGINS || process.env.FRONTEND_URL || '')
  .split(',').map((origin) => origin.trim()).filter(Boolean);
const allowedOrigins = new Set([
  ...configuredOrigins,
  ...(process.env.NODE_ENV !== 'production' ? ['http://localhost:5173', 'http://localhost:5174'] : [])
]);

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin)) return callback(null, true);
    return callback(new Error('Origin is not allowed by CORS.'));
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 600
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/tours', require('./routes/tourRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/api/reviews', reviewRoutes);
app.use('/api/cab-bookings', require('./routes/cabBookingRoutes'));
app.use('/api/contact', require('./routes/contactRoutes'));
app.use('/', sitemapRoutes);

app.get('/', (_req, res) => res.status(200).json({ success: true, message: 'Ishika Tour & Travels API is running.' }));
app.use((err, _req, res, _next) => {
  if (err.message === 'Origin is not allowed by CORS.') return res.status(403).json({ success: false, message: 'This website is not allowed to access the API.' });
  console.error('Unhandled API error:', err.message);
  return res.status(500).json({ success: false, message: 'Internal server error.' });
});

const startServer = async () => {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is required.');
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) throw new Error('JWT_SECRET is required and must contain at least 32 characters.');
  await connectDB();
  return app.listen(PORT, () => console.log(`Ishika Tour & Travels API listening on port ${PORT}`));
};

if (require.main === module) {
  startServer().catch((error) => { console.error('Server startup failed:', error.message); process.exit(1); });
}

module.exports = { app, startServer };
