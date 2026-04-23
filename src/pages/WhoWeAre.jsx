import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Heart, Eye, Wrench } from 'lucide-react';
import './WhoWeAre.css';

const team = [
  {
    name: 'Élise Lumière',
    role: 'Creative Director',
    desc: 'Fourth-generation leader carrying forward the family legacy with a contemporary vision.',
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&q=85',
  },
  {
    name: 'Marco Bellini',
    role: 'Master Artisan',
    desc: '40 years of experience crafting the world\'s most extraordinary crystal chandeliers.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=85',
  },
  {
    name: 'Sofia Andersson',
    role: 'Head of Design',
    desc: 'Award-winning designer bridging Scandinavian minimalism with French luxury tradition.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=85',
  },
  {
    name: 'James Worthington',
    role: 'Director of Client Relations',
    desc: 'Ensuring every client experience reflects the exclusivity and care that defines LUMIÈRE.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=85',
  },
];

const process = [
  {
    step: '01',
    icon: <Eye size={24} />,
    title: 'Vision',
    desc: 'We begin with your vision. Our design consultants listen, understand your space, and conceptualize the perfect lighting solution.',
  },
  {
    step: '02',
    icon: <Heart size={24} />,
    title: 'Design',
    desc: 'Our designers create detailed renderings and material selections, refining every detail until the design achieves perfection.',
  },
  {
    step: '03',
    icon: <Wrench size={24} />,
    title: 'Craft',
    desc: 'Master artisans bring the design to life using traditional techniques and the finest materials from around the world.',
  },
  {
    step: '04',
    icon: <Users size={24} />,
    title: 'Deliver',
    desc: 'Our white-glove installation team ensures your masterpiece is perfectly placed, creating the exact ambiance envisioned.',
  },
];

export default function WhoWeAre() {
  return (
    <div className="whoweare-page">
      {/* Hero */}
      <section className="page-hero" id="whoweare-hero">
        <div className="page-hero-bg">
          <img
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1920&q=85"
            alt="LUMIÈRE team at work"
          />
          <div className="page-hero-overlay" />
        </div>
        <motion.div
          className="page-hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <span className="eyebrow">The People</span>
          <h1>Who We Are</h1>
          <p className="page-hero-subtitle">
            Behind every masterpiece is a team of passionate artisans, designers, and visionaries dedicated to the art of light.
          </p>
        </motion.div>
      </section>

      {/* Mission */}
      <section className="section whoweare-mission" id="whoweare-mission">
        <div className="container">
          <motion.div
            className="mission-content"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <span className="eyebrow">Our Mission</span>
            <h2 className="mission-heading">
              To create lighting that doesn&apos;t just illuminate spaces —
              it <span className="text-gold">transforms</span> them into experiences 
              of <span className="text-gold">wonder</span>.
            </h2>
            <div className="gold-divider" />
            <p>
              At LUMIÈRE, we are storytellers of light. Each piece we create tells a unique narrative —
              of heritage, of craftsmanship, of the relentless pursuit of beauty. We believe that the
              right light can change how you feel in a space, how you experience a moment, and how
              you remember it forever.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <section className="section whoweare-process" id="whoweare-process">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="eyebrow">Our Process</span>
            <h2>From Vision to Reality</h2>
            <p className="section-subtitle">
              Every LUMIÈRE creation follows a meticulous journey from initial concept to final installation.
            </p>
          </motion.div>

          <div className="process-grid">
            {process.map((item, i) => (
              <motion.div
                key={item.step}
                className="process-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.7 }}
              >
                <div className="process-step">{item.step}</div>
                <div className="process-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                {i < process.length - 1 && <div className="process-connector" />}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section whoweare-team" id="whoweare-team">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="eyebrow">Our People</span>
            <h2>The Visionaries</h2>
            <p className="section-subtitle">
              Meet the passionate individuals who bring LUMIÈRE&apos;s vision to life every day.
            </p>
          </motion.div>

          <div className="team-grid">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                className="team-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.7 }}
              >
                <div className="team-image-wrap">
                  <img src={member.image} alt={member.name} loading="lazy" />
                  <div className="team-image-overlay" />
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <span className="team-role">{member.role}</span>
                  <p>{member.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section about-cta" id="whoweare-cta">
        <div className="container">
          <motion.div
            className="about-cta-content"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Join the LUMIÈRE Story</h2>
            <p>Whether you are an architect, designer, or homeowner, we invite you to collaborate with us.</p>
            <div className="hero-buttons">
              <Link to="/contact" className="btn-primary">
                Get In Touch <ArrowRight size={16} />
              </Link>
              <Link to="/portfolio" className="btn-outline">
                View Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
