
const mongoose = require('mongoose');

const cabBookingSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    maxlength: 254,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  },
  phone: {
    type: String,
    required: true,
    trim: true,
    maxlength: 25
  },
  tripType: {
    type: String,
    required: true,
    trim: true,
    maxlength: 40
  },
  pickup: {
    type: String,
    required: true,
    trim: true,
    maxlength: 250
  },
  drop: {
    type: String,
    required: true,
    trim: true,
    maxlength: 250
  },
  date: {
    type: String,
    required: true,
    trim: true
  },
  time: {
    type: String,
    required: true,
    trim: true
  },
  passengers: {
    type: Number,
    required: true,
    min: 1,
    max: 60
  },
  carName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  estimatedFare: {
    type: Number,
    required: false,
    min: 0
  },
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Cancelled'],
    default: 'Pending'
  }
}, { timestamps: true });

module.exports = mongoose.model('CabBooking', cabBookingSchema);
