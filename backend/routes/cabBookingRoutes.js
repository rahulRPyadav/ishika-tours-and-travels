// const express = require('express');
// const router = express.Router();
// const CabBooking = require('../models/CabBooking');
// const { requireAuth, requireAdmin } = require('../middleware/auth');
// const rateLimit = require('../middleware/rateLimit');
// const ALLOWED_STATUSES = ['Pending', 'Confirmed', 'Cancelled'];
// router.post('/', rateLimit({ max: 8 }), async (req, res) => {
//   try {
//     const fields = ['userName', 'email', 'phone', 'tripType', 'pickup', 'drop', 'date', 'time', 'passengers', 'carName', 'estimatedFare'];
//     const payload = Object.fromEntries(fields.filter((field) => req.body[field] !== undefined).map((field) => [field, req.body[field]]));
//     const data = await CabBooking.create({ ...payload, status: 'Pending' });
//     return res.status(201).json({ success: true, message: 'Cab booked successfully', data }); }
//   catch (err) { return res.status(400).json({ success: false, message: 'Please check the cab booking details.', errors: err.errors ? Object.keys(err.errors) : undefined }); }
// });
// router.get('/', requireAuth, requireAdmin, async (_req, res) => {
//   try { return res.status(200).json({ success: true, data: await CabBooking.find().sort({ createdAt: -1 }) }); }
//   catch (_err) { return res.status(500).json({ success: false, message: 'Unable to fetch cab bookings.' }); }
// });
// router.put('/:id/status', requireAuth, requireAdmin, async (req, res) => {
//   if (!ALLOWED_STATUSES.includes(req.body.status)) return res.status(400).json({ success: false, message: 'Invalid booking status.' });
//   try {
//     const data = await CabBooking.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
//     if (!data) return res.status(404).json({ success: false, message: 'Booking not found.' });
//     return res.status(200).json({ success: true, message: 'Status updated', data });
//   } catch (_err) { return res.status(400).json({ success: false, message: 'Invalid booking ID.' }); }
// });
// router.delete('/:id', requireAuth, requireAdmin, async (req, res) => {
//   try {
//     const deleted = await CabBooking.findByIdAndDelete(req.params.id);
//     if (!deleted) return res.status(404).json({ success: false, message: 'Booking not found.' });
//     return res.status(200).json({ success: true, message: 'Booking deleted successfully.' });
//   } catch (_err) { return res.status(400).json({ success: false, message: 'Invalid booking ID.' }); }
// });
// module.exports = router;




const express = require('express');
const router = express.Router();

const CabBooking = require('../models/CabBooking');
const { requireAuth, requireAdmin } = require('../middleware/auth');
const rateLimit = require('../middleware/rateLimit');
const nodemailer = require('nodemailer');

const ALLOWED_STATUSES = ['Pending', 'Confirmed', 'Cancelled'];

// HTML content ko safe banane ke liye
const escapeHtml = (value = '') =>
  String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));

// Email transporter
const getTransporter = () => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

// --------------------------------------------------
// CREATE CAB BOOKING + ADMIN EMAIL
// --------------------------------------------------

router.post('/', rateLimit({ max: 8 }), async (req, res) => {
  try {
    const fields = [
      'userName',
      'email',
      'phone',
      'tripType',
      'pickup',
      'drop',
      'date',
      'time',
      'passengers',
      'carName'
    ];

    const payload = Object.fromEntries(
      fields
        .filter((field) => req.body[field] !== undefined)
        .map((field) => [field, req.body[field]])
    );

    // Database mein booking save
    const data = await CabBooking.create({
      ...payload,
      status: 'Pending'
    });

    let emailSent = false;
    const transporter = getTransporter();

    // Admin ko email notification
    if (transporter) {
      try {
        await transporter.sendMail({
          from: `Ishika Tour & Travels <${process.env.EMAIL_USER}>`,
          to: process.env.EMAIL_USER,
          replyTo: data.email,
          subject: 'New Cab Booking Request - Ishika Tour & Travels',

          html: `
            <div style="font-family:Arial,sans-serif;color:#333;line-height:1.6">
              <h2 style="color:#2563eb">New Cab Booking Request</h2>

              <h3>Customer Details</h3>
              <p><b>Customer Name:</b> ${escapeHtml(data.userName)}</p>
              <p><b>Customer Email:</b> ${escapeHtml(data.email)}</p>
              <p><b>Customer Phone:</b> ${escapeHtml(data.phone)}</p>

              <hr />

              <h3>Trip Details</h3>
              <p><b>Trip Type:</b> ${escapeHtml(data.tripType)}</p>
              <p><b>Pickup:</b> ${escapeHtml(data.pickup)}</p>
              <p><b>Drop:</b> ${escapeHtml(data.drop)}</p>
              <p><b>Date:</b> ${escapeHtml(data.date)}</p>
              <p><b>Time:</b> ${escapeHtml(data.time)}</p>
              <p><b>Passengers:</b> ${escapeHtml(data.passengers)}</p>
              <p><b>Selected Cab:</b> ${escapeHtml(data.carName)}</p>

              <hr />

              <p><b>Fare Details:</b> Our team will contact the customer with the fare details.</p>
              <p><b>Status:</b> Pending</p>

              <hr />

              <p>Please contact the customer using the email or phone number above.</p>
              <p><b>Ishika Tour & Travels</b></p>
            </div>
          `
        });

        emailSent = true;
      } catch (mailError) {
        console.error('Admin cab booking email failed:', mailError.message);
      }
    }

    return res.status(201).json({
      success: true,
      message: emailSent
        ? 'Cab booking saved and notification email sent.'
        : 'Cab booking saved. Email notification is not configured or could not be sent.',
      emailSent,
      data
    });

  } catch (err) {
    console.error('Create cab booking error:', err.message);

    return res.status(400).json({
      success: false,
      message: 'Please check the cab booking details.',
      errors: err.errors ? Object.keys(err.errors) : undefined
    });
  }
});

// --------------------------------------------------
// GET ALL CAB BOOKINGS (ADMIN)
// --------------------------------------------------

router.get('/', requireAuth, requireAdmin, async (_req, res) => {
  try {
    return res.status(200).json({
      success: true,
      data: await CabBooking.find().sort({ createdAt: -1 })
    });
  } catch (_err) {
    return res.status(500).json({
      success: false,
      message: 'Unable to fetch cab bookings.'
    });
  }
});

// --------------------------------------------------
// UPDATE CAB BOOKING STATUS + CUSTOMER EMAIL
// --------------------------------------------------

router.put('/:id/status', requireAuth, requireAdmin, async (req, res) => {
  if (!ALLOWED_STATUSES.includes(req.body.status)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid booking status.'
    });
  }

  try {
    const previousBooking = await CabBooking.findById(req.params.id);

    if (!previousBooking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found.'
      });
    }

    const oldStatus = previousBooking.status;

    const data = await CabBooking.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );

    let emailSent = false;

    // Status change hone par customer ko email
    if (
      data.email &&
      data.status !== 'Pending' &&
      data.status !== oldStatus
    ) {
      const transporter = getTransporter();

      if (transporter) {
        const isConfirmed = data.status === 'Confirmed';

        const subject = isConfirmed
          ? 'Cab Booking Confirmed - Ishika Tour & Travels'
          : 'Cab Booking Cancelled - Ishika Tour & Travels';

        const heading = isConfirmed
          ? 'Your Cab Booking is Confirmed!'
          : 'Your Cab Booking has been Cancelled';

        try {
          await transporter.sendMail({
            from: `Ishika Tour & Travels <${process.env.EMAIL_USER}>`,
            to: data.email,
            subject,

            html: `
              <div style="font-family:Arial,sans-serif;color:#333;line-height:1.6">
                <h2 style="color:${isConfirmed ? '#16a34a' : '#dc2626'}">
                  ${heading}
                </h2>

                <p>Namaste ${escapeHtml(data.userName)},</p>

                <p>Your cab booking request has been updated.</p>

                <hr />

                <h3>Booking Details</h3>
                <p><b>Trip Type:</b> ${escapeHtml(data.tripType)}</p>
                <p><b>Pickup:</b> ${escapeHtml(data.pickup)}</p>
                <p><b>Drop:</b> ${escapeHtml(data.drop)}</p>
                <p><b>Date:</b> ${escapeHtml(data.date)}</p>
                <p><b>Time:</b> ${escapeHtml(data.time)}</p>
                <p><b>Passengers:</b> ${escapeHtml(data.passengers)}</p>
                <p><b>Selected Cab:</b> ${escapeHtml(data.carName)}</p>

                <hr />

                <p><b>Fare Details:</b> Our team will contact you shortly with the fare details.</p>
                <p><b>Current Status:</b> ${escapeHtml(data.status)}</p>

                <hr />

                <p>Thank you for choosing us.</p>
                <p><b>Ishika Tour & Travels</b></p>
              </div>
            `
          });

          emailSent = true;
        } catch (mailError) {
          console.error('Customer cab booking email failed:', mailError.message);
        }
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Cab booking status updated.',
      emailSent,
      data
    });

  } catch (_err) {
    return res.status(400).json({
      success: false,
      message: 'Invalid booking ID or status.'
    });
  }
});

// --------------------------------------------------
// DELETE CAB BOOKING (ADMIN)
// --------------------------------------------------

router.delete('/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    const deleted = await CabBooking.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found.'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Booking deleted successfully.'
    });

  } catch (_err) {
    return res.status(400).json({
      success: false,
      message: 'Invalid booking ID.'
    });
  }
});

module.exports = router;
