import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronDown, Sparkles, Star } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, stats, testimonials, portfolioProjects } from '../data/products';
import './Home.css';

const featured = products.filter((p) => p.featured);

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value);

  useEffect(() => {
    if (!isInView || isNaN(numericValue)) return;
    let start = 0;
    const duration = 2000;
    const increment = numericValue / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= numericValue) {
        setCount(numericValue);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, numericValue]);

  return (
    <span ref={ref}>
      {isNaN(numericValue) ? value : count}
      {suffix}
    </span>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.6], [1, 1.1]);

  return (
    <div className="home-page">
      {/* =========================
          HERO SECTION
      ========================= */}
      <section className="hero" ref={heroRef} id="hero-section">
        <motion.div className="hero-bg" style={{ y: heroY, scale: heroScale }}>
          <img
            src="/images/chandelier-hero.png"
            alt="Luxury chandelier in grand interior"
            className="hero-bg-image"
          />
          <div className="hero-gradient" />
        </motion.div>

        {/* Floating particles */}
        <div className="hero-particles">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 4}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>

        <motion.div className="hero-content" style={{ opacity: heroOpacity }}>
          <motion.div
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <Sparkles size={14} />
            <span>Established 1897 — Paris, France</span>
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            The Art of
            <br />
            <span className="text-gold">Extraordinary</span>
            <br />
            Light
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            Handcrafted luxury chandeliers and designer light fittings,
            <br className="hide-mobile" />
            created for the world&apos;s most extraordinary spaces.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8 }}
          >
            <Link to="/products" className="btn-primary" id="hero-explore">
              Explore Collection <ArrowRight size={16} />
            </Link>
            <Link to="/portfolio" className="btn-outline" id="hero-portfolio">
              View Portfolio
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <span>Scroll to discover</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <ChevronDown size={18} />
          </motion.div>
        </motion.div>
      </section>

      {/* =========================
          BRAND STATEMENT
      ========================= */}
      <section className="section brand-statement" id="brand-statement">
        <div className="container">
          <motion.div
            className="brand-statement-content"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="eyebrow">Our Philosophy</span>
            <h2 className="brand-statement-text">
              We don&apos;t simply create lighting.
              <br />
              We sculpt <span className="text-gold">atmosphere</span>,
              <br />
              craft <span className="text-gold">emotion</span>,
              <br />
              and illuminate the extraordinary.
            </h2>
            <div className="gold-divider" />
            <Link to="/about" className="brand-link">
              Discover our story <ArrowUpRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* =========================
          FEATURED COLLECTION
      ========================= */}
      <section className="section featured-section" id="featured-collection">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow">Curated Selection</span>
            <h2>Featured Masterpieces</h2>
            <p className="section-subtitle">
              Each piece is a testament to our commitment to excellence — handcrafted by master artisans
              using the finest materials from around the world.
            </p>
          </motion.div>

          <div className="featured-grid">
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <motion.div
            className="section-cta"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Link to="/products" className="btn-outline" id="view-all-products">
              View All Collections <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* =========================
          CINEMATIC SPLIT SECTION
      ========================= */}
      <section className="section cinematic-section" id="cinematic-section">
        <div className="cinematic-grid">
          <motion.div
            className="cinematic-image"
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <img
              src="/images/pendant-light.png"
              alt="Designer pendant light"
              loading="lazy"
            />
            <div className="cinematic-image-glow" />
          </motion.div>

          <motion.div
            className="cinematic-content"
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="eyebrow">Bespoke Service</span>
            <h2>
              A Vision Made
              <br />
              <span className="text-gold">Luminous</span>
            </h2>
            <p>
              Our atelier collaborates intimately with architects, designers, and discerning
              collectors to create bespoke lighting that transcends the ordinary.
              Every commission begins with your vision and culminates in a
              masterpiece that is uniquely yours.
            </p>
            <div className="cinematic-features">
              <div className="cinematic-feature">
                <Star size={16} className="feature-icon" />
                <span>Bespoke Design Consultation</span>
              </div>
              <div className="cinematic-feature">
                <Star size={16} className="feature-icon" />
                <span>Hand-selected Materials</span>
              </div>
              <div className="cinematic-feature">
                <Star size={16} className="feature-icon" />
                <span>Master Artisan Craftsmanship</span>
              </div>
              <div className="cinematic-feature">
                <Star size={16} className="feature-icon" />
                <span>White-glove Installation</span>
              </div>
            </div>
            <Link to="/contact" className="btn-primary" id="commission-cta">
              Begin Your Commission <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* =========================
          STATS BAR
      ========================= */}
      <section className="stats-section" id="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="stat-item"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
              >
                <span className="stat-number">
                  <AnimatedCounter value={stat.number} suffix={stat.number.includes('+') ? '+' : ''} />
                </span>
                <span className="stat-label">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          PORTFOLIO PREVIEW
      ========================= */}
      <section className="section portfolio-preview" id="portfolio-preview">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow">Our Work</span>
            <h2>Distinguished Projects</h2>
            <p className="section-subtitle">
              From palatial residences to iconic hotels, our lighting graces the world&apos;s most prestigious spaces.
            </p>
          </motion.div>

          <div className="portfolio-preview-grid">
            {portfolioProjects.slice(0, 3).map((project, i) => (
              <motion.div
                key={project.id}
                className="portfolio-preview-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.7 }}
              >
                <div className="portfolio-preview-image">
                  <img src={project.image} alt={project.title} loading="lazy" />
                  <div className="portfolio-preview-overlay">
                    <span className="portfolio-preview-cat">{project.category}</span>
                    <h3>{project.title}</h3>
                    <span className="portfolio-preview-location">{project.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="section-cta"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link to="/portfolio" className="btn-outline" id="view-portfolio">
              View Full Portfolio <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* =========================
          TESTIMONIALS
      ========================= */}
      <section className="section testimonials-section" id="testimonials-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="eyebrow">Testimonials</span>
            <h2>Words of Distinction</h2>
          </motion.div>

          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                className="testimonial-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.7 }}
              >
                <div className="testimonial-quote-mark">&ldquo;</div>
                <p className="testimonial-text">{t.quote}</p>
                <div className="testimonial-author">
                  <span className="testimonial-name">{t.name}</span>
                  <span className="testimonial-role">{t.role}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          CTA SECTION
      ========================= */}
      <section className="cta-section" id="final-cta">
        <div className="cta-bg">
          <img
            src="https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=1920&q=85"
            alt="Luxury interior"
            loading="lazy"
          />
          <div className="cta-overlay" />
        </div>
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2>
              Ready to Transform
              <br />
              Your Space?
            </h2>
            <p>
              Begin your journey with LUMIÈRE. Our design consultants are ready to bring your vision to life.
            </p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn-primary" id="cta-contact">
                Schedule Consultation <ArrowRight size={16} />
              </Link>
              <Link to="/products" className="btn-outline" id="cta-browse">
                Browse Collections
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
