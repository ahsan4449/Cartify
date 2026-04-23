import { Link } from 'react-router-dom';
import { FiShoppingCart, FiTag } from 'react-icons/fi';
import { LuLeaf } from 'react-icons/lu';
import useCartStore from '../stores/useCartStore';
import useAuthStore from '../stores/useAuthStore';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const { addToCart } = useCartStore();
  const { user } = useAuthStore();

  const discountedPrice = product.discountPercent > 0
    ? (product.price - (product.price * product.discountPercent / 100)).toFixed(2)
    : null;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      toast.error('Please login to add items to cart');
      return;
    }
    addToCart(product.id);
  };

  return (
    <Link to={`/product/${product.id}`} className="card group overflow-hidden animate-fade-in">
      {/* Image */}
      <div className="relative overflow-hidden aspect-square bg-leaf-50">
        <img
          src={product.imageUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400'}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isOrganic && (
            <span className="badge-organic">
              <LuLeaf size={10} /> Organic
            </span>
          )}
          {product.discountPercent > 0 && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-earth-500 text-white">
              <FiTag size={10} /> {product.discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Quick Add */}
        <button onClick={handleAddToCart}
          className="absolute bottom-3 right-3 w-10 h-10 bg-leaf-600 text-white rounded-xl shadow-lg
          opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0
          transition-all duration-300 flex items-center justify-center hover:bg-leaf-700">
          <FiShoppingCart size={16} />
        </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs text-leaf-600 font-medium mb-1">
          {product.category?.name || 'Organic'}
        </p>
        <h3 className="font-display font-semibold text-bark-800 mb-1 line-clamp-1 group-hover:text-leaf-700 transition-colors">
          {product.title}
        </h3>
        <p className="text-xs text-bark-400 mb-3">{product.weight}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-leaf-700">
              ${discountedPrice || product.price?.toFixed(2)}
            </span>
            {discountedPrice && (
              <span className="text-sm text-bark-400 line-through">
                ${product.price?.toFixed(2)}
              </span>
            )}
          </div>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
            product.stockQuantity > 0
              ? 'bg-leaf-100 text-leaf-700'
              : 'bg-red-100 text-red-600'
          }`}>
            {product.stockQuantity > 0 ? 'In Stock' : 'Sold Out'}
          </span>
        </div>
      </div>
    </Link>
  );
}
