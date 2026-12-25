import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { fetchCategories } from '../api/endpoints';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { resolveImageUrl } from '../utils/imageUrl';

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories()
      .then((cats) => setCategories(cats))
      .catch(() => setCategories([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner label="Opening boutique aisles..." />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-xs uppercase tracking-[0.22em] text-gold-600 font-semibold mb-2 inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> Curated Boutique Departments
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-900 mb-3">
          Explore Every Category
        </h1>
        <p className="text-sm text-ink-500">
          From bridal kundan sets and silk-thread bangles to adorable plush toys and velvet potlis — find exactly what makes the occasion sparkle.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/shop?category=${encodeURIComponent(cat.name)}`}
            className="group bg-white rounded-3xl overflow-hidden border border-cream-300/80 hover:border-gold-300 shadow-[0_8px_28px_rgba(209,98,132,0.06)] hover:shadow-[0_18px_42px_rgba(182,137,55,0.14)] transition-all duration-300 flex flex-col"
          >
            <div className="aspect-[4/3] overflow-hidden relative bg-cream-100">
              <img
                src={resolveImageUrl(cat.image)}
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
              />
              <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-ink-900 text-[11px] font-semibold border border-cream-300 shadow-sm">
                {cat.productCount || 0} Product{cat.productCount === 1 ? '' : 's'}
              </span>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <h2 className="font-display text-3xl font-bold text-ink-900 group-hover:text-blush-600 transition-colors mb-2">
                {cat.name}
              </h2>
              <p className="text-sm text-ink-500 leading-relaxed mb-5 flex-1">
                {cat.description || `Explore our handpicked collection of ${cat.name.toLowerCase()}.`}
              </p>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-600 group-hover:text-blush-600 transition-colors">
                Shop {cat.name}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
