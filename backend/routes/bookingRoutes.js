const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const { createBooking, updateBookingStatus } = require('../controllers/bookingController');
const { requireAuth, requireAdmin } = require('../middleware/auth');
const rateLimit = require('../middleware/rateLimit');
router.post('/', rateLimit({ max: 8 }), createBooking);
router.get('/', requireAuth, requireAdmin, async (_req, res) => {
  try { return res.status(200).json(await Booking.find().sort({ createdAt: -1 })); }
  catch (_err) { return res.status(500).json({ success: false, message: 'Unable to fetch bookings.' }); }
});
router.delete('/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    const deleted = await Booking.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: 'Booking lead not found.' });
    return res.status(200).json({ success: true, message: 'Booking deleted permanently.' });
  } catch (_err) { return res.status(400).json({ success: false, message: 'Invalid booking ID.' }); }
});
router.put('/:id/status', requireAuth, requireAdmin, updateBookingStatus);
module.exports = router;
