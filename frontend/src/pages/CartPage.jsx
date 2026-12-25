import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  MessageCircle,
  ArrowLeft,
  Gift,
  Sparkles,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../utils/format';
import { resolveImageUrl } from '../utils/imageUrl';
import { buildCartWhatsAppUrl } from '../utils/whatsapp';
import { fetchPublicConfig } from '../api/endpoints';
import EmptyState from '../components/common/EmptyState';

export default function CartPage() {
  const { items, itemCount, subtotal, totalSavings, updateQuantity, removeFromCart, clearCart } =
    useCart();
  const toast = useToast();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [note, setNote] = useState('');
  const [storeConfig, setStoreConfig] = useState({});

  useEffect(() => {
    fetchPublicConfig()
      .then((cfg) => setStoreConfig(cfg))
      .catch(() => {});
  }, []);

  const handleWhatsAppCheckout = () => {
    const url = buildCartWhatsAppUrl({
      items,
      total: subtotal,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerAddress: customerAddress.trim(),
      note: note.trim(),
      whatsappNumber: storeConfig.whatsappNumber,
      storeName: storeConfig.storeName,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
    toast.success('Opening WhatsApp with your pre-filled order!');
  };

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <EmptyState
          icon={ShoppingBag}
          title="Your shopping bag is empty"
          description="Discover gorgeous silk-thread bangles, antique gold jhumkas, cosmetics, plush toys, and festive gift hampers waiting for you."
          action={
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-ink-900 hover:bg-blush-600 text-white text-sm font-semibold transition-colors"
            >
              <Sparkles className="w-4 h-4" /> Start Shopping
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-gold-600 font-semibold mb-1">
            Review & Order
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-900">
            Your Shopping Bag ({itemCount})
          </h1>
        </div>
        <button
          onClick={() => {
            clearCart();
            toast.info('Shopping bag cleared');
          }}
          className="text-xs font-semibold text-rose-600 hover:text-rose-700 inline-flex items-center gap-1 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" /> Clear Bag
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl border border-cream-300/80 p-4 sm:p-5 flex gap-4 sm:gap-5 shadow-[0_8px_24px_rgba(47,33,39,0.04)]"
            >
              <Link
                to={`/products/${item.slug || item.id}`}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-cream-100 shrink-0 border border-cream-200"
              >
                <img
                  src={resolveImageUrl(item.image)}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </Link>

              <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-gold-600 font-semibold">
                      {item.category}
                    </p>
                    <Link
                      to={`/products/${item.slug || item.id}`}
                      className="font-display text-xl font-semibold text-ink-900 hover:text-blush-600 transition-colors line-clamp-2 leading-tight"
                    >
                      {item.name}
                    </Link>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-1.5 rounded-full text-ink-300 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
                  <div className="inline-flex items-center rounded-full border border-cream-300 bg-cream-50 p-0.5">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 rounded-full hover:bg-white flex items-center justify-center text-ink-700 cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-ink-900">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 rounded-full hover:bg-white flex items-center justify-center text-ink-700 cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="text-base sm:text-lg font-bold text-ink-900">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                    <p className="text-[11px] text-ink-500">
                      {formatPrice(item.price)} each
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blush-600 hover:text-blush-700 pt-2"
          >
            <ArrowLeft className="w-4 h-4" /> Continue Shopping
          </Link>
        </div>

        {/* Order Summary & WhatsApp Form */}
        <aside className="bg-white rounded-[2rem] border border-gold-300/80 shadow-[0_14px_40px_rgba(182,137,55,0.09)] p-6 sm:p-7 sticky top-28 space-y-5">
          <h2 className="font-display text-3xl font-bold text-ink-900">Order Summary</h2>

          <div className="space-y-2.5 text-sm border-b border-cream-200 pb-4">
            <div className="flex justify-between text-ink-700">
              <span>Items ({itemCount})</span>
              <span className="font-semibold">{formatPrice(subtotal)}</span>
            </div>
            {totalSavings > 0 && (
              <div className="flex justify-between text-emerald-700">
                <span>Boutique Savings</span>
                <span className="font-semibold">- {formatPrice(totalSavings)}</span>
              </div>
            )}
            <div className="flex justify-between text-ink-700">
              <span>Gift Wrapping</span>
              <span className="font-semibold text-gold-600">
                {subtotal >= 999 ? 'Free!' : 'Confirm on WhatsApp'}
              </span>
            </div>
          </div>

          <div className="flex justify-between items-baseline">
            <span className="text-base font-semibold text-ink-900">Total Amount</span>
            <span className="text-2xl font-bold text-ink-900">{formatPrice(subtotal)}</span>
          </div>

          {subtotal >= 999 && (
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-gold-100/80 border border-gold-300 text-xs font-medium text-gold-600">
              <Gift className="w-4 h-4 shrink-0" />
              Yay! You unlocked complimentary pastel gift wrapping.
            </div>
          )}

          {/* Optional Customer Details for WhatsApp message */}
          <div className="space-y-3 pt-2 border-t border-cream-200">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
              Optional Delivery Details
            </p>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Your Name"
              className="w-full px-4 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 focus:border-blush-400 outline-none text-sm"
            />
            <input
              type="tel"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="Phone / WhatsApp Number"
              className="w-full px-4 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 focus:border-blush-400 outline-none text-sm"
            />
            <textarea
              rows={2}
              value={customerAddress}
              onChange={(e) => setCustomerAddress(e.target.value)}
              placeholder="Delivery Address (optional)"
              className="w-full px-4 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 focus:border-blush-400 outline-none text-sm resize-none"
            />
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Gift message / bangle size note"
              className="w-full px-4 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 focus:border-blush-400 outline-none text-sm"
            />
          </div>

          <button
            onClick={handleWhatsAppCheckout}
            className="w-full py-3.5 px-6 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/15 transition-all hover:scale-[1.01] cursor-pointer"
          >
            <MessageCircle className="w-5 h-5" />
            Order via WhatsApp
          </button>

          <p className="text-[11px] text-center text-ink-500 leading-relaxed">
            No online payment required right now. Clicking above opens WhatsApp with your product names, quantities & prices pre-filled so we can confirm availability and delivery personally.
          </p>
        </aside>
      </div>
    </div>
  );
}
