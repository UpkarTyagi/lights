import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import './ProductCard.css';

export default function ProductCard({ product, index = 0 }) {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [4, -4]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-4, 4]), { stiffness: 300, damping: 30 });

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      className="product-card"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <Link to={`/products/${product.id}`} className="product-card-link" id={`product-card-${product.id}`}>
        <div className="product-card-image-wrap">
          <div className="product-card-image-inner">
            <img
              src={product.thumbnail}
              alt={product.name}
              loading="lazy"
              className="product-card-image"
            />
          </div>
          <div className="product-card-reflection" />
          
          {product.new && (
            <span className="product-badge">New</span>
          )}

          <div className="product-card-overlay">
            <span className="product-card-view">
              View Details <ArrowUpRight size={14} />
            </span>
          </div>
        </div>

        <div className="product-card-info">
          <span className="product-card-category">{product.category.replace('-', ' ')}</span>
          <h3 className="product-card-name">{product.name}</h3>
          <p className="product-card-desc">{product.shortDesc}</p>
          <span className="product-card-price">{product.price}</span>
        </div>
      </Link>
    </motion.div>
  );
}
