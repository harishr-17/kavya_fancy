import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ShoppingBag,
  MessageCircle,
  Star,
  Plus,
  Minus,
  Sparkles,
  CheckCircle2,
  XCircle,
  Gift,
  ShieldCheck,
} from 'lucide-react';
import { fetchProductById, fetchProducts } from '../api/endpoints';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatPrice, getDiscountPercent } from '../utils/format';
import { resolveImageUrl } from '../utils/imageUrl';
import { buildSingleProductWhatsAppUrl } from '../utils/whatsapp';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ProductCard from '../components/common/ProductCard';
import Badge from '../components/common/Badge';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const toast = useToast();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [activeImg, setActiveImg] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await fetchProductById(id);
        if (!mounted) return;
        setProduct(data);
        setActiveImg(data.image || (data.images && data.images[0]) || '');
        setQuantity(1);

        const relRes = await fetchProducts({ category: data.category });
        if (mounted) {
          setRelated((relRes.data || []).filter((p) => p.id !== data.id).slice(0, 4));
        }
      } catch {
        if (mounted) setError('We could not find this product.');
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    window.scrollTo(0, 0);
    return () => {
      mounted = false;
    };
  }, [id]);

  if (loading) return <LoadingSpinner label="Loading product details..." />;

  if (error || !product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-4xl font-bold text-ink-900 mb-3">Product Not Found</h1>
        <p className="text-sm text-ink-500 mb-6">{error || 'This item may have been removed.'}</p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink-900 text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Shop
        </Link>
      </div>
    );
  }

  const gallery = Array.from(
    new Set([product.image, ...(Array.isArray(product.images) ? product.images : [])].filter(Boolean))
  );
  const discount = getDiscountPercent(product.price, product.originalPrice);

  const handleAddToCart = () => {
    if (!product.inStock) return;
    addToCart(product, quantity);
    toast.success(`Added ${quantity} × "${product.name}" to your shopping bag`);
  };

  const whatsappUrl = buildSingleProductWhatsAppUrl({ product, quantity });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-ink-500 mb-8">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1 hover:text-blush-600 font-medium cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </button>
        <span>/</span>
        <Link to="/shop" className="hover:text-blush-600">
          Shop
        </Link>
        <span>/</span>
        <Link
          to={`/shop?category=${encodeURIComponent(product.category)}`}
          className="hover:text-blush-600"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-ink-900 font-medium truncate">{product.name}</span>
      </nav>

      {/* Main Split View */}
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-square rounded-[2rem] overflow-hidden bg-white border border-cream-300 shadow-[0_14px_40px_rgba(47,33,39,0.06)] relative">
            <img
              src={resolveImageUrl(activeImg || product.image)}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {discount > 0 && product.inStock && (
              <span className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-blush-500 text-white text-xs font-bold shadow-md">
                Save {discount}%
              </span>
            )}
          </div>
          {gallery.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {gallery.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  onClick={() => setActiveImg(imgUrl)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                    activeImg === imgUrl
                      ? 'border-blush-500 shadow-md scale-[1.02]'
                      : 'border-cream-300 opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={resolveImageUrl(imgUrl)}
                    alt={`${product.name} view ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="bg-white rounded-[2rem] border border-cream-300/80 p-6 sm:p-8 lg:p-10 shadow-[0_14px_40px_rgba(47,33,39,0.05)]">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Link to={`/shop?category=${encodeURIComponent(product.category)}`}>
              <Badge variant="gold">{product.category}</Badge>
            </Link>
            {product.isNewArrival && (
              <Badge variant="blush">
                <Sparkles className="w-3 h-3" /> New Arrival
              </Badge>
            )}
            {product.isFeatured && <Badge variant="cream">Featured</Badge>}
            {product.badge && <Badge variant="dark">{product.badge}</Badge>}
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink-900 leading-tight mb-3">
            {product.name}
          </h1>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1 text-gold-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
              ))}
              <span className="text-sm font-semibold text-ink-900 ml-1">
                {Number(product.rating || 4.8).toFixed(1)}
              </span>
            </div>
            <span className="text-xs text-ink-300">•</span>
            <span className="text-xs font-medium text-ink-500">SKU: {product.sku || 'KF-ITEM'}</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 pb-6 mb-6 border-b border-cream-200">
            <span className="text-3xl sm:text-4xl font-bold text-ink-900">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && Number(product.originalPrice) > Number(product.price) && (
              <>
                <span className="text-lg text-ink-300 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  You save {formatPrice(product.originalPrice - product.price)}
                </span>
              </>
            )}
          </div>

          {/* Availability */}
          <div className="mb-5">
            {product.inStock ? (
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                <CheckCircle2 className="w-4 h-4" />
                In Stock {product.stockCount ? `(${product.stockCount} available)` : ''} — Ready to ship
              </p>
            ) : (
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-rose-600">
                <XCircle className="w-4 h-4" />
                Currently Out of Stock — Message us on WhatsApp for restock alerts
              </p>
            )}
          </div>

          {/* Description */}
          <p className="text-sm sm:text-base text-ink-700 leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Specs */}
          {(product.material || product.color) && (
            <div className="grid sm:grid-cols-2 gap-3 mb-7 p-4 rounded-2xl bg-cream-50 border border-cream-200">
              {product.material && (
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-ink-500 font-semibold">
                    Material / Details
                  </p>
                  <p className="text-sm font-medium text-ink-900 mt-0.5">{product.material}</p>
                </div>
              )}
              {product.color && (
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-ink-500 font-semibold">
                    Shade / Finish
                  </p>
                  <p className="text-sm font-medium text-ink-900 mt-0.5">{product.color}</p>
                </div>
              )}
            </div>
          )}

          {/* Quantity & Actions */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-cream-300 bg-cream-50 p-1">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 rounded-full hover:bg-white flex items-center justify-center text-ink-700 transition-colors cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-bold text-ink-900">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-9 h-9 rounded-full hover:bg-white flex items-center justify-center text-ink-700 transition-colors cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`flex-1 min-w-[200px] py-3.5 px-6 rounded-full text-sm font-semibold flex items-center justify-center gap-2 shadow-lg transition-all ${
                  product.inStock
                    ? 'bg-ink-900 hover:bg-blush-600 text-white cursor-pointer'
                    : 'bg-cream-200 text-ink-500 cursor-not-allowed'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                {product.inStock
                  ? `Add to Bag • ${formatPrice(product.price * quantity)}`
                  : 'Currently Out of Stock'}
              </button>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 px-6 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Order Instantly on WhatsApp
            </a>
          </div>

          <div className="mt-6 pt-5 border-t border-cream-200 grid sm:grid-cols-2 gap-3 text-xs text-ink-500">
            <span className="inline-flex items-center gap-2">
              <Gift className="w-4 h-4 text-blush-500 shrink-0" />
              Complimentary festive gift wrap available
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-gold-500 shrink-0" />
              Quality-checked before every dispatch
            </span>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-20">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-gold-600 font-semibold mb-1">
                Complete the Look
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink-900">
                More From {product.category}
              </h2>
            </div>
            <Link
              to={`/shop?category=${encodeURIComponent(product.category)}`}
              className="text-sm font-semibold text-blush-600 hover:text-blush-700"
            >
              View all
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
