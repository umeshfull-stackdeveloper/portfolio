const Contact = require('../models/contact');

const escapeHtml = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const sendViaResend = async ({ name, email, subject, message }) => {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    throw new Error('RESEND_API_KEY is missing');
  }

  const emailTo = (process.env.EMAIL_TO || '').trim();
  const emailFrom = (
    process.env.RESEND_FROM || 'onboarding@resend.dev'
  ).trim();

  if (!emailTo) {
    throw new Error('EMAIL_TO is missing');
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message);

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: emailFrom,
      to: [emailTo],
      reply_to: email,
      subject: `Portfolio Contact: ${subject}`,
      text: `New message from ${name} (${email})\n\nSubject: ${subject}\n\nMessage:\n${message}`,
      html: `
        <h2>New Portfolio Contact Message</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Subject:</strong> ${safeSubject}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space:pre-wrap">${safeMessage}</p>
      `,
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Resend email delivery failed');
  }

  return result;
};

// Create contact message
// POST /api/contact
const createContact = async (req, res, next) => {
  try {
    const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body.email === 'string' ? req.body.email.trim() : '';
    const subject = typeof req.body.subject === 'string' ? req.body.subject.trim() : '';
    const message = typeof req.body.message === 'string' ? req.body.message.trim() : '';

    const validationErrors = [];

    if (name.length < 2) {
      validationErrors.push('Name must be at least 2 characters long');
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      validationErrors.push('Please provide a valid email address');
    }

    if (subject.length < 3) {
      validationErrors.push('Subject must be at least 3 characters long');
    }

    if (message.length < 10) {
      validationErrors.push('Message must be at least 10 characters long');
    }

    if (validationErrors.length > 0) {
      res.status(400);
      return next(new Error(validationErrors.join(', ')));
    }

    // Save contact message to MongoDB
    const contact = await Contact.create({
      name,
      email,
      subject,
      message,
    });

    let emailSent = false;

    // Send notification through Resend
    try {
      const result = await sendViaResend({
        name,
        email,
        subject,
        message,
      });

      emailSent = true;

      console.log('Resend email successfully sent. ID:', result.id);
    } catch (emailError) {
      console.error('Resend email failed:', emailError.message);
      console.log('Contact message saved, but email notification failed.');
    }

    return res.status(201).json({
      success: true,
      emailSent,
      message: emailSent
        ? 'Your message has been sent successfully. Thank you!'
        : 'Your message was saved, though email notification is currently unavailable.',
      data: contact,
    });

  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(
        (val) => val.message
      );

      res.status(400);
      return next(new Error(messages.join(', ')));
    }

    next(error);
  }
};

module.exports = {
  createContact,
};