
const Contact = require('../models/Contact');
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

// ==========================================
// CUSTOMER: CREATE CONTACT ENQUIRY
// ==========================================

exports.createContact = async (req, res) => {
  try {
    const { name, email, phone = '', subject = '', message } = req.body;

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof message !== 'string' ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: 'Name, email and message are required.'
      });
    }

    if (
      name.trim().length > 100 ||
      email.trim().length > 254 ||
      !isValidEmail(email.trim()) ||
      typeof phone !== 'string' ||
      phone.trim().length > 25 ||
      typeof subject !== 'string' ||
      subject.trim().length > 150 ||
      message.trim().length > 2000
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please enter valid contact details.'
      });
    }

    const contact = await Contact.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      subject: subject.trim(),
      message: message.trim()
    });

    let emailSent = false;
    const transporter = getTransporter();

    if (transporter) {
      try {
        await transporter.sendMail({
          from: `Ishika Tour & Travels <${process.env.EMAIL_USER}>`,
          to: process.env.EMAIL_USER,
          replyTo: contact.email,
          subject: `New Contact Enquiry - ${contact.subject || 'General Enquiry'}`,
          html: `
            <div style="font-family:Arial,sans-serif;color:#333;line-height:1.6">
              <h2 style="color:#2563eb">New Contact Us Enquiry</h2>

              <h3>Customer Details</h3>
              <p><b>Name:</b> ${escapeHtml(contact.name)}</p>
              <p><b>Email:</b> ${escapeHtml(contact.email)}</p>
              <p><b>Phone:</b> ${escapeHtml(contact.phone || 'Not provided')}</p>
              <p><b>Subject:</b> ${escapeHtml(contact.subject || 'General Enquiry')}</p>

              <hr />

              <h3>Message</h3>
              <p style="white-space:pre-wrap">${escapeHtml(contact.message)}</p>

              <hr />

              <p><b>Enquiry Status:</b> Pending</p>
              <p><b>Ishika Tour & Travels</b></p>
            </div>
          `
        });

        emailSent = true;
      } catch (mailError) {
        console.error('Contact notification email failed:', mailError.message);
      }
    }

    return res.status(201).json({
      success: true,
      message: emailSent
        ? 'Your enquiry has been submitted successfully.'
        : 'Your enquiry has been saved. Email notification could not be sent.',
      emailSent,
      data: contact
    });

  } catch (error) {
    console.error('Create contact enquiry error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to submit your enquiry. Please try again.'
    });
  }
};

// ==========================================
// ADMIN: GET ALL CONTACT ENQUIRIES
// ==========================================

exports.getAllContacts = async (_req, res) => {
  try {
    const contacts = await Contact.find()
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts
    });

  } catch (error) {
    console.error('Get contact enquiries error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to fetch contact enquiries.'
    });
  }
};

// ==========================================
// ADMIN: UPDATE CONTACT ENQUIRY STATUS
// ==========================================

exports.updateContactStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ['Pending', 'Contacted', 'Resolved'];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid enquiry status.'
      });
    }

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      {
        new: true,
        runValidators: true
      }
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact enquiry not found.'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Enquiry status updated successfully.',
      data: contact
    });

  } catch (error) {
    console.error('Update contact status error:', error.message);

    return res.status(400).json({
      success: false,
      message: 'Unable to update enquiry status. Please check the enquiry ID.'
    });
  }
};

// ==========================================
// ADMIN: DELETE CONTACT ENQUIRY
// ==========================================

exports.deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact enquiry not found.'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Contact enquiry deleted successfully.'
    });

  } catch (error) {
    console.error('Delete contact enquiry error:', error.message);

    return res.status(400).json({
      success: false,
      message: 'Unable to delete enquiry. Please check the enquiry ID.'
    });
  }
};
