import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Grid3X3, LayoutGrid, SlidersHorizontal } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import './Products.css';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('cat') || 'all';
  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [layout, setLayout] = useState('grid');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return products;
    return products.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    if (catId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ cat: catId });
    }
  };

  return (
    <div className="products-page">
      {/* Hero */}
      <section className="page-hero products-hero" id="products-hero">
        <div className="page-hero-bg">
          <img
            src="https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=1920&q=85"
            alt="Luxury lighting collection"
          />
          <div className="page-hero-overlay" />
        </div>
        <motion.div
          className="page-hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <span className="eyebrow">Our Collections</span>
          <h1>Masterpieces of Light</h1>
          <p className="page-hero-subtitle">
            Discover our curated collection of handcrafted luxury lighting, each piece a testament to extraordinary craftsmanship.
          </p>
        </motion.div>
      </section>

      {/* Filters & Products */}
      <section className="section products-section" id="products-listing">
        <div className="container">
          {/* Filter Bar */}
          <motion.div
            className="products-filter-bar"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <div className="filter-categories">
              <button
                className={`filter-btn ${activeCategory === 'all' ? 'filter-btn-active' : ''}`}
                onClick={() => handleCategoryChange('all')}
                id="filter-all"
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`filter-btn ${activeCategory === cat.id ? 'filter-btn-active' : ''}`}
                  onClick={() => handleCategoryChange(cat.id)}
                  id={`filter-${cat.id}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="filter-actions">
              <button
                className={`layout-btn ${layout === 'grid' ? 'layout-btn-active' : ''}`}
                onClick={() => setLayout('grid')}
                aria-label="Grid layout"
              >
                <Grid3X3 size={18} />
              </button>
              <button
                className={`layout-btn ${layout === 'masonry' ? 'layout-btn-active' : ''}`}
                onClick={() => setLayout('masonry')}
                aria-label="Masonry layout"
              >
                <LayoutGrid size={18} />
              </button>
            </div>
          </motion.div>

          {/* Product Count */}
          <div className="products-count">
            <span>{filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}</span>
          </div>

          {/* Products Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              className={`products-grid ${layout === 'masonry' ? 'products-masonry' : ''}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {filteredProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProducts.length === 0 && (
            <div className="products-empty">
              <p>No pieces found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
