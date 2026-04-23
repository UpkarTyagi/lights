import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Gem, Paintbrush, Globe } from 'lucide-react';
import { stats } from '../data/products';
import './About.css';

const values = [
  {
    icon: <Gem size={28} />,
    title: 'Uncompromising Quality',
    description: 'Every material is hand-selected. Every crystal individually inspected. We accept nothing less than perfection.',
  },
  {
    icon: <Paintbrush size={28} />,
    title: 'Artisan Heritage',
    description: 'Our master craftsmen carry forward centuries of tradition, combining time-honored techniques with contemporary innovation.',
  },
  {
    icon: <Award size={28} />,
    title: 'Bespoke Excellence',
    description: 'Each commission is a unique collaboration. We translate your vision into a luminous masterpiece tailored to your space.',
  },
  {
    icon: <Globe size={28} />,
    title: 'Global Distinction',
    description: 'From Parisian ateliers to Dubai palaces, our lighting graces the most prestigious addresses around the world.',
  },
];

const timeline = [
  { year: '1897', title: 'The Beginning', desc: 'Founded in Paris by master glassblower Henri Lumière, our atelier begins crafting bespoke crystal chandeliers for the French aristocracy.' },
  { year: '1923', title: 'Royal Patronage', desc: 'Commissioned to illuminate the royal palaces of Europe, establishing our reputation as the premier luxury lighting house.' },
  { year: '1956', title: 'Murano Partnership', desc: 'A historic collaboration with Murano glass masters creates our signature hand-blown glass collection.' },
  { year: '1989', title: 'Global Expansion', desc: 'Opening showrooms in London, New York, and Dubai to serve our growing international clientele.' },
  { year: '2010', title: 'Modern Innovation', desc: 'Integrating cutting-edge LED technology while preserving the warmth and beauty of traditional craftsmanship.' },
  { year: 'Today', title: 'The Legacy Continues', desc: 'Four generations later, we remain committed to creating the world\'s most extraordinary lighting.' },
];

export default function About() {
  return (
    <div className="about-page">
      {/* Hero */}
      <section className="page-hero about-hero" id="about-hero">
        <div className="page-hero-bg">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=85"
            alt="Luxury interior with chandelier"
          />
          <div className="page-hero-overlay" />
        </div>
        <motion.div
          className="page-hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <span className="eyebrow">Our Heritage</span>
          <h1>About LUMIÈRE</h1>
          <p className="page-hero-subtitle">
            Over a century of illuminating the world&apos;s most extraordinary spaces with handcrafted luxury lighting.
          </p>
        </motion.div>
      </section>

      {/* Story */}
      <section className="section about-story" id="about-story">
        <div className="container">
          <div className="about-story-grid">
            <motion.div
              className="about-story-text"
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
            >
              <span className="eyebrow">Our Story</span>
              <h2>A Legacy of Light</h2>
              <div className="gold-divider" />
              <p>
                Founded in 1897 in the heart of Paris, LUMIÈRE has spent over a century perfecting
                the art of luxury lighting. What began as a small atelier crafting chandeliers for
                Parisian salons has grown into one of the world&apos;s most revered lighting houses.
              </p>
              <p>
                Our philosophy is simple yet uncompromising: every piece of light we create must
                transcend mere functionality to become a work of art. We believe that extraordinary
                lighting has the power to transform spaces, elevate experiences, and create moments
                of breathtaking beauty.
              </p>
              <p>
                Today, four generations of the Lumière family continue this tradition of excellence,
                working alongside master artisans who carry forward centuries of craftsmanship.
              </p>
            </motion.div>
            <motion.div
              className="about-story-image"
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 }}
            >
              <img
                src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=900&q=85"
                alt="LUMIÈRE atelier"
                loading="lazy"
              />
              <div className="about-image-accent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section about-values" id="about-values">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="eyebrow">Our Principles</span>
            <h2>The Pillars of Excellence</h2>
          </motion.div>
          <div className="values-grid">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                className="value-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.7 }}
              >
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section about-timeline" id="about-timeline">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="eyebrow">Our Journey</span>
            <h2>A Rich Heritage</h2>
          </motion.div>
          <div className="timeline">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                className="timeline-item"
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.7 }}
              >
                <div className="timeline-marker" />
                <div className="timeline-content">
                  <span className="timeline-year">{item.year}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section" id="about-stats">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="stat-item"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section about-cta" id="about-cta">
        <div className="container">
          <motion.div
            className="about-cta-content"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Experience the LUMIÈRE Difference</h2>
            <p>Visit our atelier or schedule a private consultation to discover your perfect piece.</p>
            <div className="hero-buttons">
              <Link to="/contact" className="btn-primary">
                Schedule Visit <ArrowRight size={16} />
              </Link>
              <Link to="/products" className="btn-outline">
                Explore Collections
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
