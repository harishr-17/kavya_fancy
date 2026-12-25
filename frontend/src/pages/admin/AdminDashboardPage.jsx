import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  Grid2x2,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Image as ImageIcon,
  ArrowRight,
  Plus,
} from 'lucide-react';
import { fetchDashboardStats } from '../../api/endpoints';
import { formatPrice } from '../../utils/format';
import { resolveImageUrl } from '../../utils/imageUrl';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Badge from '../../components/common/Badge';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats()
      .then((data) => setStats(data))
      .catch((err) => console.error('Stats load failed:', err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner label="Loading boutique overview..." />;
  if (!stats) {
    return (
      <div className="p-8 bg-white rounded-3xl border border-cream-300 text-center">
        <p className="text-sm text-rose-600">Unable to load dashboard stats. Check if the backend API is running.</p>
      </div>
    );
  }

  const { totals, categoryBreakdown, recentProducts } = stats;

  const kpis = [
    {
      label: 'Total Products',
      value: totals.products,
      icon: Package,
      color: 'bg-blush-50 text-blush-600 border-blush-200',
      sub: `${totals.inStock} in stock • ${totals.outOfStock} out`,
    },
    {
      label: 'Categories',
      value: totals.categories,
      icon: Grid2x2,
      color: 'bg-gold-100 text-gold-600 border-gold-300',
      sub: 'Active store aisles',
    },
    {
      label: 'Featured Items',
      value: totals.featured,
      icon: Sparkles,
      color: 'bg-cream-200 text-ink-900 border-cream-300',
      sub: `${totals.newArrivals} new arrivals`,
    },
    {
      label: 'Active Banners',
      value: totals.activeBanners,
      icon: ImageIcon,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      sub: `of ${totals.banners} total promos`,
    },
  ];

  const maxCatCount = Math.max(1, ...categoryBreakdown.map((c) => c.productCount));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold-600 font-semibold mb-1">
            Boutique Overview
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink-900">
            Dashboard
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/admin/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink-900 hover:bg-blush-600 text-white text-xs font-semibold transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" /> Manage Products
          </Link>
          <Link
            to="/admin/banners"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-cream-300 hover:border-gold-300 text-ink-900 text-xs font-semibold transition-colors"
          >
            Manage Banners
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="bg-white rounded-3xl border border-cream-300/80 p-5 shadow-[0_6px_20px_rgba(47,33,39,0.04)]"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-ink-500">{kpi.label}</span>
                <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${kpi.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <p className="font-display text-4xl font-bold text-ink-900 leading-none">
                {kpi.value}
              </p>
              <p className="text-[11px] text-ink-500 mt-2">{kpi.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Category Distribution + Stock Summary */}
      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 bg-white rounded-3xl border border-cream-300/80 p-6 shadow-[0_6px_20px_rgba(47,33,39,0.04)]">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-2xl font-bold text-ink-900">
              Products by Category
            </h2>
            <Link
              to="/admin/categories"
              className="text-xs font-semibold text-blush-600 hover:text-blush-700 inline-flex items-center gap-1"
            >
              Manage <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-3.5">
            {categoryBreakdown.map((cat) => {
              const widthPct = Math.max(4, Math.round((cat.productCount / maxCatCount) * 100));
              return (
                <div key={cat.id}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-ink-900">{cat.name}</span>
                    <span className="text-ink-500 font-medium">
                      {cat.productCount} item{cat.productCount === 1 ? '' : 's'}
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-cream-200 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blush-400 to-gold-400 transition-all duration-500"
                      style={{ width: `${cat.productCount === 0 ? 0 : widthPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-3xl border border-cream-300/80 p-6 shadow-[0_6px_20px_rgba(47,33,39,0.04)] flex flex-col justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink-900 mb-4">
              Inventory Health
            </h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-emerald-800">
                  <CheckCircle2 className="w-4 h-4" /> In Stock Products
                </span>
                <span className="text-lg font-bold text-emerald-800">{totals.inStock}</span>
              </div>
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-rose-50/70 border border-rose-200">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-rose-800">
                  <AlertCircle className="w-4 h-4" /> Out of Stock
                </span>
                <span className="text-lg font-bold text-rose-800">{totals.outOfStock}</span>
              </div>
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-blush-50 border border-blush-200">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-blush-700">
                  <Sparkles className="w-4 h-4" /> New Arrivals
                </span>
                <span className="text-lg font-bold text-blush-700">{totals.newArrivals}</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-cream-100 border border-cream-300 text-xs text-ink-600 leading-relaxed">
            <strong className="text-ink-900 block mb-0.5">Phase 1 Storage Mode</strong>
            Data is persisted to local JSON files in <code className="bg-white px-1 rounded">backend/src/data/</code>. Repository abstraction is ready for MongoDB integration in Phase 2.
          </div>
        </div>
      </div>

      {/* Recent Products */}
      <div className="bg-white rounded-3xl border border-cream-300/80 shadow-[0_6px_20px_rgba(47,33,39,0.04)] overflow-hidden">
        <div className="px-6 py-5 border-b border-cream-200 flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-ink-900">Recently Added Products</h2>
          <Link
            to="/admin/products"
            className="text-xs font-semibold text-blush-600 hover:text-blush-700 inline-flex items-center gap-1"
          >
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-cream-50 text-[11px] uppercase tracking-wider text-ink-500 border-b border-cream-200">
                <th className="py-3 px-6">Product</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Price</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Labels</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200/70 text-sm">
              {recentProducts.map((p) => (
                <tr key={p.id} className="hover:bg-cream-50/50 transition-colors">
                  <td className="py-3 px-6">
                    <div className="flex items-center gap-3">
                      <img
                        src={resolveImageUrl(p.image)}
                        alt={p.name}
                        className="w-11 h-11 rounded-xl object-cover border border-cream-200 shrink-0"
                      />
                      <span className="font-semibold text-ink-900 line-clamp-1">{p.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-ink-600">{p.category}</td>
                  <td className="py-3 px-4 font-bold text-ink-900">{formatPrice(p.price)}</td>
                  <td className="py-3 px-4">
                    <Badge variant={p.inStock ? 'green' : 'red'}>
                      {p.inStock ? 'In Stock' : 'Out of Stock'}
                    </Badge>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-wrap gap-1">
                      {p.isFeatured && <Badge variant="gold">Featured</Badge>}
                      {p.isNewArrival && <Badge variant="blush">New</Badge>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
