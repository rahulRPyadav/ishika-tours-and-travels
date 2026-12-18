const Review = require('../models/Review');
const mongoose = require('mongoose');

exports.getReviews = async (_req, res) => {
  try {
    const reviews = await Review.find().populate('tour', 'title location').sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: reviews });
  } catch (_error) { return res.status(500).json({ success: false, message: 'Unable to fetch reviews.' }); }
};

exports.createReview = async (req, res) => {
  try {
    const { userName, rating, comment, tourId } = req.body;
    if (typeof userName !== 'string' || !userName.trim() || userName.length > 100 || typeof comment !== 'string' || !comment.trim() || comment.length > 1500) {
      return res.status(400).json({ success: false, message: 'Please provide a name and a review (maximum 1500 characters).' });
    }
    const score = rating === undefined || rating === '' ? 5 : Number(rating);
    if (!Number.isInteger(score) || score < 1 || score > 5) return res.status(400).json({ success: false, message: 'Rating must be between 1 and 5.' });
    if (tourId && !mongoose.isValidObjectId(tourId)) return res.status(400).json({ success: false, message: 'Invalid tour reference.' });
    const review = await Review.create({ userName: userName.trim(), rating: score, comment: comment.trim(), tour: tourId || null, user: req.user ? req.user.id : null });
    return res.status(201).json({ success: true, data: review });
  } catch (_error) { return res.status(400).json({ success: false, message: 'Unable to submit review.' }); }
};
