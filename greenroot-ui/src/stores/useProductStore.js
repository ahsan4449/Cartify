import { create } from 'zustand';
import axiosClient from '../api/axiosClient';
import toast from 'react-hot-toast';

const useProductStore = create((set) => ({
  products: [],
  categories: [],
  selectedProduct: null,
  loading: false,
  searchQuery: '',

  fetchProducts: async () => {
    set({ loading: true });
    try {
      const res = await axiosClient.get('/catalog/products');
      set({ products: res.data.data || [], loading: false });
    } catch (err) {
      set({ loading: false });
      toast.error('Failed to load products');
    }
  },

  fetchProductById: async (id) => {
    set({ loading: true });
    try {
      const res = await axiosClient.get(`/catalog/products/${id}`);
      set({ selectedProduct: res.data.data, loading: false });
    } catch (err) {
      set({ loading: false });
      toast.error('Product not found');
    }
  },

  fetchProductsByCategory: async (categoryId) => {
    set({ loading: true });
    try {
      const res = await axiosClient.get(`/catalog/products/category/${categoryId}`);
      set({ products: res.data.data || [], loading: false });
    } catch (err) {
      set({ loading: false });
    }
  },

  searchProducts: async (query) => {
    set({ loading: true, searchQuery: query });
    try {
      const res = await axiosClient.get(`/catalog/products/search?q=${query}`);
      set({ products: res.data.data || [], loading: false });
    } catch (err) {
      set({ loading: false });
    }
  },

  fetchCategories: async () => {
    try {
      const res = await axiosClient.get('/catalog/categories');
      set({ categories: res.data.data || [] });
    } catch (err) {
      console.error('Failed to load categories');
    }
  },

  // Admin actions
  createProduct: async (data) => {
    try {
      await axiosClient.post('/catalog/products', data);
      toast.success('Product created!');
      return true;
    } catch (err) {
      toast.error('Failed to create product');
      return false;
    }
  },

  updateProduct: async (id, data) => {
    try {
      await axiosClient.put(`/catalog/products/${id}`, data);
      toast.success('Product updated!');
      return true;
    } catch (err) {
      toast.error('Failed to update product');
      return false;
    }
  },

  deleteProduct: async (id) => {
    try {
      await axiosClient.delete(`/catalog/products/${id}`);
      toast.success('Product deleted');
      return true;
    } catch (err) {
      toast.error('Failed to delete product');
      return false;
    }
  },
}));

export default useProductStore;
