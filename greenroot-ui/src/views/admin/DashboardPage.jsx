import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiPackage, FiShoppingBag, FiUsers, FiDollarSign, FiGrid, FiList } from 'react-icons/fi';
import axiosClient from '../../api/axiosClient';

export default function DashboardPage() {
  const [stats, setStats] = useState({ products: 0, orders: 0, revenue: 0 });
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [prodRes, orderRes] = await Promise.all([
          axiosClient.get('/catalog/products'),
          axiosClient.get('/fulfillment/admin/orders'),
        ]);
        const products = prodRes.data.data || [];
        const orders = orderRes.data.data || [];
        const revenue = orders.reduce((s, o) => s + (o.totalAmount || 0), 0);
        setStats({ products: products.length, orders: orders.length, revenue });
        setRecentOrders(orders.slice(0, 5));
      } catch (err) { /* ignore */ }
    };
    load();
  }, []);

  const cards = [
    { icon: FiPackage, label: 'Total Products', value: stats.products, color: 'from-leaf-500 to-leaf-600' },
    { icon: FiShoppingBag, label: 'Total Orders', value: stats.orders, color: 'from-earth-500 to-earth-600' },
    { icon: FiDollarSign, label: 'Revenue', value: `$${stats.revenue.toFixed(2)}`, color: 'from-bark-500 to-bark-600' },
  ];

  return (
    <div className="page-container py-10">
      <h1 className="font-display text-3xl font-bold text-bark-900 mb-8">Admin <span className="gradient-text">Dashboard</span></h1>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
        {cards.map((c, i) => (
          <div key={i} className={`bg-gradient-to-br ${c.color} rounded-2xl p-6 text-white shadow-xl`}>
            <c.icon size={28} className="mb-3 opacity-80" />
            <p className="text-3xl font-display font-bold">{c.value}</p>
            <p className="text-sm opacity-80 mt-1">{c.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Links */}
      <div className="grid sm:grid-cols-2 gap-4 mb-12">
        <Link to="/admin/inventory" className="card p-6 flex items-center gap-4 hover:-translate-y-1 transition-all">
          <div className="w-12 h-12 bg-leaf-100 rounded-xl flex items-center justify-center"><FiGrid className="text-leaf-600" size={22} /></div>
          <div><p className="font-semibold text-bark-800">Manage Inventory</p><p className="text-sm text-bark-400">Add, edit, delete products</p></div>
        </Link>
        <Link to="/admin/orders" className="card p-6 flex items-center gap-4 hover:-translate-y-1 transition-all">
          <div className="w-12 h-12 bg-earth-100 rounded-xl flex items-center justify-center"><FiList className="text-earth-600" size={22} /></div>
          <div><p className="font-semibold text-bark-800">Manage Orders</p><p className="text-sm text-bark-400">View and update order status</p></div>
        </Link>
      </div>

      {/* Recent Orders */}
      <h2 className="font-display text-xl font-bold text-bark-900 mb-4">Recent Orders</h2>
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-leaf-50"><tr>
              <th className="text-left px-5 py-3 font-semibold text-bark-600">Order</th>
              <th className="text-left px-5 py-3 font-semibold text-bark-600">Amount</th>
              <th className="text-left px-5 py-3 font-semibold text-bark-600">Status</th>
              <th className="text-left px-5 py-3 font-semibold text-bark-600">Date</th>
            </tr></thead>
            <tbody>
              {recentOrders.map((o) => (
                <tr key={o.id} className="border-t border-leaf-100 hover:bg-leaf-50/50">
                  <td className="px-5 py-3 font-medium">#{o.id}</td>
                  <td className="px-5 py-3 font-semibold text-leaf-700">${o.totalAmount?.toFixed(2)}</td>
                  <td className="px-5 py-3"><span className="px-2.5 py-1 rounded-full text-xs font-bold bg-leaf-100 text-leaf-700">{o.status}</span></td>
                  <td className="px-5 py-3 text-bark-400">{new Date(o.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
