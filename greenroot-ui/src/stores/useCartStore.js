import { create } from 'zustand';
import axiosClient from '../api/axiosClient';
import toast from 'react-hot-toast';

const useCartStore = create((set, get) => ({
  cart: null,
  loading: false,

  fetchCart: async () => {
    set({ loading: true });
    try {
      const res = await axiosClient.get('/basket');
      set({ cart: res.data.data, loading: false });
    } catch (err) {
      set({ loading: false });
    }
  },

  addToCart: async (productId, quantity = 1) => {
    try {
      const res = await axiosClient.post('/basket/items', { productId, quantity });
      set({ cart: res.data.data });
      toast.success('Added to cart! 🛒');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add to cart');
    }
  },

  updateQuantity: async (itemId, quantity) => {
    try {
      const res = await axiosClient.put(`/basket/items/${itemId}`, { quantity });
      set({ cart: res.data.data });
    } catch (err) {
      toast.error('Failed to update quantity');
    }
  },

  removeItem: async (itemId) => {
    try {
      const res = await axiosClient.delete(`/basket/items/${itemId}`);
      set({ cart: res.data.data });
      toast.success('Item removed');
    } catch (err) {
      toast.error('Failed to remove item');
    }
  },

  checkout: async (shippingAddress, paymentMethod = 'COD') => {
    try {
      const res = await axiosClient.post('/fulfillment/checkout', {
        shippingAddress,
        paymentMethod,
      });
      set({ cart: null });
      toast.success('Order placed successfully! 🎉');
      return res.data.data;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Checkout failed');
      return null;
    }
  },

  getCartCount: () => {
    const cart = get().cart;
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((acc, item) => acc + item.quantity, 0);
  },

  getCartTotal: () => {
    const cart = get().cart;
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((acc, item) => {
      const price = item.product.price;
      const discount = item.product.discountPercent || 0;
      const finalPrice = price - (price * discount / 100);
      return acc + finalPrice * item.quantity;
    }, 0);
  },
}));

export default useCartStore;
