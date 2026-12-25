import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Edit3, Trash2, Upload, Eye, EyeOff } from 'lucide-react';
import {
  fetchBanners,
  createBanner,
  updateBanner,
  deleteBanner,
  uploadImage,
} from '../../api/endpoints';
import { useToast } from '../../context/ToastContext';
import { resolveImageUrl } from '../../utils/imageUrl';
import Modal from '../../components/common/Modal';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const EMPTY_BANNER = {
  eyebrow: '',
  title: '',
  subtitle: '',
  ctaText: 'Shop Now',
  ctaLink: '/shop',
  image: '/images/hero-festive.jpg',
  placement: 'hero',
  discountLabel: '',
  isActive: true,
  displayOrder: 1,
};

export default function AdminBannersPage() {
  const toast = useToast();
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_BANNER);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setBanners(await fetchBanners());
    } catch {
      toast.error('Failed to load banners');
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    load();
  }, [load]);

  const openAdd = () => {
    setEditing(null);
    setForm({ ...EMPTY_BANNER, displayOrder: banners.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (banner) => {
    setEditing(banner);
    setForm({
      eyebrow: banner.eyebrow || '',
      title: banner.title || '',
      subtitle: banner.subtitle || '',
      ctaText: banner.ctaText || 'Shop Now',
      ctaLink: banner.ctaLink || '/shop',
      image: banner.image || '',
      placement: banner.placement || 'hero',
      discountLabel: banner.discountLabel || '',
      isActive: banner.isActive !== false,
      displayOrder: banner.displayOrder ?? 1,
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
      toast.success('Banner image uploaded');
    } catch {
      toast.error('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, displayOrder: Number(form.displayOrder || 1) };
      if (editing) {
        await updateBanner(editing.id, payload);
        toast.success('Banner updated');
      } else {
        await createBanner(payload);
        toast.success('Promotional banner created');
      }
      setModalOpen(false);
      await load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save banner');
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (banner) => {
    try {
      await updateBanner(banner.id, { isActive: !banner.isActive });
      toast.success(`Banner ${banner.isActive ? 'hidden' : 'activated'}`);
      await load();
    } catch {
      toast.error('Could not update banner status');
    }
  };

  const handleDelete = async (banner) => {
    if (!window.confirm(`Delete banner "${banner.title}"?`)) return;
    try {
      await deleteBanner(banner.id);
      toast.success('Banner deleted');
      await load();
    } catch {
      toast.error('Could not delete banner');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold-600 font-semibold mb-1">
            Storefront Promotions
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink-900">
            Promotional Banners ({banners.length})
          </h1>
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink-900 hover:bg-blush-600 text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Banner
        </button>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {banners.map((banner) => (
            <div
              key={banner.id}
              className="bg-white rounded-3xl border border-cream-300/80 overflow-hidden shadow-[0_6px_22px_rgba(47,33,39,0.05)] flex flex-col"
            >
              <div className="aspect-[16/8] bg-cream-100 relative overflow-hidden">
                <img
                  src={resolveImageUrl(banner.image)}
                  alt={banner.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 flex gap-1.5">
                  <Badge variant={banner.placement === 'hero' ? 'gold' : 'blush'}>
                    {banner.placement === 'hero' ? 'Hero Carousel' : 'Special Offer'}
                  </Badge>
                  <Badge variant={banner.isActive ? 'green' : 'red'}>
                    {banner.isActive ? 'Active' : 'Hidden'}
                  </Badge>
                </div>
                {banner.discountLabel && (
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-blush-700 text-[11px] font-bold">
                    {banner.discountLabel}
                  </span>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <p className="text-[11px] uppercase tracking-wider text-gold-600 font-semibold">
                  {banner.eyebrow || 'Promotion'}
                </p>
                <h3 className="font-display text-2xl font-bold text-ink-900 mt-0.5 mb-2">
                  {banner.title}
                </h3>
                <p className="text-xs text-ink-600 line-clamp-2 flex-1 mb-4">{banner.subtitle}</p>
                <div className="flex items-center justify-between pt-3 border-t border-cream-200 gap-2">
                  <button
                    onClick={() => toggleActive(banner)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cream-100 hover:bg-cream-200 text-xs font-semibold text-ink-700 cursor-pointer"
                  >
                    {banner.isActive ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {banner.isActive ? 'Hide' : 'Publish'}
                  </button>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => openEdit(banner)}
                      className="p-2 rounded-xl text-ink-700 hover:bg-blush-50 hover:text-blush-600 cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(banner)}
                      className="p-2 rounded-xl text-ink-500 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Promotional Banner' : 'New Promotional Banner'}
        size="lg"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="rounded-2xl overflow-hidden bg-cream-100 border border-cream-300 aspect-[16/7] relative">
            <img
              src={resolveImageUrl(form.image || '/images/hero-festive.jpg')}
              alt="Banner preview"
              className="w-full h-full object-cover"
            />
            <label className="absolute bottom-3 right-3 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 hover:bg-white shadow-md text-ink-900 text-xs font-semibold cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              {uploading ? 'Uploading...' : 'Change Image'}
              <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
            </label>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
                Placement
              </label>
              <select
                value={form.placement}
                onChange={(e) => setForm({ ...form, placement: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 text-sm"
              >
                <option value="hero">Hero Carousel</option>
                <option value="offer">Special Offer Card</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
                Eyebrow Tag
              </label>
              <input
                type="text"
                value={form.eyebrow}
                onChange={(e) => setForm({ ...form, eyebrow: e.target.value })}
                placeholder="e.g. Festive Edition"
                className="w-full px-4 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
              Banner Headline *
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
              Subtitle
            </label>
            <textarea
              rows={2}
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 text-sm resize-none"
            />
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={form.discountLabel}
              onChange={(e) => setForm({ ...form, discountLabel: e.target.value })}
              placeholder="Discount badge (e.g. 20% Off)"
              className="px-4 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 text-sm"
            />
            <input
              type="text"
              value={form.ctaText}
              onChange={(e) => setForm({ ...form, ctaText: e.target.value })}
              placeholder="Button text"
              className="px-4 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 text-sm"
            />
            <input
              type="text"
              value={form.ctaLink}
              onChange={(e) => setForm({ ...form, ctaLink: e.target.value })}
              placeholder="/shop?category=Bangles"
              className="px-4 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 text-sm"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-sm font-medium text-ink-900 cursor-pointer">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              className="w-4 h-4 accent-emerald-600"
            />
            Publish immediately on storefront
          </label>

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
              {saving ? 'Saving...' : 'Save Banner'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
