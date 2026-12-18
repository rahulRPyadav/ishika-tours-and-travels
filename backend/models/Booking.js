const mongoose = require('mongoose');
const bookingSchema = new mongoose.Schema({
  tourId: { type: String, trim: true },
  tourName: { type: String, required: true, trim: true, maxlength: 150 },
  customerName: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254, match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  phone: { type: String, required: true, trim: true, maxlength: 25 },
  travelDate: { type: String, required: true, trim: true },
  guests: { type: Number, default: 1, min: 1, max: 60 },
  notes: { type: String, maxlength: 2000 },
  status: { type: String, enum: ['Pending', 'Confirmed', 'Cancelled'], default: 'Pending' }
}, { timestamps: true });
module.exports = mongoose.model('Booking', bookingSchema);
