import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react';
import './Footer.css';

const footerLinks = {
  Collections: [
    { label: 'Chandeliers', path: '/products?cat=chandeliers' },
    { label: 'Pendant Lights', path: '/products?cat=pendant-lights' },
    { label: 'Wall Lights', path: '/products?cat=wall-lights' },
    { label: 'Floor Lamps', path: '/products?cat=floor-lamps' },
    { label: 'Table Lamps', path: '/products?cat=table-lamps' },
  ],
  Company: [
    { label: 'About LUMIÈRE', path: '/about' },
    { label: 'Who We Are', path: '/who-we-are' },
    { label: 'Portfolio', path: '/portfolio' },
    { label: 'Press', path: '#' },
    { label: 'Careers', path: '#' },
  ],
  Services: [
    { label: 'Bespoke Design', path: '#' },
    { label: 'Consultation', path: '/contact' },
    { label: 'Installation', path: '#' },
    { label: 'Restoration', path: '#' },
    { label: 'Trade Program', path: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-glow" />
      
      <div className="container">
        {/* Top section */}
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">LUMIÈRE</Link>
            <p className="footer-tagline">Illuminating excellence since 1897. Handcrafted luxury lighting for the world&apos;s most extraordinary spaces.</p>
            <div className="footer-contact-items">
              <a href="tel:+33142601234" className="footer-contact-item">
                <Phone size={14} />
                <span>+33 1 42 60 12 34</span>
              </a>
              <a href="mailto:atelier@lumiere.com" className="footer-contact-item">
                <Mail size={14} />
                <span>atelier@lumiere.com</span>
              </a>
              <div className="footer-contact-item">
                <MapPin size={14} />
                <span>12 Rue du Faubourg, Paris</span>
              </div>
            </div>
          </div>

          <div className="footer-links-grid">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title} className="footer-link-group">
                <h4 className="footer-link-title">{title}</h4>
                <ul>
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.path} className="footer-link">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <div className="newsletter-content">
            <h3>Join Our World</h3>
            <p>Receive exclusive previews of new collections and invitations to private events.</p>
          </div>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Your email address" id="newsletter-email" />
            <button type="submit" className="newsletter-btn" id="newsletter-submit">
              <ArrowUpRight size={18} />
            </button>
          </form>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} LUMIÈRE. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
