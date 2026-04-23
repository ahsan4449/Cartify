import { create } from 'zustand';
import axiosClient from '../api/axiosClient';
import toast from 'react-hot-toast';

const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('greenroot_user')) || null,
  token: localStorage.getItem('greenroot_token') || null,
  loading: false,

  register: async (data) => {
    set({ loading: true });
    try {
      const res = await axiosClient.post('/auth/register', data);
      const { token, userId, fullName, email, role } = res.data.data;
      const user = { userId, fullName, email, role };
      localStorage.setItem('greenroot_token', token);
      localStorage.setItem('greenroot_user', JSON.stringify(user));
      set({ user, token, loading: false });
      toast.success('Welcome to GreenRoot! 🌿');
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
      set({ loading: false });
      return false;
    }
  },

  login: async (data) => {
    set({ loading: true });
    try {
      const res = await axiosClient.post('/auth/login', data);
      const { token, userId, fullName, email, role } = res.data.data;
      const user = { userId, fullName, email, role };
      localStorage.setItem('greenroot_token', token);
      localStorage.setItem('greenroot_user', JSON.stringify(user));
      set({ user, token, loading: false });
      toast.success(`Welcome back, ${fullName}! 🌱`);
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
      set({ loading: false });
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem('greenroot_token');
    localStorage.removeItem('greenroot_user');
    set({ user: null, token: null });
    toast.success('Logged out successfully');
  },

  isAdmin: () => {
    const user = JSON.parse(localStorage.getItem('greenroot_user'));
    return user?.role === 'ADMIN';
  },
}));

export default useAuthStore;
