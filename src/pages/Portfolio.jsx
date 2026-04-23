import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { portfolioProjects } from '../data/products';
import './Portfolio.css';

const categories = ['All', 'Hospitality', 'Residential', 'Retail', 'Events'];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(0);

  const filtered = activeFilter === 'All'
    ? portfolioProjects
    : portfolioProjects.filter((p) => p.category === activeFilter);

  const openLightbox = (project) => {
    setSelectedProject(project);
    setLightboxImage(0);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedProject(null);
    document.body.style.overflow = '';
  };

  return (
    <div className="portfolio-page">
      {/* Hero */}
      <section className="page-hero" id="portfolio-hero">
        <div className="page-hero-bg">
          <img
            src="https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1920&q=85"
            alt="LUMIÈRE portfolio showcase"
          />
          <div className="page-hero-overlay" />
        </div>
        <motion.div
          className="page-hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <span className="eyebrow">Our Portfolio</span>
          <h1>Clients & Projects</h1>
          <p className="page-hero-subtitle">
            A curated showcase of our most distinguished commissions across the globe.
          </p>
        </motion.div>
      </section>

      {/* Portfolio Grid */}
      <section className="section portfolio-section" id="portfolio-grid">
        <div className="container">
          {/* Filter */}
          <motion.div
            className="portfolio-filters"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${activeFilter === cat ? 'filter-btn-active' : ''}`}
                onClick={() => setActiveFilter(cat)}
                id={`portfolio-filter-${cat.toLowerCase()}`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              className="portfolio-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  className={`portfolio-item ${i === 0 || i === 3 ? 'portfolio-item-large' : ''}`}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.7 }}
                  onClick={() => openLightbox(project)}
                >
                  <div className="portfolio-item-image">
                    <img src={project.image} alt={project.title} loading="lazy" />
                    <div className="portfolio-item-overlay">
                      <div className="portfolio-item-info">
                        <span className="portfolio-item-cat">{project.category}</span>
                        <h3>{project.title}</h3>
                        <div className="portfolio-item-meta">
                          <span><MapPin size={12} /> {project.location}</span>
                          <span><Calendar size={12} /> {project.year}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="lightbox-close" onClick={closeLightbox} aria-label="Close">
                <X size={24} />
              </button>

              <div className="lightbox-image-wrap">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={lightboxImage}
                    src={selectedProject.images[lightboxImage]}
                    alt={selectedProject.title}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                </AnimatePresence>

                {selectedProject.images.length > 1 && (
                  <>
                    <button
                      className="gallery-nav gallery-prev"
                      onClick={() => setLightboxImage((p) =>
                        (p - 1 + selectedProject.images.length) % selectedProject.images.length
                      )}
                      aria-label="Previous"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      className="gallery-nav gallery-next"
                      onClick={() => setLightboxImage((p) =>
                        (p + 1) % selectedProject.images.length
                      )}
                      aria-label="Next"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              <div className="lightbox-info">
                <span className="portfolio-item-cat">{selectedProject.category}</span>
                <h2>{selectedProject.title}</h2>
                <div className="portfolio-item-meta">
                  <span><MapPin size={14} /> {selectedProject.location}</span>
                  <span><Calendar size={14} /> {selectedProject.year}</span>
                </div>
                <p>{selectedProject.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
