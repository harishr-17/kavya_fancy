import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  Gift,
  MessageCircle,
  Truck,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Heart,
} from 'lucide-react';
import { fetchBanners, fetchCategories, fetchProducts } from '../api/endpoints';
import ProductCard from '../components/common/ProductCard';
import { ProductGridSkeleton } from '../components/common/LoadingSpinner';
import { resolveImageUrl } from '../utils/imageUrl';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export default function HomePage() {
  const [heroBanners, setHeroBanners] = useState([]);
  const [offerBanners, setOfferBanners] = useState([]);
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const [banners, cats, featuredRes, newRes] = await Promise.all([
          fetchBanners({ active: 'true' }),
          fetchCategories(),
          fetchProducts({ featured: 'true' }),
          fetchProducts({ newArrival: 'true', sort: 'newest' }),
        ]);

        if (!mounted) return;
        setHeroBanners(banners.filter((b) => b.placement === 'hero'));
        setOfferBanners(banners.filter((b) => b.placement === 'offer'));
        setCategories(cats.filter((c) => c.isActive !== false));
        setFeaturedProducts((featuredRes.data || []).slice(0, 8));
        setNewArrivals((newRes.data || []).slice(0, 4));
      } catch (err) {
        console.error('Failed to load homepage data:', err);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (heroBanners.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroBanners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroBanners.length]);

  const currentHero = heroBanners[activeSlide] || {
    eyebrow: 'Festive Edition 2026',
    title: 'Grace, Gold & Pastel Magic',
    subtitle:
      'Discover handpicked Indian bangles, kundan jewellery, velvet cosmetics, hair accessories & boutique gifts made for every celebration.',
    ctaText: 'Explore Collection',
    ctaLink: '/shop',
    image: '/images/hero-festive.jpg',
    discountLabel: 'Up to 25% Off Festive Sets',
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-8">
      {/* HERO CAROUSEL */}
      <section className="relative overflow-hidden bg-cream-200">
        <div className="relative min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] flex items-center">
          <img
            key={currentHero.image}
            src={resolveImageUrl(currentHero.image)}
            alt={currentHero.title}
            className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700"
          />
          {/* Left gradient scrim to ensure luxurious crisp legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#fff9f5]/95 via-[#fff9f5]/80 to-[#fff9f5]/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#fff9f5]/60 via-transparent to-transparent" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
            <div className="max-w-xl animate-fade-up" key={currentHero.id || activeSlide}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-gold-300 shadow-sm text-gold-600 text-xs font-semibold uppercase tracking-[0.18em] mb-6 backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5" />
                {currentHero.eyebrow || 'Boutique Collection'}
              </div>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-ink-900 leading-[1.03] tracking-tight mb-5">
                {currentHero.title}
              </h1>

              <p className="text-base sm:text-lg text-ink-700 leading-relaxed mb-8 max-w-lg">
                {currentHero.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  to={currentHero.ctaLink || '/shop'}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-ink-900 hover:bg-blush-600 text-white text-sm font-semibold tracking-wide shadow-lg shadow-ink-900/15 transition-all hover:gap-3"
                >
                  {currentHero.ctaText || 'Explore Collection'}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/90 hover:bg-white border border-gold-300 text-ink-900 text-sm font-semibold shadow-sm transition-colors"
                >
                  Browse Categories
                </Link>
              </div>

              {currentHero.discountLabel && (
                <div className="mt-7 inline-flex items-center gap-2 text-xs font-semibold text-blush-700 bg-blush-100/90 border border-blush-200 px-3.5 py-1.5 rounded-full">
                  <Gift className="w-3.5 h-3.5" />
                  {currentHero.discountLabel}
                </div>
              )}
            </div>
          </div>

          {/* Slider controls */}
          {heroBanners.length > 1 && (
            <>
              <button
                onClick={() =>
                  setActiveSlide((prev) => (prev - 1 + heroBanners.length) % heroBanners.length)
                }
                aria-label="Previous banner"
                className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/85 hover:bg-white border border-cream-300 items-center justify-center text-ink-900 shadow-md transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActiveSlide((prev) => (prev + 1) % heroBanners.length)}
                aria-label="Next banner"
                className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/85 hover:bg-white border border-cream-300 items-center justify-center text-ink-900 shadow-md transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
                {heroBanners.map((b, idx) => (
                  <button
                    key={b.id}
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeSlide ? 'w-8 bg-blush-500' : 'w-2 bg-white/90 border border-gold-300'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* BOUTIQUE TRUST STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-16 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 bg-white rounded-3xl border border-gold-200 shadow-[0_14px_38px_rgba(47,33,39,0.06)] p-4 sm:p-6">
          {[
            { icon: Sparkles, title: 'Handpicked Designs', desc: 'Curated festive elegance' },
            { icon: Gift, title: 'Free Gift Wrapping', desc: 'On orders above ₹999' },
            { icon: MessageCircle, title: 'WhatsApp Ordering', desc: 'Fast, personal assistance' },
            { icon: Truck, title: 'Quick Dispatch', desc: 'Carefully cushioned packing' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-center gap-3 p-2">
                <div className="w-11 h-11 rounded-2xl bg-blush-50 border border-blush-200 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-blush-500" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink-900 leading-tight">{item.title}</p>
                  <p className="text-xs text-ink-500 mt-0.5 truncate">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-gold-600 font-semibold mb-2">
              Curated Aisles
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-ink-900">
              Shop by Category
            </h2>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blush-600 hover:text-blush-700"
          >
            View all categories <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?category=${encodeURIComponent(cat.name)}`}
              className="group relative rounded-3xl overflow-hidden bg-white border border-cream-300/80 hover:border-gold-300 shadow-[0_8px_24px_rgba(209,98,132,0.06)] hover:shadow-[0_16px_38px_rgba(182,137,55,0.14)] transition-all duration-300"
            >
              <div className="aspect-[4/4.2] overflow-hidden bg-cream-100 relative">
                <img
                  src={resolveImageUrl(cat.image)}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-ink-900/10 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold leading-tight">
                    {cat.name}
                  </h3>
                  <p className="text-[11px] text-gold-200 font-medium mt-0.5 flex items-center gap-1">
                    {cat.productCount || 0} items
                    <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-gold-600 font-semibold mb-2">
              Handpicked For You
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-ink-900">
              Featured Treasures
            </h2>
          </div>
          <Link
            to="/shop?featured=true"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blush-600 hover:text-blush-700"
          >
            See all featured <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* SPECIAL OFFERS SECTION */}
      {offerBanners.length > 0 && (
        <section className="bg-gradient-to-b from-blush-50/70 via-cream-100 to-gold-100/40 py-14 sm:py-20 border-y border-cream-300/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-xs uppercase tracking-[0.22em] text-blush-600 font-semibold mb-2">
                Boutique Exclusives
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-ink-900">
                Special Offers & Combos
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {offerBanners.slice(0, 2).map((offer, idx) => (
                <div
                  key={offer.id}
                  className={`group relative rounded-3xl overflow-hidden border shadow-lg grid sm:grid-cols-5 bg-white ${
                    idx === 0 ? 'border-blush-200' : 'border-gold-300'
                  }`}
                >
                  <div className="sm:col-span-2 aspect-[4/3] sm:aspect-auto overflow-hidden relative bg-cream-100">
                    <img
                      src={resolveImageUrl(offer.image)}
                      alt={offer.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="sm:col-span-3 p-6 sm:p-8 flex flex-col justify-center">
                    {offer.discountLabel && (
                      <span className="self-start px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-gold-100 text-gold-600 border border-gold-300 mb-3">
                        {offer.discountLabel}
                      </span>
                    )}
                    <p className="text-xs font-semibold text-blush-600 uppercase tracking-widest mb-1">
                      {offer.eyebrow}
                    </p>
                    <h3 className="font-display text-3xl font-bold text-ink-900 leading-tight mb-3">
                      {offer.title}
                    </h3>
                    <p className="text-sm text-ink-600 leading-relaxed mb-6">{offer.subtitle}</p>
                    <Link
                      to={offer.ctaLink || '/shop'}
                      className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink-900 hover:bg-blush-600 text-white text-xs font-semibold tracking-wide transition-colors"
                    >
                      {offer.ctaText || 'Claim Offer'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* NEW ARRIVALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-blush-600 font-semibold mb-2">
              Fresh From Our Boutique
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-ink-900">
              New Arrivals
            </h2>
          </div>
          <Link
            to="/shop?newArrival=true"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blush-600 hover:text-blush-700"
          >
            Explore new drops <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* WHATSAPP PERSONAL SHOPPING BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.5rem] bg-gradient-to-br from-blush-100 via-cream-50 to-gold-100 border border-gold-300/80 p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden">
          <div className="max-w-2xl mx-auto relative z-10">
            <div className="w-14 h-14 mx-auto rounded-full bg-white border border-gold-300 shadow-sm flex items-center justify-center mb-5">
              <Heart className="w-6 h-6 text-blush-500 fill-blush-100" />
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-ink-900 mb-4">
              Planning a Wedding, Haldi or Return Gift?
            </h2>
            <p className="text-sm sm:text-base text-ink-700 leading-relaxed mb-8">
              Skip online checkout hassles — add your favourites to the shopping bag and send your curated list directly to our team on WhatsApp for instant availability, bulk pricing & ribbon-wrapped gifting!
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={buildGeneralWhatsAppUrl(
                  'Hello Kavya Fancy Store! I would love to enquire about custom gift hampers or bulk festive orders.'
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Order on WhatsApp
              </a>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-cream-50 border border-cream-300 text-ink-900 text-sm font-semibold transition-colors"
              >
                Browse Full Catalogue
              </Link>
            </div>
            <p className="mt-6 text-xs text-ink-500 inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-gold-500" />
              No account or login needed to browse & order
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
