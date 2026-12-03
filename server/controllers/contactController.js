const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');
const Contact = require('../models/contact');
const nodemailer = require('nodemailer');

const envPath = path.join(__dirname, '../.env');

const escapeHtml = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const sendViaSmtp = async ({ emailUser, emailPass, mailOptions }) => {
  const customHost = process.env.SMTP_HOST?.trim();
  const customPort = process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : null;

  const transports = customHost
    ? [
        {
          host: customHost,
          port: customPort || 587,
          secure: process.env.SMTP_SECURE === 'true' || customPort === 465,
          family: 4,
        },
      ]
    : [
        { host: 'smtp.gmail.com', port: 465, secure: true, family: 4 },
        { host: 'smtp.gmail.com', port: 587, secure: false, family: 4 },
      ];

  let lastErr = null;
  for (const cfg of transports) {
    try {
      const transporter = nodemailer.createTransport({
        ...cfg,
        auth: { user: emailUser, pass: emailPass },
        connectionTimeout: 15000,
        greetingTimeout: 15000,
        socketTimeout: 15000,
      });

      await transporter.verify();
      await transporter.sendMail(mailOptions);
      return;
    } catch (err) {
      lastErr = err;
      // Do not retry alternate port if credentials themselves were rejected
      if (err.code === 'EAUTH' || err.responseCode === 535) {
        throw err;
      }
    }
  }
  throw lastErr;
};

// @desc    Create contact message
// @route   POST /api/contact
// @access  Public
const createContact = async (req, res, next) => {
  try {
    const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body.email === 'string' ? req.body.email.trim() : '';
    const subject = typeof req.body.subject === 'string' ? req.body.subject.trim() : '';
    const message = typeof req.body.message === 'string' ? req.body.message.trim() : '';

    // Server-side input validation (applies even when DB is in fallback mode)
    const validationErrors = [];
    if (name.length < 2) validationErrors.push('Name must be at least 2 characters long');
    if (!/^\S+@\S+\.\S+$/.test(email)) validationErrors.push('Please provide a valid email address');
    if (subject.length < 3) validationErrors.push('Subject must be at least 3 characters long');
    if (message.length < 10) validationErrors.push('Message must be at least 10 characters long');

    if (validationErrors.length > 0) {
      res.status(400);
      return next(new Error(validationErrors.join(', ')));
    }

    let contact = null;
    try {
      contact = await Contact.create({
        name,
        email,
        subject,
        message,
      });
    } catch (dbErr) {
      if (dbErr.name === 'ValidationError') {
        throw dbErr;
      }
      console.warn('Database save failed. Continuing with email dispatch:', dbErr.message);
    }

    // Reload local .env if present so updated SMTP credentials take effect without manual restart
    if (fs.existsSync(envPath)) {
      dotenv.config({ path: envPath, override: true });
    }

    // Send email using Nodemailer (strip spaces in case Gmail App Password was pasted in 4-char blocks)
    const emailUser = (process.env.EMAIL_USER || 'dunnaumesh2006@gmail.com').trim();
    const emailPass = (process.env.EMAIL_PASS || '').replace(/\s+/g, '');
    const emailTo = (process.env.EMAIL_TO || emailUser).trim();

    let emailSent = false;
    let emailError = null;

    if (emailUser && emailPass && emailPass !== 'your_gmail_app_password_here') {
      try {
        const safeName = escapeHtml(name);
        const safeEmail = escapeHtml(email);
        const safeSubject = escapeHtml(subject);
        const safeMessage = escapeHtml(message);

        const mailOptions = {
          from: `"${name.replace(/"/g, '')} (Portfolio)" <${emailUser}>`,
          to: emailTo,
          replyTo: email,
          subject: `Portfolio Contact: ${subject}`,
          text: `New message from ${name} (${email}):\n\nSubject: ${subject}\n\nMessage:\n${message}`,
          html: `
            <h3>New Message from Portfolio Contact Form</h3>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Subject:</strong> ${safeSubject}</p>
            <br/>
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap; background-color: #f9f9f9; padding: 1rem; border-left: 4px solid #0284c7; border-radius: 4px;">${safeMessage}</p>
          `,
        };

        await sendViaSmtp({ emailUser, emailPass, mailOptions });
        emailSent = true;
        console.log(`Email successfully dispatched to ${emailTo} for: ${name}`);
      } catch (emailErr) {
        emailError = emailErr.message;
        console.error('SMTP email dispatch failed:', emailErr.message);
        if (emailErr.code === 'EAUTH' || emailErr.responseCode === 535) {
          console.error(
            'Gmail rejected EMAIL_USER / EMAIL_PASS (535 BadCredentials). Generate a new 16-character Google App Password for EMAIL_USER and update server/.env.'
          );
        }
        if (contact) {
          console.log('Contact message saved to database, but email was not sent.');
        }
      }
    } else {
      emailError = 'SMTP credentials not configured.';
      console.warn('SMTP credentials not configured. Skipping email sending.');
    }

    if (!contact && !emailSent) {
      res.status(502);
      return next(
        new Error(
          emailError
            ? `Unable to deliver message right now (${emailError})`
            : 'Unable to save or send message right now.'
        )
      );
    }

    res.status(201).json({
      success: true,
      emailSent,
      message: emailSent
        ? 'Your message has been sent successfully. Thank you!'
        : 'Your message was saved, though email notification is currently unavailable.',
      data: contact,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((val) => val.message);
      res.status(400);
      return next(new Error(messages.join(', ')));
    }
    next(error);
  }
};

module.exports = {
  createContact,
};
