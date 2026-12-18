
require('dotenv').config();
const nodemailer = require('nodemailer');

async function testEmail() {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    await transporter.verify();
    console.log('SMTP CONNECTION SUCCESSFUL');

    const result = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: 'Ishika Travels Email Test',
      text: 'Gmail SMTP is working successfully!'
    });

    console.log('EMAIL SENT:', result.messageId);
  } catch (error) {
    console.error('EMAIL TEST FAILED:', error.message);
  }
}

testEmail();
