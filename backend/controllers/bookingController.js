
const Booking = require('../models/Booking');
const nodemailer = require('nodemailer');

const escapeHtml = (value = '') =>
  String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));

const getTransporter = () => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return null;

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// --------------------------------------------------
// CREATE TOUR BOOKING + ADMIN EMAIL
// --------------------------------------------------

exports.createBooking = async (req, res) => {
  try {
    const {
      tourId,
      tourName,
      customerName,
      email,
      phone,
      travelDate,
      guests,
      notes
    } = req.body;

    if (
      ![tourName, customerName, email, phone, travelDate].every(
        (value) => typeof value === 'string' && value.trim()
      )
    ) {
      return res.status(400).json({
        success: false,
        message: 'Tour, name, email, phone and travel date are required.'
      });
    }

    if (
      !isValidEmail(email.trim()) ||
      email.length > 254 ||
      customerName.length > 100 ||
      tourName.length > 150 ||
      phone.length > 25 ||
      (notes && notes.length > 2000)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please check the booking details and try again.'
      });
    }

    const guestCount =
      guests === undefined || guests === '' ? 1 : Number(guests);

    if (
      !Number.isInteger(guestCount) ||
      guestCount < 1 ||
      guestCount > 60
    ) {
      return res.status(400).json({
        success: false,
        message: 'Guest count must be between 1 and 60.'
      });
    }

    const booking = await Booking.create({
      tourId,
      tourName: tourName.trim(),
      customerName: customerName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      travelDate: travelDate.trim(),
      guests: guestCount,
      notes: typeof notes === 'string' ? notes.trim() : ''
    });

    const transporter = getTransporter();
    let emailSent = false;

    // Admin notification email
    if (transporter) {
      try {
        await transporter.sendMail({
          from: `Ishika Tour & Travels <${process.env.EMAIL_USER}>`,
          to: process.env.EMAIL_USER,
          replyTo: booking.email,
          subject: `New Tour Booking Request - ${booking.tourName}`,

          html: `
            <div style="font-family:Arial,sans-serif;color:#333;line-height:1.6">
              <h2 style="color:#2563eb">New Tour Booking Request</h2>

              <h3>Customer Details</h3>
              <p><b>Customer Name:</b> ${escapeHtml(booking.customerName)}</p>
              <p><b>Customer Email:</b> ${escapeHtml(booking.email)}</p>
              <p><b>Customer Phone:</b> ${escapeHtml(booking.phone)}</p>

              <hr />

              <h3>Tour Details</h3>
              <p><b>Tour Name:</b> ${escapeHtml(booking.tourName)}</p>
              <p><b>Travel Date:</b> ${escapeHtml(booking.travelDate)}</p>
              <p><b>Number of Travellers:</b> ${escapeHtml(booking.guests)}</p>
              <p><b>Additional Notes:</b> ${escapeHtml(booking.notes || 'Not provided')}</p>

              <hr />

              <p><b>Fare Details:</b> Our team will contact the customer with the fare details.</p>
              <p><b>Booking Status:</b> Pending</p>

              <hr />

              <p>Please contact the customer using the email or phone number above.</p>
              <p><b>Ishika Tour & Travels</b></p>
            </div>
          `
        });

        emailSent = true;
      } catch (mailError) {
        console.error('Admin booking email failed:', mailError.message);
      }
    }

    return res.status(201).json({
      success: true,
      message: emailSent
        ? 'Booking saved and notification email sent.'
        : 'Booking saved. Email notification is not configured or could not be sent.',
      emailSent,
      booking,
      data: booking
    });

  } catch (error) {
    console.error('Create booking error:', error.message);

    return res.status(400).json({
      success: false,
      message: 'Unable to save booking. Please check the submitted details.'
    });
  }
};

// --------------------------------------------------
// GET ALL BOOKINGS
// --------------------------------------------------

exports.getAllBookings = async (_req, res) => {
  try {
    return res.status(200).json(
      await Booking.find().sort({ createdAt: -1 })
    );
  } catch (_error) {
    return res.status(500).json({
      success: false,
      message: 'Unable to fetch bookings.'
    });
  }
};

// --------------------------------------------------
// UPDATE TOUR BOOKING STATUS + CUSTOMER EMAIL
// --------------------------------------------------

exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['Pending', 'Confirmed', 'Cancelled'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid booking status.'
      });
    }

    const previousBooking = await Booking.findById(req.params.id);

    if (!previousBooking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found.'
      });
    }

    const oldStatus = previousBooking.status;

    const updated = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    let emailSent = false;

    // Customer ko email only when status actually changes
    if (
      updated.email &&
      status !== 'Pending' &&
      status !== oldStatus
    ) {
      const transporter = getTransporter();

      if (transporter) {
        const isConfirmed = status === 'Confirmed';

        const subject = isConfirmed
          ? 'Tour Booking Confirmed - Ishika Tour & Travels'
          : 'Tour Booking Cancelled - Ishika Tour & Travels';

        const heading = isConfirmed
          ? 'Your Tour Booking is Confirmed!'
          : 'Your Tour Booking has been Cancelled';

        try {
          await transporter.sendMail({
            from: `Ishika Tour & Travels <${process.env.EMAIL_USER}>`,
            to: updated.email,
            subject,

            html: `
              <div style="font-family:Arial,sans-serif;color:#333;line-height:1.6">
                <h2 style="color:${isConfirmed ? '#16a34a' : '#dc2626'}">
                  ${heading}
                </h2>

                <p>Namaste ${escapeHtml(updated.customerName)},</p>

                <p>Your tour booking request has been updated.</p>

                <hr />

                <h3>Booking Details</h3>
                <p><b>Tour Name:</b> ${escapeHtml(updated.tourName)}</p>
                <p><b>Travel Date:</b> ${escapeHtml(updated.travelDate)}</p>
                <p><b>Number of Travellers:</b> ${escapeHtml(updated.guests)}</p>
                <p><b>Phone:</b> ${escapeHtml(updated.phone)}</p>
                <p><b>Additional Notes:</b> ${escapeHtml(updated.notes || 'Not provided')}</p>

                <hr />

                <p><b>Fare Details:</b> Our team will contact you shortly with the fare details.</p>
                <p><b>Current Booking Status:</b> ${escapeHtml(updated.status)}</p>

                <hr />

                <p>Thank you for choosing us.</p>
                <p><b>Ishika Tour & Travels</b></p>
              </div>
            `
          });

          emailSent = true;
        } catch (mailError) {
          console.error('Customer booking email failed:', mailError.message);
        }
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Booking status updated successfully.',
      emailSent,
      data: updated
    });

  } catch (_error) {
    return res.status(400).json({
      success: false,
      message: 'Unable to update booking status. Check the booking ID and status.'
    });
  }
};
