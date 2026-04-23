import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag, FiArrowLeft } from 'react-icons/fi';
import useCartStore from '../stores/useCartStore';

export default function CartPage() {
  const { cart, fetchCart, updateQuantity, removeItem, getCartTotal, checkout } = useCartStore();
  const [address, setAddress] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  useEffect(() => { fetchCart(); }, []);

  const handleCheckout = async () => {
    if (!address.trim()) return;
    setBusy(true);
    const order = await checkout(address);
    setBusy(false);
    if (order) navigate('/profile');
  };

  const total = getCartTotal();
  const items = cart?.items || [];

  if (items.length === 0) {
    return (
      <div className="page-container py-20 text-center">
        <FiShoppingBag className="mx-auto text-bark-300 mb-4" size={48} />
        <p className="text-bark-500 text-lg mb-4">Your cart is empty</p>
        <Link to="/catalog" className="btn-primary">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="page-container py-10">
      <Link to="/catalog" className="inline-flex items-center gap-2 text-leaf-600 font-medium mb-8">
        <FiArrowLeft size={16} /> Continue Shopping
      </Link>
      <h1 className="font-display text-3xl font-bold text-bark-900 mb-8">Shopping <span className="gradient-text">Cart</span></h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => {
            const p = item.product?.price || 0;
            const d = item.product?.discountPercent || 0;
            const fp = p - (p * d / 100);
            return (
              <div key={item.id} className="card p-4 flex gap-4">
                <img src={item.product?.imageUrl} alt={item.product?.title} className="w-24 h-24 rounded-xl object-cover bg-leaf-50" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-bark-800 truncate">{item.product?.title}</h3>
                  <p className="text-sm text-bark-400 mb-2">{item.product?.weight}</p>
                  <span className="font-bold text-leaf-700">${fp.toFixed(2)}</span>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <button onClick={() => removeItem(item.id)} className="p-2 text-bark-400 hover:text-red-500 rounded-lg"><FiTrash2 size={16} /></button>
                  <div className="flex items-center gap-1 border border-leaf-200 rounded-lg">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center hover:bg-leaf-50"><FiMinus size={12} /></button>
                    <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center hover:bg-leaf-50"><FiPlus size={12} /></button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="card p-6 sticky top-24 h-fit">
          <h2 className="font-display text-xl font-bold mb-6">Order Summary</h2>
          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-sm"><span className="text-bark-500">Subtotal</span><span className="font-semibold">${total.toFixed(2)}</span></div>
            <div className="flex justify-between text-sm"><span className="text-bark-500">Shipping</span><span className="font-semibold text-leaf-600">{total >= 25 ? 'Free' : '$4.99'}</span></div>
            <div className="border-t pt-3 flex justify-between"><span className="font-semibold">Total</span><span className="font-display text-2xl font-bold text-leaf-700">${(total >= 25 ? total : total + 4.99).toFixed(2)}</span></div>
          </div>
          <label className="block text-sm font-medium text-bark-700 mb-2">Shipping Address</label>
          <textarea value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Enter delivery address..." rows={3} className="input-field resize-none mb-4" />
          <button onClick={handleCheckout} disabled={!address.trim() || busy} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50">
            {busy ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><FiShoppingBag size={18} /> Place Order</>}
          </button>
        </div>
      </div>
    </div>
  );
}
