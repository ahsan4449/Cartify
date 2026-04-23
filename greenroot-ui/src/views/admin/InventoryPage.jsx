import { useEffect, useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import useProductStore from '../../stores/useProductStore';

export default function InventoryPage() {
  const { products, categories, fetchProducts, fetchCategories, createProduct, updateProduct, deleteProduct } = useProductStore();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', description: '', price: '', discountPercent: 0, stockQuantity: 0, imageUrl: '', weight: '', isOrganic: true, category: { id: '' } });

  useEffect(() => { fetchProducts(); fetchCategories(); }, []);

  const openCreate = () => { setEditing(null); setForm({ title: '', description: '', price: '', discountPercent: 0, stockQuantity: 0, imageUrl: '', weight: '', isOrganic: true, category: { id: '' } }); setShowModal(true); };
  const openEdit = (p) => { setEditing(p.id); setForm({ title: p.title, description: p.description || '', price: p.price, discountPercent: p.discountPercent || 0, stockQuantity: p.stockQuantity || 0, imageUrl: p.imageUrl || '', weight: p.weight || '', isOrganic: p.isOrganic !== false, category: { id: p.category?.id || '' } }); setShowModal(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { ...form, price: parseFloat(form.price), discountPercent: parseInt(form.discountPercent), stockQuantity: parseInt(form.stockQuantity) };
    if (data.category.id === '') delete data.category;
    let ok;
    if (editing) { ok = await updateProduct(editing, data); } else { ok = await createProduct(data); }
    if (ok) { setShowModal(false); fetchProducts(); }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this product?')) {
      const ok = await deleteProduct(id);
      if (ok) fetchProducts();
    }
  };

  return (
    <div className="page-container py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl font-bold text-bark-900">Product <span className="gradient-text">Inventory</span></h1>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2"><FiPlus size={18} /> Add Product</button>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-leaf-50"><tr>
              <th className="text-left px-4 py-3 font-semibold text-bark-600">Product</th>
              <th className="text-left px-4 py-3 font-semibold text-bark-600">Category</th>
              <th className="text-left px-4 py-3 font-semibold text-bark-600">Price</th>
              <th className="text-left px-4 py-3 font-semibold text-bark-600">Stock</th>
              <th className="text-left px-4 py-3 font-semibold text-bark-600">Actions</th>
            </tr></thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-t border-leaf-100 hover:bg-leaf-50/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={p.imageUrl} alt={p.title} className="w-10 h-10 rounded-lg object-cover bg-leaf-50" />
                      <span className="font-medium text-bark-800 truncate max-w-[180px]">{p.title}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-bark-500">{p.category?.name || '—'}</td>
                  <td className="px-4 py-3 font-semibold text-leaf-700">${p.price?.toFixed(2)}</td>
                  <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-bold ${p.stockQuantity > 0 ? 'bg-leaf-100 text-leaf-700' : 'bg-red-100 text-red-600'}`}>{p.stockQuantity}</span></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => openEdit(p)} className="p-2 text-bark-400 hover:text-leaf-600 hover:bg-leaf-50 rounded-lg"><FiEdit2 size={14} /></button>
                      <button onClick={() => handleDelete(p.id)} className="p-2 text-bark-400 hover:text-red-500 hover:bg-red-50 rounded-lg"><FiTrash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="card p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl font-bold">{editing ? 'Edit Product' : 'New Product'}</h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-bark-100 rounded-lg"><FiX size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div><label className="block text-sm font-medium mb-1">Title</label><input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" required /></div>
              <div><label className="block text-sm font-medium mb-1">Description</label><textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field" rows={3} /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-1">Price ($)</label><input type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="input-field" required /></div>
                <div><label className="block text-sm font-medium mb-1">Discount %</label><input type="number" value={form.discountPercent} onChange={(e) => setForm({ ...form, discountPercent: e.target.value })} className="input-field" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-1">Stock</label><input type="number" value={form.stockQuantity} onChange={(e) => setForm({ ...form, stockQuantity: e.target.value })} className="input-field" /></div>
                <div><label className="block text-sm font-medium mb-1">Weight</label><input type="text" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} className="input-field" placeholder="e.g. 500g" /></div>
              </div>
              <div><label className="block text-sm font-medium mb-1">Image URL</label><input type="url" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} className="input-field" /></div>
              <div><label className="block text-sm font-medium mb-1">Category</label>
                <select value={form.category.id} onChange={(e) => setForm({ ...form, category: { id: e.target.value } })} className="input-field">
                  <option value="">No Category</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <button type="submit" className="btn-primary w-full">{editing ? 'Update' : 'Create'} Product</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
