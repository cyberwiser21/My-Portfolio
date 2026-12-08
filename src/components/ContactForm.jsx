import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SpotlightCard from './SpotlightCard';
import { personalInfo } from '../data/portfolioData';
import { EASE_OUT, buttonHover, buttonTap, useCanHover } from '../animations/motionVariants';

// Optional: Add a Formspree endpoint (e.g. "https://formspree.io/f/xxxxxxx") to enable backend delivery.
// When empty, form submission opens a pre-filled email draft in the visitor's email client.
const FORMSPREE_ENDPOINT = '';

export default function ContactForm({ idPrefix = 'contact' }) {
  const canHover = useCanHover();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const validate = (data) => {
    const newErrors = {};

    if (!data.name.trim()) {
      newErrors.name = 'Please enter your name.';
    } else if (data.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters long.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(data.email.trim())) {
      newErrors.email = 'Please provide a valid email address (e.g. name@domain.com).';
    }

    if (data.subject.trim() && data.subject.trim().length < 3) {
      newErrors.subject = 'Subject should be at least 3 characters long.';
    }

    if (!data.message.trim()) {
      newErrors.message = 'Please enter your message.';
    } else if (data.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters so I can understand your inquiry.';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const currentErrors = validate(formData);
    if (currentErrors[name]) {
      setErrors((prev) => ({ ...prev, [name]: currentErrors[name] }));
    }
  };

  const launchMailtoClient = () => {
    const subject = encodeURIComponent(formData.subject || `Inquiry from ${formData.name || 'Visitor'} via Portfolio`);
    const body = encodeURIComponent(
      `Hello Tejas,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setTouched({ name: true, email: true, subject: true, message: true });
      return;
    }

    setStatus('submitting');
    setFeedbackMessage('');

    if (FORMSPREE_ENDPOINT) {
      try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(formData)
        });

        if (response.ok) {
          setStatus('success');
          setFeedbackMessage(`Thank you, ${formData.name}! Your message has been sent. I will reply shortly.`);
          setFormData({ name: '', email: '', subject: '', message: '' });
          setTouched({});
        } else {
          throw new Error('Submission failed');
        }
      } catch {
        setStatus('error');
        setFeedbackMessage('Could not deliver via web service. Opening your default email client instead...');
        launchMailtoClient();
      }
    } else {
      setTimeout(() => {
        launchMailtoClient();
        setStatus('success');
        setFeedbackMessage(`Thank you, ${formData.name}! Your email draft has been opened in your mail client.`);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTouched({});
      }, 350);
    }
  };

  return (
    <SpotlightCard style={{ padding: 'clamp(1.5rem, 3vw, 2.35rem)' }}>
      <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.45rem', letterSpacing: '-0.02em' }}>
        Send a Message
      </h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '1.6rem', lineHeight: 1.6 }}>
        Have an internship opportunity, project collaboration, or question? Send a quick email directly.
      </p>

      <AnimatePresence mode="wait">
        {status === 'success' && (
          <motion.div
            key="form-success"
            role="status"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            style={{
              background: 'rgba(16, 185, 129, 0.14)',
              border: '1px solid rgba(16, 185, 129, 0.35)',
              padding: '1.1rem',
              borderRadius: 'var(--radius-sm)',
              color: '#34d399',
              fontSize: '0.9rem',
              marginBottom: '1.35rem',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.7rem',
              lineHeight: 1.55
            }}
          >
            <span aria-hidden="true">✓</span>
            <div>{feedbackMessage}</div>
          </motion.div>
        )}

        {status === 'error' && (
          <motion.div
            key="form-error"
            role="alert"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            style={{
              background: 'rgba(239, 68, 68, 0.14)',
              border: '1px solid rgba(239, 68, 68, 0.35)',
              padding: '1.1rem',
              borderRadius: 'var(--radius-sm)',
              color: '#f87171',
              fontSize: '0.9rem',
              marginBottom: '1.35rem',
              lineHeight: 1.55
            }}
          >
            <div>{feedbackMessage}</div>
            <motion.button
              type="button"
              onClick={launchMailtoClient}
              className="btn btn-secondary"
              style={{ marginTop: '0.75rem', padding: '0.4rem 0.85rem', fontSize: '0.8rem' }}
              whileHover={canHover ? buttonHover : undefined}
              whileTap={buttonTap}
            >
              Open Email Client ↗
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
        <div>
          <label htmlFor={`${idPrefix}-name`} style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.45rem', color: 'var(--text-secondary)' }}>
            Your Name <span style={{ color: '#f87171' }}>*</span>
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="e.g. Alex Johnson"
            className={`form-input ${touched.name && errors.name ? 'input-error' : ''}`}
          />
          {touched.name && errors.name && (
            <div className="field-error-text">
              <span aria-hidden="true">⚠</span> {errors.name}
            </div>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-email`} style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.45rem', color: 'var(--text-secondary)' }}>
            Your Email Address <span style={{ color: '#f87171' }}>*</span>
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="e.g. alex@company.com"
            className={`form-input ${touched.email && errors.email ? 'input-error' : ''}`}
          />
          {touched.email && errors.email && (
            <div className="field-error-text">
              <span aria-hidden="true">⚠</span> {errors.email}
            </div>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-subject`} style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.45rem', color: 'var(--text-secondary)' }}>
            Subject (Optional)
          </label>
          <input
            id={`${idPrefix}-subject`}
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Internship / Collaboration Inquiry"
            className={`form-input ${touched.subject && errors.subject ? 'input-error' : ''}`}
          />
          {touched.subject && errors.subject && (
            <div className="field-error-text">
              <span aria-hidden="true">⚠</span> {errors.subject}
            </div>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-message`} style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.45rem', color: 'var(--text-secondary)' }}>
            Your Message <span style={{ color: '#f87171' }}>*</span>
          </label>
          <textarea
            id={`${idPrefix}-message`}
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Share details about the role, project, or question..."
            className={`form-input ${touched.message && errors.message ? 'input-error' : ''}`}
            style={{ resize: 'vertical' }}
          />
          {touched.message && errors.message && (
            <div className="field-error-text">
              <span aria-hidden="true">⚠</span> {errors.message}
            </div>
          )}
        </div>

        <motion.button
          type="submit"
          className="btn btn-primary"
          disabled={status === 'submitting'}
          style={{ width: '100%', marginTop: '0.35rem' }}
          whileHover={canHover && status !== 'submitting' ? buttonHover : undefined}
          whileTap={status !== 'submitting' ? buttonTap : undefined}
        >
          {status === 'submitting' ? (
            <>
              <span style={{ display: 'inline-block', width: '16px', height: '16px', border: '2px solid #ffffff', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} aria-hidden="true" />
              Preparing Email...
            </>
          ) : (
            'Send Message →'
          )}
        </motion.button>
      </form>
    </SpotlightCard>
  );
}
