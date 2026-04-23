import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import HeroSection from '../composables/HeroSection';
import ProductCard from '../composables/ProductCard';
import useProductStore from '../stores/useProductStore';

export default function HomePage() {
  const { products, categories, fetchProducts, fetchCategories } = useProductStore();

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const featured = products.slice(0, 8);

  return (
    <div>
      <HeroSection />

      {/* Categories Section */}
      <section className="py-20">
        <div className="page-container">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-bark-900 mb-3">
              Shop by <span className="gradient-text">Category</span>
            </h2>
            <p className="text-bark-400 max-w-lg mx-auto">
              Browse our carefully curated selection of organic product categories
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat, i) => (
              <Link
                to={`/catalog?category=${cat.id}`}
                key={cat.id}
                className="card group p-5 text-center hover:-translate-y-2 transition-all duration-500"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-16 h-16 mx-auto mb-3 rounded-2xl overflow-hidden bg-leaf-50 group-hover:scale-110 transition-transform duration-500">
                  <img
                    src={cat.imageUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=200'}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-semibold text-sm text-bark-700 group-hover:text-leaf-700 transition-colors">
                  {cat.name}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gradient-to-b from-leaf-50/50 to-white">
        <div className="page-container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-bark-900 mb-2">
                Featured <span className="gradient-text">Products</span>
              </h2>
              <p className="text-bark-400">Handpicked selections from our organic catalog</p>
            </div>
            <Link to="/catalog"
              className="hidden sm:flex items-center gap-2 text-leaf-600 font-semibold hover:text-leaf-700 transition-colors">
              View All <FiArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-10 text-center sm:hidden">
            <Link to="/catalog" className="btn-primary inline-flex items-center gap-2">
              View All Products <FiArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="page-container">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-leaf-700 via-leaf-600 to-earth-600 px-8 py-16 sm:px-16 text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-earth-500/10 rounded-full blur-3xl" />
            <div className="relative z-10">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
                Start Your Organic Journey Today
              </h2>
              <p className="text-leaf-200 max-w-xl mx-auto mb-8 text-lg">
                Join thousands of health-conscious customers who trust GreenRoot for premium organic products.
              </p>
              <Link to="/register" className="inline-flex items-center gap-2 bg-white text-leaf-700 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-leaf-50 transition-all duration-300 shadow-2xl hover:-translate-y-1">
                Get Started <FiArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
