const express = require('express');
const router = express.Router();
const { getReviews, createReview } = require('../controllers/reviewController');
const rateLimit = require('../middleware/rateLimit');
router.get('/', getReviews);
router.post('/', rateLimit({ windowMs: 10 * 60 * 1000, max: 5, message: 'Too many review submissions. Please try again later.' }), createReview);
module.exports = router;
