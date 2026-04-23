import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Package, Ruler, Lightbulb, Weight, Paintbrush, Wrench } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import './ProductDetail.css';

const specIcons = {
  dimensions: <Ruler size={18} />,
  material: <Package size={18} />,
  bulbs: <Lightbulb size={18} />,
  weight: <Weight size={18} />,
  finish: <Paintbrush size={18} />,
  installation: <Wrench size={18} />,
};

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === parseInt(id));
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <div className="product-not-found">
        <div className="container">
          <h2>Product Not Found</h2>
          <p>The piece you are looking for does not exist.</p>
          <Link to="/products" className="btn-primary">
            <ArrowLeft size={16} /> Back to Collections
          </Link>
        </div>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const nextImage = () => setActiveImage((prev) => (prev + 1) % product.images.length);
  const prevImage = () => setActiveImage((prev) => (prev - 1 + product.images.length) % product.images.length);

  return (
    <div className="product-detail-page">
      {/* Breadcrumb */}
      <div className="product-breadcrumb">
        <div className="container">
          <motion.div
            className="breadcrumb-inner"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Link to="/products">Collections</Link>
            <span>/</span>
            <Link to={`/products?cat=${product.category}`}>
              {product.category.replace('-', ' ')}
            </Link>
            <span>/</span>
            <span className="breadcrumb-current">{product.name}</span>
          </motion.div>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="product-detail-main" id="product-detail">
        <div className="container">
          <div className="product-detail-grid">
            {/* Image Gallery */}
            <motion.div
              className="product-gallery"
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="product-gallery-main">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImage}
                    src={product.images[activeImage]}
                    alt={`${product.name} - View ${activeImage + 1}`}
                    className="gallery-main-image"
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.5 }}
                  />
                </AnimatePresence>

                <button className="gallery-nav gallery-prev" onClick={prevImage} aria-label="Previous image">
                  <ChevronLeft size={20} />
                </button>
                <button className="gallery-nav gallery-next" onClick={nextImage} aria-label="Next image">
                  <ChevronRight size={20} />
                </button>

                <div className="gallery-counter">
                  {activeImage + 1} / {product.images.length}
                </div>
              </div>

              <div className="product-gallery-thumbs">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    className={`gallery-thumb ${i === activeImage ? 'gallery-thumb-active' : ''}`}
                    onClick={() => setActiveImage(i)}
                    aria-label={`View image ${i + 1}`}
                  >
                    <img src={img} alt={`${product.name} thumbnail ${i + 1}`} />
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Product Info */}
            <motion.div
              className="product-info"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <span className="product-info-category">
                {product.category.replace('-', ' ')}
              </span>

              {product.new && <span className="product-info-badge">New Collection</span>}

              <h1 className="product-info-name">{product.name}</h1>
              <div className="gold-divider" />
              <p className="product-info-price">{product.price}</p>
              <p className="product-info-description">{product.description}</p>

              {/* Specs */}
              <div className="product-specs">
                <h3 className="product-specs-title">Specifications</h3>
                <div className="product-specs-grid">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="spec-item">
                      <div className="spec-icon">
                        {specIcons[key] || <Package size={18} />}
                      </div>
                      <div className="spec-content">
                        <span className="spec-label">{key}</span>
                        <span className="spec-value">{value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="product-actions">
                <Link to="/contact" className="btn-primary" id="product-enquire">
                  Enquire About This Piece <ArrowRight size={16} />
                </Link>
                <button
                  className="btn-outline"
                  onClick={() => navigate(-1)}
                  id="product-back"
                >
                  <ArrowLeft size={16} /> Back
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="section product-related" id="related-products">
          <div className="container">
            <motion.div
              className="section-header"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="eyebrow">You May Also Love</span>
              <h2>Related Pieces</h2>
            </motion.div>

            <div className="related-grid">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
