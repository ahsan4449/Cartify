import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LuLeaf } from 'react-icons/lu';
import useAuthStore from '../stores/useAuthStore';

export default function RegisterPage() {
  const { register, loading } = useAuthStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', email: '', password: '', phone: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await register(form);
    if (ok) navigate('/');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="card p-8 sm:p-10 w-full max-w-md animate-scale-in">
        <div className="text-center mb-8">
          <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-leaf-500 to-leaf-700 rounded-2xl flex items-center justify-center shadow-lg shadow-leaf-500/25">
            <LuLeaf className="text-white text-2xl" />
          </div>
          <h1 className="font-display text-2xl font-bold text-bark-900">Create Account</h1>
          <p className="text-bark-400 text-sm mt-1">Join the GreenRoot organic family</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-bark-700 mb-1.5">Full Name</label>
            <input type="text" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="Your full name" className="input-field" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-bark-700 mb-1.5">Email</label>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" className="input-field" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-bark-700 mb-1.5">Phone</label>
            <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91-XXXXXXXXXX" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-bark-700 mb-1.5">Password</label>
            <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Min 6 characters" className="input-field" required />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center">
            {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Create Account'}
          </button>
        </form>
        <p className="text-center text-bark-400 text-sm mt-6">
          Already have an account? <Link to="/login" className="text-leaf-600 font-semibold hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
}
