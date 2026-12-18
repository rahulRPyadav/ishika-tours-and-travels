const mongoose = require('mongoose');
const tourSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 150 },
  slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
  city: { type: String, required: true, trim: true, maxlength: 100 },
  location: { type: String, required: true, trim: true, maxlength: 250 },
  duration: { type: String, required: true, trim: true, maxlength: 100 },
  image: { type: String, required: true },
  description: { type: String, required: true, maxlength: 10000 },
  inclusions: [{ type: String, trim: true, maxlength: 200 }]
}, { timestamps: true });
module.exports = mongoose.model('Tour', tourSchema);
