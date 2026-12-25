import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Edit3, Trash2, Upload } from 'lucide-react';
import {
  fetchCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  uploadImage,
} from '../../api/endpoints';
import { useToast } from '../../context/ToastContext';
import { resolveImageUrl } from '../../utils/imageUrl';
import Modal from '../../components/common/Modal';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const EMPTY_CAT = {
  name: '',
  description: '',
  image: '',
  displayOrder: 1,
  isActive: true,
};

export default function AdminCategoriesPage() {
  const toast = useToast();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_CAT);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setCategories(await fetchCategories());
    } catch {
      toast.error('Failed to load categories');
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    load();
  }, [load]);

  const openAdd = () => {
    setEditing(null);
    setForm({ ...EMPTY_CAT, displayOrder: categories.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setForm({
      name: cat.name,
      description: cat.description || '',
      image: cat.image || '',
      displayOrder: cat.displayOrder ?? 1,
      isActive: cat.isActive !== false,
    });
    setModalOpen(true);
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const uploaded = await uploadImage(file);
      setForm((prev) => ({ ...prev, image: uploaded.url }));
      toast.success('Category image uploaded');
    } catch {
      toast.error('Image upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        image: form.image || '/images/bangles-1.jpg',
        displayOrder: Number(form.displayOrder || 1),
      };
      if (editing) {
        await updateCategory(editing.id, payload);
        toast.success(`Updated category "${payload.name}"`);
      } else {
        await createCategory(payload);
        toast.success(`Created category "${payload.name}"`);
      }
      setModalOpen(false);
      await load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save category');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (cat) => {
    if (!window.confirm(`Delete category "${cat.name}"?`)) return;
    try {
      await deleteCategory(cat.id);
      toast.success(`Deleted "${cat.name}"`);
      await load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not delete category');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold-600 font-semibold mb-1">
            Store Structure
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink-900">
            Categories ({categories.length})
          </h1>
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink-900 hover:bg-blush-600 text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Category
        </button>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="bg-white rounded-3xl border border-cream-300/80 overflow-hidden shadow-[0_6px_20px_rgba(47,33,39,0.04)] flex flex-col"
            >
              <div className="aspect-[4/3] bg-cream-100 relative overflow-hidden">
                <img
                  src={resolveImageUrl(cat.image)}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant={cat.isActive !== false ? 'green' : 'red'}>
                    {cat.isActive !== false ? 'Active' : 'Hidden'}
                  </Badge>
                </div>
              </div>
              <div className="p-4 flex flex-col flex-1">
                <h3 className="font-display text-2xl font-bold text-ink-900 leading-tight">
                  {cat.name}
                </h3>
                <p className="text-xs text-gold-600 font-semibold mt-0.5 mb-2">
                  {cat.productCount || 0} product{cat.productCount === 1 ? '' : 's'}
                </p>
                <p className="text-xs text-ink-500 line-clamp-2 flex-1 mb-4">
                  {cat.description || 'No description provided.'}
                </p>
                <div className="flex items-center gap-2 pt-3 border-t border-cream-200">
                  <button
                    onClick={() => openEdit(cat)}
                    className="flex-1 py-2 px-3 rounded-xl bg-cream-100 hover:bg-blush-50 text-ink-900 hover:text-blush-600 text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(cat)}
                    className="py-2 px-3 rounded-xl bg-cream-100 hover:bg-rose-50 text-ink-500 hover:text-rose-600 text-xs font-semibold inline-flex items-center justify-center cursor-pointer"
                    title="Delete category"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Category' : 'Add New Category'}
        size="md"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="flex items-center gap-4">
            <img
              src={resolveImageUrl(form.image || '/images/bangles-1.jpg')}
              alt="Preview"
              className="w-20 h-20 rounded-2xl object-cover border border-cream-300 shrink-0"
            />
            <div className="flex-1 space-y-2">
              <label className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blush-50 hover:bg-blush-100 border border-blush-200 text-blush-700 text-xs font-semibold cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                {uploading ? 'Uploading...' : 'Upload Image'}
                <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
              </label>
              <input
                type="text"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="/images/bangles-1.jpg"
                className="w-full px-3 py-1.5 rounded-xl bg-cream-50 border border-cream-300 text-xs"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
              Category Name *
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 outline-none text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
              Description
            </label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 outline-none text-sm resize-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-4 items-center">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
                Display Order
              </label>
              <input
                type="number"
                value={form.displayOrder}
                onChange={(e) => setForm({ ...form, displayOrder: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 outline-none text-sm"
              />
            </div>
            <label className="inline-flex items-center gap-2 text-sm font-medium text-ink-900 mt-5 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                className="w-4 h-4 accent-emerald-600"
              />
              Visible on store
            </label>
          </div>
          <div className="flex justify-end gap-2 pt-3 border-t border-cream-200">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-5 py-2 rounded-full border border-cream-300 text-xs font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || uploading}
              className="px-6 py-2 rounded-full bg-ink-900 hover:bg-blush-600 text-white text-xs font-semibold cursor-pointer"
            >
              {saving ? 'Saving...' : 'Save Category'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
