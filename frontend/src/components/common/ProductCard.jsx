import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star, Sparkles } from 'lucide-react';
import { formatPrice, getDiscountPercent } from '../../utils/format';
import { resolveImageUrl } from '../../utils/imageUrl';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const toast = useToast();
  const discount = getDiscountPercent(product.price, product.originalPrice);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.inStock) return;
    addToCart(product, 1);
    toast.success(`Added "${product.name}" to your bag`);
  };

  return (
    <article className="group relative bg-white rounded-3xl border border-cream-300/80 hover:border-gold-300 shadow-[0_8px_28px_rgba(209,98,132,0.06)] hover:shadow-[0_18px_42px_rgba(182,137,55,0.14)] transition-all duration-300 flex flex-col overflow-hidden">
      <Link to={`/products/${product.slug || product.id}`} className="relative block aspect-square overflow-hidden bg-cream-100">
        <img
          src={resolveImageUrl(product.image)}
          alt={product.name}
          loading="lazy"
          className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 ${
            !product.inStock ? 'opacity-65 grayscale-[25%]' : ''
          }`}
        />

        {/* Labels */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
          {!product.inStock && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-ink-900/90 text-white shadow-sm">
              Out of Stock
            </span>
          )}
          {product.inStock && product.isNewArrival && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-white/95 text-blush-600 border border-blush-200 shadow-sm backdrop-blur-sm">
              <Sparkles className="w-3 h-3" /> New
            </span>
          )}
          {product.inStock && product.isFeatured && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-gold-100/95 text-gold-600 border border-gold-300 shadow-sm backdrop-blur-sm">
              Featured
            </span>
          )}
        </div>

        {discount > 0 && product.inStock && (
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide bg-blush-500 text-white shadow-sm">
            -{discount}%
          </span>
        )}

        {/* Hover Quick Add button (desktop) */}
        <div className="hidden sm:block absolute inset-x-3 bottom-3 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button
            onClick={handleQuickAdd}
            disabled={!product.inStock}
            className={`w-full py-2.5 px-4 rounded-full text-xs font-semibold tracking-wide flex items-center justify-center gap-2 shadow-lg transition-colors ${
              product.inStock
                ? 'bg-ink-900/95 hover:bg-blush-600 text-white cursor-pointer'
                : 'bg-cream-200 text-ink-500 cursor-not-allowed'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            {product.inStock ? 'Add to Shopping Bag' : 'Currently Unavailable'}
          </button>
        </div>
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-600 truncate">
            {product.category}
          </span>
          {product.rating && (
            <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-ink-500 shrink-0">
              <Star className="w-3 h-3 fill-gold-400 text-gold-400" />
              {Number(product.rating).toFixed(1)}
            </span>
          )}
        </div>

        <Link
          to={`/products/${product.slug || product.id}`}
          className="font-display text-lg sm:text-xl font-semibold text-ink-900 leading-snug line-clamp-2 hover:text-blush-600 transition-colors mb-2"
        >
          {product.name}
        </Link>

        <div className="mt-auto pt-2 flex items-end justify-between gap-2 border-t border-cream-200/80">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-base sm:text-lg font-bold text-ink-900">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && Number(product.originalPrice) > Number(product.price) && (
                <span className="text-xs text-ink-300 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <p className={`text-[11px] font-medium ${product.inStock ? 'text-emerald-600' : 'text-rose-500'}`}>
              {product.inStock ? 'In stock & ready to ship' : 'Restocking soon'}
            </p>
          </div>

          <button
            onClick={handleQuickAdd}
            disabled={!product.inStock}
            aria-label={`Add ${product.name} to cart`}
            className={`sm:hidden w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
              product.inStock
                ? 'bg-blush-500 text-white hover:bg-blush-600'
                : 'bg-cream-200 text-ink-300 cursor-not-allowed'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
