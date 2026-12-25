import React, { useState } from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Grid2x2,
  Image as ImageIcon,
  LogOut,
  ExternalLink,
  Sparkles,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const ADMIN_LINKS = [
  { label: 'Dashboard', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Products', to: '/admin/products', icon: Package },
  { label: 'Categories', to: '/admin/categories', icon: Grid2x2 },
  { label: 'Promotional Banners', to: '/admin/banners', icon: ImageIcon },
];

export default function AdminLayout() {
  const { admin, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    toast.info('Signed out of admin panel');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#FCF8F5] flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-ink-900/40 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-68 bg-white border-r border-cream-300 flex flex-col transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-20 px-6 flex items-center justify-between border-b border-cream-200">
          <Link to="/admin" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blush-200 to-gold-200 border border-gold-300 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-gold-600" />
            </div>
            <div className="leading-none">
              <span className="font-display text-xl font-bold text-ink-900 block">
                Kavya <span className="text-blush-600 italic">Admin</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gold-600 font-semibold">
                Store Manager
              </span>
            </div>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg hover:bg-cream-100 text-ink-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          <p className="px-3 pb-2 text-[10px] uppercase tracking-widest text-ink-300 font-semibold">
            Management
          </p>
          {ADMIN_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-blush-50 text-blush-700 border border-blush-200 shadow-sm'
                      : 'text-ink-700 hover:bg-cream-100 hover:text-ink-900 border border-transparent'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </NavLink>
            );
          })}

          <div className="pt-6 mt-6 border-t border-cream-200">
            <Link
              to="/"
              target="_blank"
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-medium text-gold-600 hover:bg-gold-100/60 transition-colors"
            >
              <ExternalLink className="w-4 h-4 shrink-0" />
              View Live Storefront
            </Link>
          </div>
        </nav>

        <div className="p-4 border-t border-cream-200 bg-cream-50/70">
          <div className="flex items-center gap-3 mb-3 px-1">
            <div className="w-9 h-9 rounded-full bg-blush-500 text-white font-semibold flex items-center justify-center text-sm shrink-0">
              {(admin?.name || 'A')[0].toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink-900 truncate">{admin?.name || 'Admin'}</p>
              <p className="text-xs text-ink-500 truncate">{admin?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl border border-cream-300 bg-white hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 text-xs font-semibold text-ink-700 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 h-16 bg-white/90 backdrop-blur-md border-b border-cream-300 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl hover:bg-cream-100 text-ink-700"
              aria-label="Open admin menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-xs font-medium text-ink-500">
              Kavya Fancy Store • <span className="text-gold-600 font-semibold">Mock JSON Mode</span> (Phase 1)
            </span>
          </div>
          <Link
            to="/"
            className="text-xs font-semibold text-blush-600 hover:text-blush-700 inline-flex items-center gap-1"
          >
            Back to Store <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
