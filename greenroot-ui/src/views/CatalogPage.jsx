import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';
import ProductCard from '../composables/ProductCard';
import CategoryFilter from '../composables/CategoryFilter';
import useProductStore from '../stores/useProductStore';

export default function CatalogPage() {
  const { products, fetchProducts, fetchProductsByCategory, searchProducts, fetchCategories, loading } = useProductStore();
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [localSearch, setLocalSearch] = useState('');

  useEffect(() => {
    fetchCategories();
    const searchQ = searchParams.get('search');
    const categoryId = searchParams.get('category');

    if (searchQ) {
      setLocalSearch(searchQ);
      searchProducts(searchQ);
    } else if (categoryId) {
      setSelectedCategory(Number(categoryId));
      fetchProductsByCategory(Number(categoryId));
    } else {
      fetchProducts();
    }
  }, [searchParams]);

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    setLocalSearch('');
    if (catId) {
      fetchProductsByCategory(catId);
    } else {
      fetchProducts();
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (localSearch.trim()) {
      setSelectedCategory(null);
      searchProducts(localSearch.trim());
    } else {
      fetchProducts();
    }
  };

  return (
    <div className="page-container py-10">
      {/* Header */}
      <div className="mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-bark-900 mb-2">
          Our <span className="gradient-text">Catalog</span>
        </h1>
        <p className="text-bark-400">Explore our complete range of organic products</p>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <form onSubmit={handleSearch} className="flex gap-2 flex-1">
          <div className="relative flex-1">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-bark-400" size={18} />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search products..."
              className="input-field pl-11"
            />
          </div>
          <button type="submit" className="btn-primary !px-6">Search</button>
        </form>
      </div>

      {/* Category Filters */}
      <div className="mb-8">
        <CategoryFilter selectedCategory={selectedCategory} onSelect={handleCategorySelect} />
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-12 h-12 border-4 border-leaf-200 border-t-leaf-600 rounded-full animate-spin" />
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-bark-400 text-lg">No products found</p>
          <p className="text-bark-300 text-sm mt-1">Try adjusting your search or filters</p>
        </div>
      ) : (
        <>
          <p className="text-bark-400 text-sm mb-6">{products.length} product{products.length !== 1 ? 's' : ''} found</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
