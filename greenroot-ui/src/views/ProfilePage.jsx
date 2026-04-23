import { useEffect, useState } from 'react';
import { FiUser, FiPackage, FiClock } from 'react-icons/fi';
import useAuthStore from '../stores/useAuthStore';
import axiosClient from '../api/axiosClient';

export default function ProfilePage() {
  const { user } = useAuthStore();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axiosClient.get('/fulfillment/orders');
        setOrders(res.data.data || []);
      } catch (err) { /* ignore */ }
      setLoading(false);
    };
    fetchOrders();
  }, []);

  const statusColor = {
    PENDING: 'bg-yellow-100 text-yellow-700',
    CONFIRMED: 'bg-blue-100 text-blue-700',
    SHIPPED: 'bg-purple-100 text-purple-700',
    DELIVERED: 'bg-leaf-100 text-leaf-700',
    CANCELLED: 'bg-red-100 text-red-700',
  };

  return (
    <div className="page-container py-10">
      {/* Profile Card */}
      <div className="card p-8 mb-10 bg-gradient-to-r from-leaf-50 to-earth-50">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 bg-gradient-to-br from-leaf-500 to-leaf-700 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
            {user?.fullName?.[0] || 'U'}
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-bark-900">{user?.fullName}</h1>
            <p className="text-bark-400">{user?.email}</p>
            <span className="inline-block mt-1 px-3 py-0.5 bg-leaf-100 text-leaf-700 text-xs font-semibold rounded-full">{user?.role}</span>
          </div>
        </div>
      </div>

      {/* Orders */}
      <h2 className="font-display text-xl font-bold text-bark-900 mb-6 flex items-center gap-2">
        <FiPackage /> My Orders
      </h2>

      {loading ? (
        <div className="flex justify-center py-12"><div className="w-10 h-10 border-4 border-leaf-200 border-t-leaf-600 rounded-full animate-spin" /></div>
      ) : orders.length === 0 ? (
        <div className="card p-12 text-center"><p className="text-bark-400">No orders yet</p></div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="card p-5 animate-fade-in">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div>
                  <p className="font-semibold text-bark-800">Order #{order.id}</p>
                  <p className="text-xs text-bark-400 flex items-center gap-1"><FiClock size={12} /> {new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusColor[order.status] || ''}`}>{order.status}</span>
                  <span className="font-display font-bold text-leaf-700 text-lg">${order.totalAmount?.toFixed(2)}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {order.items?.map((item) => (
                  <div key={item.id} className="flex items-center gap-2 bg-leaf-50 rounded-lg px-3 py-1.5 text-sm">
                    <span className="text-bark-700">{item.product?.title}</span>
                    <span className="text-bark-400">×{item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
