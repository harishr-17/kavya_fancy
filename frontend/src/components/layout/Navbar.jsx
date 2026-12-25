import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X, Sparkles, ShieldCheck } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Categories', to: '/categories' },
  { label: 'New Arrivals', to: '/shop?newArrival=true' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { itemCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/shop?search=${encodeURIComponent(trimmed)}`);
      setSearchOpen(false);
      setMenuOpen(false);
    } else {
      navigate('/shop');
    }
  };

  return (
    <header className="sticky top-0 z-40">
      {/* Top Announcement Ribbon */}
      <div className="bg-gradient-to-r from-blush-600 via-blush-500 to-gold-500 text-white text-[11px] sm:text-xs py-2 px-4 text-center tracking-wide font-medium">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-gold-100 shrink-0" />
          Festive Special: Complimentary pastel gift wrap on orders above ₹999 • Order instantly via WhatsApp!
        </span>
      </div>

      {/* Main Glass Header */}
      <div className="bg-white/92 backdrop-blur-md border-b border-cream-300/80 shadow-[0_6px_24px_rgba(47,33,39,0.04)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blush-200 via-cream-100 to-gold-200 border border-gold-300 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-gold-600" />
            </div>
            <div className="leading-none">
              <span className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-ink-900 block">
                Kavya <span className="text-blush-600 italic font-medium">Fancy</span>
              </span>
              <span className="text-[9px] uppercase tracking-[0.26em] text-gold-600 font-semibold block mt-0.5">
                Boutique & Gift House
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => {
                  const active = isActive && !link.to.includes('?');
                  return `px-3.5 py-2 rounded-full text-sm font-medium transition-all ${
                    active
                      ? 'text-blush-600 bg-blush-50'
                      : 'text-ink-700 hover:text-blush-600 hover:bg-cream-100'
                  }`;
                }}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Search Toggle */}
            <button
              onClick={() => setSearchOpen((prev) => !prev)}
              className="w-10 h-10 rounded-full flex items-center justify-center text-ink-700 hover:bg-blush-50 hover:text-blush-600 transition-colors"
              aria-label="Search products"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Admin Shortcut */}
            <Link
              to="/admin"
              title="Admin Portal"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold text-gold-600 bg-gold-100/70 hover:bg-gold-100 border border-gold-300/70 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Admin
            </Link>

            {/* Cart Button */}
            <Link
              to="/cart"
              className="relative inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full bg-ink-900 hover:bg-blush-600 text-white text-sm font-semibold transition-colors shadow-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-gold-300 text-ink-900 text-[11px] font-bold">
                {itemCount}
              </span>
            </Link>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-ink-700 hover:bg-blush-50 transition-colors"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Expanding Search Drawer */}
        {searchOpen && (
          <div className="border-t border-cream-200 bg-cream-50/95 px-4 py-3 animate-fade-up">
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-ink-300 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search bangles, jhumkas, potlis, gift hampers, hair clips..."
                  className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white border border-cream-300 focus:border-blush-400 focus:ring-2 focus:ring-blush-100 outline-none text-sm text-ink-900"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-blush-500 hover:bg-blush-600 text-white text-sm font-semibold transition-colors"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {/* Mobile Menu */}
        {menuOpen && (
          <nav className="lg:hidden border-t border-cream-200 bg-white px-4 py-4 space-y-1 animate-fade-up">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2.5 rounded-2xl text-sm font-medium text-ink-700 hover:bg-blush-50 hover:text-blush-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-cream-200 mt-2">
              <Link
                to="/admin"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold text-gold-600 bg-gold-100/60"
              >
                <ShieldCheck className="w-4 h-4" />
                Admin Dashboard
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
