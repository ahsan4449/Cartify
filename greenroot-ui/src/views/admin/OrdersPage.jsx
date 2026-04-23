import { useEffect, useState } from 'react';
import { FiClock } from 'react-icons/fi';
import axiosClient from '../../api/axiosClient';
import toast from 'react-hot-toast';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const statuses = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'];
  const statusColor = {
    PENDING: 'bg-yellow-100 text-yellow-700',
    CONFIRMED: 'bg-blue-100 text-blue-700',
    SHIPPED: 'bg-purple-100 text-purple-700',
    DELIVERED: 'bg-leaf-100 text-leaf-700',
    CANCELLED: 'bg-red-100 text-red-700',
  };

  const fetchOrders = async () => {
    try {
      const res = await axiosClient.get('/fulfillment/admin/orders');
      setOrders(res.data.data || []);
    } catch (err) { /* ignore */ }
    setLoading(false);
  };

  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await axiosClient.put(`/fulfillment/admin/orders/${id}`, { status });
      toast.success(`Order #${id} → ${status}`);
      fetchOrders();
    } catch (err) { toast.error('Failed to update'); }
  };

  if (loading) return <div className="page-container py-20 flex justify-center"><div className="w-10 h-10 border-4 border-leaf-200 border-t-leaf-600 rounded-full animate-spin" /></div>;

  return (
    <div className="page-container py-10">
      <h1 className="font-display text-3xl font-bold text-bark-900 mb-8">Manage <span className="gradient-text">Orders</span></h1>

      {orders.length === 0 ? (
        <div className="card p-12 text-center"><p className="text-bark-400">No orders yet</p></div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="card p-5 animate-fade-in">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <p className="font-display font-bold text-lg text-bark-800">Order #{order.id}</p>
                  <p className="text-xs text-bark-400 flex items-center gap-1 mt-0.5"><FiClock size={12} /> {new Date(order.createdAt).toLocaleString()}</p>
                  <p className="text-sm text-bark-500 mt-1">📍 {order.shippingAddress || 'No address'}</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-2xl font-bold text-leaf-700">${order.totalAmount?.toFixed(2)}</p>
                  <p className="text-xs text-bark-400">Payment: {order.paymentMethod || 'COD'}</p>
                </div>
              </div>

              {/* Items */}
              <div className="flex flex-wrap gap-2 mb-4">
                {order.items?.map((item) => (
                  <div key={item.id} className="flex items-center gap-2 bg-leaf-50 rounded-lg px-3 py-1.5 text-sm">
                    <span className="text-bark-700">{item.product?.title}</span>
                    <span className="text-bark-400">×{item.quantity}</span>
                    <span className="text-leaf-600 font-medium">${item.unitPrice?.toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {/* Status Update */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium text-bark-600">Status:</span>
                {statuses.map((s) => (
                  <button key={s} onClick={() => updateStatus(order.id, s)}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                      order.status === s ? statusColor[s] + ' ring-2 ring-offset-1 ring-current' : 'bg-bark-50 text-bark-400 hover:bg-bark-100'
                    }`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
