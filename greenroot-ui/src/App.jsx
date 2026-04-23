import { Routes, Route } from 'react-router-dom';
import Navbar from './composables/Navbar';
import Footer from './composables/Footer';
import ProtectedRoute from './composables/ProtectedRoute';

import HomePage from './views/HomePage';
import CatalogPage from './views/CatalogPage';
import ProductDetailPage from './views/ProductDetailPage';
import CartPage from './views/CartPage';
import LoginPage from './views/LoginPage';
import RegisterPage from './views/RegisterPage';
import ProfilePage from './views/ProfilePage';
import DashboardPage from './views/admin/DashboardPage';
import InventoryPage from './views/admin/InventoryPage';
import OrdersPage from './views/admin/OrdersPage';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected Routes */}
          <Route path="/cart" element={<ProtectedRoute><CartPage /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<ProtectedRoute adminOnly><DashboardPage /></ProtectedRoute>} />
          <Route path="/admin/inventory" element={<ProtectedRoute adminOnly><InventoryPage /></ProtectedRoute>} />
          <Route path="/admin/orders" element={<ProtectedRoute adminOnly><OrdersPage /></ProtectedRoute>} />

          {/* 404 */}
          <Route path="*" element={
            <div className="page-container py-32 text-center">
              <h1 className="font-display text-6xl font-bold gradient-text mb-4">404</h1>
              <p className="text-bark-400 text-lg">Page not found</p>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
