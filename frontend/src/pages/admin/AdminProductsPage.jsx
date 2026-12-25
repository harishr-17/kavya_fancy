import React, { useState, useEffect, useCallback } from 'react';
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  Upload,
  Sparkles,
  Star,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import {
  fetchProducts,
  fetchCategories,
  createProduct,
  updateProduct,
  deleteProduct,
  uploadImage,
} from '../../api/endpoints';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../utils/format';
import { resolveImageUrl } from '../../utils/imageUrl';
import Modal from '../../components/common/Modal';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const EMPTY_FORM = {
  name: '',
  category: '',
  price: '',
  originalPrice: '',
  description: '',
  image: '',
  inStock: true,
  stockCount: 15,
  isFeatured: false,
  isNewArrival: true,
  badge: '',
  material: '',
  color: '',
  sku: '',
};

export default function AdminProductsPage() {
  const toast = useToast();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imagePreview, setImagePreview] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [prodRes, cats] = await Promise.all([fetchProducts({ sort: 'newest' }), fetchCategories()]);
      setProducts(prodRes.data || []);
      setCategories(cats);
    } catch {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openAddModal = () => {
    setEditing(null);
    setForm({ ...EMPTY_FORM, category: categories[0]?.name || 'Bangles' });
    setImagePreview('');
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditing(product);
    setForm({
      name: product.name || '',
      category: product.category || '',
      price: product.price ?? '',
      originalPrice: product.originalPrice ?? '',
      description: product.description || '',
      image: product.image || '',
      inStock: Boolean(product.inStock),
      stockCount: product.stockCount ?? 0,
      isFeatured: Boolean(product.isFeatured),
      isNewArrival: Boolean(product.isNewArrival),
      badge: product.badge || '',
      material: product.material || '',
      color: product.color || '',
      sku: product.sku || '',
    });
    setImagePreview(resolveImageUrl(product.image));
    setModalOpen(true);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Immediate local preview before upload finishes
    const localUrl = URL.createObjectURL(file);
    setImagePreview(localUrl);
    setUploading(true);
    try {
      const uploaded = await uploadImage(file);
      setForm((prev) => ({ ...prev, image: uploaded.url }));
      setImagePreview(resolveImageUrl(uploaded.url));
      toast.success('Image uploaded successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Image upload failed');
      setImagePreview(form.image ? resolveImageUrl(form.image) : '');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price || !form.category) {
      toast.error('Please fill in name, category, and price.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        originalPrice: form.originalPrice ? Number(form.originalPrice) : null,
        stockCount: Number(form.stockCount || 0),
        image: form.image || '/images/bangles-1.jpg',
        images: [form.image || '/images/bangles-1.jpg'],
      };

      if (editing) {
        await updateProduct(editing.id, payload);
        toast.success(`Updated "${payload.name}"`);
      } else {
        await createProduct(payload);
        toast.success(`Added "${payload.name}" to the store`);
      }
      setModalOpen(false);
      await loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save product');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete "${product.name}" permanently?`)) return;
    try {
      await deleteProduct(product.id);
      toast.success(`Deleted "${product.name}"`);
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete product');
    }
  };

  const toggleFlag = async (product, field) => {
    try {
      const updated = await updateProduct(product.id, { [field]: !product[field] });
      setProducts((prev) => prev.map((p) => (p.id === product.id ? updated.data : p)));
      toast.success('Product updated');
    } catch {
      toast.error('Failed to update product');
    }
  };

  const filtered = products.filter((p) => {
    const matchCat = filterCategory === 'All' || p.category === filterCategory;
    const q = search.toLowerCase().trim();
    const matchSearch =
      !q || p.name.toLowerCase().includes(q) || (p.sku && p.sku.toLowerCase().includes(q));
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold-600 font-semibold mb-1">
            Catalogue Manager
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink-900">
            Products ({products.length})
          </h1>
        </div>
        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink-900 hover:bg-blush-600 text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add New Product
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-3xl border border-cream-300/80 p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-ink-300 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by product name or SKU..."
            className="w-full pl-11 pr-4 py-2.5 rounded-full bg-cream-50 border border-cream-300 focus:border-blush-400 outline-none text-sm"
          />
        </div>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="px-4 py-2.5 rounded-full bg-cream-50 border border-cream-300 text-sm font-medium outline-none cursor-pointer"
        >
          <option value="All">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Product Table */}
      <div className="bg-white rounded-3xl border border-cream-300/80 shadow-[0_6px_20px_rgba(47,33,39,0.04)] overflow-hidden">
        {loading ? (
          <LoadingSpinner label="Loading catalogue..." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="bg-cream-50 text-[11px] uppercase tracking-wider text-ink-500 border-b border-cream-200">
                  <th className="py-3.5 px-5">Product</th>
                  <th className="py-3.5 px-3">Category</th>
                  <th className="py-3.5 px-3">Price</th>
                  <th className="py-3.5 px-3">Availability</th>
                  <th className="py-3.5 px-3">Quick Toggles</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-200/70 text-sm">
                {filtered.map((product) => (
                  <tr key={product.id} className="hover:bg-cream-50/50 transition-colors">
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-3">
                        <img
                          src={resolveImageUrl(product.image)}
                          alt={product.name}
                          className="w-12 h-12 rounded-xl object-cover border border-cream-200 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-ink-900 line-clamp-1">{product.name}</p>
                          <p className="text-[11px] text-ink-500">SKU: {product.sku || '—'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-3">
                      <Badge variant="cream">{product.category}</Badge>
                    </td>
                    <td className="py-3.5 px-3">
                      <span className="font-bold text-ink-900">{formatPrice(product.price)}</span>
                      {product.originalPrice && Number(product.originalPrice) > Number(product.price) && (
                        <span className="block text-[11px] text-ink-300 line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-3">
                      <button
                        onClick={() => toggleFlag(product, 'inStock')}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border cursor-pointer transition-colors ${
                          product.inStock
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                            : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                        }`}
                      >
                        {product.inStock ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : (
                          <XCircle className="w-3 h-3" />
                        )}
                        {product.inStock ? 'In Stock' : 'Out of Stock'}
                      </button>
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => toggleFlag(product, 'isFeatured')}
                          title="Toggle Featured"
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border cursor-pointer transition-colors ${
                            product.isFeatured
                              ? 'bg-gold-100 text-gold-600 border-gold-400'
                              : 'bg-white text-ink-300 border-cream-300 hover:text-gold-600'
                          }`}
                        >
                          <Star className="w-3 h-3" /> Featured
                        </button>
                        <button
                          onClick={() => toggleFlag(product, 'isNewArrival')}
                          title="Toggle New Arrival"
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border cursor-pointer transition-colors ${
                            product.isNewArrival
                              ? 'bg-blush-100 text-blush-700 border-blush-300'
                              : 'bg-white text-ink-300 border-cream-300 hover:text-blush-600'
                          }`}
                        >
                          <Sparkles className="w-3 h-3" /> New
                        </button>
                      </div>
                    </td>
                    <td className="py-3.5 px-5">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openEditModal(product)}
                          className="p-2 rounded-xl text-ink-700 hover:bg-blush-50 hover:text-blush-600 transition-colors cursor-pointer"
                          title="Edit product"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(product)}
                          className="p-2 rounded-xl text-ink-500 hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer"
                          title="Delete product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-sm text-ink-500">
                      No products match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Product Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Product' : 'Add New Product'}
        subtitle="Upload a local image preview and fill in product details"
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Image Upload & Preview */}
          <div className="grid sm:grid-cols-3 gap-5 items-start">
            <div className="sm:col-span-1">
              <div className="aspect-square rounded-2xl overflow-hidden bg-cream-100 border-2 border-dashed border-blush-200 flex items-center justify-center relative">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center p-4 text-ink-400">
                    <Upload className="w-7 h-7 mx-auto mb-1.5 text-blush-400" />
                    <p className="text-xs">Image preview</p>
                  </div>
                )}
                {uploading && (
                  <div className="absolute inset-0 bg-white/80 flex items-center justify-center text-xs font-semibold text-blush-600">
                    Uploading...
                  </div>
                )}
              </div>
              <label className="mt-2.5 w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-full bg-blush-50 hover:bg-blush-100 border border-blush-200 text-blush-700 text-xs font-semibold cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5" />
                {uploading ? 'Uploading...' : 'Upload Local Image'}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div className="sm:col-span-2 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Pearl Kundan Bridal Bangles"
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 focus:border-blush-400 outline-none text-sm"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
                    Category *
                  </label>
                  <select
                    required
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 focus:border-blush-400 outline-none text-sm"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
                    SKU Code
                  </label>
                  <input
                    type="text"
                    value={form.sku}
                    onChange={(e) => setForm({ ...form, sku: e.target.value })}
                    placeholder="Auto-generated if empty"
                    className="w-full px-4 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 focus:border-blush-400 outline-none text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
                    Price (₹) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    placeholder="549"
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 focus:border-blush-400 outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
                    MRP (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={form.originalPrice}
                    onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
                    placeholder="699"
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 focus:border-blush-400 outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
                    Stock Qty
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={form.stockCount}
                    onChange={(e) => setForm({ ...form, stockCount: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 focus:border-blush-400 outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
                  Image Path / URL (auto-filled after upload)
                </label>
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) => {
                    setForm({ ...form, image: e.target.value });
                    setImagePreview(resolveImageUrl(e.target.value));
                  }}
                  placeholder="/images/bangles-1.jpg or upload above"
                  className="w-full px-4 py-2 rounded-2xl bg-cream-50 border border-cream-300 focus:border-blush-400 outline-none text-xs"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
              Product Description
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe the craftsmanship, styling occasions, and finish..."
              className="w-full px-4 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 focus:border-blush-400 outline-none text-sm resize-none"
            />
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={form.material}
              onChange={(e) => setForm({ ...form, material: e.target.value })}
              placeholder="Material (e.g. Silk & Pearls)"
              className="px-4 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 outline-none text-sm"
            />
            <input
              type="text"
              value={form.color}
              onChange={(e) => setForm({ ...form, color: e.target.value })}
              placeholder="Color (e.g. Blush Pink)"
              className="px-4 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 outline-none text-sm"
            />
            <input
              type="text"
              value={form.badge}
              onChange={(e) => setForm({ ...form, badge: e.target.value })}
              placeholder="Badge (e.g. Bestseller)"
              className="px-4 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 outline-none text-sm"
            />
          </div>

          <div className="flex flex-wrap gap-5 pt-2">
            <label className="inline-flex items-center gap-2 text-sm font-medium text-ink-900 cursor-pointer">
              <input
                type="checkbox"
                checked={form.inStock}
                onChange={(e) => setForm({ ...form, inStock: e.target.checked })}
                className="w-4 h-4 accent-emerald-600 rounded"
              />
              Available in Stock
            </label>
            <label className="inline-flex items-center gap-2 text-sm font-medium text-ink-900 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                className="w-4 h-4 accent-gold-500 rounded"
              />
              Mark as Featured
            </label>
            <label className="inline-flex items-center gap-2 text-sm font-medium text-ink-900 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isNewArrival}
                onChange={(e) => setForm({ ...form, isNewArrival: e.target.checked })}
                className="w-4 h-4 accent-blush-500 rounded"
              />
              Mark as New Arrival
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-cream-200">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-5 py-2.5 rounded-full border border-cream-300 text-sm font-semibold text-ink-700 hover:bg-cream-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || uploading}
              className="px-7 py-2.5 rounded-full bg-ink-900 hover:bg-blush-600 disabled:opacity-60 text-white text-sm font-semibold shadow-md cursor-pointer"
            >
              {saving ? 'Saving...' : editing ? 'Save Changes' : 'Create Product'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
