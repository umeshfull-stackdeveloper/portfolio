import { useState } from 'react';
import { Send, MapPin, Mail, Phone, CheckCircle, AlertTriangle } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

const Contact = () => {
  const shouldReduceMotion = useReducedMotion();
  const API_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, '') || '';
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ loading: false, success: null, message: '' });

  // Input validator
  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        return '';
      case 'email':
        if (!value.trim()) return 'Email is required';
        if (!/^\S+@\S+\.\S+$/.test(value)) return 'Please enter a valid email address';
        return '';
      case 'subject':
        if (!value.trim()) return 'Subject is required';
        if (value.trim().length < 3) return 'Subject must be at least 3 characters';
        return '';
      case 'message':
        if (!value.trim()) return 'Message is required';
        if (value.trim().length < 10) return 'Message must be at least 10 characters';
        return '';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Clear error for this field as the user types
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const errorMsg = validateField(name, value);
    setErrors({ ...errors, [name]: errorMsg });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate all fields
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const errorMsg = validateField(key, formData[key]);
      if (errorMsg) {
        newErrors[key] = errorMsg;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Submit form
    setStatus({ loading: true, success: null, message: '' });
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      let json = {};
      const contentType = res.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        json = await res.json();
      } else {
        throw new Error(`Server returned a non-JSON response (Status ${res.status}). Please make sure your backend server is running.`);
      }

      if (res.ok && json.success) {
        setStatus({
          loading: false,
          success: true,
          message: json.message || 'Thank you! Your message has been sent successfully. I will get back to you shortly.'
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
        setErrors({});
      } else {
        throw new Error(json.message || 'Form submission failed. Please try again.');
      }
    } catch (err) {
      setStatus({ loading: false, success: false, message: err.message });
    }
  };

  return (
    <section id="contact" style={{ backgroundColor: 'var(--bg-primary)', transition: 'background-color var(--transition-normal)' }}>
      <div className="container">
        <div className="about-badge-wrap">
          <span className="about-cyber-badge">Get In Touch</span>
        </div>

        <h2 className="section-title">Let’s Work Together</h2>
        <p className="section-subtitle">
          Have a project idea, internship opportunity, or collaboration in mind? I’d love to connect and build something impactful together.
        </p>

        <div className="grid-2" style={{ alignItems: 'start', gap: '2.5rem' }}>
          {/* Left Column: Styled info cards */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: 'easeOut' }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <h3 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 1.9rem)', fontWeight: 700, lineHeight: 1.3, fontFamily: 'var(--font-display)' }}>
              Let's build something <span className="gradient-text">impactful</span> together.
            </h3>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.7, margin: 0 }}>
              Feel free to reach out via the contact form or using the direct channels below. I aim to reply to all inquiries within 24 hours.
            </p>

            {/* Quick Contacts grid */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem', marginTop: '0.25rem' }}>
              
              {/* Email card */}
              <a
                href={`mailto:${PROFILE.email}`}
                className="card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1.1rem 1.35rem',
                  textDecoration: 'none',
                  color: 'inherit',
                }}
              >
                <div style={{
                  color: 'var(--accent)',
                  backgroundColor: 'rgba(var(--accent-rgb), 0.1)',
                  border: '1px solid rgba(var(--accent-rgb), 0.24)',
                  padding: '0.7rem',
                  borderRadius: '11px',
                  display: 'flex',
                }}>
                  <Mail size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.74rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.6px', fontFamily: 'var(--font-mono)', margin: '0 0 2px' }}>Email</h4>
                  <span style={{ fontSize: '0.98rem', fontWeight: 600 }}>{PROFILE.email}</span>
                </div>
              </a>

              {/* Phone card */}
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1.1rem 1.35rem',
                  textDecoration: 'none',
                  color: 'inherit',
                }}
              >
                <div style={{
                  color: 'var(--accent)',
                  backgroundColor: 'rgba(var(--accent-rgb), 0.1)',
                  border: '1px solid rgba(var(--accent-rgb), 0.24)',
                  padding: '0.7rem',
                  borderRadius: '11px',
                  display: 'flex',
                }}>
                  <Phone size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.74rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.6px', fontFamily: 'var(--font-mono)', margin: '0 0 2px' }}>Phone</h4>
                  <span style={{ fontSize: '0.98rem', fontWeight: 600 }}>{PROFILE.phone}</span>
                </div>
              </a>

              {/* Location card */}
              <div
                className="card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1.1rem 1.35rem',
                }}
              >
                <div style={{
                  color: 'var(--accent)',
                  backgroundColor: 'rgba(var(--accent-rgb), 0.1)',
                  border: '1px solid rgba(var(--accent-rgb), 0.24)',
                  padding: '0.7rem',
                  borderRadius: '11px',
                  display: 'flex',
                }}>
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.74rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.6px', fontFamily: 'var(--font-mono)', margin: '0 0 2px' }}>Location</h4>
                  <span style={{ fontSize: '0.98rem', fontWeight: 600 }}>{PROFILE.location}</span>
                </div>
              </div>
            </div>

            {/* Direct Connects row */}
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '0.5rem' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                Direct Connect
              </span>
              <div style={{ width: '40px', height: '1px', backgroundColor: 'var(--border-color)' }}></div>
              <a
                href={PROFILE.links.githubRepos}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Repositories"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--bg-tertiary)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all var(--transition-fast)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent)';
                  e.currentTarget.style.color = 'var(--accent)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <Github size={20} />
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--bg-tertiary)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all var(--transition-fast)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent)';
                  e.currentTarget.style.color = 'var(--accent)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <Linkedin size={20} />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Clean elevated form card */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: 'easeOut' }}
            className="card"
            style={{ border: '1px solid var(--border-color)', backgroundColor: 'var(--card-bg)', padding: '2rem' }}
          >
            {status.success === true && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="alert alert-success"
              >
                <CheckCircle size={20} />
                <span>{status.message}</span>
              </motion.div>
            )}

            {status.success === false && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="alert alert-error"
              >
                <AlertTriangle size={20} />
                <span>{status.message}</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              {/* Name */}
              <div className="form-group">
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-input ${errors.name ? 'error' : ''}`}
                  placeholder=" "
                  disabled={status.loading}
                />
                <label className="floating-label" htmlFor="name">Your Name</label>
                {errors.name && <div className="form-error-msg"><AlertTriangle size={12} /> {errors.name}</div>}
              </div>

              {/* Email */}
              <div className="form-group">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  placeholder=" "
                  disabled={status.loading}
                />
                <label className="floating-label" htmlFor="email">Your Email Address</label>
                {errors.email && <div className="form-error-msg"><AlertTriangle size={12} /> {errors.email}</div>}
              </div>

              {/* Subject */}
              <div className="form-group">
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-input ${errors.subject ? 'error' : ''}`}
                  placeholder=" "
                  disabled={status.loading}
                />
                <label className="floating-label" htmlFor="subject">Subject</label>
                {errors.subject && <div className="form-error-msg"><AlertTriangle size={12} /> {errors.subject}</div>}
              </div>

              {/* Message */}
              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-input ${errors.message ? 'error' : ''}`}
                  placeholder=" "
                  rows="4"
                  style={{ resize: 'vertical', minHeight: '100px' }}
                  disabled={status.loading}
                ></textarea>
                <label className="floating-label" htmlFor="message">Write your message here...</label>
                {errors.message && <div className="form-error-msg"><AlertTriangle size={12} /> {errors.message}</div>}
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn btn-gradient"
                style={{ width: '100%', gap: '8px', padding: '0.9rem' }}
                disabled={status.loading}
              >
                {status.loading ? (
                  <>
                    <span className="spinner"></span> Sending Message...
                  </>
                ) : (
                  <>
                    <Send size={18} /> Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
