const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
  name: { type: String, default: 'Admin', trim: true, maxlength: 100 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 254 },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'customer'], default: 'customer' }
}, { timestamps: true });
module.exports = mongoose.model('User', userSchema);
