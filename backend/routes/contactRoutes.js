
const express = require('express');
const router = express.Router();

const {
  createContact,
  getAllContacts,
  updateContactStatus,
  deleteContact
} = require('../controllers/contactController');

const { requireAuth, requireAdmin } = require('../middleware/auth');
const rateLimit = require('../middleware/rateLimit');

// Public: Customer contact form
router.post('/', rateLimit({ max: 8 }), createContact);

// Admin only: View all enquiries
router.get('/', requireAuth, requireAdmin, getAllContacts);

// Admin only: Update enquiry status
router.put('/:id/status', requireAuth, requireAdmin, updateContactStatus);

// Admin only: Delete enquiry
router.delete('/:id', requireAuth, requireAdmin, deleteContact);

module.exports = router;
