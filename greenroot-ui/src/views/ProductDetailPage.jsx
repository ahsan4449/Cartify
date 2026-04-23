import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiShoppingCart, FiMinus, FiPlus, FiArrowLeft, FiCheck } from 'react-icons/fi';
import { LuLeaf } from 'react-icons/lu';
import useProductStore from '../stores/useProductStore';
import useCartStore from '../stores/useCartStore';
import useAuthStore from '../stores/useAuthStore';
import toast from 'react-hot-toast';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { selectedProduct, fetchProductById, loading } = useProductStore();
  const { addToCart } = useCartStore();
  const { user } = useAuthStore();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchProductById(id);
  }, [id]);

  const product = selectedProduct;

  if (loading || !product) {
    return (
      <div className="page-container py-20 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-leaf-200 border-t-leaf-600 rounded-full animate-spin" />
      </div>
    );
  }

  const discountedPrice = product.discountPercent > 0
    ? (product.price - (product.price * product.discountPercent / 100)).toFixed(2)
    : null;

  const handleAddToCart = () => {
    if (!user) {
      toast.error('Please login to add items to cart');
      return;
    }
    addToCart(product.id, quantity);
  };

  return (
    <div className="page-container py-10">
      {/* Breadcrumb */}
      <Link to="/catalog" className="inline-flex items-center gap-2 text-leaf-600 hover:text-leaf-700 font-medium mb-8 transition-colors">
        <FiArrowLeft size={16} /> Back to Catalog
      </Link>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Image */}
        <div className="card overflow-hidden">
          <div className="aspect-square bg-leaf-50">
            <img
              src={product.imageUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600'}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Details */}
        <div className="animate-slide-up">
          <div className="flex items-center gap-2 mb-3">
            {product.isOrganic && (
              <span className="badge-organic">
                <LuLeaf size={10} /> Certified Organic
              </span>
            )}
            <span className="text-sm text-leaf-600 font-medium">{product.category?.name}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold text-bark-900 mb-4">
            {product.title}
          </h1>

          <p className="text-bark-500 leading-relaxed mb-6">{product.description}</p>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="font-display text-4xl font-bold text-leaf-700">
              ${discountedPrice || product.price?.toFixed(2)}
            </span>
            {discountedPrice && (
              <>
                <span className="text-xl text-bark-400 line-through">${product.price?.toFixed(2)}</span>
                <span className="px-3 py-1 bg-earth-100 text-earth-700 text-sm font-bold rounded-full">
                  {product.discountPercent}% OFF
                </span>
              </>
            )}
          </div>

          {/* Meta */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-leaf-50 rounded-xl p-4">
              <p className="text-xs text-bark-400 mb-0.5">Weight</p>
              <p className="font-semibold text-bark-800">{product.weight || 'N/A'}</p>
            </div>
            <div className="bg-leaf-50 rounded-xl p-4">
              <p className="text-xs text-bark-400 mb-0.5">Availability</p>
              <p className={`font-semibold flex items-center gap-1 ${product.stockQuantity > 0 ? 'text-leaf-700' : 'text-red-600'}`}>
                {product.stockQuantity > 0 ? <><FiCheck size={14} /> In Stock ({product.stockQuantity})</> : 'Out of Stock'}
              </p>
            </div>
          </div>

          {/* Quantity & Add to Cart */}
          {product.stockQuantity > 0 && (
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center border-2 border-leaf-200 rounded-xl overflow-hidden">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 flex items-center justify-center text-bark-500 hover:bg-leaf-50 transition-colors">
                  <FiMinus size={16} />
                </button>
                <span className="w-16 text-center font-semibold text-bark-800">{quantity}</span>
                <button onClick={() => setQuantity(Math.min(product.stockQuantity, quantity + 1))}
                  className="w-12 h-12 flex items-center justify-center text-bark-500 hover:bg-leaf-50 transition-colors">
                  <FiPlus size={16} />
                </button>
              </div>
              <button onClick={handleAddToCart}
                className="btn-primary flex-1 flex items-center justify-center gap-2 text-lg">
                <FiShoppingCart size={20} /> Add to Cart
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
