import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, Sparkles } from 'lucide-react';
import { fetchCategories, fetchProducts } from '../api/endpoints';
import ProductCard from '../components/common/ProductCard';
import { ProductGridSkeleton } from '../components/common/LoadingSpinner';
import EmptyState from '../components/common/EmptyState';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const selectedCategory = searchParams.get('category') || 'All';
  const searchQuery = searchParams.get('search') || '';
  const sortBy = searchParams.get('sort') || 'newest';
  const onlyFeatured = searchParams.get('featured') === 'true';
  const onlyNew = searchParams.get('newArrival') === 'true';
  const onlyInStock = searchParams.get('inStock') === 'true';

  const [localSearch, setLocalSearch] = useState(searchQuery);

  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    fetchCategories()
      .then((cats) => setCategories(cats))
      .catch(() => setCategories([]));
  }, []);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = { sort: sortBy };
      if (selectedCategory && selectedCategory !== 'All') params.category = selectedCategory;
      if (searchQuery) params.search = searchQuery;
      if (onlyFeatured) params.featured = 'true';
      if (onlyNew) params.newArrival = 'true';
      if (onlyInStock) params.inStock = 'true';

      const res = await fetchProducts(params);
      setProducts(res.data || []);
    } catch (err) {
      console.error('Error loading products:', err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [selectedCategory, searchQuery, sortBy, onlyFeatured, onlyNew, onlyInStock]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'All' || value === 'false') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  const clearAllFilters = () => {
    setLocalSearch('');
    setSearchParams({});
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateParam('search', localSearch.trim());
  };

  const hasActiveFilters =
    selectedCategory !== 'All' || searchQuery || onlyFeatured || onlyNew || onlyInStock;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Page Heading */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <p className="text-xs uppercase tracking-[0.22em] text-gold-600 font-semibold mb-2 inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> Kavya Collection
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-900 mb-3">
          {onlyNew
            ? 'New Arrivals'
            : onlyFeatured
            ? 'Featured Treasures'
            : selectedCategory !== 'All'
            ? selectedCategory
            : 'Shop All Products'}
        </h1>
        <p className="text-sm text-ink-500">
          Browse our full curated catalogue of bangles, jhumkas, cosmetics, hair accessories, plush toys, and festive gift items.
        </p>
      </div>

      {/* Category Pill Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
        <button
          onClick={() => updateParam('category', 'All')}
          className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
            selectedCategory === 'All'
              ? 'bg-ink-900 text-white border-ink-900 shadow-sm'
              : 'bg-white text-ink-700 border-cream-300 hover:border-blush-300 hover:text-blush-600'
          }`}
        >
          All Categories
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => updateParam('category', cat.name)}
            className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
              selectedCategory.toLowerCase() === cat.name.toLowerCase()
                ? 'bg-blush-500 text-white border-blush-500 shadow-sm'
                : 'bg-white text-ink-700 border-cream-300 hover:border-blush-300 hover:text-blush-600'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Search, Filter Toggles & Sort Bar */}
      <div className="bg-white rounded-3xl border border-cream-300/80 p-4 sm:p-5 shadow-[0_8px_24px_rgba(47,33,39,0.04)] mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <form onSubmit={handleSearchSubmit} className="relative flex-1">
            <Search className="w-4 h-4 text-ink-300 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search products by name, style or category..."
              className="w-full pl-11 pr-24 py-2.5 rounded-full bg-cream-50 border border-cream-300 focus:border-blush-400 focus:ring-2 focus:ring-blush-100 outline-none text-sm"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 px-4 py-1.5 rounded-full bg-blush-500 hover:bg-blush-600 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Search
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink-500 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" /> Filter:
            </span>
            <button
              onClick={() => updateParam('featured', onlyFeatured ? 'false' : 'true')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                onlyFeatured
                  ? 'bg-gold-100 text-gold-600 border-gold-400'
                  : 'bg-cream-50 text-ink-700 border-cream-300 hover:border-gold-300'
              }`}
            >
              Featured
            </button>
            <button
              onClick={() => updateParam('newArrival', onlyNew ? 'false' : 'true')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                onlyNew
                  ? 'bg-blush-100 text-blush-700 border-blush-300'
                  : 'bg-cream-50 text-ink-700 border-cream-300 hover:border-blush-300'
              }`}
            >
              New Arrivals
            </button>
            <button
              onClick={() => updateParam('inStock', onlyInStock ? 'false' : 'true')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                onlyInStock
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                  : 'bg-cream-50 text-ink-700 border-cream-300 hover:border-emerald-300'
              }`}
            >
              In Stock Only
            </button>

            <select
              value={sortBy}
              onChange={(e) => updateParam('sort', e.target.value)}
              aria-label="Sort products"
              className="ml-auto px-3.5 py-1.5 rounded-full bg-cream-50 border border-cream-300 text-xs font-semibold text-ink-900 focus:border-blush-400 outline-none cursor-pointer"
            >
              <option value="newest">Sort: Newest First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="name_asc">Name: A to Z</option>
            </select>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-cream-200 flex items-center justify-between text-xs text-ink-500">
          <span>
            Showing <strong className="text-ink-900">{products.length}</strong> product
            {products.length === 1 ? '' : 's'}
            {searchQuery && (
              <>
                {' '}
                for "<strong className="text-blush-600">{searchQuery}</strong>"
              </>
            )}
          </span>
          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1 font-semibold text-blush-600 hover:text-blush-700 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" /> Reset all filters
            </button>
          )}
        </div>
      </div>

      {/* Product Grid */}
      {loading ? (
        <ProductGridSkeleton count={8} />
      ) : products.length === 0 ? (
        <EmptyState
          title="No matching treasures found"
          description="We couldn't find any products matching your current filters. Try clearing filters or searching for something else like bangles, jhumkas, or gifts."
          action={
            <button
              onClick={clearAllFilters}
              className="px-6 py-2.5 rounded-full bg-ink-900 hover:bg-blush-600 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Show All Products
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
