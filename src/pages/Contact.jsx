import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, ArrowRight, CheckCircle } from 'lucide-react';
import './Contact.css';

const contactInfo = [
  {
    icon: <MapPin size={20} />,
    title: 'Visit Our Atelier',
    lines: ['12 Rue du Faubourg Saint-Honoré', '75008 Paris, France'],
  },
  {
    icon: <Phone size={20} />,
    title: 'Call Us',
    lines: ['+33 1 42 60 12 34', '+33 1 42 60 12 35'],
  },
  {
    icon: <Mail size={20} />,
    title: 'Email',
    lines: ['atelier@lumiere.com', 'design@lumiere.com'],
  },
  {
    icon: <Clock size={20} />,
    title: 'Hours',
    lines: ['Mon — Fri: 9:00 — 18:00', 'Sat: By Appointment Only'],
  },
];

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="contact-page">
      {/* Hero */}
      <section className="page-hero contact-hero" id="contact-hero">
        <div className="page-hero-bg">
          <img
            src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1920&q=85"
            alt="LUMIÈRE showroom"
          />
          <div className="page-hero-overlay" />
        </div>
        <motion.div
          className="page-hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <span className="eyebrow">Get In Touch</span>
          <h1>Contact Us</h1>
          <p className="page-hero-subtitle">
            Begin your journey with LUMIÈRE. We would be honoured to discuss your vision.
          </p>
        </motion.div>
      </section>

      {/* Contact Info Cards */}
      <section className="section contact-info-section" id="contact-info">
        <div className="container">
          <div className="contact-info-grid">
            {contactInfo.map((item, i) => (
              <motion.div
                key={item.title}
                className="contact-info-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <div className="contact-info-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                {item.lines.map((line, j) => (
                  <p key={j}>{line}</p>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="section contact-form-section" id="contact-form-section">
        <div className="container">
          <div className="contact-main-grid">
            {/* Form */}
            <motion.div
              className="contact-form-wrap"
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
            >
              <span className="eyebrow">Send a Message</span>
              <h2>We&apos;d Love to Hear From You</h2>
              <div className="gold-divider" />

              {submitted ? (
                <motion.div
                  className="form-success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <CheckCircle size={48} />
                  <h3>Thank You</h3>
                  <p>Your message has been received. A member of our team will be in touch within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form" id="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="contact-name">Full Name</label>
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-email">Email</label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        value={formState.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="contact-phone">Phone</label>
                      <input
                        type="tel"
                        id="contact-phone"
                        name="phone"
                        value={formState.phone}
                        onChange={handleChange}
                        placeholder="+1 234 567 890"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-subject">Subject</label>
                      <select
                        id="contact-subject"
                        name="subject"
                        value={formState.subject}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select an enquiry type</option>
                        <option value="bespoke">Bespoke Commission</option>
                        <option value="consultation">Design Consultation</option>
                        <option value="product">Product Enquiry</option>
                        <option value="trade">Trade Program</option>
                        <option value="press">Press & Media</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project or enquiry..."
                      rows={6}
                      required
                    />
                  </div>

                  <button type="submit" className="btn-primary" id="contact-submit">
                    Send Message <Send size={16} />
                  </button>
                </form>
              )}
            </motion.div>

            {/* Map */}
            <motion.div
              className="contact-map-wrap"
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 }}
            >
              <div className="contact-map" id="contact-map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.2158261026666!2d2.3159!3d48.8698!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDjCsDUyJzExLjMiTiAywrAxOCc1Ny4yIkU!5e0!3m2!1sen!2sfr!4v1620000000000!5m2!1sen!2sfr"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'invert(0.9) hue-rotate(180deg) saturate(0.3) brightness(0.6)' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="LUMIÈRE Atelier Location"
                />
              </div>
              <div className="contact-map-info">
                <h3>Paris Atelier & Showroom</h3>
                <p>Visit by appointment to experience our collections in person.</p>
                <a href="#" className="brand-link">
                  Get Directions <ArrowRight size={14} />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
