const crypto = require('crypto');
const Tour = require('../models/Tour');

exports.getTours = async (_req, res) => {
  try { return res.status(200).json(await Tour.find().sort({ createdAt: -1 })); }
  catch (_error) { return res.status(500).json({ success: false, message: 'Unable to fetch tour packages.' }); }
};

exports.getTourBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    let tour = await Tour.findOne({ slug });
    if (!tour && /^[0-9a-fA-F]{24}$/.test(slug)) tour = await Tour.findById(slug);
    if (!tour) return res.status(404).json({ success: false, message: 'Tour not found.' });
    return res.status(200).json(tour);
  } catch (_error) { return res.status(400).json({ success: false, message: 'Invalid tour reference.' }); }
};

exports.createTour = async (req, res) => {
  try {
    const { title, location, duration, city, image, description, inclusions } = req.body;
    if (![title, location, duration, image, description].every((value) => typeof value === 'string' && value.trim())) {
      return res.status(400).json({ success: false, message: 'Title, location, duration, image and description are required.' });
    }
    const baseSlug = title.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim().replace(/\s+/g, '-') || 'tour';
    const tour = await Tour.create({ title: title.trim(), slug: `${baseSlug}-${crypto.randomBytes(3).toString('hex')}`, location: location.trim(), duration: duration.trim(), city: typeof city === 'string' && city.trim() ? city.trim() : 'Jaipur', image: image.trim(), description: description.trim(), inclusions: Array.isArray(inclusions) ? inclusions : [] });
    return res.status(201).json({ success: true, data: tour });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ success: false, message: 'A tour with this identifier already exists. Please retry.' });
    return res.status(400).json({ success: false, message: 'Unable to create tour. Please check the submitted details.' });
  }
};

exports.updateTour = async (req, res) => {
  try {
    const allowed = ['title', 'location', 'duration', 'city', 'image', 'description', 'inclusions'];
    const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    if (updates.inclusions && !Array.isArray(updates.inclusions)) return res.status(400).json({ success: false, message: 'Inclusions must be a list.' });
    const updatedTour = await Tour.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!updatedTour) return res.status(404).json({ success: false, message: 'Tour not found.' });
    return res.status(200).json({ success: true, data: updatedTour });
  } catch (_error) { return res.status(400).json({ success: false, message: 'Unable to update tour. Please check the submitted details.' }); }
};

exports.deleteTour = async (req, res) => {
  try {
    const deleted = await Tour.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: 'Tour not found.' });
    return res.status(200).json({ success: true, message: 'Tour package deleted successfully.' });
  } catch (_error) { return res.status(400).json({ success: false, message: 'Invalid tour ID.' }); }
};
