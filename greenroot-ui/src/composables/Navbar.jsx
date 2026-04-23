import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiUser, FiLogOut, FiSearch, FiMenu, FiX, FiHome, FiGrid, FiPackage } from 'react-icons/fi';
import { LuLeaf } from 'react-icons/lu';
import useAuthStore from '../stores/useAuthStore';
import useCartStore from '../stores/useCartStore';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const { getCartCount } = useCartStore();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const cartCount = getCartCount();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/catalog?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 glass border-b border-leaf-200/30">
      <div className="page-container">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gradient-to-br from-leaf-500 to-leaf-700 rounded-xl flex items-center justify-center shadow-lg shadow-leaf-500/25 group-hover:shadow-leaf-500/40 transition-all duration-300 group-hover:scale-105">
              <LuLeaf className="text-white text-lg" />
            </div>
            <span className="font-display font-bold text-xl gradient-text hidden sm:block">
              GreenRoot
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            <Link to="/" className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-bark-600 hover:text-leaf-700 hover:bg-leaf-50 rounded-lg transition-all duration-200">
              <FiHome size={16} /> Home
            </Link>
            <Link to="/catalog" className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-bark-600 hover:text-leaf-700 hover:bg-leaf-50 rounded-lg transition-all duration-200">
              <FiGrid size={16} /> Catalog
            </Link>
            {user?.role === 'ADMIN' && (
              <Link to="/admin/dashboard" className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-earth-600 hover:text-earth-700 hover:bg-earth-50 rounded-lg transition-all duration-200">
                <FiPackage size={16} /> Admin
              </Link>
            )}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Search Toggle */}
            <button onClick={() => setSearchOpen(!searchOpen)}
              className="p-2.5 text-bark-500 hover:text-leaf-700 hover:bg-leaf-50 rounded-xl transition-all duration-200">
              <FiSearch size={18} />
            </button>

            {/* Cart */}
            {user && (
              <Link to="/cart" className="relative p-2.5 text-bark-500 hover:text-leaf-700 hover:bg-leaf-50 rounded-xl transition-all duration-200">
                <FiShoppingCart size={18} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-earth-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-scale-in">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}

            {/* User Menu */}
            {user ? (
              <div className="flex items-center gap-2">
                <Link to="/profile" className="hidden sm:flex items-center gap-2 px-3 py-2 bg-leaf-50 text-leaf-700 rounded-xl hover:bg-leaf-100 transition-all duration-200">
                  <FiUser size={16} />
                  <span className="text-sm font-medium max-w-[100px] truncate">{user.fullName}</span>
                </Link>
                <button onClick={logout}
                  className="p-2.5 text-bark-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all duration-200">
                  <FiLogOut size={16} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn-secondary !py-2 !px-4 text-sm">Login</Link>
                <Link to="/register" className="btn-primary !py-2 !px-4 text-sm hidden sm:block">Sign Up</Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2.5 text-bark-500 hover:text-leaf-700 rounded-xl">
              {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>

        {/* Search Bar (expandable) */}
        {searchOpen && (
          <div className="py-3 animate-slide-down">
            <form onSubmit={handleSearch} className="flex gap-2">
              <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search organic products..."
                className="input-field flex-1" autoFocus />
              <button type="submit" className="btn-primary !py-2.5">Search</button>
            </form>
          </div>
        )}

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-leaf-100 animate-slide-down">
            <div className="flex flex-col gap-1">
              <Link to="/" onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-4 py-3 text-bark-600 hover:bg-leaf-50 rounded-lg">
                <FiHome size={18} /> Home
              </Link>
              <Link to="/catalog" onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-4 py-3 text-bark-600 hover:bg-leaf-50 rounded-lg">
                <FiGrid size={18} /> Catalog
              </Link>
              {user?.role === 'ADMIN' && (
                <Link to="/admin/dashboard" onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 text-earth-600 hover:bg-earth-50 rounded-lg">
                  <FiPackage size={18} /> Admin Panel
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
